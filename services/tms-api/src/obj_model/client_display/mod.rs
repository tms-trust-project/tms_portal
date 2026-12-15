use serde::Deserialize;

/// A client's gateway uri from the clients config file, keyed by client_id.
#[derive(Debug, Clone, PartialEq, Eq, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ClientDisplay {
    pub client_id: String,
    #[serde(default)]
    pub uri: Option<String>,
}
