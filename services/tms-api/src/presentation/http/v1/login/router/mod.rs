use utoipa_axum::router::OpenApiRouter;
use utoipa_axum::routes;

use crate::AppState;
use crate::presentation::http::v1::login::handlers::{
    list_identity_providers, login, login_callback, logout, logout_idp, whoami,
};

pub async fn router() -> OpenApiRouter<AppState> {
    OpenApiRouter::new()
        .routes(routes!(login::login))
        .routes(routes!(logout::logout))
        .routes(routes!(logout_idp::logout_idp))
        .routes(routes!(whoami::whoami))
        .routes(routes!(login_callback::login_callback))
        .routes(routes!(list_identity_providers::list_identity_providers))
}
