use std::collections::HashSet;

use axum::extract::State;
use reqwest::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::presentation::http::v1::resources::responses::ResourceAccountLink;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::services::resource_service::get_linked_resource_providers;
use crate::utils::app_error::AppError;
use crate::utils::jwt_utils::JwtValidator;

/// List resource-provider accounts linked to the authenticated TMS identity.
#[utoipa::path(
    get,
    path = "/resources/providers/links",
    tag = "Resources",
    responses(
        (
            status = 200,
            description = "Linked resource-provider accounts listed",
            body = HashSet<ResourceAccountLink>
        ),
        (
            status = 401,
            description = "The TMS token is missing or invalid",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "The linked accounts could not be listed",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn list_linked_resource_providers(
    State(app_state): State<AppState>,
    JwtValidator(security_context): JwtValidator,
) -> anyhow::Result<TmsResponse<HashSet<ResourceAccountLink>>, AppError> {
    let result = get_linked_resource_providers(&security_context, &app_state.db_pool).await?;
    let response = result.iter().map(ResourceAccountLink::from).collect();
    Ok(TmsResponse::builder(StatusCode::OK)
        .entity(response)
        .build())
}
