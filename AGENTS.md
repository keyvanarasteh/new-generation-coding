# New Generation Coding agent instructions

Read this file, [README.md](README.md), and the relevant [LAT knowledge graph](lat.md/lat.md) nodes before changing the repository. If `plan/README.md` exists, open it and follow its reading map for the area you are changing. The local plan is Git-ignored and contains the maintainer’s handbooks and reference paths. A fresh clone can work from these instructions, the README, and the current implementation. Keep local planning files, external private source, and learner data out of commits and the published site.

## Teaching and curriculum

- Teach complete beginners to solve problems using flowcharts, concrete cases, and traceable logic. The course promise is a workflow learners can apply in any programming language. Use familiar, non-trading scenarios and show how the same behavior transfers across languages.
- Teach DevOps-style planned coding with LLMs and agents. Define inputs, outputs, constraints, and acceptance cases. Draw and trace the logic, give the agent a small checkable task, review its plan and diff, run the checks, and commit explainable changes. Show how explicit requirements and repeatable checks address gaps common in vibe coding.
- Each micro-guide teaches one skill. Explain why it matters, set up a concrete scenario, ask for a prediction, demonstrate the behavior, and give a small task with a common mistake and an expected result the learner can check.
- Keep `src/content/curriculum.ts` and the localized lesson content in sync. Use a stable locale-independent lesson ID and include it once in the curriculum. Keep categories at six levels or fewer. Completion uses those IDs in browser storage and is shared between language versions. Preserve existing links and progress when moving lessons.

## Site and delivery

- Keep the course static on Astro and GitHub Pages. Preserve the project base path, the Apache 2.0 license, and the EN, TR, and FA routes. Translate all learner-facing changes, including interaction feedback and accessible names. Persian uses RTL layout and code uses LTR where needed.
- Use accessible semantic markup, keyboard controls, visible focus, and a readable text equivalent for each teaching diagram. Let motion explain the selected step or state and respect reduced-motion preferences. Keep core lesson content readable with JavaScript disabled.
- Preserve local progress and the installable offline course. Prefer the existing PWA components and generated assets. Let learners apply an available update when they are ready to reload.
- Keep feedback and diagnostic submissions deliberate and consistent with the legal pages. Diagnostic capture starts disabled, stores one sanitized local draft, and requires explicit review and submission. Mock support writes in tests.
- Verify the relevant behavior before delivery. For release verification, run the shared language examples, build using the Pages base path, and run the browser suite. See the README for commands and the deployment workflow.

## Pull requests

- Use the [PR template](.github/PULL_REQUEST_TEMPLATE.md) and apply one activity and one priority from the [PR label standards](docs/plans/pr-labels.md). Include planned tasks and acceptance cases in plan-only drafts.
- Update the relevant LAT node when behavior or repository standards change. Run `lat check` after editing the graph.
