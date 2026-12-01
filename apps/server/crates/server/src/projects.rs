//! Projects CRUD demo module.
//! Mounted under `/api` in `main.rs`.

use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::{IntoResponse, Json, Response},
    routing::{get, patch},
    Router,
};
use chrono::Utc;
use serde::{Deserialize, Serialize};
use sqlx::postgres::PgPool;
use sqlx::Row;
use utoipa::{OpenApi, ToSchema};
use uuid::Uuid;
use validator::Validate;

use crate::error::AppError;
use crate::AppState;

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/health", get(api_health))
        .route("/projects", get(list_projects).post(create_project))
        .route("/projects/{id}", patch(update_project).delete(delete_project))
        .route("/openapi.json", get(openapi_spec))
}

/// 幂等建表，服务启动时调用。
pub async fn ensure_schema(pool: &PgPool) -> Result<(), AppError> {
    sqlx::query(
        r#"
        CREATE TABLE IF NOT EXISTS demo_projects (
            id UUID PRIMARY KEY,
            name TEXT NOT NULL,
            description TEXT,
            status TEXT NOT NULL DEFAULT 'active',
            created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
        "#,
    )
    .execute(pool)
    .await?;
    Ok(())
}

#[derive(Clone, Debug, Serialize, ToSchema)]
pub struct Project {
    pub id: Uuid,
    pub name: String,
    pub description: Option<String>,
    pub status: String,
    pub created_at: chrono::DateTime<Utc>,
}

#[derive(Deserialize, Validate, ToSchema)]
pub struct CreateProjectRequest {
    #[validate(length(min = 1, message = "项目名称不能为空"))]
    pub name: String,
    pub description: Option<String>,
}

#[derive(Deserialize, Validate, ToSchema, Default)]
pub struct UpdateProjectRequest {
    #[validate(length(min = 1))]
    pub name: Option<String>,
    pub description: Option<String>,
    pub status: Option<String>,
}

#[derive(Clone, Debug, Serialize, ToSchema)]
pub struct HealthResponse {
    pub status: String,
    pub database: String,
}

fn project_from_row(row: sqlx::postgres::PgRow) -> Result<Project, sqlx::Error> {
    Ok(Project {
        id: row.try_get("id")?,
        name: row.try_get("name")?,
        description: row.try_get("description")?,
        status: row.try_get("status")?,
        created_at: row.try_get("created_at")?,
    })
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (status, message) = match &self {
            AppError::Validation(_) => (StatusCode::BAD_REQUEST, self.to_string()),
            AppError::NotFound(_) => (StatusCode::NOT_FOUND, self.to_string()),
            AppError::RateLimited(_) => (StatusCode::TOO_MANY_REQUESTS, self.to_string()),
            AppError::ServiceUnavailable(_) => (StatusCode::SERVICE_UNAVAILABLE, self.to_string()),
            _ => (StatusCode::INTERNAL_SERVER_ERROR, self.to_string()),
        };
        let body = serde_json::json!({ "error": message });
        (status, Json(body)).into_response()
    }
}

#[utoipa::path(
    get,
    path = "/api/health",
    responses(
        (status = 200, description = "健康检查", body = HealthResponse, content_type = "application/json")
    )
)]
pub async fn api_health(
    State(state): State<AppState>,
) -> Result<Json<HealthResponse>, AppError> {
    let connected = sqlx::query_scalar::<_, i32>("SELECT 1")
        .fetch_one(&state.db)
        .await
        .is_ok();
    Ok(Json(HealthResponse {
        status: "ok".to_string(),
        database: if connected {
            "connected".to_string()
        } else {
            "disconnected".to_string()
        },
    }))
}

#[utoipa::path(
    get,
    path = "/api/projects",
    responses(
        (status = 200, description = "项目列表", body = inline(Vec<Project>), content_type = "application/json")
    )
)]
async fn list_projects(
    State(state): State<AppState>,
) -> Result<Json<Vec<Project>>, AppError> {
    let rows = sqlx::query(
        "SELECT id, name, description, status, created_at FROM demo_projects ORDER BY created_at DESC",
    )
    .fetch_all(&state.db)
    .await?;
    let projects = rows
        .into_iter()
        .map(project_from_row)
        .collect::<Result<Vec<_>, _>>()?;
    Ok(Json(projects))
}

