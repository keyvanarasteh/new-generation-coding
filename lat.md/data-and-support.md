# Browser data and support

Completion, language, and appearance are stored in the current browser. Support submissions are deliberate learner actions and have localized privacy and storage notices.

- [Progress](../src/scripts/progress.ts) is keyed by lesson ID and shared between language variants. Retain saved completion when reorganizing lessons. Preserve local reading and marking behavior when offline.
- [Appearance](../src/components/PwaHead.astro) follows the device until a learner chooses a mode. The [language choice](../src/components/SettingsPage.astro) works the same way. Both overrides are scoped to the Pages base and shared across locale variants.
- [Feedback](../src/support/feedback.ts) requires acknowledgment that submissions go to administrators. Core API can forward feedback to administrators via Telegram. [Diagnostics](../src/support/diagnostics.ts) start off, retain one sanitized local draft when enabled, and require review and an explicit send. Mock these writes in tests.
- [Optional analytics](../src/analytics/client.ts) runs on configured Pages releases after browser consent. It measures public home and lesson views, keeps the choice separate from progress and diagnostics, and disables the tag when consent is withdrawn. Release instructions and property checks are in the [README](../README.md). Each visit counts once, including a return through history; open tabs follow a choice saved elsewhere, and a failed tag load is retried on reconnect without replaying pages opened offline.
- Update the [localized legal notices](../src/support/legal.ts) when changing what the browser stores, what data leaves the device, or who receives it. Record decisions and tests for any change that adds external measurement or account data.

- Native analytics uses an explicit local opt-in, a bounded queue of genuine course page opens, and a [server-side relay](../analytics-relay/index.mjs). It clears queued events and the installation identifier when consent is withdrawn. Cache downloads and update checks are excluded from measurement.
