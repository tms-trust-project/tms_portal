use anyhow::Context;
use chrono::{DateTime, Duration, Utc};
use log::trace;
use serde::Deserialize;
use std::borrow::Cow;
use url::Url;

use crate::obj_model::key::Key;

#[derive(Debug, Clone, Deserialize)]
pub struct StateKey {
    #[allow(dead_code)]
    pub kid: String,
    pub key: Key,
}

#[derive(Debug, Clone, Deserialize)]
pub struct JwtConfig {
    pub default_expiration_minutes: u64,
    pub signing_key_kid: String,
    pub key: Key,
}

impl Default for JwtConfig {
    fn default() -> Self {
        Self {
            default_expiration_minutes: 60,
            signing_key_kid: Default::default(),
            key: Default::default(),
        }
    }
}

#[derive(Debug, Clone, Deserialize)]
pub struct OAuthConfig {
    pub login_oauth_provider: String,
}
#[derive(Debug, Clone, Deserialize)]
pub struct RuntimeConfig {
    pub config_directory: String,
    pub logging_config_file_name: String,
    // The portal's own url, from the REDIRECT_URI env var (set per deployment, so one image
    // works everywhere): where a portal login goes back to when /login isn't given a
    // redirect_uri.  Never read from the configuration table.
    #[serde(skip)]
    pub login_redirect_uri: Option<String>,
    // TODO:  put db host and db port in here?
}

impl Default for RuntimeConfig {
    fn default() -> Self {
        Self {
            config_directory: "services/resources/config".into(),
            logging_config_file_name: "log4rs.yml".into(),
            login_redirect_uri: None,
        }
    }
}

#[derive(Debug, Clone, Deserialize)]
pub struct DelegationPolicyConfig {
    pub delegation_expiration: String,
    pub delegation_max_mins_since_login: i64,
}
impl DelegationPolicyConfig {
    pub fn get_delegation_expiration(&self) -> anyhow::Result<DateTime<Utc>> {
        match DateTime::parse_from_rfc3339(&self.delegation_expiration) {
            Ok(date_time) => Ok(date_time.with_timezone(&Utc)),
            Err(error) => {
                Err(anyhow::anyhow!(error)).context("Parsing delegation expiration time string")
            }
        }
    }
}
impl Default for DelegationPolicyConfig {
    fn default() -> Self {
        let expiration_date_time = Utc::now() + Duration::days(30);
        DelegationPolicyConfig {
            delegation_expiration: expiration_date_time.to_rfc3339(),
            delegation_max_mins_since_login: Duration::days(1).num_minutes(),
        }
    }
}
#[derive(Debug, Clone, Deserialize)]
pub struct HttpConfig {
    pub base_url: String,
    pub identity_provider_callback_endpoint: String,
    pub resource_provider_callback_endpoint: String,
    pub oauth_provider_callback_endpoint: String,
    pub token_endpoint: String,
    pub authorization_endpoint: String,
    pub revocation_endpoint: String,
    pub jwks_endpoint: String,
}

impl Default for HttpConfig {
    fn default() -> Self {
        Self {
            base_url: Default::default(),
            identity_provider_callback_endpoint: "login/callback".into(),
            resource_provider_callback_endpoint: "resources/providers/callback".into(),
            oauth_provider_callback_endpoint: "oauth2/callback".into(),
            token_endpoint: "oauth2/tokens".into(),
            authorization_endpoint: "oauth2/authorize".into(),
            revocation_endpoint: "oauth2/token/revoke".into(),
            jwks_endpoint: "jwks.json".into(),
        }
    }
}

impl HttpConfig {
    pub fn get_identity_provider_callback_url(&self) -> String {
        self.make_tms_url(&self.base_url, &self.identity_provider_callback_endpoint)
    }
    pub fn get_resource_provider_callback_url(&self) -> String {
        self.make_tms_url(&self.base_url, &self.resource_provider_callback_endpoint)
    }
    pub fn get_oauth_provider_callback_url(&self) -> String {
        self.make_tms_url(&self.base_url, &self.oauth_provider_callback_endpoint)
    }
    pub fn get_token_url(&self) -> String {
        self.make_tms_url(&self.base_url, &self.token_endpoint)
    }
    pub fn get_authorization_url(&self) -> String {
        self.make_tms_url(&self.base_url, &self.authorization_endpoint)
    }
    pub fn get_revocation_url(&self) -> String {
        self.make_tms_url(&self.base_url, &self.revocation_endpoint)
    }
    // The jwks route is per client (/{client_id}/jwks.json), so jwks_endpoint is the path under
    // the client.  The client id is pushed as one path segment, which percent-encodes it.
    pub fn get_jwks_url(&self, client_id: &str) -> String {
        let Ok(mut url) = Url::parse(&self.make_tms_url(&self.base_url, "/")) else {
            return String::default();
        };
        if let Ok(mut segments) = url.path_segments_mut() {
            segments.pop_if_empty().push(client_id).extend(
                self.jwks_endpoint
                    .trim()
                    .split('/')
                    .filter(|segment| !segment.is_empty()),
            );
        }
        url.to_string()
    }
    // whether the portal is served over https, so its cookies can be Secure (a browser
    // drops a Secure cookie set over plain http, except on localhost)
    pub fn uses_https(&self) -> bool {
        self.base_url
            .trim()
            .to_ascii_lowercase()
            .starts_with("https://")
    }

    pub fn make_tms_url(&self, base_url: &str, relative_path: &str) -> String {
        // trim and ensure string ends with a "/"
        let base_url_string = base_url.trim_end_matches("/");

        // trim and ensure string doesnt start with a "/"
        let mut relative_path_string = Cow::from(relative_path.trim());
        if !relative_path_string.starts_with("/") {
            relative_path_string = Cow::from(format!("/{}", relative_path_string))
        };

        trace!("Base Url String: {0}", base_url_string);
        trace!("Relative Path String: {0}", relative_path_string);
        if let Ok(base_url) = Url::parse(base_url_string) {
            trace!("Base Url: {0}", base_url);
            if let Ok(full_url) = base_url.join(relative_path_string.as_ref()) {
                trace!("Full Url: {0}", full_url);
                return full_url.to_string();
            };
        };
        String::default()
    }
}

#[cfg(test)]
mod tests {
    use super::HttpConfig;

    fn config(base_url: &str) -> HttpConfig {
        HttpConfig { base_url: base_url.into(), ..Default::default() }
    }

    #[test]
    fn default_endpoints_match_the_oauth2_routes() {
        let config = config("http://localhost:8080");
        assert_eq!(config.get_authorization_url(), "http://localhost:8080/oauth2/authorize");
        assert_eq!(config.get_token_url(), "http://localhost:8080/oauth2/tokens");
    }

    #[test]
    fn jwks_url_is_under_the_client() {
        assert_eq!(
            config("http://localhost:8080").get_jwks_url("tms"),
            "http://localhost:8080/tms/jwks.json"
        );
        assert_eq!(
            config("http://localhost:8080/").get_jwks_url("tms"),
            "http://localhost:8080/tms/jwks.json"
        );
    }

    #[test]
    fn jwks_url_encodes_the_client_id() {
        assert_eq!(
            config("http://localhost:8080").get_jwks_url("a/b?c"),
            "http://localhost:8080/a%2Fb%3Fc/jwks.json"
        );
    }

    #[test]
    fn jwks_url_is_empty_for_an_invalid_base_url() {
        assert_eq!(config("not a url").get_jwks_url("tms"), "");
    }
}
