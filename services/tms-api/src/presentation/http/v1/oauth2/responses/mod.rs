use serde::Serialize;
use utoipa::ToSchema;

use crate::services::oauth2_service::TokenResponse;
use crate::services::resource_service::AccessToken;

#[derive(Debug, Serialize, ToSchema)]
pub struct OAuthTokenResponse {
    pub access_token: AccessToken,
}

impl From<TokenResponse> for OAuthTokenResponse {
    fn from(value: TokenResponse) -> Self {
        let access_token = AccessToken {
            access_token: value.access_token,
            expires_in: value.expires_in,
            expires_at: value.expires_at,
            id_token: value.id_token,
            jti: value.jti,
        };

        OAuthTokenResponse { access_token }
    }
}
