# Align course UX with the LocalLM panel design system

Status: plan-only draft awaiting implementation.

Restyle the course's visual language — color tokens, surfaces, typography roles, radii, shadows, control styling, navigation chrome, and motion — so every view matches the LocalLM panel design system (an apple.com-derived `--sk-*` token language), while keeping all existing course behavior. Implementation replicates token values and styling patterns only; no external source is committed to this repository.

## Scope and constraints

- In scope: `src/styles.css`, the scoped styles in `CourseSplash`, `Flowchart`, `Assessment`, `AnalyticsConsent`, `PwaControls`, and `MicroExams`, component markup where chrome changes, theme-color and manifest/startup assets, tests, and the [experience LAT node](../../lat.md/experience.md).
- Out of scope: curriculum content, lesson IDs, PWA and progress behavior, native Rust code, and the [course mark](../../docs/brand.md).
- Keep: the System/Light/Dark choice with `data-color-mode`; platform typography (Apple text roles with SF and Dynamic Type, Material 3 roles with Roboto, Vazirmatn with natural spacing for Persian); logical properties for RTL; `prefers-reduced-motion` gating; `forced-colors` support in the flowchart; visible focus and keyboard operation; core content readable without JavaScript; contrast targets enforced by the browser suite.

## Implementation tasks

- [ ] Add the panel token layer to `src/styles.css`: the `--sk-*` fills, glyphs, accent and status colors, focus, and button tokens as `light-dark()` values on `:root`, themed by `data-color-mode` and `color-scheme`. Re-point the existing course tokens (`--canvas`, `--paper`, `--elevated`, `--ink`, `--muted`, `--accent`, `--soft`, `--line`, `--control-line`, `--focus`, the status and surface pairs, and the button tokens) at the new values so scoped styles keep working.
- [ ] Align the default type scale (`--text-*`, `--leading-*`, `--tracking-*`, `--weight-*`) with the panel's SF roles — about 17px body at 1.47 leading with −0.022em tracking and 600–700 headings — while keeping the Apple and Material 3 platform overrides and the Persian Vazirmatn override intact.
- [ ] Adopt the panel radii, spacing, and shadow conventions: 12px inputs, dropdowns, and callouts; 18px cards, modals, and tiles; 28px large cards; 980px pills for buttons, badges, and segmented controls; card elevation from fills and hairline borders with `box-shadow: none`, reserving shadows for modals, flyouts, and scrims.
- [ ] Add the panel motion tokens — easings `cubic-bezier(0.4, 0, 0.6, 1)` primary, decelerate, and settle, with 20/120/240/320/500/700ms durations — and apply them: controls at 0.24s, cards at 0.32s, press scale 0.98, hover scale 1.01, fade-up entrances for cards and activity steps. Rework `step-in`, the splash `course-appear`, the lesson wizard, and the flowchart highlight onto the shared easings, all inside `no-preference` blocks.
- [ ] Restyle the shell: translucent glass header (secondary fill base, backdrop blur, hairline divider), panel-style footer, drawer and dialog scrims with blur and panel durations, and the splash in the same language.
- [ ] Restyle controls and forms: pill buttons with the panel blue fill, hover and active states, 0.42 disabled opacity; inputs at 12px with the focus ring and 3px blue halo; the settings segmented control, checkboxes, radios, badges, and callouts as panel equivalents.
- [ ] Sweep every view onto the language: home and curriculum cards, search, lesson pages (wizard bar, pills, micro-activities, capacity bars, flowchart, assessment), micro-exams, settings, feedback, legal, offline, header banners, and the footer install disclosure, including the six scoped-style components.
- [ ] Refresh palette-affecting generated assets: `theme-color` meta in both modes, manifest colors, and generated startup artwork if it references course colors; verify the native build (`PUBLIC_NATIVE_APP=1`) renders identically.
- [ ] Locale and accessibility sweep: EN, TR, and FA visible text and accessible names for any changed labels; RTL logical-property check; focus-visible ring with dark-mode alt color; reduced-motion, forced-colors, and no-JS checks.
- [ ] Update and extend tests: theme contrast, platform type scale, appearance persistence, menu and drawer, wizard, mobile Persian, and reduced-motion assertions; add cheap structural checks for pill buttons and card radii.
- [ ] Update `lat.md/experience.md` to describe the new token language and run `lat check`.

## Acceptance cases

| Scenario | Expected result |
| --- | --- |
| Settings → Appearance switches System, Light, Dark | The course renders the panel light or dark palette; `theme-color` follows; the shared contrast test passes in both modes. |
| A primary button renders anywhere | Pill shape (980px radius), panel blue fill with hover and active states, 0.42 disabled opacity, visible focus ring. |
| Cards, modals, and drawers render | 18px surfaces on tertiary fill without card shadows; dialogs use a blurred scrim and panel durations. |
| Reduced motion is on | No entrance, hover-scale, or step animations; content stays complete and static; existing reduced-motion assertions pass. |
| The Persian route opens on a phone | RTL layout, Vazirmatn, natural letter spacing; drawer and bottom navigation usable; the mobile Persian assertion passes. |
| Pages render on iOS, macOS, and Android | Apple type roles and Material 3 roles still apply; the platform type-scale assertion passes. |
| JavaScript is disabled | Core lesson content, disclosures, and navigation remain readable and operable. |
| Release verification runs | Shared language examples pass; the Pages-base production build passes; the browser suite and native suite pass. |
| The diff is inspected | Only this repository's files change; no external source, learner data, or credentials are committed. |
| The LAT graph is checked | The experience node describes the new token language; `lat check` passes. |
