use crate::signed_updates;
use base64::{engine::general_purpose::STANDARD, Engine};
use flate2::read::GzDecoder;
use semver::Version;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    borrow::Cow,
    collections::HashMap,
    fs::File,
    io::{BufReader, Read, Write},
    path::{Path, PathBuf},
    sync::OnceLock,
    time::{Duration, Instant},
};
use tauri::{
    utils::assets::{AssetKey, AssetsIter, CspHash},
    App, AppHandle, Assets, Manager, State, Wry,
};

/// Apple store builds run only the content App Review saw: no downloaded course packs.
const STORE_BUILD: bool = cfg!(target_os = "ios") || option_env!("NGC_STORE_BUILD").is_some();

const INDEX: &str = "course-content-index.json";
const ARCHIVE: &str = "course-content.json.gz";
const MAX_ARCHIVE: usize = 40 * 1024 * 1024;
const MAX_CONTENT: u64 = 120 * 1024 * 1024;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Index {
    schema_version: u8,
    version: Version,
    minimum_app_version: Version,
    url: String,
    size: usize,
    sha256: String,
}

#[derive(Deserialize)]
struct PackedAsset {
    bytes: String,
    sha256: String,
    scripts: Vec<String>,
}

struct Asset {
    bytes: Vec<u8>,
    scripts: Vec<String>,
}

struct Pack {
    version: Version,
    assets: HashMap<String, Asset>,
}

#[derive(Deserialize, Serialize)]
struct StoredPack {
    metadata: String,
    signature: String,
    archive: String,
}

#[derive(Default)]
struct Check {
    attempted: Option<Instant>,
    completed: Option<Instant>,
    staged: Option<Version>,
}

pub struct CourseCache {
    path: PathBuf,
    active: Version,
    check: tokio::sync::Mutex<Check>,
}

pub struct CourseAssets {
    bundled: Box<dyn Assets<Wry>>,
    cached: OnceLock<Pack>,
}

impl CourseAssets {
    pub fn new(bundled: Box<dyn Assets<Wry>>) -> Self {
        Self {
            bundled,
            cached: OnceLock::new(),
        }
    }
}

impl Assets<Wry> for CourseAssets {
    fn setup(&self, app: &App<Wry>) {
        self.bundled.setup(app);
        let Ok(directory) = app.path().app_data_dir() else {
            return;
        };
        let path = directory.join("offline-course.json");
        let installed = &app.package_info().version;
        #[cfg(target_os = "android")]
        let _ = promote_background(&path, installed);
        if !STORE_BUILD {
            if let Ok(pack) = load(&path, installed) {
                let _ = self.cached.set(pack);
            }
        }
        let active = self
            .cached
            .get()
            .map_or(installed, |pack| &pack.version)
            .clone();
        app.manage(CourseCache {
            path,
            active,
            check: Default::default(),
        });
        if enabled() {
            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                let mut ticker = tokio::time::interval(Duration::from_secs(300));
                ticker.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
                loop {
                    ticker.tick().await;
                    if let Some(cache) = handle.try_state::<CourseCache>() {
                        let _ = refresh(&cache, &handle.package_info().version, false).await;
                    }
                }
            });
        }
    }

    fn get(&self, key: &AssetKey) -> Option<Cow<'_, [u8]>> {
        self.cached
            .get()
            .and_then(|pack| pack.assets.get(key.as_ref().trim_start_matches('/')))
            .map(|asset| Cow::Borrowed(asset.bytes.as_slice()))
            .or_else(|| self.bundled.get(key))
    }

    fn iter(&self) -> Box<AssetsIter<'_>> {
        self.bundled.iter()
    }

    fn csp_hashes(&self, key: &AssetKey) -> Box<dyn Iterator<Item = CspHash<'_>> + '_> {
        if let Some(asset) = self
            .cached
            .get()
            .and_then(|pack| pack.assets.get(key.as_ref().trim_start_matches('/')))
        {
            return Box::new(asset.scripts.iter().map(|hash| CspHash::Script(hash)));
        }
        self.bundled.csp_hashes(key)
    }
}

