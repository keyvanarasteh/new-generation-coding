use serde::{Deserialize, Serialize};
use std::time::{Duration, SystemTime, UNIX_EPOCH};
use tauri_plugin_http::reqwest::{redirect::Policy, Client, Url};

const MAX_AGE_MS: u64 = 48 * 60 * 60 * 1000;

pub fn enabled() -> bool {
    endpoint().is_some()
}

fn endpoint() -> Option<Url> {
    let url = Url::parse(option_env!("NGC_NATIVE_ANALYTICS_ENDPOINT")?).ok()?;
    (url.scheme() == "https"
        && url.host_str().is_some()
        && url.username().is_empty()
        && url.password().is_none()
        && url.query().is_none()
        && url.fragment().is_none())
    .then_some(url)
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct View {
    id: String,
    path: String,
    time: u64,
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Batch {
    client_id: String,
    views: Vec<View>,
}

#[tauri::command]
pub async fn native_analytics_send(batch: Batch) -> Result<(), String> {
    let relay = endpoint().ok_or("native analytics is unavailable")?;
    let now = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_err(|error| error.to_string())?
        .as_millis() as u64;
    let valid_id = |id: &str| id.len() == 32 && id.bytes().all(|byte| byte.is_ascii_hexdigit());
    if !valid_id(&batch.client_id)
        || batch.views.is_empty()
        || batch.views.len() > 10
        || !batch.views.iter().all(|view| {
            valid_id(&view.id)
                && valid_path(&view.path)
                && view.time <= now
                && now.saturating_sub(view.time) <= MAX_AGE_MS
        })
    {
        return Err("invalid page view batch".into());
    }
    let client = Client::builder()
        .https_only(true)
        .redirect(Policy::none())
        .timeout(Duration::from_secs(15))
        .build()
        .map_err(|error| error.to_string())?;
    let body = serde_json::to_vec(&batch).map_err(|error| error.to_string())?;
    let response = client
        .post(relay)
        .header("Content-Type", "application/json")
        .body(body)
        .send()
        .await
        .map_err(|error| error.to_string())?;
    if !response.status().is_success() {
        return Err("page view relay did not acknowledge the batch".into());
    }
    Ok(())
}

fn valid_path(path: &str) -> bool {
    let Some(path) = path.strip_prefix('/') else {
        return false;
    };
    let path = path
        .strip_prefix("tr/")
        .or_else(|| path.strip_prefix("fa/"))
        .unwrap_or(path);
    path.is_empty()
        || path
            .strip_prefix("learn/")
            .and_then(|slug| slug.strip_suffix('/'))
            .is_some_and(|slug| {
                !slug.is_empty()
                    && slug.len() <= 140
                    && slug.bytes().all(|byte| {
                        byte.is_ascii_lowercase() || byte.is_ascii_digit() || byte == b'-'
                    })
            })
}
