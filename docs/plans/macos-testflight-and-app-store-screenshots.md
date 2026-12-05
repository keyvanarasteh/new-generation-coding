# macOS TestFlight and App Store screenshot handbook

## Release sequence

1. Check the [iOS release workflow](../testflight.md) for the signed build’s exact marketing version and build number. Confirm App Store Connect accepted it, processing reached `VALID`, and the intended internal group has the build. If upload succeeds and group assignment fails, use a distribution-only run with the exact build number.
2. Implement the macOS publisher on current `main`. Reuse the iOS App Store Connect client and its status and handoff logic with a macOS platform filter. Review and merge the publisher before starting App Store screenshot capture.
3. Use the merged commit’s native app artifacts to capture the screenshot set. Record the source commit, version, and device model alongside the images.

The macOS publisher follows qLar’s release flow. Check configuration before building, capture an upload receipt, and track Apple processing independently of tester-group handoff. A recovery run reuses the accepted build.

## Browser extension handoff for Apple setup

The course uses the existing explicit App ID `com.qrofessor.coding` and the existing **New Generation Coding** App Store Connect record for both platforms. The iOS profile and upload key are already configured. macOS signing and provisioning are pending. Check the portal first in case another operator completed any steps.

1. In the signed-in App Store Connect session, verify the Apple team against the repository’s `APPLE_TEAM_ID` and open **Apps → New Generation Coding → Distribution**. Check that the bundle ID is `com.qrofessor.coding`. If the sidebar has only iOS, choose **Add Platform → macOS → Add**. Verify both platforms appear on the same record. Use an Account Holder, Admin, or App Manager session for this step. Reuse the existing identifier and app record.
2. In Apple Developer **Certificates, Identifiers & Profiles**, find the existing explicit App ID by bundle ID. Verify it belongs to the same team and appears in the Mac App Store Connect profile picker. If the ID is missing from the picker, report the team and the screen that blocked progress. Preserve the existing capabilities and installed-app identity.
3. Inspect **Certificates** for a valid **Apple Distribution** or **Mac App Distribution** app-signing certificate and a **Mac Installer Distribution** certificate. Confirm that the maintainer has each matching private key in Keychain or in the approved backup. Reuse working identities. If an identity is missing, ask the maintainer for the matching CSR from Keychain, then use the portal to issue the required certificate. Keep the private key in Keychain or approved encrypted storage. The browser only needs the CSR and the resulting certificate download.
4. In **Profiles → +** under **Distribution**, choose **Mac App Store Connect**. Select the existing App ID and the distribution certificate that will sign the `.app`. Name the profile **New Generation Coding macOS App Store**, verify the bundle ID, certificate, and expiry, then download the `.provisionprofile` to a verified non-system location such as `/Volumes/Projects`. Set the destination before downloading. Treat the existing iOS profile and Developer ID signing configuration as separate channels.
5. Have the maintainer export password-protected PKCS#12 archives from Keychain if GitHub still needs either private key. In the course’s GitHub repository, open **Settings → Environments → native-release** and use the names below. Use the browser extension for credential entry only if it can transfer the values without showing them in chat, screenshots, or logs. Otherwise have the maintainer set them with the local GitHub CLI. Base64-encode the binary exports and profile without line breaks. Keep credential exports and temporary files off the macOS system disk and out of this repository.
6. Verify the macOS sidebar entry, profile name and expiry, and GitHub setting **names only**. Verify the existing **Internal QA** group is available for the first manual macOS build assignment. Report any missing identity or private key as a handoff. Leave macOS automatic publishing off until the publisher is merged and the protected release workflow has verified the package. Stop before any public App Store submission or tester invitation.

| Proposed `native-release` setting | Value supplied to CI |
| --- | --- |
| Secret `MACOS_APP_STORE_PROVISION_PROFILE` | Base64 Mac App Store Connect provisioning profile. |
| Secret `MACOS_APP_STORE_APP_CERTIFICATE` and `MACOS_APP_STORE_APP_CERTIFICATE_PASSWORD` | Base64 Apple Distribution or Mac App Distribution PKCS#12 and its export password. |
| Secret `MACOS_APP_STORE_INSTALLER_CERTIFICATE` and `MACOS_APP_STORE_INSTALLER_CERTIFICATE_PASSWORD` | Base64 Mac Installer Distribution PKCS#12 and its export password. |
| Variables `MACOS_APP_STORE_APP_SIGNING_IDENTITY` and `MACOS_APP_STORE_INSTALLER_SIGNING_IDENTITY` | Full Keychain names of the matching app and installer signing identities. |

