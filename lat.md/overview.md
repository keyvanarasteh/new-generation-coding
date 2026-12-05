# Site architecture

The Apache-2.0 course is a static Astro site deployed to GitHub Pages. Public lesson routes render at build time and introductory content remains usable without JavaScript.

- [Astro configuration](../astro.config.mjs) sets the static output, site URL, and project base. Keep generated links, asset URLs, and the service worker inside that base.
- [Shared layout](../src/components/SiteLayout.astro) supplies semantic page structure, locale alternates, language and platform detection, appearance, and navigation. English uses the project root, Turkish uses `tr/`, and Persian uses `fa/`.
- [Curriculum](../src/content/curriculum.ts) defines the course tree. All locale variants share the same lesson IDs and completion records. See [[teaching]] and [[data-and-support]].
- The tracked knowledge graph is public. Local planning notes, machine paths, private references, credentials, and learner data stay outside commits and the Pages artifact. See the [agent instructions](../AGENTS.md).

- The [Tauri app](../src-tauri/tauri.conf.json) bundles a separate root-scoped Astro output for macOS, Windows, Linux, Android, and iOS. The same curriculum, layouts, and locale routes are used in both outputs. See [[tooling]].
