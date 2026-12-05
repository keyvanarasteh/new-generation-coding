use base64::{engine::general_purpose::STANDARD, Engine};
use minisign_verify::{PublicKey, Signature};
use std::time::Duration;
use tauri_plugin_http::reqwest::{redirect, Client, Response, StatusCode, Url};

const REPOSITORY: &str = "https://github.com/keyvanarasteh/new-generation-coding/releases";
const REDIRECT_HOST: &str = "release-assets.githubusercontent.com";
const METADATA_LIMIT: usize = 16 * 1024;

pub fn enabled() -> bool {
    option_env!("NGC_RELEASE_PUBLIC_KEY").is_some_and(|key| !key.is_empty())
}

pub fn release_asset(version: &semver::Version, name: &str) -> String {
    format!("{REPOSITORY}/download/native-v{version}/{name}")
}

pub fn client(timeout: Duration) -> Result<Client, String> {
    Client::builder()
        .https_only(true)
        .timeout(timeout)
        .redirect(redirect::Policy::custom(|attempt| {
            if attempt.previous().len() < 4 && allowed_host(attempt.url()) {
                attempt.follow()
            } else {
                attempt.error("unexpected release asset redirect")
            }
        }))
        .build()
        .map_err(|error| error.to_string())
}

fn allowed_host(url: &Url) -> bool {
    url.scheme() == "https" && matches!(url.host_str(), Some("github.com" | REDIRECT_HOST))
}

pub async fn bytes(mut response: Response, maximum: usize) -> Result<Vec<u8>, String> {
    let mut bytes = Vec::new();
    while let Some(chunk) = response.chunk().await.map_err(|error| error.to_string())? {
        if chunk.len() > maximum.saturating_sub(bytes.len()) {
            return Err("release asset exceeds the size limit".into());
        }
        bytes.extend_from_slice(&chunk);
    }
    Ok(bytes)
}

pub async fn metadata(client: &Client, name: &str) -> Result<Option<(Vec<u8>, Vec<u8>)>, String> {
    let url = format!("{REPOSITORY}/latest/download/{name}");
    let response = client
        .get(&url)
        .send()
        .await
        .map_err(|error| error.to_string())?;
    if response.status() == StatusCode::NOT_FOUND {
        return Ok(None);
    }
    let data = bytes(
        response
            .error_for_status()
            .map_err(|error| error.to_string())?,
        METADATA_LIMIT,
    )
    .await?;
    let signature = client
        .get(format!("{url}.sig"))
        .send()
        .await
        .and_then(Response::error_for_status)
        .map_err(|error| error.to_string())?;
    let signature = bytes(signature, METADATA_LIMIT).await?;
    verify(&data, &signature)?;
    Ok(Some((data, signature)))
}

pub fn verify(data: &[u8], signature: &[u8]) -> Result<(), String> {
    let key = option_env!("NGC_RELEASE_PUBLIC_KEY").ok_or("release signing key is unavailable")?;
    let key = decode(key.as_bytes())?;
    let signature = decode(signature)?;
    let key = PublicKey::decode(&key).map_err(|error| error.to_string())?;
    let signature = Signature::decode(&signature).map_err(|error| error.to_string())?;
    key.verify(data, &signature, false)
        .map_err(|error| error.to_string())
}

fn decode(input: &[u8]) -> Result<String, String> {
    let text = std::str::from_utf8(input).map_err(|error| error.to_string())?;
    let bytes = STANDARD
        .decode(text.trim())
        .map_err(|error| error.to_string())?;
    String::from_utf8(bytes).map_err(|error| error.to_string())
}
