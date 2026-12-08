use std::collections::HashSet;

use axum::extract::{Path, State};
use reqwest::StatusCode;
use tms_lib::http::requests::TmsErrorResponse;
use uuid::Uuid;

use crate::AppState;
use crate::presentation::http::v1::resources::requests::GetResourcePathParams;
use crate::presentation::http::v1::resources::responses::Resource;
use crate::presentation::http::v1::utils::tms_response::TmsResponse;
use crate::utils::app_error::AppError;
use crate::utils::jwt_utils::JwtValidator;

/// List resources for an account at a resource provider.
#[utoipa::path(
    get,
    path = "/resources/{provider_id}/{provider_account_id}",
    tag = "Resources",
    params(GetResourcePathParams),
    responses(
        (
            status = 200,
            description = "Resources listed",
            body = HashSet<Resource>
        ),
        (
            status = 401,
            description = "The TMS token is missing or invalid",
            body = TmsErrorResponse
        ),
        (
            status = 500,
            description = "The resources could not be listed",
            body = TmsErrorResponse
        )
    )
)]
#[axum::debug_handler]
pub async fn get_resource(
    State(_app_state): State<AppState>,
    Path(params): Path<GetResourcePathParams>,
    JwtValidator(_security_context): JwtValidator,
) -> anyhow::Result<TmsResponse<HashSet<Resource>>, AppError> {
    let provider_id = params.provider_id;
    let provider_account_id = params.provider_account_id;
    // Check that token is valid by getting claims
    let r1 = Resource {
        id: Uuid::new_v4().to_string(),
        name: String::from("Stampede"),
        description: String::from("Stampede at TACC"),
        provider_id: provider_id.clone(),
        provider_account_id: provider_account_id.clone(),
        provider_name: String::from("TACC Resource Provider"),
    };

    let r2 = Resource {
        id: Uuid::new_v4().to_string(),
        name: String::from("Vista"),
        description: String::from("Vista at TACC"),
        provider_id: provider_id.clone(),
        provider_account_id: provider_account_id.clone(),
        provider_name: String::from("TACC Resource Provider"),
    };

    let r3 = Resource {
        id: Uuid::new_v4().to_string(),
        name: String::from("Frontera"),
        description: String::from("Frontera at TACC"),
        provider_id: provider_id.clone(),
        provider_account_id: provider_account_id.clone(),
        provider_name: String::from("TACC Resource Provider"),
    };

    let result = HashSet::from([r1, r2, r3]);
    Ok(TmsResponse::builder(StatusCode::OK).entity(result).build())
}