#[tauri::command]
pub fn course_cache_restart(app: AppHandle) -> Result<(), String> {
    #[cfg(desktop)]
    {
        app.request_restart();
        Ok(())
    }
    #[cfg(mobile)]
    {
        let _ = app;
        Err("Reopen the app to load the staged course update".into())
    }
}

pub fn enabled() -> bool {
    !STORE_BUILD && signed_updates::enabled()
}

#[tauri::command]
pub async fn course_cache_refresh(
    app: AppHandle,
    cache: State<'_, CourseCache>,
    reconnect: bool,
) -> Result<bool, String> {
    refresh(&cache, &app.package_info().version, reconnect).await
}

async fn refresh(cache: &CourseCache, app: &Version, reconnect: bool) -> Result<bool, String> {
    if !enabled() {
        return Ok(false);
    }
    let mut state = cache.check.lock().await;
    #[cfg(target_os = "android")]
    if cache
        .path
        .with_file_name("offline-course-background.json")
        .is_file()
    {
        let _ = promote_background(&cache.path, app).map(|version| {
            if version > *state.staged.as_ref().unwrap_or(&cache.active) {
                state.staged = Some(version);
            }
        });
    }
    let cooldown = Duration::from_secs(if reconnect { 20 } else { 300 });
    if state
        .attempted
        .is_some_and(|time| time.elapsed() < cooldown)
        || (!reconnect
            && state
                .completed
                .is_some_and(|time| time.elapsed() < Duration::from_secs(21_600)))
    {
        return Ok(state.staged.is_some());
    }
    state.attempted = Some(Instant::now());
    let client = signed_updates::client(Duration::from_secs(120))?;
    let Some((metadata, signature)) = signed_updates::metadata(&client, INDEX).await? else {
        state.completed = Some(Instant::now());
        return Ok(state.staged.is_some());
    };
    let index = index(&metadata, app)?;
    let previous = state.staged.as_ref().unwrap_or(&cache.active);
    if index.version > *previous {
        let response = client
            .get(&index.url)
            .send()
            .await
            .and_then(tauri_plugin_http::reqwest::Response::error_for_status)
            .map_err(|error| error.to_string())?;
        let archive = signed_updates::bytes(response, index.size).await?;
        pack(&index, &archive)?;
        let stored = StoredPack {
            metadata: STANDARD.encode(metadata),
            signature: STANDARD.encode(signature),
            archive: STANDARD.encode(archive),
        };
        persist(&cache.path, &stored)?;
        state.staged = Some(index.version);
    }
    state.completed = Some(Instant::now());
    Ok(state.staged.is_some())
}

fn index(data: &[u8], app: &Version) -> Result<Index, String> {
    let index: Index = serde_json::from_slice(data).map_err(|error| error.to_string())?;
    if index.schema_version != 1
        || index.minimum_app_version > *app
        || index.size == 0
        || index.size > MAX_ARCHIVE
        || index.url != signed_updates::release_asset(&index.version, ARCHIVE)
    {
        return Err("incompatible course archive metadata".into());
    }
    Ok(index)
}

fn hex(bytes: &[u8]) -> String {
    Sha256::digest(bytes)
        .iter()
        .map(|byte| format!("{byte:02x}"))
        .collect()
}

fn persist(path: &Path, stored: &StoredPack) -> Result<(), String> {
    let directory = path.parent().ok_or("course cache has no directory")?;
    std::fs::create_dir_all(directory).map_err(|error| error.to_string())?;
    let mut file = tempfile::NamedTempFile::new_in(directory).map_err(|error| error.to_string())?;
    serde_json::to_writer(&mut file, stored).map_err(|error| error.to_string())?;
    file.flush().map_err(|error| error.to_string())?;
    file.as_file()
        .sync_all()
        .map_err(|error| error.to_string())?;
    file.persist(path).map_err(|error| error.to_string())?;
    Ok(())
}

#[cfg(target_os = "android")]
fn promote_background(path: &Path, app: &Version) -> Result<Version, String> {
    let staging = path.with_file_name("offline-course-background.json");
    let stored = read_pack(&staging)?;
    let verified = validate(&stored, app)?;
    if load(path, app).is_ok_and(|current| current.version >= verified.version) {
        return Ok(verified.version);
    }
    persist(path, &stored)?;
    Ok(verified.version)
}

