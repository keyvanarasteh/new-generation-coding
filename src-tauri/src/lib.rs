#[cfg(target_os = "android")]
mod apk_updates;
#[cfg(feature = "capture")]
mod capture;
mod course_cache;
mod native_analytics;
mod signed_updates;

use tauri::Manager;
use tauri_plugin_opener::OpenerExt;

#[derive(serde::Serialize)]
struct NativeInfo {
    version: String,
    platform: &'static str,
    updater: bool,
    apk_updater: bool,
    content_sync: bool,
    analytics: bool,
}

#[tauri::command]
fn native_info(app: tauri::AppHandle) -> NativeInfo {
    NativeInfo {
        version: app.package_info().version.to_string(),
        platform: std::env::consts::OS,
        content_sync: course_cache::enabled(),
        analytics: native_analytics::enabled(),
        #[cfg(target_os = "android")]
        apk_updater: apk_updates::enabled(),
        #[cfg(not(target_os = "android"))]
        apk_updater: false,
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
        );

    #[cfg(feature = "capture")]
    let builder = builder.plugin(capture::plugin());

    #[cfg(target_os = "android")]
    let builder = builder
        .plugin(apk_updates::plugin())
        .invoke_handler(tauri::generate_handler![
            native_info,
            course_cache::course_cache_refresh,
            course_cache::course_cache_restart,
            native_analytics::native_analytics_send,
            apk_updates::apk_update_check,
            apk_updates::apk_update_install
        ]);
    #[cfg(not(target_os = "android"))]
    let builder = builder.invoke_handler(tauri::generate_handler![
        native_info,
        course_cache::course_cache_refresh,
        course_cache::course_cache_restart,
        native_analytics::native_analytics_send
    ]);

    let mut context: tauri::Context<tauri::Wry> = tauri::generate_context!();

    // Store and CI builds carry no updater configuration, and the plugin cannot start without it.
    #[cfg(desktop)]
    let builder = {
        let builder = builder.plugin(tauri_plugin_process::init());
        if context.config().plugins.0.contains_key("updater") {
            builder.plugin(tauri_plugin_updater::Builder::new().build())
        } else {
            builder
        }
    };

    context.assets = Box::new(course_cache::CourseAssets::new(context.assets));
    builder
        .run(context)
        .expect("could not start New Generation Coding");
}
