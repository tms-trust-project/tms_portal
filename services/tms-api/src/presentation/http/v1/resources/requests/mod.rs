use serde::Deserialize;
use utoipa::IntoParams;

#[derive(Debug, Deserialize, Clone, IntoParams)]
#[into_params(parameter_in = Query)]
pub struct ResourceProviderAuthorizeRequest {
    pub provider_id: String,
    pub redirect_url: String,
    pub state: Option<String>,
}

#[derive(Debug, Deserialize, IntoParams)]
#[into_params(parameter_in = Query)]
pub struct ListResourceProviderRequestParams {
    pub linked_only: Option<bool>,
}

#[derive(Debug, Deserialize, IntoParams)]
#[into_params(parameter_in = Query)]
pub struct ResourceProviderCallbackRequest {
    pub code: String,
    pub state: String,
}

#[derive(Debug, Deserialize, IntoParams)]
#[into_params(parameter_in = Path)]
pub struct GetResourcePathParams {
    pub provider_id: String,
    pub provider_account_id: String,
}

#[derive(Debug, Deserialize, IntoParams)]
#[into_params(parameter_in = Path)]
pub struct UnlinkResourceProviderPathParams {
    pub resource_provider_link_id: i64,
}
