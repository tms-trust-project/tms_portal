use axum::Json;
use axum::extract::State;
use http::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;
use tms_lib::utils::service_error::ServiceError::BadRequest;

use crate::AppState;
use crate::presentation::http::v1::oauth2::requests::{GrantType, OAuthTokenRequest};
use crate::presentation::http::v1::oauth2::responses::OAuthTokenResponse;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::services::oauth2_service::get_access_token_from_code;
use crate::utils::app_error::AppError;

// hanlder for tokens request
/// Exchange an OAuth authorization code for a TMS access token.
#[utoipa::path(
    post,
    path = "/oauth2/tokens",
    tag = "OAuth",
    request_body(
        content = OAuthTokenRequest,
        description = "Authorization-code token request",
        content_type = "application/json"
    ),
    responses(
        (
            status = 200,
            description = "Access token issued",
            body = OAuthTokenResponse
        ),
        (
            status = 400,
            description = "Invalid client, redirect URI, grant type, or authorization code",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "The token could not be issued",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn create_oauth_token(
    State(app_state): State<AppState>,
    Json(oauth_token_request): Json<OAuthTokenRequest>,
) -> anyhow::Result<TmsResponse<OAuthTokenResponse>, AppError> {
    match oauth_token_request.grant_type {
        // handle authorization code flow
        GrantType::AuthorizationCode => {
            if let Some(code) = &oauth_token_request.code {
                let token_response = get_access_token_from_code(
                    &app_state.config,
                    &app_state.db_pool,
                    &oauth_token_request.client_id,
                    &oauth_token_request.client_secret,
                    code,
                    &oauth_token_request.redirect_uri,
                )
                .await?;
                Ok(TmsResponse::builder(StatusCode::OK)
                    .entity(OAuthTokenResponse::from(token_response))
                    .build())
            } else {
                Err(BadRequest("Authorization code was not provided".to_string()).into())
            }
        }

        _ => Err(BadRequest("Invalid grant type".to_string()).into()),
    }
}

#[cfg(test)]
#[path = "create_oauth_token.test.rs"]
mod create_oauth_token_test;
