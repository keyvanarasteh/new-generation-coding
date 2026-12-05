# TestFlight release operations

The [TestFlight distribution workflow](../.github/workflows/testflight.yml) uses the signed App Store Connect IPA published by the native release workflow. GitHub Actions builds the IPA with stable Xcode 26 and an opaque iOS asset catalog. The native workflow sets `CFBundleVersion` to its GitHub run number and verifies the signed IPA before staging it. The publisher checks the GitHub release checksum and the IPA’s bundle ID, marketing version, build number, and platform before sending it to Apple.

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

## Run or recover a release

Dispatch **TestFlight distribution** in GitHub Actions with a protected native tag that contains the workflow. The **Target native release tag** input can select an earlier release from the same repository. Operations for a release queue behind each other. For example, for `native-v0.1.3`:

```sh
gh workflow run testflight.yml --ref native-v0.1.3 -f operation=status
gh workflow run testflight.yml --ref native-v0.1.3 -f operation=publish
gh workflow run testflight.yml --ref native-v0.1.3 -f operation=distribute -f build_number=31
```

| Operation | Result |
| --- | --- |
| `status` | Shows matching iOS build numbers, processing, expiry, encryption metadata, and available tester groups. |
| `validate` | Runs Apple’s binary validation for the published IPA. |
| `upload` | Uploads the IPA once. Apple processes it asynchronously. |
| `distribute` | Waits for an existing build, fills missing notes, assigns selected groups, and submits external Beta App Review when enabled. Use this after an interrupted handoff. |
| `publish` | Validates the IPA identity and release checksum, uploads if Apple lacks the exact build, waits for processing, and runs distribution. |

Choose the exact build number from **status** when a marketing version has multiple builds. A failed, invalid, or expired build requires a new build number. A processing timeout can be retried with **distribute** while Apple finishes. Each run attaches a `testflight-report` artifact with the selected version, upload result, and handoff status. Successful upload and Beta App Review approval are separate App Store Connect states.
