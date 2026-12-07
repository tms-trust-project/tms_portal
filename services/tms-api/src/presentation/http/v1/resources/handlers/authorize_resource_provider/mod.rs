use std::collections::HashMap;

use axum::extract::{Query, State};
use axum_extra::extract::CookieJar;
use axum_extra::extract::cookie::Cookie;
use reqwest::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::presentation::http::v1::resources::requests::ResourceProviderAuthorizeRequest;
use crate::presentation::http::v1::resources::utils::{RP_COOKIE_PATH, get_rp_state_cookie_name};
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::services::resource_service::get_authenticate_redirect_info;
use crate::utils::app_error::AppError;
use crate::utils::jwt_utils::JwtValidator;
use crate::utils::oauth2_authorization_code_utils::CLIENT_ID_TMS;

/// Start OAuth authorization for linking an authenticated user's resource-provider account.
#[utoipa::path(
    get,
    path = "/resources/providers/authorize",
    tag = "Resources",
    params(ResourceProviderAuthorizeRequest),
    responses(
        (
            status = 307,
            description = "Redirect to the resource provider's authorization endpoint"
        ),
        (
            status = 400,
            description = "Invalid provider or redirect URL",
            body = TmsErrorResponse
        ),
        (
            status = 401,
            description = "The TMS token is missing or invalid",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "Resource-provider authorization could not be started",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn authorize_resource_provider(
    State(app_state): State<AppState>,
    jar: CookieJar,
    query_params: Query<ResourceProviderAuthorizeRequest>,
    JwtValidator(security_context): JwtValidator,
) -> anyhow::Result<(CookieJar, TmsResponse<()>), AppError> {
    // resource provider login will always be TMS client id
    let client_id = String::from(CLIENT_ID_TMS);

    let authorize_info = get_authenticate_redirect_info(
        &app_state.config,
        &security_context.tms_identity,
        &app_state.db_pool,
        &client_id,
        &query_params.provider_id,
        &query_params.redirect_url,
        &query_params.state,
    )
    .await?;

    let updated_jar = jar.add(
        Cookie::build((
            get_rp_state_cookie_name(&query_params.provider_id),
            authorize_info.encoded_state.clone(),
        ))
        .path(RP_COOKIE_PATH)
        .http_only(true),
    );

    // This response goes to the browser, so it must not carry the provider's client secret.
    // The secret is only sent server to server, when the code is exchanged for a token.
    let mut headers = HashMap::new();
    headers.insert("location".to_string(), authorize_info.identity_redirect_url.to_string());

    Ok((
        updated_jar,
        TmsResponse::builder(StatusCode::TEMPORARY_REDIRECT)
            .headers(headers)
            .build(),
    ))
}
