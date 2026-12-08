use std::collections::HashMap;

use axum::extract::{Query, State};
use axum_extra::extract::CookieJar;
use axum_extra::extract::cookie::Cookie;
use http::StatusCode;
use http::header::LOCATION;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::presentation::http::v1::oauth2::requests::{OAuthAuthorizeRequest, ResponseType};
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::services::oauth2_service::{AuthorizeCodeRequest, AuthorizeOutcome, authorize_code};
use crate::utils::app_error::AppError;
use crate::utils::oauth2_authorization_code_utils::{ROOT_COOKIE_PATH, STATE_COOKIE_NAME};

/// Start an OAuth 2.0 authorization-code flow for a registered TMS client.
#[utoipa::path(
    get,
    path = "/oauth2/authorize",
    tag = "OAuth",
    params(OAuthAuthorizeRequest),
    responses(
        (
            status = 303,
            description = "Redirect to the hosted institution picker or back to the client"
        ),
        (
            status = 307,
            description = "Redirect to the configured login identity provider"
        ),
        (
            status = 400,
            description = "Invalid authorization request or redirect URI",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "The authorization request could not be processed",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn authorize_oauth(
    State(app_state): State<AppState>,
    jar: CookieJar,
    query_params: Query<OAuthAuthorizeRequest>,
) -> anyhow::Result<(CookieJar, TmsResponse<()>), AppError> {
    // Match exporession for response type to determine what kind of response is expected
    match query_params.response_type {
        // code - oauth authorization code flow
        ResponseType::Code => {
            let request = AuthorizeCodeRequest {
                client_id: &query_params.client_id,
                redirect_uri: &query_params.redirect_uri,
                state: &query_params.state,
                scope: &query_params.scope,
                institution: &query_params.institution,
            };
            let outcome = authorize_code(
                &app_state.config,
                &app_state.db_pool,
                &app_state.institution_service,
                &request,
            )
            .await?;

            match outcome {
                AuthorizeOutcome::Login { location, encoded_state } => {
                    let updated_jar = jar.add(
                        Cookie::build((STATE_COOKIE_NAME, encoded_state))
                            .path(ROOT_COOKIE_PATH)
                            .http_only(true)
                            .secure(app_state.config.http_config.uses_https()),
                    );
                    let headers = HashMap::from([(LOCATION.to_string(), location)]);
                    Ok((
                        updated_jar,
                        TmsResponse::builder(StatusCode::TEMPORARY_REDIRECT)
                            .headers(headers)
                            .build(),
                    ))
                }
                AuthorizeOutcome::Redirect { location } => {
                    let headers = HashMap::from([(LOCATION.to_string(), location)]);
                    Ok((
                        jar,
                        TmsResponse::builder(StatusCode::SEE_OTHER)
                            .headers(headers)
                            .build(),
                    ))
                }
            }
        } // TODO:  at some point we probably need to handle refresh tokens
    }
}

#[cfg(test)]
#[path = "authorize_oauth.test.rs"]
mod authorize_oauth_test;
