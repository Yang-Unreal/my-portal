use axum::{
    extract::State,
    http::HeaderMap,
    routing::post,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::{
    collections::HashMap,
    sync::{Arc, Mutex},
    time::{Duration, Instant},
};
use utoipa::ToSchema;
use validator::Validate;

use crate::email::{send_inquiry_email, InquiryEmail};
use crate::error::AppError;
use crate::AppState;

const RATE_LIMIT_WINDOW: Duration = Duration::from_secs(600);
const RATE_LIMIT_MAX: usize = 5;

#[derive(Clone, Default)]
pub struct InquiryRateLimiter {
    hits: Arc<Mutex<HashMap<String, Vec<Instant>>>>,
}

impl InquiryRateLimiter {
    pub fn check_and_record(&self, key: &str) -> bool {
        let now = Instant::now();
        let Ok(mut map) = self.hits.lock() else {
            return true;
        };

        if map.len() > 2048 {
            map.retain(|_, times| {
                times.retain(|t| now.duration_since(*t) < RATE_LIMIT_WINDOW);
                !times.is_empty()
            });
        }

        let entries = map.entry(key.to_string()).or_default();
        entries.retain(|t| now.duration_since(*t) < RATE_LIMIT_WINDOW);
        if entries.len() >= RATE_LIMIT_MAX {
            return false;
        }
        entries.push(now);
        true
    }
}

#[derive(Debug, Deserialize, Validate, ToSchema)]
pub struct SendInquiryEmailRequest {
    #[validate(email(message = "Please enter a valid email address"))]
    #[validate(length(max = 254, message = "Email address is too long"))]
    pub email: String,

    #[validate(length(max = 64, message = "Sector name is too long"))]
    pub sector: Option<String>,

    #[serde(default)]
    pub factory_visit: bool,

    #[validate(length(max = 2000, message = "Details must be under 2000 characters"))]
    pub note: Option<String>,

    /// Hidden honeypot field for bot filtering.
    #[serde(default)]
    pub website: Option<String>,
}

#[derive(Debug, Serialize, ToSchema)]
pub struct SendInquiryEmailResponse {
    pub status: &'static str,
    pub message: String,
}

pub fn router() -> Router<AppState> {
    Router::new().route("/inquiries/email", post(send_inquiry))
}

fn extract_client_ip(headers: &HeaderMap) -> String {
    if let Some(cf_ip) = headers.get("cf-connecting-ip").and_then(|v| v.to_str().ok()) {
        let trimmed = cf_ip.trim();
        if !trimmed.is_empty() {
            return trimmed.to_string();
        }
    }
    if let Some(xff) = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()) {
        if let Some(first) = xff.split(',').next().map(str::trim).filter(|s| !s.is_empty()) {
            return first.to_string();
        }
    }
    if let Some(real_ip) = headers.get("x-real-ip").and_then(|v| v.to_str().ok()) {
        let trimmed = real_ip.trim();
        if !trimmed.is_empty() {
            return trimmed.to_string();
        }
    }
    "unknown".to_string()
}

async fn send_inquiry(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(mut payload): Json<SendInquiryEmailRequest>,
) -> Result<Json<SendInquiryEmailResponse>, AppError> {
    // Silent accept for bots filling the invisible honeypot field.
    if payload.website.as_deref().is_some_and(|w| !w.trim().is_empty()) {
        tracing::warn!("Honeypot triggered on /api/inquiries/email");
        return Ok(Json(SendInquiryEmailResponse {
            status: "ok",
            message: "Inquiry received.".to_string(),
        }));
    }

    let client_ip = extract_client_ip(&headers);
    if !state.rate_limiter.check_and_record(&client_ip) {
        return Err(AppError::RateLimited(
            "Too many requests. Please wait a few minutes or message us on WhatsApp.".to_string(),
        ));
    }

    payload.email = payload.email.trim().to_string();
    payload
        .validate()
        .map_err(|e| AppError::Validation(e.to_string()))?;

    let resend = state.resend.as_ref().ok_or_else(|| {
        AppError::ServiceUnavailable(
            "Email relay is currently unavailable. Please use WhatsApp or copy yang@limingcn.com."
                .to_string(),
        )
    })?;

    let sector = payload
        .sector
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("China Sourcing & Export");

    let email_id = send_inquiry_email(
        resend,
        InquiryEmail {
            reply_to: &payload.email,
            sector,
            factory_visit: payload.factory_visit,
            note: payload.note.as_deref(),
        },
    )
    .await
    .map_err(|err| {
        tracing::error!(error = ?err, "Resend email delivery failed");
        AppError::Internal(anyhow::anyhow!(
            "Failed to send email. Please try WhatsApp or copy yang@limingcn.com."
        ))
    })?;

    tracing::info!(email_id = %email_id, sector = %sector, "Inquiry email delivered");

    Ok(Json(SendInquiryEmailResponse {
        status: "ok",
        message: "Your inquiry has been sent to yang@limingcn.com.".to_string(),
    }))
}
