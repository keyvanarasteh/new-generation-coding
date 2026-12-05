# New Generation Coding by Qrofessor

![Transparent logo, browser icon, three Apple appearances, and 16, 32, and 48 pixel favicon samples](media/course-icons.png)

The Q links the course to the Qrofessor product family. The diamond is the decision symbol learners use in their first flowcharts. It uses the UX palette’s pale-gold highlight `#f3e4ac` alongside ivory `#f7f5ed` and the iUX Q-Core ink `#171c24`. The circular Q and diagonal tail take cues from the iQ family’s Q-Core and q-toefl marks. The artwork was drawn for this course.

The Q spans 39.56 units on a 64-unit square, approximately 61.8% of the canvas. The diamond measures about 15 units corner to corner before rounding, another two golden-ratio steps down from the Q. The wordmark sits beside the icon in the course header, in the learner’s language.

| Surface | Artwork |
| --- | --- |
| Logo | The Astro build exports a transparent mark for light surfaces at `dist/pwa/brand-mark.svg`. |
| Browser | [The SVG master](../public/favicon.svg) is also the browser favicon. The build outputs 16, 32, and 48 px PNGs and ICO entries, plus a monochrome Safari pinned-tab mark. |
| Home screen | The Astro build generates regular, maskable, and Apple touch icons. Maskable artwork is inset within the central 80% safe circle. |
| Native | `npm run icons:native` generates desktop and Android launcher assets. Android uses a separate adaptive foreground and monochrome layer. The iOS asset catalog uses opaque, full-bleed squares with default, dark, and tinted appearances. Apple applies the corner mask. [Apple app icon guidance](https://developer.apple.com/design/human-interface-guidelines/app-icons) |
