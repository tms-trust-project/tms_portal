use sqlx::migrate::Migrator;
use tms_shared::infra::db::init_db;

const DEFAULT_MIGRATIONS_DIR: &'static str = "/usr/local/share/migrator/migrations";

#[tokio::main]
async fn main() -> anyhow::Result<()>{
    let pool = init_db()
        .await
        .map_err(|e| anyhow::anyhow!("Failed to connect to database: {}", e.to_string()))?;

    let migrations_dir = std::env::var("MIGRATIONS_DIR")
        .unwrap_or(DEFAULT_MIGRATIONS_DIR.to_string());

    let migrator = Migrator::new(std::path::Path::new(&migrations_dir)).await?;

    migrator.run(&pool).await?;

    Ok(())
}
