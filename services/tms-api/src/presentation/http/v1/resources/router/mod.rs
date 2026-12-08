use utoipa_axum::router::OpenApiRouter;
use utoipa_axum::routes;

use crate::AppState;
use crate::presentation::http::v1::resources::handlers::{
    authorize_resource_provider, get_resource, list_linked_resource_providers,
    list_resource_providers, resource_provider_callback, unlink_resource_provider,
};

pub async fn router() -> OpenApiRouter<AppState> {
    OpenApiRouter::new()
        .routes(routes!(list_resource_providers::list_resource_providers))
        .routes(routes!(get_resource::get_resource))
        .routes(routes!(unlink_resource_provider::unlink_resource_provider))
        .routes(routes!(list_linked_resource_providers::list_linked_resource_providers))
        .routes(routes!(authorize_resource_provider::authorize_resource_provider))
        .routes(routes!(resource_provider_callback::resource_provider_callback))
}
