# Optional Google sign-in and cloud sync

## Outcome

Let learners sign in with Google to restore completed lessons and selected settings across devices. Keep public reading, navigation, lesson completion, appearance, and offline access usable as a guest. Ship sign-in and analytics as independent features with independent choices.

## Architecture decision before implementation

Evaluate the existing Core API Google OAuth route and session support for a dedicated course integration. Document its supported callback, cookie, return-origin, and user-scoped storage contracts before reusing it. GitHub Pages serves the static front end. The backend owns the OAuth callback, session lifecycle, and authorized data access.

Verify the actual Pages and API origins in Chrome, Safari, and Firefox with cross-site cookies blocked. Choose a supported same-site custom-domain or gateway arrangement if the existing origin topology cannot support a secure durable session. Agree on hosting and rollback before enabling sign-in. Keep the public Pages route and the guest workflow available during rollout.

## Implementation tasks

- [ ] Register separate staging and production OAuth clients and exact callbacks. Use OpenID Connect authorization code flow with state, nonce, and PKCE. Exchange the code on the backend and validate the ID token through a maintained library. Identify the user by issuer and subject. Request only the identity scopes needed for sign-in and keep secrets and Google tokens out of the static site, browser storage, URLs, and logs.
- [ ] Define application sessions, expiry, revocation and logout, allowed origins, CSRF protection, and same-site or credentialed CORS rules for the selected deployment. Use secure HttpOnly session cookies when supported by the selected topology. Treat all account and authentication responses as private and non-cacheable, including in the PWA.
- [ ] Store stable completed lesson IDs and a versioned allowlist of synced preferences, starting with appearance and preferred course language. Authorize every read and write to the signed-in account. Keep analytics consent, diagnostics preference and drafts, feedback, and device-specific options local and independent.
- [ ] Show an explicit first-sign-in import choice before uploading guest progress. Define import as a union of completed IDs with an explicit preference for device settings on conflict. For ongoing sync, track mark and unmark as separate revisioned changes. Use idempotent writes and server-issued revisions so retries, stale clients, and offline reconnects converge without silently reviving cleared lessons.
- [ ] Keep guest progress separate from each account’s local snapshot and queued writes. Bind pending writes to the authenticated account, stop retries on logout or session expiry, and prevent one account’s data from appearing under another on shared devices. Keep a learner’s guest data available after logout.
- [ ] Add localized sign-in, sign-out, account and sync status, retry, export, and deletion controls. Describe storage, data retention, export, and deletion in EN, TR, and FA, including what remains on the device. Require a deliberate confirmation for deleting cloud data.
- [ ] Keep the feature behind a configuration flag. Exercise a staging account, two browsers, and offline/reconnect behavior. Document recovery and rollback so disabling the cloud feature leaves guest learning usable.

## Acceptance cases

| Situation | Expected result |
| --- | --- |
| Guest, feature disabled, failed sign-in, or backend unavailable | Public course works and local learner choices remain usable |
| First successful sign-in with guest progress | Import requires an explicit choice, and declining sends no guest progress |
| Two devices mark and unmark the same lesson | Changes converge by server revision, and stale or duplicate writes do not undo newer decisions |
| Offline changes or expired session | Work stays local until the same account can sync safely |
| Sign out or switch accounts on a shared device | Prior account data is hidden, pending writes cannot cross accounts, and guest data is available |
| A request targets another account or an unapproved origin | API denies the request and exposes no account data |
| Export or delete cloud data | The learner can retrieve their data or remove it, and a stale device cannot recreate deleted data automatically |

Mock identity and sync in automated tests. Cover cancellation, invalid state, retry, concurrent writes, account isolation, logout, separately localized UI, and offline fallback. Run the shared examples, Pages build, browser suite, and backend contract checks. Run a real staging OAuth smoke test with test accounts before rollout.

## References

- [Google OpenID Connect server flow](https://developers.google.com/identity/openid-connect/openid-connect)
- [GitHub Pages static hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Repository data and support standards](../../lat.md/data-and-support.md)
