use axum::extract::State;
use axum::http::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::presentation::http::v1::login::responses::WhoAmIResponse;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::utils::app_error::AppError;
use crate::utils::jwt_utils::JwtValidator;

/*
This method requires the user to be logged in (token in Authorization: Bearer token).
Information can be returned back from the verified/valid token such as the user's name.
 */
/// Return identity information from the authenticated user's TMS token.
#[utoipa::path(
    get,
    path = "/login/whoami",
    tag = "Login",
    responses(
        (
            status = 200,
            description = "Authenticated identity returned",
            body = WhoAmIResponse
        ),
        (
            status = 401,
            description = "The TMS token is missing or invalid",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "Identity information could not be returned",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn whoami(
    State(AppState { login_service, .. }): State<AppState>,
    JwtValidator(security_context): JwtValidator,
) -> anyhow::Result<TmsResponse<WhoAmIResponse>, AppError> {
    let whoami_response = login_service.whoami(&security_context).await?;

    Ok(TmsResponse::builder(StatusCode::OK)
        .entity(whoami_response.into())
        .build())
}
