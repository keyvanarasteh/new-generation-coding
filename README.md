<div align="center">
  <h1>New Generation Coding</h1>
  <p><a href="README.tr.md" lang="tr">Türkçe proje rehberi</a> · <a href="README.fa.md" lang="fa">راهنمای فارسی پروژه</a></p>
  <a href="https://keyvanarasteh.github.io/new-generation-coding/">
    <img src="docs/media/course-home.png" alt="New Generation Coding homepage with the learning path and a flowchart preview" width="100%">
  </a>
  <p><strong>A free, open-source course for first-time programmers.</strong> Learn to explain a problem, draw and trace its logic, and verify the implementation in any language.</p>
  <p>
    <a href="https://keyvanarasteh.github.io/new-generation-coding/">Open the course in English</a> ·
    <a href="https://keyvanarasteh.github.io/new-generation-coding/tr/" lang="tr">Türkçe</a> ·
    <a href="https://keyvanarasteh.github.io/new-generation-coding/fa/" lang="fa">فارسی</a>
  </p>
  <p>
    <a href="https://github.com/keyvanarasteh/new-generation-coding/actions/workflows/deploy-pages.yml"><img src="https://github.com/keyvanarasteh/new-generation-coding/actions/workflows/deploy-pages.yml/badge.svg" alt="GitHub Pages build status"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-23694e" alt="Apache 2.0 license"></a>
  </p>
  <p><strong>105 micro-guides</strong> · <strong>14 micro-exams</strong> · <strong>3 languages</strong> · <strong>Installable for offline study</strong></p>
</div>

## Start learning

