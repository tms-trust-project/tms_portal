// extern crate core;

use std::sync::Arc;

use anyhow::Context;
use axum::body::Body;
use tms_api::config::init_logging;
use tms_api::infra::auth::authorization_code_gateway::ReqwestAuthorizationCodeExchangeGateway;
use tms_api::infra::persistence::{
    allowed_redirect_repository::PostgresAllowedRedirectRepository,
    client_display_repository::InMemoryClientDisplayRepository,
    client_repository::PostgresClientRepository,
    delegation_repository::PostgresDelegationRepository,
    identity_provider_repository::PostgresIdentityProviderRepository,
    institution_repository::InMemoryInstitutionRepository,
    issued_token_repository::PostgresIssuedTokenRepository,
    issued_token_repository::issued_tokens_dao,
    resource_provider_login_repository::PostgresResourceProviderLoginRepository,
    tms_identity_repository::PostgresTmsIdentityRepository,
};
use tms_api::presentation::http::v1::{
    clients::router as clients_router, delegations::router as delegations_router,
    institutions::router as institutions_router, login::router as login_router,
    oauth2::router as oauth_router, openapi::ApiDoc, resources::router as resources_router,
    well_known::router as well_known_router,
};
use tms_api::services::client_service::ClientService;
use tms_api::services::delegation_service::DelegationService;
use tms_api::services::institution_service::InstitutionService;
use tms_api::services::login_service::LoginService;
use tms_api::utils::app_error::AppError;
use tms_api::utils::configuration::Configuration;
use tms_api::{AppState, login_redirect_uri_from_env};
//use axum_extra::extract::cookie::Key;
use axum::handler::HandlerWithoutStateExt;
use axum::middleware::Next;
use axum::response::IntoResponse;
use axum::{Router, middleware};
use chrono::{TimeDelta, Utc};
use http::Request;
use log::{error, warn};
use tms_lib::utils::service_error::ServiceError::{MethodNotAllowed, NotFound};
use tms_shared::infra::db::init_db;
use tokio::spawn;
use tower_http::services::{ServeDir, ServeFile};
use tower_http::trace::TraceLayer;
use tracing::instrument;
use utoipa::OpenApi;
use uuid::Uuid;

