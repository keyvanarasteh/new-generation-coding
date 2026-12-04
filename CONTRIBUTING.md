# Contributing to New Generation Coding

Issues and pull requests are welcome. You can contribute a correction, an English, Turkish, or Persian translation, a micro-guide, a teaching diagram, an accessibility fix, a test, or an improvement to the site.

## Choose a change

- For a small fix, open a focused PR. Include the affected locale and lesson or page, the current behavior, and the expected result.
- For a new curriculum branch, integration, or data feature, first open an issue or join its existing discussion. Share your proposed scope and check for an open PR before implementing it. A draft PR with a plan and acceptance cases can be used for early review.
- Use [GitHub Issues](https://github.com/keyvanarasteh/new-generation-coding/issues) for public bug reports and feature ideas. Report security or privacy issues through the private contact listed on the [feedback page](https://keyvanarasteh.github.io/new-generation-coding/feedback/).

## Set up your fork

Fork the public repository and create a branch from upstream `main`. Use the Node.js and npm versions listed in [package.json](package.json).

```sh
git clone https://github.com/YOUR-GITHUB-USER/new-generation-coding.git
cd new-generation-coding
git remote add upstream https://github.com/keyvanarasteh/new-generation-coding.git
git fetch upstream
git switch -c docs/short-description upstream/main
npm ci
npm run dev
```

## Follow the course standards

Read [AGENTS.md](AGENTS.md) and the relevant [LAT notes](lat.md/lat.md) before editing.

| Area | What to include |
| --- | --- |
| Lessons and examples | Teach one skill per guide. Use a familiar scenario, ask for a prediction, show the logic, and give a practice task with an expected result. Keep stable lesson IDs and use one set of behavior cases across language implementations. |
| Translation and interface | Translate new learner-facing text and accessible names in EN, TR, and FA. Check Persian RTL and LTR code, keyboard focus, and relevant narrow and wide layouts. |
| Diagrams and motion | Use a diagram that helps learners trace a decision or state change. Provide readable text alongside it and honor reduced motion. |
| Browser data, PWA, and deployment | Preserve browser progress, offline reading, and the GitHub Pages base path. Mock external writes in tests and update the localized notices when data handling changes. |

Use original or appropriately licensed material and include applicable attribution. Contributions are published under the repository’s [Apache 2.0 license](LICENSE), subject to the notices for third-party material. Keep credentials, learner records, local planning files, private source material, and generated build output out of commits and PR attachments. Review the whole diff and verify any AI-assisted changes before submitting them.

## Verify and open a pull request

Run the checks relevant to your change. For site behavior or release changes, run the full set below. The shared examples need Python 3 and Go in addition to Node.js.

```sh
npm run test:examples
npx playwright install chromium
scripts/deploy-page.sh --dry-run
npm test
```

Run `lat check` when editing the knowledge graph. Mention the commands and results in the [PR template](.github/PULL_REQUEST_TEMPLATE.md), including any locale, browser, or device checks you could not run.

Push your branch to your fork and open one focused PR against upstream `main`. GitHub Actions verifies the PR. Publication runs after changes land on `main`. Apply the [activity and priority labels](docs/plans/pr-labels.md) if you have permission. Otherwise, maintainers handle labeling.
