use axum::extract::{Path, State};
use axum::http::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;
use tracing::debug;

use crate::AppState;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::presentation::http::v1::well_known::requests::WellKnownClientPathParams;
use crate::presentation::http::v1::well_known::responses::OpenidConfiguration;
use crate::utils::app_error::AppError;
// more stuff we might add one day
// "response_types_supported": [
// "code",
// "token",
//     "token id_token",
//     "id_token"
//     ],
//     "id_token_signing_alg_values_supported": [
//     "RS512"
//     ],
// "scopes_supported": [
// "openid",
// "email",
// "profile"
// ],
// "token_endpoint_auth_methods_supported": [
// "client_secret_basic"
// ],
// "claims_supported": [
//     "at_hash",
//     "aud",
//     "email",
//     "exp",
//     "name",
//     "nonce",
//     "preferred_username",
//     "iat",
//     "iss",
//     "sub"
//     ],
//     "subject_types_supported" : ["public"]
// }

/// Return this TMS client's OpenID Connect discovery document.
#[utoipa::path(
    get,
    path = "/{client_id}/.well-known/openid-configuration",
    tag = "Well Known",
    params(WellKnownClientPathParams),
    responses(
        (
            status = 200,
            description = "OpenID Connect configuration returned",
            body = OpenidConfiguration
        ),
        (
            status = 500,
            description = "The OpenID Connect configuration could not be returned",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn get_openid_configuration(
    Path(params): Path<WellKnownClientPathParams>,
    State(app_state): State<AppState>,
) -> Result<TmsResponse<OpenidConfiguration>, AppError> {
    let client_id = params.client_id;
    let http_config = &app_state.config.http_config;
    let openid_configuration = OpenidConfiguration {
        issuer: http_config.base_url.clone(),
        authorization_endpoint: http_config.get_authorization_url().clone(),
        token_endpoint: http_config.get_token_url().clone(),
        revocation_endpoint: http_config.get_revocation_url().clone(),
        jwks_uri: http_config.get_jwks_url(&client_id),
    };

    debug!("Client Id:{:?}", client_id);
    Ok(TmsResponse::builder(StatusCode::OK)
        .entity(openid_configuration)
        .build())
}
