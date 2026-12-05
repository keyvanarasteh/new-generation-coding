# New Generation Coding

A 2026 guide for people learning to code from scratch. Start with a problem you can explain in everyday language. Draw the logic as a flowchart, work through a few examples by hand, and use a large language model (LLM) or coding agent to implement and test the solution.

**Our promise is a workflow you can apply in any programming language.** The problem, decisions, and expected results carry over. For the implementation, use your chosen language’s official documentation, tools, and tests.

## DevOps-style planned coding

Vibe coding can leave requirements implicit and bugs unchecked. This guide makes the work reviewable by giving the learner and the AI agent the same plan, concrete examples, and tests they can run.

1. **Define the problem.** Write down the inputs, expected outputs, and constraints.
2. **Draw the logic.** Show the sequence of actions and where decisions send the program.
3. **Work through examples.** Cover a typical input, a boundary, and an unexpected input when the problem defines how to handle it.
4. **Implement in small changes.** Give the agent the plan and expected results. Ask it to check the language’s documentation and explain its approach before editing.
5. **Verify and commit.** Run the tests, inspect the actual output and code changes, and commit once the result matches the plan.

The course follows a study-room booking rule from problem statement and flowchart through implementation, tests, and a reviewed Git commit. The same checks run in Python, JavaScript, and Go. Separate practice projects cover library checkout and classroom quiz scoring.

## The site

