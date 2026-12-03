use crate::obj_model::client_display::ClientDisplay;

#[async_trait::async_trait]
pub trait ClientDisplayRepository: Send + Sync {
    /// The display settings for a client, or None when the configuration has none for it.
    async fn get_by_client_id(&self, client_id: &str) -> anyhow::Result<Option<ClientDisplay>>;
}
