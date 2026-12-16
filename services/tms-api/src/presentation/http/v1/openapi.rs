use utoipa::OpenApi;

use super::clients::handlers::{
    get_client_by_id::__path_get_client_by_id,
    list_allowed_redirects_for_client::__path_list_allowed_redirects_for_client,
    list_clients::__path_list_clients,
};
use super::delegations::handlers::{
    add_delegation::__path_add_delegation, delete_delegation::__path_delete_delegation,
    list_delegations::__path_list_delegations,
    list_delegations_by_client_id::__path_list_delegations_by_client_id,
};
use super::institutions::handlers::{
    get_institution_by_id::__path_get_institution_by_id,
    list_institutions::__path_list_institutions,
};
use super::login::handlers::{
    list_identity_providers::__path_list_identity_providers, login::__path_login,
    login_callback::__path_login_callback, logout::__path_logout, logout_idp::__path_logout_idp,
    whoami::__path_whoami,
};
use super::oauth2::handlers::{
    authorize_oauth::__path_authorize_oauth, create_oauth_token::__path_create_oauth_token,
    oauth_callback::__path_oauth_callback,
};
use super::resources::handlers::{
    authorize_resource_provider::__path_authorize_resource_provider,
    get_resource::__path_get_resource,
    list_linked_resource_providers::__path_list_linked_resource_providers,
    list_resource_providers::__path_list_resource_providers,
    resource_provider_callback::__path_resource_provider_callback,
    unlink_resource_provider::__path_unlink_resource_provider,
};
use super::well_known::handlers::{
    get_jwks::__path_get_jwks, get_openid_configuration::__path_get_openid_configuration,
};

#[derive(OpenApi)]
#[openapi(
    servers(
        (url = "http://localhost:8080", description = "Local TMS API HTTP server"),
        (url = "https://tms-portal-dev.savanna.tacc.cloud", description = "TMS API HTTP server in dev"),
        (url = "https://tms-portal-staging.savanna.tacc.cloud", description = "TMS API HTTP server in staging"),
        (url = "https://tms-portal.savanna.tacc.cloud", description = "TMS API HTTP server"),
    ),
    paths(
        add_delegation,
        list_delegations,
        list_delegations_by_client_id,
        delete_delegation,
        get_client_by_id,
        list_clients,
        list_allowed_redirects_for_client,
        get_institution_by_id,
        list_institutions,
        login,
        login_callback,
        logout,
        logout_idp,
        whoami,
        list_identity_providers,
        authorize_oauth,
        create_oauth_token,
        oauth_callback,
        authorize_resource_provider,
        get_resource,
        list_linked_resource_providers,
        list_resource_providers,
        resource_provider_callback,
        unlink_resource_provider,
        get_jwks,
        get_openid_configuration
    ),
    components(schemas()),
    info(title = "TMS API", version="1.0.0")
)]
pub struct ApiDoc;
