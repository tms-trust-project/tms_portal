use crate::infra::persistence::identity_provider_repository::identity_provider_dao::{
    get_resource_provider_by_id, list_resource_providers,
};
use crate::infra::persistence::resource_provider_login_repository::resource_provider_logins_dao::{
    db_add_or_update_resource_account_login, db_delete_resource_provider_link,
    db_get_resource_provider_links_for_identity,
};
use crate::obj_model::identity_provider::ResourceProvider;
use crate::obj_model::resource::{ResourceAccountLink, ResourceProviderLogin};
use crate::utils::app_error::AppError;
use crate::utils::jwt_utils::SecurityContext;
use crate::utils::oauth2_authorization_code_utils::{OAuth2State, get_token_for_provider};
use crate::utils::redirect_utils::check_allowed_redirects;
use crate::utils::state_utils::encode_state;
use crate::{
    infra::persistence::resource_provider_login_repository::resource_provider_logins_dao::db_add_or_update_resources_with_username,
    obj_model::resource::ResourceForUser, utils::configuration::Configuration,
};
use anyhow::{Context, Result};
use base64::Engine;
use base64::prelude::BASE64_STANDARD;
use chrono::Utc;
use jsonwebtoken::signature::rand_core::{OsRng, RngCore};
use log::warn;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use sqlx::PgPool;
use std::collections::HashSet;
use std::time::SystemTime;
use tms_lib::utils::jwt_decoder::JwtDecoderBuilder;
use tms_lib::utils::oauth_utils::generate_nonce;
use tms_lib::utils::service_error::ServiceError::{BadRequest, Internal};
use url::Url;
use utoipa::ToSchema;

