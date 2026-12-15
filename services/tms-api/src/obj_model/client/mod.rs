#[cfg(test)]
pub mod test_fixtures;

use chrono::{DateTime, Utc};

#[derive(Debug, Clone)]
pub struct Client {
    pub id: i32,
    pub client_id: String,
    pub secret: String,
    pub name: String,
    pub enabled: bool,
    pub created: DateTime<Utc>,
    pub updated: DateTime<Utc>,
    /// The resource provider (identity_providers.id) the client is registered for, if any.
    pub rp_id: Option<String>,
}
