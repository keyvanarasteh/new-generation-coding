# Google Analytics for deployed Pages

## Outcome

Measure aggregate use of public course content in Google Analytics 4 (GA4) after learners opt in. Keep the Astro site static and the EN, TR, and FA curricula available when analytics is disabled, declined, blocked, or offline.

## Implementation tasks

- [ ] Decide the initial report questions and have the property owner approve the measurement ID, retention, access, and production origin. Use a GitHub Actions repository variable for the public GA4 measurement ID. Validate the value and emit the integration only for the intended Pages release with a matching origin. Keep local development, pull request builds, and unconfigured deployments free of tracking.
- [ ] Implement Google’s basic consent mode. Gate the Google script and all measurement requests behind explicit consent. Give accept and decline equivalent access in a compact, keyboard-accessible prompt. Persist a versioned consent preference in this browser and expose the same choice under Settings in EN, TR, and FA.
- [ ] Set analytics, advertising storage, advertising user data, and ad personalization to denied before tag initialization. Upon consent grant only analytics storage. Disable Google Signals, advertising personalization, enhanced measurement, and automatic page views. Keep analytics outside the PWA precache and avoid queues that replay actions recorded while offline or before consent.
- [ ] Send one explicit page view per eligible page in the first release. Include only the canonical public route and allowlisted course locale. Strip query strings and fragments and prevent URL, referrer, and automatic event fields from bypassing the allowlist. Inspect the actual network payload. Exclude support forms, settings, auth/account pages, diagnostics, identity, and learner completion records. Propose other events separately if reports need them.
- [ ] Implement withdrawal. Persist denial immediately, stop dispatch across same-origin tabs, clear the integration’s first-party analytics cookies where accessible, and provide a clean reload path to unload the tag. Verify withdrawal during script loading and after initialization. Explain the distinction between stopping future measurement and deleting historical data in GA4.
- [ ] Update the localized privacy and browser-storage notices and maintainer runbook. Describe the analytics purpose, external recipient, what is sent, how to withdraw, and what cookies are actually used. Include preview, production verification, and rollback by removing the Pages variable and redeploying.

## Acceptance cases

| Situation | Expected result |
| --- | --- |
| Measurement ID absent, local build, PR build, or wrong origin | No tag load, analytics cookies, or analytics requests |
| First visit, decline, or browser storage unavailable | No analytics network traffic, including consent pings |
| Accept, then open a second localized course or lesson page | One sanitized page view per eligible navigation after opt-in |
| Visit a private or excluded route, or include a query or fragment | Excluded routes send nothing. Eligible requests contain no raw queries, fragments, or referrers |
| Withdraw or change consent in another tab | New requests stop, reload stays opted out, and course preferences and progress are preserved |
| Offline, slow script, or blocked analytics host | Reading, navigation, and local progress continue to work |

Mock the Google endpoints in Playwright and assert exact network behavior. Verify a consented staging event in GA4 DebugView or Tag Assistant with a separate test property before enabling production. Smoke-test production after deploying with the configured property. Run the shared examples, Pages build, and browser suite.

## References

- [Google Consent Mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- [Google consent setup guide](https://developers.google.com/tag-platform/security/guides/consent)
- [Google Analytics setup verification](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot)
- [Repository data and support standards](../../lat.md/data-and-support.md)
