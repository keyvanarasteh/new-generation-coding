# macOS TestFlight and App Store screenshot handbook

## Release sequence

1. Check the [iOS release workflow](../testflight.md) for the signed build’s exact marketing version and build number. Confirm App Store Connect accepted it, processing reached `VALID`, and the intended internal group has the build. If upload succeeds and group assignment fails, use a distribution-only run with the exact build number.
2. Implement the macOS publisher on current `main`. Reuse the iOS App Store Connect client and its status and handoff logic with a macOS platform filter. Review and merge the publisher before starting App Store screenshot capture.
3. Use the merged commit’s native app artifacts to capture the screenshot set. Record the source commit, version, and device model alongside the images.

The macOS publisher follows qLar’s release flow. Check configuration before building, capture an upload receipt, and track Apple processing independently of tester-group handoff. A recovery run reuses the accepted build.

## macOS publisher

- [ ] Add the macOS platform to the existing app record for `com.qrofessor.coding` and confirm that the protected release environment has an Apple Distribution or Mac App Distribution signing identity, a matching Mac App Store Connect provisioning profile, and a Mac Installer Distribution identity. Keep the three App Store Connect API credentials in `native-release`. Put any new certificate archives, passwords, and the profile in the same protected environment. The existing App Store Connect Developer-role key can upload builds. Verify Apple permissions for each requested group or review operation before relying on it.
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
