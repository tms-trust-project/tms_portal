use utoipa_axum::router::OpenApiRouter;
use utoipa_axum::routes;

use crate::AppState;
use crate::presentation::http::v1::oauth2::handlers::{
    authorize_oauth, create_oauth_token, oauth_callback,
};

pub async fn router() -> OpenApiRouter<AppState> {
    OpenApiRouter::new()
        .routes(routes!(authorize_oauth::authorize_oauth))
        .routes(routes!(create_oauth_token::create_oauth_token))
        .routes(routes!(oauth_callback::oauth_callback))
}
