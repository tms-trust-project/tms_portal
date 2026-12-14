use serde::Deserialize;

/// How the portal's client picker shows a client (a science gateway): a description and the
/// gateway's uri, where the picker sends the user back to.  The clients table has no columns
/// for these, so they come from the clients configuration file
/// (TMS_PORTAL_CLIENTS_CONFIG_FILE), keyed by the client's client_id.
#[derive(Debug, Clone, PartialEq, Eq, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ClientDisplay {
    pub client_id: String,
    #[serde(default)]
    pub description: Option<String>,
    #[serde(default)]
    pub uri: Option<String>,
}
