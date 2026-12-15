use crate::obj_model::client_display::ClientDisplay;

#[async_trait::async_trait]
pub trait ClientDisplayRepository: Send + Sync {
    async fn get_by_client_id(&self, client_id: &str) -> anyhow::Result<Option<ClientDisplay>>;
}
