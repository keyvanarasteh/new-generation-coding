# Align course UX with the LocalLM panel design system

Status: plan-only draft awaiting implementation.

Restyle the course's visual language — color tokens, surfaces, typography roles, radii, shadows, control styling, navigation chrome, and motion — so every view matches the LocalLM panel design system (an apple.com-derived `--sk-*` token language), while keeping all existing course behavior. Implementation replicates token values and styling patterns only; no external source is committed to this repository.

## Reference

- Values in this plan were checked against the panel at LocalLM `master` `701356d` (2026-12-08): `panel/src/styles/` (`apple-tokens.css`, `motion.css`, `focus.css`, `typography.css`, `ui-controls.css`), `panel/src/lib/timing.ts`, and the specs in `panel/docs/`.
- Two upstream changes are pending and are rechecked in task 1: the component and parity work in LocalLM PR #31 (adds a global `[hidden]` reset and more components), and the panel's accessibility and QA phase, which may change focus and contrast rules.
- The LocalLM "Local Grid" branding (LocalLM PR #41) is LocalLM's own identity. It is not imported here; the [course mark](../../docs/brand.md) stays.
- Mapping, not copying: the panel themes with `.theme-dark` and `.theme-light` classes plus `prefers-color-scheme`; the course keeps its `data-color-mode` attribute and `light-dark()` tokens and only takes the panel's values.

## Scope and constraints

- In scope: `src/styles.css`, the scoped styles in `CourseSplash`, `Flowchart`, `Assessment`, `AnalyticsConsent`, `PwaControls`, and `MicroExams`, component markup where chrome changes, inline scripts that hardcode UI timings, theme-color and manifest/startup assets, tests, and the [experience LAT node](../../lat.md/experience.md).
- Out of scope: curriculum content, lesson IDs, PWA and progress behavior, network timeouts, native Rust code and LocalLM branding assets. The separately approved [Step by Step course mark](../../docs/brand.md) is included on this branch.
- Keep: the System/Light/Dark choice with `data-color-mode`; platform typography (Apple text roles with SF and Dynamic Type, Material 3 roles with Roboto, Vazirmatn with natural spacing for Persian); logical properties for RTL; `prefers-reduced-motion` gating; `forced-colors` support in the flowchart; visible focus and keyboard operation; core content readable without JavaScript; contrast targets enforced by the browser suite.

## Panel values to replicate

| Area | Panel value |
| --- | --- |
| Accent and buttons | `#0071e3` fill, hover `#0077ed`, active `#006edb`; dark-mode link `rgb(41 151 255)`; 980px radius; disabled opacity 0.42 |
| Body colors | light `rgb(29 29 31)` on `#fff`; dark `rgb(245 245 247)` on `#000` |
| Focus ring | 2px solid `#0071e3` outline at 3px offset on every interactive element; dark mode uses the alt color (white); coarse pointers 3px at 4px offset |
| Input focus | border plus `box-shadow: 0 0 0 3px rgb(0 113 227 / 0.2)` halo |
| Easings | primary `cubic-bezier(0.4, 0, 0.6, 1)`, decelerate `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, settle `cubic-bezier(0.28, 0.11, 0.32, 1)` |
| Durations | instant 20ms, fade 120ms, hover 150ms, press 200ms, fast 240ms, curtain 320ms, gallery 500ms, reveal 700ms, spinner 0.8s, shimmer 1.4s, pulse 2s |
| Interaction scale | hover 1.01, button press 0.98, interactive-card press 0.99, card media hover 1.02 |
| Entrances | fade-up from 24px; page transitions fade by default |
| Type | body 17px / 1.47059 / −0.022em; body-reduced 14px / 1.42859 / −0.016em; fine print 12px / 1.33337 / −0.01em; headings 600 |
| Radii | 12px inputs, dropdowns, callouts; 18px cards, modals, tiles; 28px large cards; 980px pills; 50% round icons and avatars |
| Elevation | cards from fills and hairlines with `box-shadow: none`; flyouts `0 12px 32px rgb(0 0 0 / 0.12)`; modals `0 24px 64px rgb(0 0 0 / 0.24)`; segmented thumb `0 3px 8px rgb(0 0 0 / 0.12), 0 3px 1px rgb(0 0 0 / 0.04)` |
| Glass | `backdrop-filter: saturate(180%) blur(20px)` on headers; `blur(20px)` on scrims |
| Script timings | flyout intent in 80ms and out 120ms, search debounce 220ms, toast removal 200ms; scripts read one timing module, never raw milliseconds |

## Implementation tasks

Work order: implement every task first, then run the verification once at the end (see Verification). Do not run the build, browser suite, or native suite after each task.

1. [ ] Recheck the panel reference: compare `panel/src/styles/`, `panel/src/lib/timing.ts`, and `panel/docs/` at the current LocalLM `master` with the table above, and update the table if they changed. Repeat after LocalLM PR #31 merges and after the panel accessibility phase lands.
2. [ ] Add the panel token layer to `src/styles.css`: the `--sk-*` fills, glyphs, accent and status colors, focus, and button tokens as `light-dark()` values on `:root`, themed by `data-color-mode` and `color-scheme`. Re-point the existing course tokens (`--canvas`, `--paper`, `--elevated`, `--ink`, `--muted`, `--accent`, `--soft`, `--line`, `--control-line`, `--focus`, the status and surface pairs, and the button tokens) at the new values so scoped styles keep working.
3. [ ] Align the default type scale (`--text-*`, `--leading-*`, `--tracking-*`, `--weight-*`) with the panel roles in the table, keeping the Apple and Material 3 platform overrides and the Persian Vazirmatn override (natural letter spacing, no negative tracking) intact.
4. [ ] Adopt the panel radii, spacing, and elevation from the table: no card shadows; shadows only for flyouts, modals, the segmented thumb, and scrims.
5. [ ] Add the motion tokens (every easing and duration in the table) to `src/styles.css`, and one script timing module that mirrors them, so inline scripts stop hardcoding UI timings (for example the splash's 800ms hide). Apply them: controls at the fast duration, cards and drawers at the curtain duration, the press and hover scales, fade-up entrances for cards and activity steps. Rework `step-in`, the splash `course-appear`, the lesson wizard, and the flowchart highlight onto the shared easings, all inside `no-preference` blocks.
6. [ ] Add a global `[hidden] { display: none !important; }` reset so components that set `display` cannot defeat the `hidden` attribute (drawers, dialogs, disclosures, filtered lists).
7. [ ] Restyle the shell: glass header (secondary fill, saturate-and-blur backdrop, hairline divider), panel-style footer, drawer and dialog scrims with blur and panel durations, and the splash in the same language. Navigation behaviors: menu and flyout open/close intent delays from the timing module, Escape and outside-click close, focus returned to the trigger.
8. [ ] Restyle controls and forms: pill buttons with the panel blue fill, hover and active states, 0.42 disabled opacity; inputs at 12px with the focus halo; the settings segmented control, checkboxes, radios, badges, and callouts as panel equivalents. Apply the global focus ring, its dark-mode alt color, and the coarse-pointer size.
9. [ ] State patterns: search (debounce from the timing module, clear button, empty and no-result states), skeleton and shimmer placeholders for anything loaded after first paint, and error and offline states, each with a reduced-motion version.
10. [ ] Drawer and media: drawer swipe-to-close on touch, mirrored under RTL, with logical-property positioning; images with intrinsic size, lazy loading, and dark-mode variants where art is mode-specific.
11. [ ] Sweep every view onto the language: home and curriculum cards, search, lesson pages (wizard bar, pills, micro-activities, capacity bars, flowchart, assessment), micro-exams, settings, feedback, legal, offline, header banners, and the footer install disclosure, including the six scoped-style components.
12. [ ] Page transitions: fade by default with the panel durations, through view transitions where supported, none under reduced motion.
13. [ ] Refresh palette-affecting generated assets: `theme-color` meta in both modes, manifest colors, and generated startup artwork if it references course colors; check that the native build (`PUBLIC_NATIVE_APP=1`) renders identically.
14. [ ] Audits: no raw UI durations or easings outside the token layer and timing module; every animated property is `transform` or `opacity`; every interactive element shows the shared focus ring.
15. [ ] Locale and accessibility sweep: EN, TR, and FA visible text and accessible names for any changed labels; RTL logical-property check; reduced-motion, forced-colors, and no-JS checks.
16. [ ] Update and extend tests: theme contrast, platform type scale, appearance persistence, menu and drawer, wizard, mobile Persian, and reduced-motion assertions; cheap structural checks for pill buttons, card radii, the `[hidden]` reset, and the focus ring. Add light and dark screenshot baselines for the main views only if the browser suite can capture them deterministically (integer-pixel viewport captures, not fractional element clips).
17. [ ] Reverse parity: list course patterns the panel does not have (for example the lesson wizard, micro-exams, and flowchart) as a proposal for the panel component catalog. Keep the proposal outside this repository; nothing from it is committed here.
18. [ ] Update `lat.md/experience.md` to describe the new token language.

## Verification

Run once, after all tasks, in this order, one after another (not in parallel, so timing-sensitive checks do not flake). When a step fails, fix it and re-run from that step only.

1. `npm run test:examples`
2. Pages-base production build (`SITE_BASE` set)
3. Browser suite (`npm test`)
4. Native build (`PUBLIC_NATIVE_APP=1`) and native suite
5. `lat check`

## Acceptance cases

| Scenario | Expected result |
| --- | --- |
| Settings → Appearance switches System, Light, Dark | The course renders the panel light or dark palette; `theme-color` follows; the shared contrast test passes in both modes. |
| A primary button renders anywhere | Pill shape (980px radius), panel blue fill with hover and active states, 0.42 disabled opacity, the shared focus ring. |
| An element gets keyboard focus | 2px ring at 3px offset in light mode, the alt color in dark mode, 3px at 4px offset on touch devices; inputs also show the 3px halo. |
| Cards, modals, and drawers render | 18px surfaces on tertiary fill without card shadows; dialogs use a blurred scrim and panel durations. |
| A component sets `hidden` | It is not displayed, whatever `display` its styles declare. |
| Reduced motion is on | No entrance, hover-scale, step, or page-transition animations; content stays complete and static; existing reduced-motion assertions pass. |
| An inline script waits or animates | Its timing comes from the timing module; no raw UI millisecond values remain. |
| The Persian route opens on a phone | RTL layout, Vazirmatn, natural letter spacing; drawer swipe is mirrored; drawer and bottom navigation usable; the mobile Persian assertion passes. |
| Pages render on iOS, macOS, and Android | Apple type roles and Material 3 roles still apply; the platform type-scale assertion passes. |
| JavaScript is disabled | Core lesson content, disclosures, and navigation remain readable and operable. |
| Release verification runs | Shared language examples pass; the Pages-base production build passes; the browser suite and native suite pass. |
| The diff is inspected | Only this repository's files change; no external source, LocalLM branding, learner data, or credentials are committed. |
| The LAT graph is checked | The experience node describes the new token language; `lat check` passes. |
