pub mod config;
pub mod constants;
pub mod infra;
pub mod obj_model;
pub mod ports;
pub mod presentation;
pub mod services;
pub mod utils;

use axum::extract::FromRef;
use services::client_service::ClientService;
use services::institution_service::InstitutionService;
use services::login_service::LoginService;
use sqlx::PgPool;
use url::Url;

use crate::services::delegation_service::DelegationService;
use crate::utils::configuration::Configuration;

#[derive(Clone)]
pub struct AppState {
    pub db_pool: PgPool,
    pub config: Configuration,
    pub client_service: ClientService,
    pub delegation_service: DelegationService,
    pub institution_service: InstitutionService,
    pub login_service: LoginService,
}

impl FromRef<AppState> for DelegationService {
    fn from_ref(app_state: &AppState) -> Self {
        app_state.delegation_service.clone()
    }
}

/*
The portal's own url from the REDIRECT_URI env var, where a portal login goes back to when
/login isn't given a redirect_uri (an image built without REDIRECT_URI never sends one).
Unset or blank is None.  A value that isn't an absolute http(s) url stops the server, rather
than turning every login away.
 */
pub fn login_redirect_uri_from_env() -> anyhow::Result<Option<String>> {
    parse_login_redirect_uri(std::env::var("REDIRECT_URI").ok())
}

// Kept as given: the allowed redirects are compared as exact strings, and reformatting it
// (e.g. adding a trailing slash) would stop it matching.
fn parse_login_redirect_uri(value: Option<String>) -> anyhow::Result<Option<String>> {
    let Some(value) = value.map(|value| value.trim().to_owned()) else {
        return Ok(None);
    };
    if value.is_empty() {
        return Ok(None);
    }
    match Url::parse(&value) {
        Ok(url) if matches!(url.scheme(), "http" | "https") && url.has_host() => Ok(Some(value)),
        _ => Err(anyhow::anyhow!(
            "REDIRECT_URI must be an absolute http(s) url (one of the tms client's allowed \
             redirects), e.g. http://localhost:8080/, not \"{value}\""
        )),
    }
}


#[cfg(test)]
#[path = "lib.test.rs"]
mod lib_test;
