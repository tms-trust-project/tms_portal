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
