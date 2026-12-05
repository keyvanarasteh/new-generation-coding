# Learner experience

Keep the course readable on small and large screens. Let the learner reach their current lesson, interact at their own pace, and return to the curriculum.

- Translate visible and assistive text in EN, TR, and FA. Use RTL and self-hosted Vazirmatn for Persian, and LTR for code and direction-sensitive identifiers. Preserve locale switching on the corresponding route.
- Follow the shared [color tokens and layout rules](../src/styles.css). Settings offers System, Light, and Dark. The [site menu](../src/components/SiteNavigation.astro) opens from the reading edge. The [lesson curriculum](../src/components/LessonContents.astro) uses a drawer on narrower screens and a sticky sidebar on wide screens.
- Use compact [curriculum cards](../src/components/TopicList.astro) on the [course home](../src/components/Course.astro) and keep topic disclosures operable without scripts. Let learners filter lessons by topic and title, start the first guide, or continue from the first unfinished lesson based on existing progress. Provide [lesson jumps](../src/components/Lesson.astro) to the scenario, activity, and task, plus [thumb-reachable navigation](../src/components/MobileNavigation.astro) on phones. Pair familiar action icons with localized visible labels or accessible names.
- Use native controls, visible focus, keyboard navigation, and a readable equivalent for diagrams. Motion should communicate a step or state and honor reduced motion. Keep core lesson content readable without JavaScript. The [assessment component](../src/components/Assessment.astro) uses native answers and worked explanations. JavaScript adds immediate scoring.
- Preserve the [install and offline behavior](../src/pwa/worker.js), locale-aware PWA routes, and the learner's choice of when to reload after an update. Show connection and update status in the header, and keep installation help in the footer. Verify the production build at the Pages base path. See [[tooling]].

- Native builds embed the whole course, store progress in the app webview, and use the localized [app update settings](../src/components/NativeSettings.astro). The desktop updater requests explicit installation. Mobile update delivery follows the install channel.

- Native offline content refresh validates the signed index and every asset before staging a version for the next app launch. Android can download a pending update through WorkManager and validates it before activation. Both native app update channels preserve learner confirmation.