The macOS publisher should use these names and reuse `APPLE_TEAM_ID`, `APPLE_API_KEY`, `APPLE_API_ISSUER`, and `APPLE_API_KEY_P8`. Read the values from the protected environment at job execution. See [Apple’s platform setup](https://developer.apple.com/help/app-store-connect/create-an-app-record/add-platforms/), [certificate types](https://developer.apple.com/help/account/certificates/certificates-overview/), and [provisioning profile setup](https://developer.apple.com/help/account/provisioning-profiles/create-an-app-store-provisioning-profile).

## macOS publisher

- [ ] Complete the browser handoff and confirm the profile and both signing identities are available to the protected release job. Verify that the App Store Connect key can perform the intended upload and group operations.
- [ ] Build a universal, App Sandbox-enabled `.app` on a hosted macOS runner and sign its `.pkg` for Mac App Store delivery. Keep the store build free of the GitHub desktop updater. Verify the embedded profile, signing identities, bundle identifier, both architectures, marketing version, and a build number that increases across macOS versions. Record and verify the package checksum before delivery.
- [ ] Support `status`, `validate`, `upload`, `distribute`, and `publish` from protected release tags. Use the exact macOS marketing version and build number for every lookup and handoff. Write a receipt after upload and attach a report from each operation. Default to internal groups and require explicit external-review opt-in. Preserve existing What to Test notes.
- [ ] Add a build and delivery toggle for macOS that can be enabled after App Store Connect provisioning. Keep the Developer ID DMGs and their update feeds on the existing GitHub Release channel.

### Acceptance checks

- The packaging job verifies the app and installer signatures, embedded profile, App Sandbox entitlement, bundle identity, and build number before upload.
- A macOS lookup or retry cannot select an iOS build with the same version and build number.
- A rerun after an accepted upload skips the binary and can complete group assignment independently. An empty group selection, missing export-compliance response, or unavailable signing credential produces a clear failure.
- The hosted workflow builds successfully. For the first configured run, App Store Connect shows the exact macOS build as `VALID` and the internal group lists it. Verify the existing iOS handoff and direct macOS update path after the shared code changes.

See [Tauri’s App Store packaging guide](https://tauri.app/distribute/app-store/), [Apple’s platform setup](https://developer.apple.com/help/app-store-connect/create-an-app-record/add-platforms/), and [Apple’s provisioning profile guide](https://developer.apple.com/help/account/provisioning-profiles/create-an-app-store-provisioning-profile).

## App Store screenshot capture

- [ ] Add repeatable capture scripts for the Tauri macOS app and the iOS simulator app. Run any required builds in GitHub Actions. Capture from the merged app with a fresh learner state, an explicit appearance, stable device status bars, and settled fonts and animations. Use hosted capture if running an app or simulator locally would create caches on the system disk.
- [ ] Capture the curriculum, a traced flowchart, a debugging activity, and a micro-exam. Include the localized navigation where it fits the device. Capture both an iPhone and an iPad because the current IPA supports both. Use the actual platform render at a supported App Store resolution, such as 2880 × 1800 on Mac, 1320 × 2868 on iPhone, and 2064 × 2752 on iPad.
- [ ] Save the PNGs and a small screenshot manifest to `.astro/app-store-screenshots/` in the working copy on `/Volumes/Projects`. Verify the backing volume and ignore rule before writing. Remove scratch files and keep the final local set for review.

### Acceptance checks

- The manifest identifies each screen, locale, device, pixel size, source commit, and app version. Each file opens at its recorded size with readable content and no debug chrome, notifications, or private data.
- The scripted capture produces at least one upload-ready image for each applicable platform and device family, plus the requested feature coverage. The screenshot set stays out of Git.

See [Apple’s screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications).
