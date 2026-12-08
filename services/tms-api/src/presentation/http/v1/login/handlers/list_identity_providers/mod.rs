use std::collections::HashSet;

use axum::extract::State;
use axum::http::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::presentation::http::v1::login::responses::IdentityProvider;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::utils::app_error::AppError;

/*
Return a list of logon identity providers
 */
/// List identity providers configured for TMS login.
#[utoipa::path(
    get,
    path = "/login/idps",
    tag = "Login",
    responses(
        (
            status = 200,
            description = "Login identity providers listed",
            body = HashSet<IdentityProvider>
        ),
        (
            status = 500,
            description = "The identity providers could not be listed",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn list_identity_providers(
    State(AppState { login_service, .. }): State<AppState>,
) -> anyhow::Result<TmsResponse<HashSet<IdentityProvider>>, AppError> {
    let result = login_service.list_identity_providers().await?;
    Ok(TmsResponse::builder(StatusCode::OK)
        .entity(result.iter().map(IdentityProvider::from).collect())
        .build())
}
