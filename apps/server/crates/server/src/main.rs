mod database;
mod auth;
mod error;
mod email;
mod inquiries;
mod projects;
use axum::{routing::get, Router};
use resend_rs::Resend;
use tower_http::cors::CorsLayer;use sqlx::postgres::PgPoolOptions;
use sqlx::PgPool;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
    pub resend: Option<Resend>,
    pub rate_limiter: inquiries::InquiryRateLimiter,
}

/// CORS pinned to `CORS_ORIGIN` when set, permissive otherwise.
pub fn cors_layer() -> CorsLayer {
    match std::env::var("CORS_ORIGIN") {
        Ok(origin) if !origin.is_empty() => CorsLayer::new()
            .allow_origin(origin.parse::<axum::http::HeaderValue>().expect("invalid CORS_ORIGIN"))
            .allow_methods(tower_http::cors::Any)
            .allow_headers(tower_http::cors::Any),
        _ => CorsLayer::permissive(),
    }
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // Load environment variables
    dotenvy::dotenv().ok();

    // Initialize tracing
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "debug".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    // Initialize database connection pool
    let database_url = std::env::var("DATABASE_URL").expect("DATABASE_URL must be set");

    tracing::info!("Connecting to database...");
    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await?;
    tracing::info!("Database connected successfully");

    // Idempotent schema setup
    projects::ensure_schema(&pool).await?;
    tracing::info!("Demo schema ensured");

    let resend = match std::env::var("RESEND_API_KEY") {
        Ok(key) if !key.trim().is_empty() => {
            tracing::info!("Resend email client configured");
            #[cfg(windows)]
            let client = {
                let http = reqwest::Client::builder()
                    .tls_backend_native()
                    .http1_only()
                    .build()
                    .expect("failed to build Windows native-tls reqwest client");
                Resend::with_client(key.trim(), http)
            };
            #[cfg(not(windows))]
            let client = Resend::new(key.trim());
            Some(client)
        }
        _ => {
            tracing::warn!("RESEND_API_KEY not set; inquiry email relay disabled");
            None
        }
    };

    let state = AppState {
        db: pool.clone(),
        resend,
        rate_limiter: inquiries::InquiryRateLimiter::default(),
    };

    // Build router with state
    let app = Router::new()
        .route("/health", get(projects::api_health))
        .nest("/api", projects::router().merge(inquiries::router()))
        .layer(cors_layer())
        .with_state(state);

    // Attach cookie-backed session management to every Axum route.
    let app = app.layer(auth::session_layer());

    // Get host and port from environment
    let host = std::env::var("HOST").unwrap_or_else(|_| "0.0.0.0".to_string());
    let port = std::env::var("PORT").unwrap_or_else(|_| "8080".to_string());
    let addr = format!("{}:{}", host, port);

    tracing::info!("Starting HTTP server at http://{}", addr);

    // Start server
    let listener = tokio::net::TcpListener::bind(&addr).await?;
    axum::serve(listener, app).await?;

    Ok(())
}
