use axum::extract::{Path, State};
use reqwest::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;

use crate::AppState;
use crate::presentation::http::v1::resources::requests::UnlinkResourceProviderPathParams;
use crate::presentation::http::v1::resources::responses::ResourceAccountLogin;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::services::resource_service;
use crate::utils::app_error::AppError;
use crate::utils::jwt_utils::JwtValidator;

/// Remove a resource-provider account link from the authenticated TMS identity.
#[utoipa::path(
    delete,
    path = "/resources/providers/links/{resource_provider_link_id}",
    tag = "Resources",
    params(UnlinkResourceProviderPathParams),
    responses(
        (
            status = 200,
            description = "Resource-provider account unlinked",
            body = ResourceAccountLogin
        ),
        (
            status = 401,
            description = "The TMS token is missing or invalid",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "The resource-provider account could not be unlinked",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn unlink_resource_provider(
    State(app_state): State<AppState>,
    Path(params): Path<UnlinkResourceProviderPathParams>,
    JwtValidator(security_context): JwtValidator,
) -> anyhow::Result<TmsResponse<ResourceAccountLogin>, AppError> {
    let result = resource_service::unlink_resource_provider(
        &security_context,
        &app_state.db_pool,
        &params.resource_provider_link_id,
    )
    .await?;

    Ok(TmsResponse::builder(StatusCode::OK)
        .entity(result.into())
        .build())
}
