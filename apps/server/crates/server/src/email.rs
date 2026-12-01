use resend_rs::types::CreateEmailBaseOptions;
use resend_rs::{Resend, Result};

pub struct InquiryEmail<'a> {
    pub reply_to: &'a str,
    pub sector: &'a str,
    pub factory_visit: bool,
    pub note: Option<&'a str>,
}

fn escape_html(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    for ch in input.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

/// Send an inquiry relay email through the shared Resend client.
pub async fn send_inquiry_email(resend: &Resend, params: InquiryEmail<'_>) -> Result<String> {
    let from = std::env::var("RESEND_FROM_EMAIL")
        .ok()
        .filter(|v| !v.trim().is_empty())
        .unwrap_or_else(|| "Liming Website <onboarding@resend.dev>".to_string());
    let to = std::env::var("INQUIRY_TO_EMAIL")
        .ok()
        .filter(|v| !v.trim().is_empty())
        .unwrap_or_else(|| "yang@limingcn.com".to_string());

    let subject = format!("Liming Inquiry — {}", params.sector);
    let visit_label = if params.factory_visit {
        "Yes, planning an on-site factory visit in China"
    } else {
        "Not specified"
    };
    let note_clean = params
        .note
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("None provided");

    let text = format!(
        "New Inquiry from limingcn.com\n\nBuyer Email (Reply-To): {}\nSector: {}\nChina Factory Visit: {}\nDetails:\n{}\n",
        params.reply_to, params.sector, visit_label, note_clean
    );

    let html = format!(
        r#"<div style="font-family:Inter,Arial,sans-serif;color:#111112;max-width:560px;line-height:1.5;">
  <h2 style="margin:0 0 16px;font-size:20px;">{}</h2>
  <table style="width:100%;border-collapse:collapse;font-size:14px;">
    <tr><td style="padding:8px 0;border-top:1px solid #d8ddd0;color:#5c6152;width:150px;">Buyer Email</td><td style="padding:8px 0;border-top:1px solid #d8ddd0;font-weight:600;">{}</td></tr>
    <tr><td style="padding:8px 0;border-top:1px solid #d8ddd0;color:#5c6152;">Sector</td><td style="padding:8px 0;border-top:1px solid #d8ddd0;">{}</td></tr>
    <tr><td style="padding:8px 0;border-top:1px solid #d8ddd0;color:#5c6152;">Factory Visit</td><td style="padding:8px 0;border-top:1px solid #d8ddd0;">{}</td></tr>
    <tr><td style="padding:8px 0;border-top:1px solid #d8ddd0;border-bottom:1px solid #d8ddd0;color:#5c6152;vertical-align:top;">Details</td><td style="padding:8px 0;border-top:1px solid #d8ddd0;border-bottom:1px solid #d8ddd0;white-space:pre-wrap;">{}</td></tr>
  </table>
  <p style="margin:16px 0 0;font-size:12px;color:#5c6152;">Hit Reply to respond directly to the buyer.</p>
</div>"#,
        escape_html(&subject),
        escape_html(params.reply_to),
        escape_html(params.sector),
        escape_html(visit_label),
        escape_html(note_clean),
    );

    let email = CreateEmailBaseOptions::new(from, [to], &subject)
        .with_reply(params.reply_to)
        .with_html(&html)
        .with_text(&text);

    let sent = resend.emails.send(email).await?;
    Ok(sent.id.to_string())
}
