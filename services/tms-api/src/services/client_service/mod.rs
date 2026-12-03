use std::sync::Arc;

use crate::obj_model::allowed_redirect::AllowedRedirect;
use crate::obj_model::client::Client;
use crate::obj_model::client_display::ClientDisplay;
use crate::ports::allowed_redirect::AllowedRedirectRepository;
use crate::ports::client::ClientRepository;
use crate::ports::client_display::ClientDisplayRepository;

#[derive(Clone)]
pub struct ClientService {
    client_repo: Arc<dyn ClientRepository>,
    allowed_redirect_repo: Arc<dyn AllowedRedirectRepository>,
    client_display_repo: Arc<dyn ClientDisplayRepository>,
}

impl ClientService {
    pub fn new(
        client_repo: Arc<dyn ClientRepository>,
        allowed_redirect_repo: Arc<dyn AllowedRedirectRepository>,
        client_display_repo: Arc<dyn ClientDisplayRepository>,
    ) -> Self {
        Self { client_repo, allowed_redirect_repo, client_display_repo }
    }

    /// Every client, each with its display settings from the clients configuration file
    /// (None when the file has no entry for it).
    pub async fn list_clients(&self) -> anyhow::Result<Vec<ClientListing>> {
        let clients = self.client_repo.list().await?;
        let mut listings = Vec::with_capacity(clients.len());
        for client in clients {
            let display = self
                .client_display_repo
                .get_by_client_id(&client.client_id)
                .await?;
            listings.push(ClientListing { client, display });
        }
        Ok(listings)
    }

    pub async fn find_client_by_id(&self, client_id: &str) -> anyhow::Result<ClientDetail> {
        let client = self.client_repo.get_by_id(client_id).await?;

        let redirects = self
            .allowed_redirect_repo
            .list_by_client_id(&client.client_id)
            .await?;

        Ok(ClientDetail { client, allowed_redirects: redirects })
    }

    pub async fn list_allowed_redirects_for_client(
        &self,
        client_id: &str,
    ) -> anyhow::Result<Vec<AllowedRedirect>> {
        Ok(self
            .allowed_redirect_repo
            .list_by_client_id(&client_id)
            .await?)
    }
}

pub struct ClientListing {
    pub client: Client,
    pub display: Option<ClientDisplay>,
}

pub struct ClientDetail {
    pub client: Client,
    pub allowed_redirects: Vec<AllowedRedirect>,
}

#[cfg(test)]
#[path = "client_service.test.rs"]
mod client_service_test;
