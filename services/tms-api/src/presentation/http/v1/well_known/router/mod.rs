use utoipa_axum::router::OpenApiRouter;
use utoipa_axum::routes;

use crate::AppState;
use crate::presentation::http::v1::well_known::handlers::{get_jwks, get_openid_configuration};

pub async fn router() -> OpenApiRouter<AppState> {
    OpenApiRouter::new()
        .routes(routes!(get_openid_configuration::get_openid_configuration))
        .routes(routes!(get_jwks::get_jwks))
}