[Open the course on GitHub Pages](https://keyvanarasteh.github.io/new-generation-coding/)

The static Astro site serves English at `/`, Turkish at `/tr/`, and Persian at `/fa/`. The interface and lesson are translated in each language. Persian uses a right-to-left layout and self-hosted Vazirmatn. The site uses semantic HTML, native controls, keyboard focus indicators, and a text equivalent for the diagram. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Vazirmatn v33.003](https://github.com/rastikerdar/vazirmatn/releases/tag/v33.003)

### Curriculum and progress

The course has 105 micro-guides and 14 micro-exams across problem solving, flowcharts and logic, programming foundations, language workshops, DevOps-style planned coding with AI, testing and delivery, and practice projects. Each guide has its own address. Learners can compare outcomes, classify cards, order steps, or trace a process before revealing the explanation. Motion honors the browser’s reduced-motion preference.

Start with the first lesson from the homepage, search lesson and topic titles, or open a topic card to browse its lessons. Once you mark a lesson done, **Continue learning** links to the first unfinished lesson in curriculum order. The guided booking sequence expands from the curriculum. In a lesson, use the links below the title to jump to the scenario, activity, or learner task. On phones, the bottom bar keeps Home, Curriculum, and Settings within reach. Marking a lesson as done updates the curriculum progress meter. Open **Curriculum** from a lesson on a phone or tablet, or use the sidebar on a wide display. Progress is stored in the current browser and restored on later visits, including when switching between English, Turkish, and Persian. Clearing site data resets progress. The new problem-solving and flowchart guides end with short retrieval checks. Open **Micro-exams** from the curriculum to try the two problem-solving assessments with explanations and review links. Scores stay within the page.

The classification tree lives in `src/content/curriculum.ts` and supports up to six category levels. To add a micro-guide, choose a stable ID, write the three localized versions in the matching file under `src/content/guides/`, and place the ID in the tree. The build validates that each guide appears exactly once and that its activity has corresponding examples in all three languages. Lesson links and completion records use the ID, so you can move a guide to another category without breaking links or progress.

### Teaching format

Each guide explains why the skill matters, introduces an everyday scenario, invites a prediction, and demonstrates the result. The learner then gets a small task, a common mistake, and a check for the artifact they should produce. The three project briefs include basic, intermediate, and stretch variants, plus criteria for logic, verification, and review.

Classification and purpose live in `src/content/curriculum.ts`. Each guide’s scenario and activity live in `src/content/guides/`. `src/content/practice.ts` gives every lesson a localized task and an expected result to check. The guide and its task share the same stable lesson ID.

### Beginner pilot

Use the **Guided booking sequence** from the curriculum. Ask the learner to explain the room rule, draw a flowchart, predict 0, 1, and 2 free seats, run the before-and-after tests, and review the change before committing it. Then ask them to attempt the booking project on their own.

For each step, record whether the learner completed it unaided, which hint they needed, and where the explanation or visual caused confusion. Collect the diagram, test output, and focused diff with the learner’s agreement. Record observations anonymously and keep individual submissions outside this public repository. Fix repeated points of confusion and repeat the same walkthrough with another beginner.

### Install and read offline

Open **Install and offline access** in the site footer. Use the browser’s install control or Add to Home Screen on Safari. The app opens in the language you installed from. Once the footer reports that lessons are available offline, all three curricula and their lesson activities are available in that browser, including pages you have never opened. Progress remains in browser storage. The header shows when the browser is offline or a release is ready. Use **Reload to update** when you have finished your current activity and are back online.

The Astro build generates the legacy ICO, regular and maskable PNG icons, Apple touch icons, and light and dark Apple startup images from `public/favicon.svg`. It also writes a service worker for the completed static release. Apple startup variants are fetched separately from the offline course content. Test the PWA using a production build on HTTPS or localhost. [MDN web app manifests](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest) · [Apple web app launch images](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html)

### Feedback, optional diagnostics, and legal notices

The site menu and footer link to localized feedback, settings, and legal pages. The menu opens from the left in English and Turkish and from the right in Persian. In **Settings → Appearance**, choose **System**, **Light**, or **Dark**. The course saves an explicit choice in this browser and applies it across languages and offline pages. Public feedback uses `POST https://qrofessor.com/api/public-feedback` and warns learners about possible public visibility before sending. It collects no contact fields or attachments. To contact the maintainer privately, use the email link on the feedback or privacy page.

Settings can capture one sanitized browser diagnostic locally. Capture starts off. After inspection, the learner can delete the draft or explicitly submit it to `POST https://qrofessor.com/api/telemetry/ingest`. Reports use a stable random request ID for retries. Neither submission path uses credentials, performs a background upload, or uploads raw error messages, stacks, or unrelated browser data. The service worker caches support and legal pages and leaves submissions on the network.

Automated submission tests intercept both endpoints. The public API’s preflight can be checked separately without creating a live report.

### Optional Google Analytics

Analytics stays off unless a GitHub Pages release has a configured GA4 web measurement ID and the learner opts in. English, Turkish, and Persian learners can change their choice in **Settings → Optional analytics**. The integration measures canonical home and lesson visits. It skips visits with a query string or fragment and excludes support, settings, legal, and offline pages.

Before enabling it, use a separate GA4 staging property to verify the actual tag requests and page views. In the GA4 web stream, turn off enhanced measurement, Google Signals, advertising personalization, and any Ads or additional tag destinations. In the stream's Google tag settings, also turn off every automatic event detection option and user-provided data capabilities, then publish the tag container; the Enhanced Measurement switch alone does not change them. Agree on the production property's access and retention, and check the sanitized request fields and withdrawal with Google Tag Assistant or GA4 DebugView. [Google page view configuration](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)

The integration passes its options with `gtag('set', …)` before `js` because the served tag configures itself on `js` and ignores a repeated `config`.

For production, set the GitHub Actions repository variable `PAGES_GA4_MEASUREMENT_ID` to the approved web stream ID and rerun the Pages workflow. Test a clean browser session before and after consenting. To disable collection for new releases, remove the variable and redeploy. Installed clients receive the new behavior when they apply the site update. Google keeps data already collected according to the property's settings.

The workflow runs a separate fixture build with a simulated tag and a test ID. The fixture is excluded from the Pages artifact and makes no requests to Google.

### Verify a release

The [shared booking contract](examples/booking/cases.json) supplies the same three cases to the Python, JavaScript, and Go examples. The example checks also verify that the intentionally faulty comparison fails only the zero-seat case. The [expanded fixtures](examples/expanded/cases.json) contain 112 cases across 23 contracts. JavaScript and Python run every case. Go also runs the single-seat booking, group booking, and list-count contracts against the same expanded file. The JavaScript suite verifies that the cases catch 23 deliberately faulty implementations. Lessons link to their fixture JSON files for offline practice. Run the examples with Node.js, Python 3, and Go installed.

```sh
npm run test:examples
npx playwright install chromium
SITE_BASE=/new-generation-coding/ npm run build
npm test
```

Browser checks cover all localized lesson routes, several keyboard and visual activities, mobile Persian layout, reduced motion, the text fallback, the three project briefs, and saved completion.

### Run locally

Requires Node.js 22.23.4 or later and npm 9.6.5 or later.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to serve that build locally. For a host that serves the site under a subpath, set `SITE_BASE` at build time.

```sh
SITE_BASE=/new-generation-coding/ npm run build
```

Localized copy lives in `src/content/en.ts`, `src/content/tr.ts`, and `src/content/fa.ts`. Shared markup lives in `src/components/`.

### Deploy to GitHub Pages

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. This is already configured for this repository. The workflow verifies pull requests and verifies, builds, and publishes `dist/` on pushes to `main`. It reads the public URL and base path from the repository’s Pages settings. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Use the deployment script to check the Pages build locally or redeploy the current remote `main` branch. The local build uses the dependencies installed by `npm ci`. Manual deployment requires an authenticated GitHub CLI.

```sh
scripts/deploy-page.sh --dry-run
scripts/deploy-page.sh
```

Follow deployments in the [GitHub Actions workflow](https://github.com/keyvanarasteh/new-generation-coding/actions/workflows/deploy-pages.yml).

## Contributing

Issues and pull requests are welcome, including lesson ideas, translations, accessibility improvements, and code fixes. Start with the [contribution guide](CONTRIBUTING.md), [LAT knowledge graph](lat.md/lat.md), and [PR label standards](docs/plans/pr-labels.md).

## License

[Apache License 2.0](LICENSE)

[Vazirmatn · SIL Open Font License 1.1](public/vazirmatn-ofl.txt)
