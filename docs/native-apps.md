# Native course apps

The Tauri 2 apps reuse the static Astro course on macOS, Windows, Linux, iOS, and Android. Each installer includes all three languages, lesson activities, micro-exams, fonts, and JSON fixtures. Progress and appearance stay in the app’s own storage across relaunches and updates. App and website progress are separate. Network access is used for external links, explicit support submissions, signed updates, and optional app analytics. Native builds use bundled or verified local course assets for offline reading and keep their own storage.

## Builds and installation

[GitHub Actions](https://github.com/keyvanarasteh/new-generation-coding/actions/workflows/native-apps.yml) builds test packages on pull requests and main. The Actions artifacts include test installers, an Android x64 emulator APK, and an Apple silicon simulator ZIP. These packages use test signing where the platform requires it. Install public versions from [GitHub Releases](https://github.com/keyvanarasteh/new-generation-coding/releases) or the store channel used by the project.

| Platform | Release output | Update path |
| --- | --- | --- |
| macOS 12+ | Notarized DMGs for Apple silicon and Intel | Settings → App updates downloads and verifies a release before restarting. |
| Windows x64 | NSIS installer with a Tauri update signature and optional SignPath Authenticode | Settings → App updates. Windows may show a SmartScreen warning for an installer that lacks Authenticode. |
| Linux x64 | AppImage and Debian package | Use Settings → App updates in the AppImage. For the Debian package, download and install the newer package. |
| Android 7+ | Signed universal APK and Play AAB | Google Play updates Play installs. Sideloaded copies offer a verified APK and open the system installer after confirmation. |
| iOS 15+ | Signed App Store Connect IPA | Install and update through TestFlight. See [TestFlight release operations](testflight.md). |

The desktop app checks GitHub on startup, when the connection returns, and periodically while an app window is open. Installing a signed update requires the learner to choose **Install and restart**. Prefer the matching architecture and use the same package channel for updates. A developer or CI build without the release key shows updates as unavailable.

## Refresh offline content

GitHub releases include a signed course index and compressed static content. The app checks for newer compatible content while running and on reconnect. Android also schedules a network-constrained background download with WorkManager. The operating system schedules or suspends background execution on mobile. The app verifies a staged download before using it and activates it on reopen so an open lesson stays stable. A failed refresh leaves the verified local copy available.

Apple store builds (every iOS build, and macOS built with `NGC_STORE_BUILD=1`) neither download nor load these packs. They run only the content inside the reviewed app, and a new lesson reaches them through a new build.

## Optional native analytics

Use a separate web stream for the native course if native and Pages reports need independent settings. Deploy the Cloudflare Worker in `analytics-relay/` with `GA4_MEASUREMENT_ID` and the server secret `GA4_API_SECRET`. Set `NGC_NATIVE_ANALYTICS_ENDPOINT` in the GitHub `native-release` environment to the HTTPS URL ending in `/page-views`. Without a configured relay, analytics stay off in the app. Verify the sender with a staging stream before enabling collection.

After an opt-in, the app queues real home and lesson opens for up to 48 hours and retries on reconnect. Withdrawal clears the local queue and random installation identifier. The relay throttles requests and deduplicates event IDs. Content downloads and update checks do not produce page views.

## Set up GitHub release signing

Create the `native-release` GitHub environment and put the signing configuration below there. Keep `native-ci` free of release credentials. Restrict deployments to native version tags and protect creation of those tags with a repository ruleset. Keep the updater private key and signing identities backed up securely. Replacing keys or changing the bundle identifier can break upgrades for existing installations.

| Scope | Actions variables | Actions secrets |
| --- | --- | --- |
| Desktop updater | `TAURI_UPDATER_PUBLIC_KEY` (contents of the Tauri `.key.pub` file) | `TAURI_SIGNING_PRIVATE_KEY` (contents of the private key file), `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` if set |
| macOS Developer ID | `MACOS_SIGNING_IDENTITY` | `APPLE_CERTIFICATE` (base64 Developer ID Application PKCS#12), `APPLE_CERTIFICATE_PASSWORD` |
| Apple notarization and TestFlight | `PUBLISH_TESTFLIGHT=true` to opt in to upload | `APPLE_API_KEY` (key ID), `APPLE_API_ISSUER`, `APPLE_API_KEY_P8` (App Store Connect private key contents) |
| Windows Authenticode | `SIGNPATH_ORGANIZATION_ID`, optional `SIGNPATH_PROJECT_SLUG` and `SIGNPATH_POLICY_SLUG` | `SIGNPATH_API_TOKEN` |
| Android | | `ANDROID_KEYSTORE` (base64), `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`, `ANDROID_STORE_PASSWORD` |
| macOS TestFlight | `PUBLISH_MACOS_TESTFLIGHT=true`, two `MACOS_APP_STORE_*_SIGNING_IDENTITY` | `MACOS_APP_STORE_*` profile and certificates; see [macOS delivery](testflight.md#macos-delivery) |
| iOS | `APPLE_TEAM_ID` | `IOS_CERTIFICATE` (base64 Apple Distribution PKCS#12), `IOS_CERTIFICATE_PASSWORD`, `IOS_MOBILE_PROVISION` (base64 App Store profile for `com.qrofessor.coding`) |
| Play internal testing upload | `PUBLISH_GOOGLE_PLAY=true` | `GOOGLE_PLAY_SERVICE_ACCOUNT` (service account JSON with release access) |

Use a dedicated Tauri updater key pair and a distribution profile assigned to the course bundle ID. Configure a course-specific SignPath project before enabling Authenticode. The workflow verifies that signature and creates the Tauri signature after Authenticode modifies the installer. Use an App Store Connect API key with access to the course record and the required upload permissions.

Set the `PUBLISH_*` flags as repository variables so GitHub can select the store jobs before it loads environment secrets. Create the store records using the bundle identifier before enabling uploads. Play may require the first bundle to be uploaded in the console and requires Play App Signing. A Play install and a sideloaded APK may use different certificate chains. Keep each installation on the channel where it started. CI uploads to Play internal testing and runs the [TestFlight distribution workflow](testflight.md) when enabled. Promote builds and manage tester groups, store review, and production rollout in the respective consoles. [Tauri updater](https://v2.tauri.app/plugin/updater/) · [Android signing](https://v2.tauri.app/distribute/sign/android/) · [iOS signing](https://v2.tauri.app/distribute/sign/ios/)

## Ship a version

1. Update the version in `src-tauri/tauri.conf.json` and `src-tauri/Cargo.toml`, refresh `src-tauri/Cargo.lock`, and merge after CI passes. Increase the stable SemVer for each release.
2. Push a tag matching that version from the verified main commit, such as `native-v0.1.1`. The tag runs the signed builds and optional store uploads. If the push event was skipped, dispatch the Native apps workflow against that same tag to run the release pipeline.
3. The release job verifies the updater signatures with the public key. It uploads the installers, SHA-256 checksums, signatures, and update manifest to a draft before publishing. The native updater reads `latest.json` from the repository's latest release. Keep **Latest** assigned to the newest native release.
4. Verify installing and upgrading each package on its platform. Open Turkish and Persian lessons offline, exercise a flowchart, and confirm progress survives an update. Test optional support with a mock endpoint in development.

For local development, install the [Tauri platform prerequisites](https://v2.tauri.app/start/prerequisites/), then run `npm ci`, `npm run icons:native`, and `npm run tauri -- build`. For a mobile target, run `npm run tauri -- android init` or `npm run tauri -- ios init` before generating icons. For Android, run `node scripts/native/prepare-android.mjs` after initialization. For iOS, run `node scripts/native/ios-icons.mjs` after generating icons to fill the catalog with the [course’s Apple artwork](brand.md). Use the matching `android build` or `ios build` command. CI regenerates the platform scaffolds with the pinned Tauri CLI. The Rust and npm lockfiles are tracked.