| Start here | What you’ll do |
| --- | --- |
| [Trace your first decision](https://keyvanarasteh.github.io/new-generation-coding/learn/first-decision/) | Predict whether a score passes and step through the flowchart, including the exact threshold. |
| [Follow the guided booking sequence](https://keyvanarasteh.github.io/new-generation-coding/#curriculum) | Take a room-booking rule from a plain-language requirement to a diagram, tests, and a focused code review. |
| [Try a micro-exam](https://keyvanarasteh.github.io/new-generation-coding/micro-exams/) | Choose a midpoint or final check for any module and follow the worked answers back to the relevant lessons. |
| [Build a capstone](https://keyvanarasteh.github.io/new-generation-coding/learn/port-capstone-project-to-second-language/) | Port a finished project to a second language and compare both implementations against the same fixtures. |

## Inside the course

| [Interactive flowchart](https://keyvanarasteh.github.io/new-generation-coding/learn/first-decision/) | [Debugging a loop](https://keyvanarasteh.github.io/new-generation-coding/learn/diagnose-off-by-one-loop-error/) |
| --- | --- |
| [![Flowchart showing the selected path for a score of 60](docs/media/flowchart-trace.png)](https://keyvanarasteh.github.io/new-generation-coding/learn/first-decision/) | [![Dark-mode lesson tracing the index and score at each step of a buggy loop](docs/media/loop-debugger.png)](https://keyvanarasteh.github.io/new-generation-coding/learn/diagnose-off-by-one-loop-error/) |
| Run a boundary case through the decision. | See which index the loop skips and inspect the focused code diff. |

| [Micro-exams](https://keyvanarasteh.github.io/new-generation-coding/micro-exams/) | [Persian mobile navigation](https://keyvanarasteh.github.io/new-generation-coding/fa/learn/first-decision/) |
| --- | --- |
| [![Problem-solving exam with selected answers and a worked explanation](docs/media/micro-exam.png)](https://keyvanarasteh.github.io/new-generation-coding/micro-exams/) | <a href="https://keyvanarasteh.github.io/new-generation-coding/fa/learn/first-decision/"><img src="docs/media/persian-mobile.png" alt="Right-to-left Persian curriculum drawer on a phone" width="180"></a> |
| Check an answer and open the guide that explains it. | Open the right-to-left curriculum drawer and find your current lesson. |

## How you learn

1. **Define the problem.** Write down the inputs, outputs, constraints, and what counts as success.
2. **Draw the logic.** Show the sequence, decisions, and loops in a flowchart.
3. **Predict the result.** Walk through a typical case and a boundary by hand. Include an invalid input when the problem defines how to handle it.
4. **Implement a small change.** Use your language’s tools and documentation. If you use an AI agent, give it the same plan and acceptance cases.
5. **Verify and commit.** Run the tests, inspect the output and diff, and commit an explainable change.

Each guide teaches one skill through a scenario, a prediction, a worked example, and a small task with a checkable result. The curriculum moves from problem solving and flowcharts through programming foundations, language workshops, planned coding with AI, testing and delivery, and practice projects. Python, JavaScript, and Go workshops share fixtures for selected contracts.

### Study at your own pace

- Search the curriculum or resume at your first unfinished lesson. Progress stays in your browser and carries across the three languages.
- Compare outcomes, sort cards, place steps in order, and trace changes in state. Keyboard controls, reduced motion, and text explanations are available.
- Install the course from **Install and offline access** in the footer. Once the site reports that the lessons are ready, the three curricula, activities, exams, and downloadable fixture files are available offline.
- The course opens in your device language when it is English, Turkish, or Persian. To choose another, use **Settings → Language**.
- Choose System, Light, or Dark in **Settings → Appearance**. Text uses your platform’s system font and type scale: SF with Apple’s text styles and Dynamic Type on iPhone, iPad, and Mac, and Roboto with Material 3 type roles on Android. Persian uses right-to-left layout and self-hosted Vazirmatn.

## Native apps

Use the same course offline on macOS, Windows, Linux, iOS, and Android. [App releases](https://github.com/keyvanarasteh/new-generation-coding/releases) · [Build, signing, and update guide](docs/native-apps.md)

## Run locally

Requires Node.js 22.23.4 or later and npm 9.6.5 or later.

```sh
npm ci
npm run dev
```

For a production preview under the GitHub Pages base path:

```sh
export SITE_BASE=/new-generation-coding/
npm run build
npm run preview
```

## Repository guide

| Path | What you’ll find |
| --- | --- |
| [`src/content/curriculum.ts`](src/content/curriculum.ts) | The seven modules, stable lesson IDs, and prerequisite order. |
| [`src/content/guides/`](src/content/guides/) and [`src/content/expansion/`](src/content/expansion/) | Localized guide activities, practice tasks, retrieval checks, and separate question and answer-key data. |
| [`src/components/`](src/components/) | Shared Astro layouts, diagrams, curriculum navigation, and assessments. |
| [`examples/`](examples/) | Shared cases and reference implementations in JavaScript, Python, and Go. |
| [`lat.md/`](lat.md/lat.md) | Teaching, accessibility, build, and delivery standards. |

## Verify a release

The [shared booking contract](examples/booking/cases.json) supplies the same three cases to the Python, JavaScript, and Go examples. The example checks also verify that the intentionally faulty comparison fails only the zero-seat case. The [expanded fixtures](examples/expanded/cases.json) contain 112 cases across 23 contracts. JavaScript and Python run every case. Go also runs the single-seat booking, group booking, and list-count contracts against the same expanded file. The JavaScript suite verifies that the cases catch 23 deliberately faulty implementations. Lessons link to their fixture JSON files for offline practice. Run the examples with Node.js, Python 3, and Go installed.

```sh
npm run test:examples
npx playwright install chromium
SITE_BASE=/new-generation-coding/ npm run build
npm test
```

Browser checks cover all localized lesson routes, several keyboard and visual activities, mobile Persian layout, reduced motion, the text fallback, project briefs, and saved completion.

<details>
<summary><b>Authoring, pilot, privacy, and publishing notes</b></summary>

### Author a guide

Choose a stable lesson ID, write the three localized versions, and place the ID once in the curriculum tree. Add the practice task and expected result under `src/content/practice.ts` or `src/content/expansion/`. Keep the learner-facing cases aligned across locales. The build validates IDs, prerequisites, and matching examples. Stable IDs preserve links and completion when a guide moves.

### Offline assets

The Astro build generates the legacy ICO, regular and maskable PNG icons, Apple touch icons, and light and dark Apple startup images from `public/favicon.svg`. It also writes a service worker for the completed static release. Apple startup variants are fetched separately from the offline course content. Test the PWA using a production build on HTTPS or localhost. [MDN web app manifests](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest) · [Apple web app launch images](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html)

### Beginner pilot

Use the **Guided booking sequence** from the curriculum. Ask the learner to explain the room rule, draw a flowchart, predict 0, 1, and 2 free seats, run the before-and-after tests, and review the change before committing it. Then ask them to attempt the booking project on their own.

For each step, record whether the learner completed it unaided, which hint they needed, and where the explanation or visual caused confusion. Collect the diagram, test output, and focused diff with the learner’s agreement. Record observations anonymously and keep individual submissions outside this public repository. Fix repeated points of confusion and repeat the same walkthrough with another beginner.

### Feedback, optional diagnostics, and legal notices

The site menu and footer link to localized feedback, settings, and legal pages. The menu opens from the left in English and Turkish and from the right in Persian. In **Settings → Language**, choose **Device language**, **English**, **Türkçe**, or **فارسی**. With Device language, the course root opens the matching translation. Links to a specific translation open as shared. An explicit choice opens every page in that language. In **Settings → Appearance**, choose **System**, **Light**, or **Dark**. The course saves explicit choices in this browser and applies them across languages and offline pages. The feedback form sends submissions to administrators using `POST https://qrofessor.com/api/public-feedback`. Core API can forward submissions to administrators via Telegram. It collects no contact fields or attachments. To contact the maintainer privately, use the email link on the feedback or privacy page.

Settings can capture one sanitized browser diagnostic locally. Capture starts off. After inspection, the learner can delete the draft or explicitly submit it to `POST https://qrofessor.com/api/telemetry/ingest`. Reports use a stable random request ID for retries. Neither submission path uses credentials, performs a background upload, or uploads raw error messages, stacks, or unrelated browser data. The service worker caches support and legal pages and leaves submissions on the network.

Automated submission tests intercept both endpoints. The public API’s preflight can be checked separately without creating a live report.

### Optional Google Analytics

Analytics stays off unless a GitHub Pages release has a configured GA4 web measurement ID and the learner opts in. English, Turkish, and Persian learners can change their choice in **Settings → Optional analytics**. The integration measures canonical home and lesson visits. It skips visits with a query string or fragment and excludes support, settings, legal, and offline pages.

Before enabling it, use a separate GA4 staging property to verify the actual tag requests and page views. In the GA4 web stream, turn off enhanced measurement, Google Signals, advertising personalization, and any Ads or additional tag destinations. In the stream's Google tag settings, also turn off every automatic event detection option and user-provided data capabilities, then publish the tag container; the Enhanced Measurement switch alone does not change them. Agree on the production property's access and retention, and check the sanitized request fields and withdrawal with Google Tag Assistant or GA4 DebugView. [Google page view configuration](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)

The integration passes its options with `gtag('set', …)` before `js` because the served tag configures itself on `js` and ignores a repeated `config`.

For production, set the GitHub Actions repository variable `PAGES_GA4_MEASUREMENT_ID` to the approved web stream ID and rerun the Pages workflow. Test a clean browser session before and after consenting. To disable collection for new releases, remove the variable and redeploy. Installed clients receive the new behavior when they apply the site update. Google keeps data already collected according to the property's settings.

The workflow runs a separate fixture build with a simulated tag and a test ID. The fixture is excluded from the Pages artifact and makes no requests to Google.

### Deploy to GitHub Pages

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. This is already configured for this repository. The workflow verifies pull requests and verifies, builds, and publishes `dist/` on pushes to `main`. It reads the public URL and base path from the repository’s Pages settings. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Use the deployment script to check the Pages build locally or redeploy the current remote `main` branch. The local build uses the dependencies installed by `npm ci`. Manual deployment requires an authenticated GitHub CLI.

```sh
scripts/deploy-page.sh --dry-run
scripts/deploy-page.sh
```

Follow deployments in the [GitHub Actions workflow](https://github.com/keyvanarasteh/new-generation-coding/actions/workflows/deploy-pages.yml).

</details>

## Contributing

Issues and pull requests are welcome, including lesson ideas, translations, accessibility improvements, and code fixes. Start with the [contribution guide](CONTRIBUTING.md), [LAT knowledge graph](lat.md/lat.md), and [PR label standards](docs/plans/pr-labels.md).

## License

[Apache License 2.0](LICENSE)

[Vazirmatn · SIL Open Font License 1.1](public/vazirmatn-ofl.txt)
