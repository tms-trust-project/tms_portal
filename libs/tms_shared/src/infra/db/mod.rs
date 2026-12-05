use sqlx::PgPool;
use sqlx::postgres::PgPoolOptions;

pub async fn init_db() -> anyhow::Result<PgPool> {
    Ok(PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url()?)
        .await
        .expect("Connected to db"))
}

pub fn database_url() -> anyhow::Result<String> {
    let database_host = std::env::var("TMS_PORTAL_DB_HOST")
        .map_err(|_| anyhow::anyhow!("TMS_PORTAL_DB_HOST must be set"))?;
    let database_port = std::env::var("TMS_PORTAL_DB_PORT").unwrap_or(String::from("5432"));
    let database_name = std::env::var("TMS_PORTAL_DB_NAME").unwrap_or(String::from("tms_db"));
    let database_user = std::env::var("TMS_PORTAL_DB_USER").unwrap_or(String::from("tms"));
    let database_password =
        std::env::var("TMS_PORTAL_DB_PASSWORD").expect("TMS_PORTAL_DB_PASSWORD must be set");

    build_database_url(
        &database_user,
        &database_password,
        &database_host,
        &database_port,
        &database_name,
    )
}

/*
The Postgres connection url.  It holds the password, so an error about it shows the url
with the password masked (it ends up in the startup output and the logs).
 */
pub fn build_database_url(
    user: &str,
    password: &str,
    host: &str,
    port: &str,
    name: &str,
) -> anyhow::Result<String> {
    let database_url_string = format!("postgres://{user}:{password}@{host}:{port}/{name}");

    // just parsing the db url to determine if it seems valid.  We actually use database_url_string.
    let _database_url = url::Url::parse(database_url_string.as_str()).map_err(|e| {
        anyhow::anyhow!(
            "The database url postgres://{user}:***@{host}:{port}/{name} is not valid (error: {e})"
        )
    })?;

    Ok(database_url_string)
}