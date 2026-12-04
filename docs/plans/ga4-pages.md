# Google Analytics for deployed Pages

## Outcome

Measure aggregate use of public course content in Google Analytics 4 (GA4) after learners opt in. Keep the Astro site static and the EN, TR, and FA curricula available when analytics is disabled, declined, blocked, or offline.

## Implementation tasks

- [x] Gate the Pages integration behind a valid GitHub Actions repository variable and a matching origin. Use a separate test fixture that is excluded from the deployment artifact.
- [x] Implement basic consent mode and localized controls for EN, TR, and FA. Load the Google script only after opt-in. Keep the versioned choice in browser storage and expose it under Settings.
- [x] Set advertising and analytics storage to denied before tag initialization. Grant analytics storage only, disable advertising and the automatic page view in the application, and issue one explicit view with the canonical public route and course locale. Skip support, settings, legal, offline, and other non-course routes.
- [x] Skip URLs with any query string or fragment. Use a neutral analytics referrer and omit the HTTP referrer on the tag request. This avoids reading campaign data from the original navigation URL.
- [x] Apply withdrawal across tabs, disable the tag even if its script is still loading, and remove the integration’s cookies where accessible. Keep Google resources out of the PWA precache and stop measurement if the browser goes offline.
- [x] Update the localized privacy and browser-storage notices. Document the Pages configuration, property controls, staging verification, and rollback.
- [ ] Have the property owner approve the measurement ID, property access and retention, reporting needs, and production origin. Disable enhanced measurement, Google Signals, advertising personalization, and any Ads destinations in the real property.
- [ ] Verify actual network payloads, cookies, automatic GA4 events, and withdrawal in a separate staging property. Configure the production repository variable and run a live smoke test after release.

## Staging verification (2026-12-05)

The real tag on a test property sent a second page view and wrote root `_ga` cookies until the options moved to `gtag('set', …)` before `js`. After that change an opted-in lesson visit sent one sanitized `page_view`, wrote only `ngcga_*` cookies under the course path, and withdrawal removed them. Enhanced measurement, automatic event detection, user-provided data, Google Signals, and ads personalization are off on both properties. Event retention is two months. The live production check follows the release.

## Acceptance cases

| Situation | Expected result |
| --- | --- |
| Measurement ID absent, local build, PR build, or wrong origin | No tag load, analytics cookies, or analytics requests |
| First visit, decline, or browser storage unavailable | No analytics network traffic, including consent pings |
| Accept, then open a second localized course or lesson page | One sanitized page view per eligible navigation after opt-in |
| Visit a private or excluded route, or include a query or fragment | No tag or measurement request. Eligible requests use the canonical route and a neutral referrer |
| Withdraw or change consent in another tab | New requests stop, reload stays opted out, and course preferences and progress are preserved |
| Offline, slow script, or blocked analytics host | Reading, navigation, and local progress continue to work |

Mock the Google endpoints in Playwright and assert exact network behavior. Verify a consented staging event in GA4 DebugView or Tag Assistant with a separate test property before enabling production. Smoke-test production after deploying with the configured property. Run the shared examples, Pages build, and browser suite.

## References

- [Google Consent Mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- [Google consent setup guide](https://developers.google.com/tag-platform/security/guides/consent)
- [Google Analytics setup verification](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot)
- [Repository data and support standards](../../lat.md/data-and-support.md)
