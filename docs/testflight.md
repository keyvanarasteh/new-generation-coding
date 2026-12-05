# TestFlight release operations

The same workflow and App Store Connect client deliver iOS and macOS. Both use bundle ID `com.qrofessor.coding` on the **New Generation Coding** record. iOS is the default platform. See [macOS delivery](#macos-delivery) for the Mac App Store package.

The [TestFlight distribution workflow](../.github/workflows/testflight.yml) uses the signed App Store Connect IPA published by the native release workflow. GitHub Actions builds the IPA with Xcode 27 (minimum iOS 15) and an opaque iOS asset catalog. The native workflow sets `CFBundleVersion` to its GitHub run number and verifies the signed IPA before staging it. The publisher checks the GitHub release checksum and the IPA’s bundle ID, marketing version, build number, and platform before sending it to Apple.

## Configuration

Keep the Apple credentials in the protected `native-release` environment. Both the automatic release job and the manual TestFlight job load credentials directly from that environment and use the same publishing action. The signed native release provisions the IPA with the separate certificate and profile listed in the [native release guide](native-apps.md).

| Setting | Purpose |
| --- | --- |
| Environment secrets `APPLE_API_KEY`, `APPLE_API_ISSUER`, `APPLE_API_KEY_P8` | App Store Connect team key ID, issuer ID, and private key contents. |
| Repository variable `PUBLISH_TESTFLIGHT=true` | Runs TestFlight publication after GitHub publishes a native release. |
| Optional environment variable `TESTFLIGHT_APP_ID` | Confirms the numeric App Store Connect app ID. The publisher always checks the bundle ID from Tauri configuration. |
| Optional environment variable `TESTFLIGHT_GROUPS` | Comma-separated tester-group names. The default selects internal groups. |
| Optional environment variable `TESTFLIGHT_NOTES_JSON` | Maps App Store Connect locale codes to What to Test notes. An English note with the specific GitHub release link is used by default. Existing nonempty notes are preserved. |
| Optional environment variable `TESTFLIGHT_SUBMIT_EXTERNAL_REVIEW=true` | Allows the automated release to submit explicitly named external groups for Beta App Review. A manual dispatch always uses its own external-review checkbox. |

Internal groups with access to all builds receive the build through Apple. The workflow assigns the remaining selected groups after Apple reports the build valid. Use a credential with permission for the intended Apple action. A Developer-role credential supports binary uploads. Tester-group assignment and external Beta App Review can require an App Manager or administrator. Export-compliance questions remain in App Store Connect. [Apple upload roles](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/) · [Tester-group roles](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-testers-to-builds)

## Export compliance

`src-tauri/Info.plist` (macOS) and `src-tauri/Info.ios.plist` set `ITSAppUsesNonExemptEncryption` to `false`, so new builds do not wait on App Store Connect’s “Missing Compliance” question. On iOS and macOS, HTTPS uses Apple’s operating-system TLS; the app bundles only signature verification and hashing for downloaded updates. [`check-apple-tls.sh`](../scripts/native/check-apple-tls.sh) fails the build if an encryption library such as `rustls` returns. Review this answer before adding encryption. Builds made before this change bundle `rustls`, so do not give them the same answer. A build uploaded without the key keeps its own state under **TestFlight → Manage**.

## Run or recover a release

Dispatch **TestFlight distribution** in GitHub Actions with a protected native tag that contains the workflow. The **Target native release tag** input can select an earlier release from the same repository. Operations for a release queue behind each other. For example, for `native-v0.1.3`:

```sh
gh workflow run testflight.yml --ref native-v0.1.3 -f operation=status
gh workflow run testflight.yml --ref native-v0.1.3 -f operation=publish
gh workflow run testflight.yml --ref native-v0.1.3 -f operation=distribute -f build_number=31
```

The table names the iOS IPA; with `platform=macos` the same operations use the macOS package and macOS builds.

| Operation | Result |
| --- | --- |
| `status` | Shows matching iOS build numbers, processing, expiry, encryption metadata, and available tester groups. |
| `validate` | Runs Apple’s binary validation for the published IPA. |
| `upload` | Uploads the IPA once. Apple processes it asynchronously. |
| `distribute` | Waits for an existing build, fills missing notes, assigns selected groups, and submits external Beta App Review when enabled. Use this after an interrupted handoff. |
| `publish` | Validates the IPA identity and release checksum, uploads if Apple lacks the exact build, waits for processing, and runs distribution. |

Choose the exact build number from **status** when a marketing version has multiple builds. A failed, invalid, or expired build requires a new build number. A processing timeout can be retried with **distribute** while Apple finishes. Each run attaches a `testflight-report-ios` or `testflight-report-macos` artifact with the selected version, upload result, and handoff status. Successful upload and Beta App Review approval are separate App Store Connect states.

## macOS delivery

Set the repository variable `PUBLISH_MACOS_TESTFLIGHT=true` to enable it. After the GitHub release publishes, the `macos-testflight` job builds a universal, App Sandbox-enabled app, signs it and its installer, verifies both, and attaches `New-Generation-Coding-macOS-AppStore.pkg` with `SHA256SUMS-macOS-AppStore.txt` to the release. The package is for Apple only; learners install Developer ID DMGs or use TestFlight. A failure here leaves the other installers and their update feeds published.

| `native-release` setting | Value |
| --- | --- |
| Secret `MACOS_APP_STORE_PROVISION_PROFILE` | Base64 Mac App Store Connect profile **New Generation Coding macOS App Store** (expires 2027-07-12). |
| Secrets `MACOS_APP_STORE_APP_CERTIFICATE`, `MACOS_APP_STORE_APP_CERTIFICATE_PASSWORD` | Base64 Apple Distribution PKCS#12 and its export password. |
| Secrets `MACOS_APP_STORE_INSTALLER_CERTIFICATE`, `MACOS_APP_STORE_INSTALLER_CERTIFICATE_PASSWORD` | Base64 Mac Installer Distribution PKCS#12 and its export password. |
| Variables `MACOS_APP_STORE_APP_SIGNING_IDENTITY`, `MACOS_APP_STORE_INSTALLER_SIGNING_IDENTITY` | Full Keychain names of the two identities. |

Both Apple store packages include [`PrivacyInfo.xcprivacy`](../src-tauri/PrivacyInfo.xcprivacy). [`check-privacy-manifest.sh`](../scripts/native/check-privacy-manifest.sh) fails CI when the binary imports a required-reason API that the manifest does not declare. Pull requests also launch a sandboxed copy of the Mac store app to catch startup crashes.

It also reuses `APPLE_TEAM_ID` and the three App Store Connect key secrets. To store the five secrets:

1. In [Apple Developer profiles](https://developer.apple.com/account/resources/profiles/list), download **New Generation Coding macOS App Store** to a folder outside the repository.
2. Run `scripts/native/set-macos-appstore-secrets.sh PROFILE` and allow the Keychain prompts. It exports the two identities in memory under a random password and pipes them to GitHub, so no `.p12` file is written.

If Keychain refuses the export, export both identities from Keychain Access as password-protected `.p12` files and run `scripts/native/set-macos-appstore-secrets.sh PROFILE APP.p12 INSTALLER.p12`.

The Apple Distribution certificate, installer certificate, and profile expire in July 2027.

`status`, `validate`, `upload`, `distribute`, and `publish` accept `-f platform=macos` and select only macOS builds:

```sh
gh workflow run testflight.yml --ref native-v0.1.4 -f platform=macos -f operation=status
```

A release tag must contain the macOS publisher. Recover with **Re-run failed jobs**; re-running every job of an already published release skips store delivery. If a run fails after the package was attached, re-running the job reuses that package. Apple build numbers come from the Native apps run number.

## App Store screenshots

The [App Store screenshots workflow](../.github/workflows/app-store-screenshots.yml) builds the app with the `capture` feature and records the curriculum, a traced flowchart, a loop-debugging activity, the micro-exams, and Persian navigation on Mac, iPhone, and iPad. Release builds never enable that feature. Screens are defined in [`scripts/screenshots/screens.json`](../scripts/screenshots/screens.json).

```sh
gh workflow run app-store-screenshots.yml --ref main
scripts/screenshots/fetch.sh RUN_ID
```

`fetch.sh` writes the PNGs and `manifest.json` to the Git-ignored `.astro/app-store-screenshots/`. Review every image before uploading it to App Store Connect.
