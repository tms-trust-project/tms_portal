pub mod config;
pub mod constants;
pub mod infra;
pub mod obj_model;
pub mod ports;
pub mod presentation;
pub mod services;
pub mod utils;

use axum::extract::FromRef;
use services::client_service::ClientService;
use services::institution_service::InstitutionService;
use services::login_service::LoginService;
use sqlx::PgPool;
use url::Url;

use crate::services::delegation_service::DelegationService;
use crate::utils::configuration::Configuration;

#[derive(Clone)]
pub struct AppState {
    pub db_pool: PgPool,
    pub config: Configuration,
    pub client_service: ClientService,
    pub delegation_service: DelegationService,
    pub institution_service: InstitutionService,
    pub login_service: LoginService,
}

impl FromRef<AppState> for DelegationService {
    fn from_ref(app_state: &AppState) -> Self {
        app_state.delegation_service.clone()
    }
}

pub fn database_url() -> anyhow::Result<String> {
    let database_host = std::env::var("TMS_PORTAL_DB_HOST")
        .map_err(|_| anyhow::anyhow!("TMS_PORTAL_DB_HOST must be set"))?;
    let database_port = std::env::var("TMS_PORTAL_DB_PORT").unwrap_or(String::from("5432"));
    let database_name = std::env::var("TMS_PORTAL_DB_NAME").unwrap_or(String::from("tms_db"));
    let database_user = std::env::var("TMS_PORTAL_DB_USER").unwrap_or(String::from("tms"));
    let database_password =
        std::env::var("TMS_PORTAL_DB_PASSWORD").expect("TMS_PORTAL_DB_PASSWORD must be set");

    build_database_url(
        &database_user,
        &database_password,
        &database_host,
        &database_port,
        &database_name,
    )
}

/*
The portal's own url from the REDIRECT_URI env var, where a portal login goes back to when
/login isn't given a redirect_uri (an image built without REDIRECT_URI never sends one).
Unset or blank is None.  A value that isn't an absolute http(s) url stops the server, rather
than turning every login away.
 */
pub fn login_redirect_uri_from_env() -> anyhow::Result<Option<String>> {
    parse_login_redirect_uri(std::env::var("REDIRECT_URI").ok())
}

// Kept as given: the allowed redirects are compared as exact strings, and reformatting it
// (e.g. adding a trailing slash) would stop it matching.
fn parse_login_redirect_uri(value: Option<String>) -> anyhow::Result<Option<String>> {
    let Some(value) = value.map(|value| value.trim().to_owned()) else {
        return Ok(None);
    };
    if value.is_empty() {
        return Ok(None);
    }
    match Url::parse(&value) {
        Ok(url) if matches!(url.scheme(), "http" | "https") && url.has_host() => Ok(Some(value)),
        _ => Err(anyhow::anyhow!(
            "REDIRECT_URI must be an absolute http(s) url (one of the tms client's allowed \
             redirects), e.g. http://localhost:8080/, not \"{value}\""
        )),
    }
}

/*
The Postgres connection url.  It holds the password, so an error about it shows the url
with the password masked (it ends up in the startup output and the logs).
 */
fn build_database_url(
    user: &str,
    password: &str,
    host: &str,
    port: &str,
    name: &str,
) -> anyhow::Result<String> {
    let database_url_string = format!("postgres://{user}:{password}@{host}:{port}/{name}");

    // just parsing the db url to determine if it seems valid.  We actually use database_url_string.
    let _database_url = Url::parse(database_url_string.as_str()).map_err(|e| {
        anyhow::anyhow!(
            "The database url postgres://{user}:***@{host}:{port}/{name} is not valid (error: {e})"
        )
    })?;

    Ok(database_url_string)
}

#[cfg(test)]
#[path = "lib.test.rs"]
mod lib_test;