fn read_pack(path: &Path) -> Result<StoredPack, String> {
    let file = File::open(path).map_err(|error| error.to_string())?;
    serde_json::from_reader(BufReader::new(file).take(60 * 1024 * 1024))
        .map_err(|error| error.to_string())
}

fn load(path: &Path, app: &Version) -> Result<Pack, String> {
    validate(&read_pack(path)?, app)
}

fn validate(stored: &StoredPack, app: &Version) -> Result<Pack, String> {
    let decode = |text: &str| STANDARD.decode(text).map_err(|error| error.to_string());
    let metadata = decode(&stored.metadata)?;
    let signature = decode(&stored.signature)?;
    signed_updates::verify(&metadata, &signature)?;
    let index = index(&metadata, app)?;
    if index.version <= *app {
        return Err("the installed course is at least as new".into());
    }
    pack(&index, &decode(&stored.archive)?)
}

fn pack(index: &Index, archive: &[u8]) -> Result<Pack, String> {
    if archive.len() != index.size || hex(archive) != index.sha256 {
        return Err("course archive does not match the signed metadata".into());
    }
    let entries: HashMap<String, PackedAsset> =
        serde_json::from_reader(GzDecoder::new(archive).take(MAX_CONTENT))
            .map_err(|error| error.to_string())?;
    if entries.len() > 4096
        || ["index.html", "tr/index.html", "fa/index.html"]
            .iter()
            .any(|home| !entries.contains_key(*home))
    {
        return Err("course content does not have the expected pages".into());
    }
    let mut assets = HashMap::with_capacity(entries.len());
    for (path, entry) in entries {
        if !valid_path(&path)
            || entry.scripts.iter().any(|hash| {
                !hash
                    .strip_prefix("'sha256-")
                    .and_then(|hash| hash.strip_suffix("'"))
                    .and_then(|hash| STANDARD.decode(hash).ok())
                    .is_some_and(|hash| hash.len() == 32)
            })
        {
            return Err("invalid course asset path or script hash".into());
        }
        let bytes = STANDARD
            .decode(entry.bytes)
            .map_err(|error| error.to_string())?;
        if hex(&bytes) != entry.sha256 {
            return Err("course asset does not match its checksum".into());
        }
        assets.insert(
            path,
            Asset {
                bytes,
                scripts: entry.scripts,
            },
        );
    }
    Ok(Pack {
        version: index.version.clone(),
        assets,
    })
}

fn valid_path(path: &str) -> bool {
    let clean = path.len() <= 240
        && path.split('/').all(|part| {
            !part.is_empty()
                && part != "."
                && part != ".."
                && part
                    .bytes()
                    .all(|byte| byte.is_ascii_alphanumeric() || b"._-".contains(&byte))
        });
    clean
        && (path == "index.html"
            || path.ends_with("/index.html")
            || matches!(path, "favicon.svg" | "license.txt" | "vazirmatn-ofl.txt")
            || path.strip_prefix("_astro/").is_some_and(|asset| {
                !asset.contains('/')
                    && [".js", ".css", ".woff2"]
                        .iter()
                        .any(|suffix| asset.ends_with(suffix))
            })
            || path
                .strip_prefix("fixtures/")
                .is_some_and(|asset| !asset.contains('/') && asset.ends_with(".json")))
}

#[cfg(test)]
mod tests {
    use super::valid_path;

    #[test]
    fn accepts_course_assets_and_rejects_path_traversal() {
        for path in [
            "index.html",
            "fa/learn/first-decision/index.html",
            "_astro/app.js",
            "fixtures/booking.json",
        ] {
            assert!(valid_path(path));
        }
        for path in [
            "/index.html",
            "../index.html",
            "fa/%2e%2e/index.html",
            "_astro/../index.html",
            "fixtures\\booking.json",
            "_astro/user.exe",
        ] {
            assert!(!valid_path(path));
        }
    }
}
