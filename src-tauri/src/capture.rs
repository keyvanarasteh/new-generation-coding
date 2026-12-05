//! Screenshot staging, compiled only with `--features capture`. Never ship this feature.
use tauri::{plugin::TauriPlugin, webview::PageLoadEvent, Wry};

const SCREENS: &str = include_str!("../../scripts/screenshots/screens.json");
const STAGE: &str = include_str!("../../scripts/screenshots/stage.js");

pub fn plugin() -> TauriPlugin<Wry> {
    let builder = tauri::plugin::Builder::<Wry>::new("screenshot-capture").on_page_load(
        |webview, payload| {
            if !matches!(payload.event(), PageLoadEvent::Finished) {
                return;
            }
            let Ok(screen) = std::env::var("NGC_CAPTURE_SCREEN") else {
                return;
            };
            let screen = serde_json::Value::String(screen);
            let _ = webview.eval(format!("({STAGE})({SCREENS}, {screen});"));
        },
    );
    #[cfg(desktop)]
    let builder = builder.on_window_ready(|window| {
        let _ = window.set_decorations(false);
        let _ = window.set_size(tauri::LogicalSize::new(1440.0, 900.0));
        let _ = window.set_position(tauri::LogicalPosition::new(0.0, 40.0));
        let _ = window.set_always_on_top(true);
    });
    builder.build()
}