#[utoipa::path(
    post,
    path = "/api/projects",
    request_body = CreateProjectRequest,
    responses(
        (status = 201, description = "创建成功", body = Project, content_type = "application/json"),
        (status = 400, description = "验证失败")
    )
)]
async fn create_project(
    State(state): State<AppState>,
    Json(payload): Json<CreateProjectRequest>,
) -> Result<Json<Project>, AppError> {
    payload.validate().map_err(|e| AppError::Validation(e.to_string()))?;
    let id = Uuid::new_v4();
    let row = sqlx::query(
        "INSERT INTO demo_projects (id, name, description, status) VALUES ($1, $2, $3, 'active') RETURNING id, name, description, status, created_at",
    )
    .bind(id)
    .bind(&payload.name)
    .bind(&payload.description)
    .fetch_one(&state.db)
    .await?;
    Ok(Json(project_from_row(row)?))
}

#[utoipa::path(
    patch,
    path = "/api/projects/{id}",
    params(
        ("id" = Uuid, Path, description = "项目 ID")
    ),
    request_body = UpdateProjectRequest,
    responses(
        (status = 200, description = "更新成功", body = Project, content_type = "application/json"),
        (status = 400, description = "验证失败"),
        (status = 404, description = "项目不存在")
    )
)]
async fn update_project(
    State(state): State<AppState>,
    Path(id_str): Path<String>,
    Json(payload): Json<UpdateProjectRequest>,
) -> Result<Json<Project>, AppError> {
    payload.validate().map_err(|e| AppError::Validation(e.to_string()))?;
    let id = Uuid::parse_str(&id_str)
        .map_err(|e| AppError::Validation(format!("无效的项目 ID: {e}")))?;
    if let Some(ref status) = payload.status {
        if !matches!(status.as_str(), "active" | "completed") {
            return Err(AppError::Validation(
                "status 必须是 'active' 或 'completed'".to_string(),
            ));
        }
    }
    let existing = sqlx::query(
        "SELECT id, name, description, status, created_at FROM demo_projects WHERE id = $1",
    )
    .bind(id)
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::NotFound(format!("项目 {id} 不存在")))?;
    let existing = project_from_row(existing)?;
    let name = payload.name.unwrap_or(existing.name);
    let description = payload.description.or(existing.description);
    let status = payload.status.unwrap_or(existing.status);
    let row = sqlx::query(
        "UPDATE demo_projects SET name = $2, description = $3, status = $4 WHERE id = $1 RETURNING id, name, description, status, created_at",
    )
    .bind(id)
    .bind(&name)
    .bind(&description)
    .bind(&status)
    .fetch_one(&state.db)
    .await?;
    Ok(Json(project_from_row(row)?))
}

#[utoipa::path(
    delete,
    path = "/api/projects/{id}",
    params(
        ("id" = Uuid, Path, description = "项目 ID")
    ),
    responses(
        (status = 204, description = "删除成功"),
        (status = 404, description = "项目不存在")
    )
)]
async fn delete_project(
    State(state): State<AppState>,
    Path(id_str): Path<String>,
) -> Result<StatusCode, AppError> {
    let id = Uuid::parse_str(&id_str)
        .map_err(|e| AppError::Validation(format!("无效的项目 ID: {e}")))?;
    let result = sqlx::query("DELETE FROM demo_projects WHERE id = $1")
        .bind(id)
        .execute(&state.db)
        .await?;
    if result.rows_affected() == 0 {
        return Err(AppError::NotFound(format!("项目 {id} 不存在")));
    }
    Ok(StatusCode::NO_CONTENT)
}

#[derive(OpenApi)]
#[openapi(
    paths(api_health, list_projects, create_project, update_project, delete_project),
    components(schemas(
        Project,
        CreateProjectRequest,
        UpdateProjectRequest,
        HealthResponse
    )),
    tags((name = "projects"))
)]
pub struct ApiDoc;

#[utoipa::path(get, path = "/api/openapi.json")]
async fn openapi_spec() -> Json<utoipa::openapi::OpenApi> {
    Json(ApiDoc::openapi())
}