#[derive(Debug, Serialize, Deserialize, ToSchema)]
pub struct AccessToken {
    pub access_token: String,
    pub expires_at: String,
    pub expires_in: i64,
    pub id_token: String,
    pub jti: String,
}
#[derive(Debug, Serialize, Deserialize)]
pub struct RefreshToken {
    pub refresh_token: String,
    pub expires_at: String,
    pub expires_in: u64,
    pub jti: String,
}
#[derive(Debug, Serialize, Deserialize)]
pub struct ResourceProviderTokenResponse {
    pub access_token: AccessToken,
    pub refresh_token: RefreshToken,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ResourceProviderAuthorizationCodeResponse {
    pub message: String,
    pub result: ResourceProviderTokenResponse,
    pub status: String,
    pub version: String,
}

pub struct ResourceProviderAuthorizeInfo {
    pub encoded_state: String,
    pub identity_redirect_url: Url,
}

// TODO Refactor these methods into an application service
pub struct ResourceService {}

pub async fn get_resource_providers(
    security_context: &SecurityContext,
    db_pool: &PgPool,
    linked_only: &bool,
) -> Result<HashSet<ResourceProvider>> {
    let mut tx = db_pool.begin().await?;
    let rps = list_resource_providers(&mut tx, &security_context.tms_identity, linked_only).await?;
    tx.commit().await?;

    let mut resource_provider_result = HashSet::new();
    rps.iter().for_each(|rp| {
        resource_provider_result.insert(rp.clone());
    });
    Ok(resource_provider_result)
}
pub async fn unlink_resource_provider(
    security_context: &SecurityContext,
    db_pool: &PgPool,
    resource_provider_link_id: &i64,
) -> Result<ResourceProviderLogin> {
    let mut tx = db_pool.begin().await?;
    let rps = db_delete_resource_provider_link(
        &mut tx,
        &security_context.tms_identity,
        resource_provider_link_id,
    )
    .await?;
    tx.commit().await?;

    Ok(rps)
}
pub async fn get_linked_resource_providers(
    security_context: &SecurityContext,
    db_pool: &PgPool,
) -> Result<HashSet<ResourceAccountLink>> {
    let mut tx = db_pool.begin().await?;
    let links =
        db_get_resource_provider_links_for_identity(&mut tx, &security_context.tms_identity)
            .await?;
    tx.commit().await?;

    let mut resource_provider_result = HashSet::new();
    links.iter().for_each(|rp| {
        resource_provider_result.insert(rp.clone());
    });
    Ok(resource_provider_result)
}
pub async fn get_authenticate_redirect_info(
    configuration: &Configuration,
    tms_identity: &str,
    db_pool: &PgPool,
    client_id: &str,
    provider_id: &str,
    redirect_url: &str,
    client_state: &Option<String>,
) -> Result<ResourceProviderAuthorizeInfo, AppError> {
    let mut tx = db_pool.begin().await?;
    let rp = get_resource_provider_by_id(&mut tx, provider_id)
        .await
        .with_context(|| format!("Unable to find requested resource provider {0}", provider_id))?;

    // Check the allowed redirect, but ignore query params
    check_allowed_redirects(&mut tx, client_id, redirect_url)
        .await
        .with_context(|| "Invalid redirect url for resource provider")?;
    tx.commit().await?;

    let mut url = Url::parse(redirect_url)?;
    if let Some(client_state) = client_state {
        let mut query_pairs = url.query_pairs_mut();
        query_pairs.append_pair("state", client_state);
    }

    let oauth_state = OAuth2State {
        tms_identity: tms_identity.to_owned(),
        client_id: client_id.to_owned(),
        idp_id: rp.id,
        redirect_uri: url.to_string(),
        exp: SystemTime::now()
            .duration_since(SystemTime::UNIX_EPOCH)?
            .as_secs()
            + 300,
        nonce: generate_nonce(),
        client_state: client_state.clone(),
        institution_id: None,
        login_started: SystemTime::now()
            .duration_since(SystemTime::UNIX_EPOCH)?
            .as_secs(),
    };

    let encoded_state = match encode_state(&configuration.state_key, oauth_state).await {
        Ok(state_string) => state_string,
        Err(error) => return Err(Internal(error.to_string()).into()),
    };

    let http_config = &configuration.http_config;
    let mut nonce = [0u8; 12];
    OsRng.fill_bytes(&mut nonce);
    let nonce_slice = BASE64_STANDARD.encode(nonce);
    let redirect_uri = &http_config.get_resource_provider_callback_url();
    let mut query_params = vec![
        ("response_type", "code"),
        ("client_id", &rp.client_id),
        ("redirect_uri", redirect_uri),
        ("state", &encoded_state),
        ("nonce", &nonce_slice),
        ("access_type", "offline"),
    ];

    if let Some(scope) = &rp.scope {
        query_params.push(("scope", scope.as_str()))
    }

    let identity_redirect_url = Url::parse_with_params(&rp.identity_redirect_url, query_params)?;

    Ok(ResourceProviderAuthorizeInfo { encoded_state, identity_redirect_url })
}

pub async fn get_resource_provider_token(
    configuration: &Configuration,
    db_pool: &PgPool,
    provider_id: &str,
    tms_identity: &str,
    code: &String,
) -> Result<(), AppError> {
    let mut tx = db_pool.begin().await?;
    let rp = get_resource_provider_by_id(&mut tx, provider_id).await?;
    let http_config = &configuration.http_config;
    tx.commit().await?;

    let reponse: ResourceProviderAuthorizationCodeResponse =
        get_token_for_provider(&rp, &http_config.get_resource_provider_callback_url(), code)
            .await?;

    let access_token = reponse.result.access_token;
    let refresh_token = reponse.result.refresh_token;

    // TODO: check the aud once it's confirmed what Tapis puts in it (probably the client
    // id).  Until JwtDecoderBuilder's audience check was fixed it was never checked here.
    let decoded_token: Value = JwtDecoderBuilder::builder()
        .jwks_url(&rp.oauth2_jwks_url)
        .validate_aud(false)
        .decode(&access_token.id_token)
        .await?;

    let subject = match decoded_token.get("sub") {
        Some(subject) => match subject.as_str() {
            Some(subject) => subject,
            None => {
                return Err(
                    BadRequest("Unable to retreive subject from access token".to_string()).into()
                );
            }
        },

        _ => {
            return Err(
                BadRequest("Unable to retreive subject from access token".to_string()).into()
            );
        }
    };

    let mut tx = db_pool.begin().await?;

    let tms_identity = tms_identity.to_string();
    let resource_provider_account = subject;
    let resource_provider_id = rp.id;
    let last_login = Utc::now();

    let rp_login = db_add_or_update_resource_account_login(
        &mut tx,
        tms_identity,
        resource_provider_account.to_string(),
        resource_provider_id.clone(),
        last_login,
        access_token.access_token.clone(),
        refresh_token.refresh_token,
    )
    .await?;

    // the link is saved first: the resources are extra information, so a resources
    // endpoint that's down or rejects the token mustn't lose the link
    tx.commit().await?;

    let Some(resources_url) = rp.resources_services_url.filter(|url| !url.trim().is_empty())
    else {
        warn!("Provider {} doesn't have a resources endpoint", rp.name);
        return Ok(());
    };
    if let Err(error) = store_resources(
        db_pool,
        &resources_url,
        &access_token.access_token,
        resource_provider_id,
        rp_login.id,
    )
    .await
    {
        warn!(
            "Linked {} account {} but couldn't get its resources from {}: {:#}",
            rp.name, resource_provider_account, resources_url, error
        );
    }

    Ok(())
}

async fn store_resources(
    db_pool: &PgPool,
    resources_url: &str,
    access_token: &str,
    resource_provider_id: String,
    resource_provider_login_id: i32,
) -> anyhow::Result<()> {
    let resources = get_resources(resources_url, access_token).await?;
    let mut tx = db_pool.begin().await?;
    db_add_or_update_resources_with_username(
        &mut tx,
        resources,
        resource_provider_id,
        resource_provider_login_id,
    )
    .await?;
    tx.commit().await?;
    Ok(())
}

#[derive(Serialize, Deserialize, Debug)]
struct ResourcesWithUsers {
    data: Vec<ResourceForUser>,
}

async fn get_resources(url: &str, token: &str) -> anyhow::Result<Vec<ResourceForUser>> {
    let client = reqwest::Client::new();
    let resp: ResourcesWithUsers = client
        .get(url)
        .bearer_auth(token)
        .send()
        .await?
        .json()
        .await?;
    Ok(resp.data)
}

// #[cfg(test)]
// mod tests {
//     use crate::services::resource_service::get_resources;

//     #[tokio::test]
//     async fn test_get_resources() -> anyhow::Result<()> {
//         let resp = get_resources("http://localhost:9000/resources", "<token>").await?;
//         dbg!(resp);
//         Ok(())
//     }
// }
