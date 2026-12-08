use axum::extract::{Path, State};
use axum::http::StatusCode;
use jwtk::PublicKeyToJwk;
use jwtk::jwk::JwkSet;
use jwtk::rsa::RsaPublicKey;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::infra::persistence::client_repository::get_client_by_id;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::presentation::http::v1::well_known::requests::WellKnownClientPathParams;
use crate::presentation::http::v1::well_known::responses::JwkSetResponse;
use crate::utils::app_error::AppError;

/// Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.
#[utoipa::path(
    get,
    path = "/{client_id}/jwks.json",
    tag = "Well Known",
    params(WellKnownClientPathParams),
    responses(
        (
            status = 200,
            description = "JSON Web Key Set returned",
            body = JwkSetResponse
        ),
        (
            status = 400,
            description = "The client identifier is not registered",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "The JSON Web Key Set could not be returned",
            body = TmsErrorResponse
        )
    )
)]
pub async fn get_jwks(
    Path(params): Path<WellKnownClientPathParams>,
    State(app_state): State<AppState>,
) -> Result<TmsResponse<JwkSet>, AppError> {
    let client_id = params.client_id;
    let mut tx = app_state.db_pool.begin().await?;
    // lookup client ot make sure it's a real client id
    let _client = get_client_by_id(&mut tx, &client_id).await?;
    let jwt_config = &app_state.config.jwt_config;
    let key = &jwt_config.key;
    tx.commit().await?;

    let public_key_string = &key.jwt_public_key;
    let rpk = RsaPublicKey::from_pem(public_key_string.as_bytes(), None)?;
    // let encoding_key = EncodingKey::from_rsa_pem(&public_key_string.as_bytes())?;
    // let jwk = Jwk::from_encoding_key(&encoding_key, RS256)?;
    // let jwks = JwkSet { keys: vec![jwk] };

    let jwk = rpk.public_key_to_jwk()?;
    let keys = vec![jwk];
    let jwks = JwkSet { keys };
    // let key = serde_json::to_string(&jwks)?;
    // let key = "stuff".to_string();
    Ok(TmsResponse::builder(StatusCode::OK).entity(jwks).build())
}
