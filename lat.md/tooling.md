# Checks and contribution

Keep each pull request focused, record what you verified, and follow the build and publication workflow for the static Pages site.

- Use the Node.js and npm versions in [package.json](../package.json). Install dependencies with `npm ci`.
- Verify a release with `npm run test:examples`, `scripts/deploy-page.sh --dry-run`, and `npm test` after installing Playwright Chromium. Run `lat check` whenever the graph changes. Keep section openings short and links current.
- For UI changes, test the affected EN, TR, and FA routes, including RTL, keyboard use, and narrow and wide viewports. Check reduced motion, storage, and offline behavior where relevant. Distinguish automated checks from physical device checks.
- The [GitHub workflow](../.github/workflows/deploy-pages.yml) verifies pull requests. A successful push to `main` also deploys the built site. Confirm the deployment and the affected live routes when publishing a change.
- Start with the [public contribution guide](../CONTRIBUTING.md) for fork setup, eligible changes, and verification. Follow the [pull request template](../.github/PULL_REQUEST_TEMPLATE.md) and [triage label standards](../docs/plans/pr-labels.md). Plan-only drafts should contain task checkboxes and acceptance cases. Use a separate PR for unrelated changes.

- The [native workflow](../.github/workflows/native-apps.yml) builds installers and mobile artifacts on hosted runners. A version tag publishes signed artifacts and a verified asset manifest together. See the [native release guide](../docs/native-apps.md) for signing and store setup. Apple store builds run only bundled course content and carry a privacy manifest that CI checks against the binary.

- The native workflow checks that the signed IPA contains the exact GitHub workflow run number before staging it. The [TestFlight workflow](../.github/workflows/testflight.yml) uses the native release environment to verify and upload the IPA, check Apple processing, and distribute an exact build to its configured beta groups. See the [TestFlight release guide](../docs/testflight.md) for status and handoff retries.
