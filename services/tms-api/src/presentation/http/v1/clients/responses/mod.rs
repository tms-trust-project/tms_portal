use crate::obj_model;
use crate::services::client_service::ClientDetail as ClientDetailOutput;
use crate::services::client_service::ClientListing;
use serde::Serialize;
use utoipa::ToSchema;

#[derive(Debug, Hash, Serialize, ToSchema, Clone, PartialEq, Eq)]
pub struct Client {
    /// The client's client_id, the id the other /clients routes take.
    pub id: String,
    pub name: String,
    /// From the clients configuration file; null when it has no entry for the client.
    pub description: Option<String>,
    /// The gateway's web address, from the clients configuration file; null when it has no
    /// entry for the client.
    pub uri: Option<String>,
    /// The resource provider the client is registered for (clients.rp_id); null when it
    /// isn't registered for one.  The portal offers a client for delegation only on the
    /// card of the provider it's registered for.
    pub rp_id: Option<String>,
    pub enabled: bool,
    pub created: String,
    pub updated: String,
}

impl From<obj_model::client::Client> for Client {
    fn from(value: obj_model::client::Client) -> Self {
        Client {
            id: value.client_id,
            name: value.name,
            description: None,
            uri: None,
            rp_id: value.rp_id,
            enabled: value.enabled,
            created: value.created.to_rfc3339(),
            updated: value.updated.to_rfc3339(),
        }
    }
}

impl From<ClientListing> for Client {
    fn from(value: ClientListing) -> Self {
        let (description, uri) = match value.display {
            Some(display) => (display.description, display.uri),
            None => (None, None),
        };
        Client { description, uri, ..Client::from(value.client) }
    }
}

#[derive(Debug, Hash, Serialize, ToSchema, Clone, PartialEq, Eq)]
pub struct ClientDetails {
    pub id: String,
    pub name: String,
    pub enabled: bool,
    pub created: String,
    pub updated: String,
    pub allowed_redirects: Vec<String>,
}

impl From<ClientDetailOutput> for ClientDetails {
    fn from(value: ClientDetailOutput) -> Self {
        ClientDetails {
            id: value.client.client_id,
            name: value.client.name,
            enabled: value.client.enabled,
            created: value.client.created.to_rfc3339(),
            updated: value.client.updated.to_rfc3339(),
            allowed_redirects: value
                .allowed_redirects
                .iter()
                .map(|r| r.uri.clone())
                .collect(),
        }
    }
}

#[derive(Debug, Hash, Serialize, ToSchema, Clone, PartialEq, Eq)]
pub struct AllowedRedirect {
    pub uri: String,
    pub client_id: String,
    pub created: String,
    pub updated: String,
}

impl From<obj_model::allowed_redirect::AllowedRedirect> for AllowedRedirect {
    fn from(value: obj_model::allowed_redirect::AllowedRedirect) -> Self {
        AllowedRedirect {
            uri: value.uri,
            client_id: value.client_id,
            created: value.created.to_rfc3339(),
            updated: value.updated.to_rfc3339(),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::obj_model::client::test_fixtures::ClientBuilder;
    use crate::obj_model::client_display::ClientDisplay;

    #[test]
    fn a_listed_client_carries_its_rp_id_and_display() {
        let listing = ClientListing {
            client: ClientBuilder::new()
                .with_client_id("gateway".into())
                .with_rp_id("tacc".into())
                .build(),
            display: Some(ClientDisplay {
                client_id: "gateway".into(),
                description: Some("A gateway".into()),
                uri: Some("https://gateway.example.org/".into()),
            }),
        };

        let client = Client::from(listing);

        assert_eq!(client.id, "gateway");
        assert_eq!(client.rp_id.as_deref(), Some("tacc"));
        assert_eq!(client.uri.as_deref(), Some("https://gateway.example.org/"));
    }

    #[test]
    fn a_client_without_a_provider_has_a_null_rp_id() {
        let client = Client::from(ClientBuilder::new().build());
        assert_eq!(client.rp_id, None);
    }
}
