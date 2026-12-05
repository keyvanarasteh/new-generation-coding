use crate::signed_updates;
use semver::Version;
use serde::Deserialize;
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::{io::Write, time::Duration};
use tauri::{plugin, AppHandle, Manager, Wry};
use tauri_plugin_http::reqwest::Response;

const APK: &str = "New-Generation-Coding-Android.apk";
const APK_LIMIT: u64 = 200 * 1024 * 1024;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Release {
    schema_version: u8,
    version: Version,
    package_name: String,
    url: String,
    sha256: String,
    size: u64,
}

struct ApkInstaller(plugin::PluginHandle<Wry>, tokio::sync::Mutex<()>);

pub fn enabled() -> bool {
    option_env!("NGC_APK_UPDATER") == Some("1") && signed_updates::enabled()
}

pub fn plugin() -> plugin::TauriPlugin<Wry> {
    plugin::Builder::<Wry>::new("course-apk-installer")
        .setup(|app, api| {
            let handle = api.register_android_plugin("com.qrofessor.coding", "CourseApkPlugin")?;
            app.manage(ApkInstaller(handle, Default::default()));
            if signed_updates::enabled() {
                let app = app.clone();
                tauri::async_runtime::spawn(async move {
                    let _ = android(&app, "scheduleCourseRefresh", json!({})).await;
                });
            }
            Ok(())
        })
        .build()
}

async fn android(app: &AppHandle, command: &'static str, payload: Value) -> Result<Value, String> {
    let app = app.clone();
    tauri::async_runtime::spawn_blocking(move || {
        app.state::<ApkInstaller>()
            .0
            .run_mobile_plugin(command, payload)
            .map_err(|error| error.to_string())
    })
    .await
    .map_err(|error| error.to_string())?
}

async fn latest(app: &AppHandle) -> Result<Option<Release>, String> {
    let client = signed_updates::client(Duration::from_secs(20))?;
    let Some((data, _)) = signed_updates::metadata(&client, "android-update.json").await? else {
        return Ok(None);
    };
    let release: Release = serde_json::from_slice(&data).map_err(|error| error.to_string())?;
    if release.schema_version != 1
        || release.package_name != app.config().identifier
        || release.url != signed_updates::release_asset(&release.version, APK)
        || release.size == 0
        || release.size > APK_LIMIT
        || release.sha256.len() != 64
        || !release.sha256.bytes().all(|byte| byte.is_ascii_hexdigit())
    {
        return Err("invalid Android update metadata".into());
    }
    Ok((release.version > app.package_info().version).then_some(release))
}

#[tauri::command]
pub async fn apk_update_check(app: AppHandle) -> Result<Option<String>, String> {
    if !enabled() || android(&app, "isStoreInstall", json!({})).await?["store"] == true {
        return Ok(None);
    }
    Ok(latest(&app)
        .await?
        .map(|release| release.version.to_string()))
}

#[tauri::command]
pub async fn apk_update_install(app: AppHandle, version: String) -> Result<String, String> {
    if !enabled() || android(&app, "isStoreInstall", json!({})).await?["store"] == true {
        return Err("use the original Android app channel to update".into());
    }
    let installer = app.state::<ApkInstaller>();
    let _guard = installer
        .1
        .try_lock()
        .map_err(|_| "an APK update is already running")?;
    let release = latest(&app)
        .await?
        .filter(|latest| latest.version.to_string() == version)
        .ok_or("the available Android update changed")?;
    if android(&app, "requestPermission", json!({})).await?["allowed"] != true {
        return Ok("needs-permission".into());
    }
    let client = signed_updates::client(Duration::from_secs(300))?;
    let mut response = client
        .get(&release.url)
        .send()
        .await
        .and_then(Response::error_for_status)
        .map_err(|error| error.to_string())?;
    let directory = app
        .path()
        .app_cache_dir()
        .map_err(|error| error.to_string())?
        .join("course-uploads");
    std::fs::create_dir_all(&directory).map_err(|error| error.to_string())?;
    let mut file =
        tempfile::NamedTempFile::new_in(&directory).map_err(|error| error.to_string())?;
    let mut checksum = Sha256::new();
    let mut size = 0_u64;
    while let Some(block) = response.chunk().await.map_err(|error| error.to_string())? {
        size += block.len() as u64;
        if size > release.size {
            return Err("APK is larger than the signed release requires".into());
        }
        checksum.update(&block);
        file.write_all(&block).map_err(|error| error.to_string())?;
    }
    let actual: String = checksum
        .finalize()
        .iter()
        .map(|byte| format!("{byte:02x}"))
        .collect();
    if size != release.size || actual != release.sha256 {
        return Err("APK does not match the signed release".into());
    }
    let apk = directory.join("course-update.apk");
    file.persist(&apk).map_err(|error| error.to_string())?;
    if let Err(error) = android(&app, "installVerifiedApk", json!({ "path": apk })).await {
        let _ = std::fs::remove_file(apk);
        return Err(error);
    }
    Ok("installing".into())
}
