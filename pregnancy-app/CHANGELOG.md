# Changelog

All notable changes to the Pregnancy Companion app. Newest first.

## Unreleased

## 2026-11-16 (later) — Week counting fix

### Fixed
- **Pregnancy week was one week ahead.** Weeks are now counted as completed weeks since the last period (e.g. 33 weeks + 4 days shows as week 33), so the week number goes up on the weekday the period started. Home now also shows the extra days ("+ 4 days"). This also corrects checkup statuses and the week shown in symptom history.
- **Same fruit for several weeks in a row.** Every week from 4 to 42 now has its own size comparison and fact (previously only 21 weeks did, and the gaps reused the nearest one).

## 2026-11-16 — Calendar scheduling, symptom history, AI symptom naming

Deployed. The AI naming answers "not set up yet" until an Anthropic API key is added as a Worker secret; logging your own words still works.

### Added
- **Calendar → schedule appointments.** Each checkup card has a "Schedule this appointment" section: pick a date (defaults to the recommended week) and an optional time, then tap **Google Calendar** (opens a pre-filled event to save) or **Apple / other** (downloads an `.ics` file). Scheduled checkups show a 📅 date chip on the card and in the timeline.
- **Symptoms → dated history.** Every logged symptom is saved with its date and time. History is grouped by day (with pregnancy week and morning / afternoon / evening / night), entries can be deleted, and a quick "Undo" appears after logging. A "Custom time" option logs something that happened earlier.
- **Symptoms → filter by symptom.** Filter chips show how often each symptom was logged; picking one lists only the dates it happened, a summary ("logged 6 times on 5 days · 2 Nov – 16 Nov") and the advice for it. Tapping an entry also filters by its symptom.
- **Symptoms → describe it in your own words.** Type something like "sharp pain on the right side of my tummy" and tap **Name it**: an AI assistant suggests a consistent name (e.g. "Right-Side Abdominal Pain"), reuses a name you've logged before when it's the same symptom, explains it briefly and flags when to call a doctor or seek urgent care. You can edit the name before logging. Your original words are kept on the entry, and the new name becomes a one-tap chip you can filter by.
- Server-side API on the Cloudflare Worker (`/api/name-symptom`) with a per-visitor rate limit (10 requests a minute). Needs an Anthropic API key set as a Worker secret.
- This changelog.

### Changed
- Symptoms logged before this change (stored per week, without a time) are kept and moved into the new history at the start of their week, marked "approx. date".

### Removed
- **Document Vault** — the page, its tab in the nav bar and its tile on Home. Files uploaded earlier remain in browser storage but are no longer shown.

## 2026-11-13 — Hosting

### Added
- Deployed to Cloudflare Workers at `pregnancy-app.pregnancy-app.workers.dev` (`npm run deploy`).
- Inner pages such as `/calendar` load correctly when refreshed or opened directly.
- The site asks search engines not to index it (`robots.txt`, `X-Robots-Tag` header, `noindex` meta tag).

## 2026-11-10 — Redesign and Shilav birth list

### Added
- **Shilav birth list** on the Lists page: Shilav's full list (86 items in 9 categories) with an "Essentials only" filter (their 48 recommended items), and their hospital-bag list (33 items). Items show English with Shilav's original Hebrew underneath; categories fold open, show progress, and you can still add your own items.
- Home: week progress ring, days to go, trimester bar, "next checkup" card, and arrows to preview other weeks.

### Changed
- New look across the whole app: warm cream background, serif headings, soft rounded cards, floating bottom nav bar, restyled onboarding.
- Color themes reworked into 8 softer palettes (Rose, Apricot, Honey, Sage, Lagoon, Sky, Twilight, Lilac); a previously chosen theme is kept.
- Calendar list shown as a timeline; Symptoms page uses tap-to-log chips.

### Removed
- The original generic nursery and labor-bag checklists (replaced by Shilav's lists).

## 2026-11-04 — First POC

### Added
- Onboarding (name, last period date, baby's sex), Home with pregnancy week and baby size, medical calendar with test timeline, symptom tracker with advice, document vault, shopping lists, and a color theme picker.
