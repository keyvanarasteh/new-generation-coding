# Learner experience

Keep the course readable on small and large screens. Let the learner reach their current lesson, interact at their own pace, and return to the curriculum.

- Translate visible and assistive text in EN, TR, and FA. Use RTL and self-hosted Vazirmatn for Persian, and LTR for code and direction-sensitive identifiers. Preserve locale switching on the corresponding route.
- Follow the shared [color tokens and layout rules](../src/styles.css). Settings offers System, Light, and Dark. The [site menu](../src/components/SiteNavigation.astro) opens from the reading edge. The [lesson curriculum](../src/components/LessonContents.astro) uses a drawer on narrower screens and a sticky sidebar on wide screens.
- Use native controls, visible focus, keyboard navigation, and a readable equivalent for diagrams. Motion should communicate a step or state and honor reduced motion. Keep core lesson content readable without JavaScript.
- Preserve the [install and offline behavior](../src/pwa/worker.js), locale-aware PWA routes, and the learner's choice of when to reload after an update. Verify the production build at the Pages base path. See [[tooling]].
