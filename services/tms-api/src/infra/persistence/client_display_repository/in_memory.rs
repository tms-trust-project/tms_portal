use std::collections::HashMap;
use std::fs;
use std::path::Path;

use anyhow::{Context, bail};
use serde::Deserialize;
use url::Url;

use crate::obj_model::client_display::ClientDisplay;
use crate::ports::client_display::ClientDisplayRepository;

/// The clients configuration file (TMS_PORTAL_CLIENTS_CONFIG_FILE), read once at startup.
pub struct InMemoryClientDisplayRepository {
    displays: HashMap<String, ClientDisplay>,
}

impl InMemoryClientDisplayRepository {
    pub fn new(config_path: impl AsRef<Path>) -> anyhow::Result<Self> {
        let config_path = config_path.as_ref();
        let config = fs::read_to_string(config_path).with_context(|| {
            format!("Unable to read client configuration from '{}'", config_path.display())
        })?;

        Self::from_json(&config)
    }

    /// No configuration: every client is listed without a description or uri.
    pub fn empty() -> Self {
        Self { displays: HashMap::new() }
    }

    pub(crate) fn from_json(config: &str) -> anyhow::Result<Self> {
        let configuration: ClientsConfiguration =
            serde_json::from_str(config).context("Unable to deserialize client configuration")?;

        let mut displays = HashMap::new();
        for display in configuration.clients {
            // the picker puts the uri in a link, so only web urls are accepted
            if let Some(uri) = &display.uri {
                let parsed = Url::parse(uri).with_context(|| {
                    format!("Client '{}' has an invalid uri '{}'", display.client_id, uri)
                })?;
                if !matches!(parsed.scheme(), "http" | "https") {
                    bail!(
                        "Client '{}' has a uri that isn't http or https: '{}'",
                        display.client_id,
                        uri
                    );
                }
            }
            let client_id = display.client_id.clone();
            if displays.insert(client_id.clone(), display).is_some() {
                bail!("Client '{}' is configured more than once", client_id);
            }
        }
        Ok(Self { displays })
    }
}

#[async_trait::async_trait]
impl ClientDisplayRepository for InMemoryClientDisplayRepository {
    async fn get_by_client_id(&self, client_id: &str) -> anyhow::Result<Option<ClientDisplay>> {
        Ok(self.displays.get(client_id).cloned())
    }
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ClientsConfiguration {
    clients: Vec<ClientDisplay>,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn loads_clients_from_configuration() {
        let repository = InMemoryClientDisplayRepository::from_json(
            r#"{
                "clients": [
                    {
                        "client_id": "linktest",
                        "description": "The science gateway for the XYZ project.",
                        "uri": "https://linktest.example.org/"
                    },
                    { "client_id": "bare" }
                ]
            }"#,
        )
        .unwrap();

        let linktest = repository
            .get_by_client_id("linktest")
            .await
            .unwrap()
            .unwrap();
        assert_eq!(
            linktest.description.as_deref(),
            Some("The science gateway for the XYZ project.")
        );
        assert_eq!(linktest.uri.as_deref(), Some("https://linktest.example.org/"));

        let bare = repository.get_by_client_id("bare").await.unwrap().unwrap();
        assert_eq!(bare.description, None);
        assert_eq!(bare.uri, None);
    }

    #[tokio::test]
    async fn loads_the_sample_configuration() {
        let repository = InMemoryClientDisplayRepository::from_json(include_str!(
            "../../../../../../deploy/clients.sample.json"
        ))
        .unwrap();

        assert!(
            repository
                .get_by_client_id("linktest")
                .await
                .unwrap()
                .is_some()
        );
    }

    #[tokio::test]
    async fn returns_none_for_an_unconfigured_client() {
        let repository = InMemoryClientDisplayRepository::empty();

        assert_eq!(repository.get_by_client_id("missing").await.unwrap(), None);
    }

    #[test]
    fn rejects_a_uri_that_isnt_http() {
        let error = InMemoryClientDisplayRepository::from_json(
            r#"{"clients": [{"client_id": "bad", "uri": "javascript:alert(1)"}]}"#,
        )
        .err()
        .unwrap();

        assert!(error.to_string().contains("isn't http or https"));
    }

    #[test]
    fn rejects_an_invalid_uri() {
        let error = InMemoryClientDisplayRepository::from_json(
            r#"{"clients": [{"client_id": "bad", "uri": "not a url"}]}"#,
        )
        .err()
        .unwrap();

        assert!(error.to_string().contains("invalid uri"));
    }

    #[test]
    fn rejects_a_client_configured_twice() {
        let error = InMemoryClientDisplayRepository::from_json(
            r#"{"clients": [{"client_id": "twice"}, {"client_id": "twice"}]}"#,
        )
        .err()
        .unwrap();

        assert!(error.to_string().contains("configured more than once"));
    }

    #[test]
    fn rejects_unknown_fields() {
        // a typo such as "url" for "uri" fails at startup rather than hiding the client
        let result = InMemoryClientDisplayRepository::from_json(
            r#"{"clients": [{"client_id": "typo", "url": "https://example.org/"}]}"#,
        );

        assert!(result.is_err());
    }

    #[tokio::test]
    async fn loads_the_dev_deployments_empty_configuration() {
        // deploy/k8s/dev/tms-api/config-map.yml ships "clients": [] until gateways are added
        let repository = InMemoryClientDisplayRepository::from_json(r#"{"clients": []}"#).unwrap();

        assert_eq!(repository.get_by_client_id("linktest").await.unwrap(), None);
    }
}
