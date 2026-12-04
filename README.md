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

The starter lesson follows a simple rule. A score of 60 or higher passes. Learners trace 59, 60, and 61, then give an agent those same inputs and expected results as tests. The full curriculum will follow the topics supplied by the course author.

## The site

The static Astro site serves English at `/`, Turkish at `/tr/`, and Persian at `/fa/`. The interface and lesson are translated in each language. Persian uses a right-to-left layout. The site uses semantic HTML, native controls, keyboard focus indicators, and a text equivalent for the diagram. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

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

## License

[Apache License 2.0](LICENSE)
