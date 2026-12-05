# Native updates and offline content refresh

This follow-up starts after the initial Tauri release. Use the existing localized course UI, stable lesson IDs, and app data directory. qLar’s desktop updater and Android package installer provide the reference flows.

## Implementation tasks

- [x] Extend the desktop updater to check on startup, reconnect, and a bounded interval while the app is running. Reuse Tauri’s signed updater and let learners choose when to install and restart.
- [x] Generate and sign the Android update manifest with the version, package identifier, release APK URL, size, and SHA-256.
- [ ] Verify the manifest with the course updater key on device. Download only course release assets and check the checksum, package ID, signing certificate, and increasing version code before handing the APK to the Android installer. Keep Play installs on their store channel.
- [ ] Publish a signed course content manifest separately from app installers. Version the content format and reject releases that require a newer app. Refresh the cache on reconnect and on a bounded schedule while the app runs. Use the operating system’s background scheduling APIs for supported suspended-app refresh, subject to its execution and network policies.
- [ ] Validate the manifest, resource paths, hashes, and limits before activating a new cached version. Keep the last verified cache and the installer’s bundled course available if a fetch fails, the device runs out of space, or a process stops during an update.
- [ ] Keep lesson completion, language, and appearance independent of cached content versions. Refresh open content at a normal navigation boundary so an in-progress activity stays usable.
- [ ] Add localized refresh and update states, keyboard-accessible controls, and privacy notice updates in English, Turkish, and Persian.
- [ ] Measure real home and lesson opens only after opt-in. If offline delivery is implemented, queue a bounded number of genuine views, flush each event once when connected, and discard the queue when consent is withdrawn. Use a controlled sender that keeps any analytics secret on the server. Exclude prefetch, cache refresh, and automated checks from measurement.

## Acceptance cases

| Scenario | Expected result |
| --- | --- |
| A learner opens a lesson offline | The app opens the verified cached or bundled lesson with fixtures and keeps progress local. |
| The connection returns while the app is open | The app checks for content and app updates without closing the current lesson. |
| A cache refresh is interrupted or a hash is wrong | The current verified version remains available after relaunch. |
| A valid desktop app update is available | The app offers installation and verifies the updater signature before restarting. |
| An Android APK is newer and signed by the same identity | The app opens the system installer after a learner action. A stale or mismatched package is rejected. |
| A Play-installed Android app checks for a release | Updates stay in Google Play. |
| The app refreshes 20 pages and a consenting learner opens one | Analytics records one eligible page view. Withdrawing consent clears pending events. |
| The app language is Persian | The update controls, status, and error feedback are localized and follow the RTL layout. |

Run release, offline, installer, and analytics checks on GitHub-hosted runners. Review Android and desktop installer behavior on real devices before distribution.
