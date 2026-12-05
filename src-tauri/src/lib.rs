use tauri::Manager;
use tauri_plugin_opener::OpenerExt;

#[derive(serde::Serialize)]
struct NativeInfo {
    version: String,
    platform: &'static str,
    updater: bool,
}

#[tauri::command]
fn native_info(app: tauri::AppHandle) -> NativeInfo {
    NativeInfo {
        version: app.package_info().version.to_string(),
        platform: std::env::consts::OS,
        updater: cfg!(desktop)
            && app.config().plugins.0.contains_key("updater")
            && (!cfg!(target_os = "linux") || std::env::var_os("APPIMAGE").is_some()),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_http::init())
        .plugin(
            tauri::plugin::Builder::<tauri::Wry>::new("course-navigation")
                .on_navigation(|webview, url| {
                    let local = matches!(
                        (url.scheme(), url.host_str()),
                        ("tauri", Some("localhost")) | ("http" | "https", Some("tauri.localhost"))
                    );
                    if local {
                        return true;
                    }
                    if !matches!(url.scheme(), "https" | "http" | "mailto") {
                        return false;
                    }
                    let app = webview.app_handle().clone();
                    let target = url.to_string();
                    // Defer the OS handoff so the navigation callback returns before mobile IPC runs.
                    tauri::async_runtime::spawn_blocking(move || {
                        let _ = app.opener().open_url(target, None::<&str>);
                    });
                    false
                })
                .build(),
        )
        .invoke_handler(tauri::generate_handler![native_info]);

    #[cfg(desktop)]
    let builder = builder
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_updater::Builder::new().build());

    builder
        .run(tauri::generate_context!())
        .expect("could not start New Generation Coding");
}
