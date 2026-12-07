# New Generation Coding by Qrofessor

![Step by Step icon in light, dark, tinted, and favicon sizes](media/course-icons.png)

**Step by Step** was selected from the 0–100 micro-guide concepts. The three steps represent building one skill at a time. The blue square marks a milestone. The artwork uses localLM’s light and dark panel colors.

| Surface | Artwork |
| --- | --- |
| Logo | [Light, dark, and monochrome SVGs](../branding/step-by-step/svg), with editable background, steps, and milestone layers. The course header and splash pair the mark with each locale’s course name or accessible name. |
| Browser | [The SVG master](../public/favicon.svg) also drives the generated light and dark SVG and PNG favicons, legacy ICO, and monochrome Safari pin. |
| Home screen | The Astro build generates regular and maskable install icons, Apple touch icons, and light and dark startup artwork. |
| Apple | [Icon Composer and asset catalog](../branding/step-by-step/apple) sources provide default, dark, and tinted appearances. The Tauri iOS pipeline renders the opaque asset catalog, and the desktop bundle uses the ICNS. |
| Android | [Launcher resources](../branding/step-by-step/android) include standard and round artwork, day and night variants, adaptive foregrounds, monochrome artwork for themed icons, and the Play listing image. |
| Desktop | The [desktop files](../branding/step-by-step/desktop) include Mac ICNS, Windows ICO and Store tiles, and PNGs for Linux and other surfaces. |

For a refresh, run `SITE_BASE=/new-generation-coding/ npm run build`, `npm run icons:native`, and `node scripts/export-brand-assets.mjs`. The export command packages the same generated artwork the builds use. The [native build guide](native-apps.md) covers region and signing setup.