#[tokio::main]
#[instrument]
async fn main() -> anyhow::Result<()> {
    let db_pool = init_db()
        .await
        .map_err(|e| anyhow::anyhow!("Failed to connect to database: {}", e.to_string()))?;

    let mut config = Configuration::get(&db_pool).await?;
    if let Ok(config_directory) = std::env::var("TMS_PORTAL_CONFIG_DIR") {
        config.runtime_config.config_directory = config_directory;
    }
    // set per deployment (e.g. in the k8s deploy.yml), so the image isn't built for one url
    config.runtime_config.login_redirect_uri = login_redirect_uri_from_env()?;
    // let config = Configuration::from_env()?;
    let client_repo = Arc::new(PostgresClientRepository::new(db_pool.clone()));
    let delegation_repo = PostgresDelegationRepository::new(db_pool.clone());
    let resource_provider_login_repo =
        PostgresResourceProviderLoginRepository::new(db_pool.clone());
    let identity_provider_repo = PostgresIdentityProviderRepository::new(db_pool.clone());
    let issued_token_repo = PostgresIssuedTokenRepository::new(db_pool.clone());
    let tms_identity_repo = PostgresTmsIdentityRepository::new(db_pool.clone());
    let allowed_redirect_repo = PostgresAllowedRedirectRepository::new(db_pool.clone());
    let authorization_code_exchange_gateway = ReqwestAuthorizationCodeExchangeGateway::new();

    // Initialize delegation service
    let delegation_service = DelegationService::new(
        config.delegation_policy_config.clone(),
        client_repo.clone(),
        Arc::new(delegation_repo),
        Arc::new(resource_provider_login_repo),
    );

    // optional: the description and uri the client picker shows for each client.  Without
    // it /clients lists every client with a null description and uri.
    let clients_config_file = std::env::var("TMS_PORTAL_CLIENTS_CONFIG_FILE").ok();
    let client_display_repo = match &clients_config_file {
        Some(file) => InMemoryClientDisplayRepository::new(file)?,
        None => InMemoryClientDisplayRepository::empty(),
    };
    let client_service = ClientService::new(
        client_repo,
        Arc::new(allowed_redirect_repo),
        Arc::new(client_display_repo),
    );

    // the approved institutions users log in through
    let institutions_config_file = std::env::var("TMS_PORTAL_INSTITUTIONS_CONFIG_FILE").context(
        "TMS_PORTAL_INSTITUTIONS_CONFIG_FILE must be set to the approved institutions JSON file \
         (see deploy/institutions.sample.json)",
    )?;
    let institution_service = InstitutionService::new(Arc::new(
        InMemoryInstitutionRepository::new(institutions_config_file)?,
    ));

    // Initialize Login Service
    let login_service = LoginService::new(
        config.state_key.clone(),
        config.http_config.clone(),
        Arc::new(identity_provider_repo),
        Arc::new(issued_token_repo),
        Arc::new(tms_identity_repo),
        config.jwt_config.clone(),
        Arc::new(authorization_code_exchange_gateway),
        institution_service.clone(),
    );

    let state = AppState {
        // // Generate a secure key
        // //
        // // TODO:  You probably don't wanna generate a new one each time the app starts though
        // key: Key::generate(),
        db_pool: db_pool.clone(),
        client_service,
        delegation_service,
        institution_service,
        login_service,
        config,
    };

    init_logging(&state.config.runtime_config).await;
    if clients_config_file.is_none() {
        warn!(
            "TMS_PORTAL_CLIENTS_CONFIG_FILE isn't set: /clients lists every client without a \
             description or uri, so the client picker has no clients to offer"
        );
    }
    if state.config.runtime_config.login_redirect_uri.is_none() {
        warn!(
            "REDIRECT_URI isn't set: portal logins work only from a web client built with \
             REDIRECT_URI, and others go back to the sign in page with ?error=login_unavailable"
        );
    }

    let cleanup_db_pool = state.db_pool.clone();

    spawn(async move {
        // TODO: configuration setting
        let mut interval = tokio::time::interval(tokio::time::Duration::from_mins(15));
        println!("Begin cleanup thread");
        loop {
            interval.tick().await;
            println!("Token Cleanup");

            let result: anyhow::Result<()> = async {
                match cleanup_db_pool.begin().await {
                    Ok(mut tx) => {
                        // expired an hour ago
                        let expires_before = Utc::now() - TimeDelta::hours(1);
                        match issued_tokens_dao::db_cleanup_tokens(&mut tx, &expires_before).await {
                            Ok(_) => tx
                                .commit()
                                .await
                                .context("Unable to commit transaction for token cleanup"),
                            Err(error) => Err(error),
                        }
                    }
                    Err(error) => Err(error.into()),
                }
            }
            .await;

            if let Err(result) = result {
                error!("Failed to perform database cleanup: {}", result);
            }
        }
    });

    let port = 8080;

    println!("Server running on port {0}", &port);

    log_mdc::insert("request_id", "HELLO WORLD");

    let delegations_router: Router<AppState> = delegations_router().await.into();
    let login_router: Router<AppState> = login_router().await.into();
    let oauth_router: Router<AppState> = oauth_router().await.into();
    let resources_router: Router<AppState> = resources_router().await.into();
    let well_known_router: Router<AppState> = well_known_router().await.into();
    let openapi_json = ApiDoc::openapi().to_json()?;

    // build our application with a single route
    let app = Router::new()
        //        .merge(auth::router().await)
        .merge(well_known_router)
        .merge(login_router)
        .merge(institutions_router().await)
        .merge(resources_router)
        .merge(oauth_router)
        .merge(clients_router().await)
        .merge(delegations_router)
        .layer(middleware::from_fn(|request: Request<Body>, next: Next| async move {
            let request_id = Uuid::new_v4().to_string();
            log_mdc::insert("request_id", request_id.clone());
            next.run(request).await
        }))
        .layer(TraceLayer::new_for_http())
        .with_state(state)
        .route(
            "/api-docs/openapi.json",
            axum::routing::get(move || {
                let openapi_json = openapi_json.clone();
                async move { ([("content-type", "application/json")], openapi_json) }
            }),
        )
        .nest_service("/debug", ServeFile::new("dist/debug.html"))
        .nest_service("/assets", ServeDir::new("dist/assets"))
        .fallback_service(ServeDir::new("dist/").not_found_service(not_found.into_service()))
        .method_not_allowed_fallback(method_not_allowed);

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", &port))
        .await
        .unwrap();

    Ok(axum::serve(listener, app).await?)
}

async fn not_found() -> impl IntoResponse {
    let app_error: AppError = NotFound(String::from("Invalid Path")).into();
    app_error.into_response()
}

async fn method_not_allowed() -> impl IntoResponse {
    let app_error: AppError = MethodNotAllowed(String::from("The method is not allowed")).into();
    app_error.into_response()
}
