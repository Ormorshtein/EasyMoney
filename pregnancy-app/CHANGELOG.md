# Changelog

All notable changes to Nest (formerly Pregnancy Companion). Newest first.

## Unreleased

## 2026-12-17 (later) — Clearer "move" buttons

### Changed
- When selecting items, the bar now reads "Move N to [Store] [Section]" instead of "Set store" / "Move", so it's clear items can be moved between stores as well as sections.

## 2026-12-17 — Edit any list item, shop by store

### Added
- **Edit any item, including Shilav's.** Tap an item's name to open its details:
  - Rename it, add a note (size, brand, how many), pick a store or move it to another section.
  - Hide a Shilav item, or delete one you added. Hidden items can be brought back from "Hidden items" at the bottom of the list.
  - Your changes are saved on top of Shilav's list, so "Reset to Shilav's original" undoes them.
  - Tapping the circle still checks an item off.
- **Stores:** every item can belong to a store, shown as a colored tag.
  - Starting stores: Pharmacy, Baby store, Supermarket, Online, Borrow / hand-me-down, At home.
  - Every Shilav item comes with a likely store already filled in.
  - "Edit stores…" lets you add, rename, recolor or remove stores. Stores are shared by both lists.
- **By section / By store:** a switch groups the list by Shilav's sections or by store. Store chips focus the list on one store, with a count of what's still left to buy there. The choice is remembered per list.
- **Select several items** to set their store or move them to a section in one go.

### Changed
- "My additions" is now a regular collapsible section, with items added from any store group going there.
- The list code moved from `components/Checklist.jsx` to `components/lists/`, with state in `utils/listState.js` and store defaults in `data/stores.js`. Existing checkmarks and added items carry over.

## 2026-11-23 — The app is now called Nest

### Added
- **App icon:** a nest with two eggs on a cream background. It's used for the iPhone Home Screen icon (`apple-touch-icon.png`), the browser tab icon, and the Android/PWA icons in the new `manifest.webmanifest`.

### Changed
- **Renamed to Nest:** the page title, the Home Screen name, the onboarding header and the calendar events it creates.

## 2026-11-22 (later) — Familiar baby-size fruits

### Changed
- **Baby-size comparisons use familiar fruit and vegetables.** Cantaloupe, kumquat, Brussels sprout, jicama, winter melon and leek are gone. Late pregnancy now runs pineapple → coconut → small pumpkin → large pineapple → romaine lettuce → small watermelon → pumpkin → watermelon. Weeks 8, 10, 11 and 22 are now grape, strawberry, lime and papaya, so the same fruit doesn't appear twice close together.

## 2026-11-22 — Moved to Cloudflare Pages

### Changed
- **New address: https://pregnancy-app-9ha.pages.dev.** Some Israeli mobile carriers block `*.workers.dev`, so the app now runs on Cloudflare Pages. (`pregnancy-app.pages.dev` was already taken, so Cloudflare added the `-9ha` suffix.)
- The API (`/api/name-symptom`) now runs as a Pages Function (`functions/api/[[path]].js`), which calls the same handler in `worker/index.js`. `npm run deploy` deploys to Pages production.
- The per-visitor rate limit on AI calls isn't active on Pages. That doesn't matter while there's no API key; add a limit before turning AI naming on.
- The AI secret is now set with `npx wrangler pages secret put ANTHROPIC_API_KEY --project-name pregnancy-app`.

## 2026-11-21 (later) — Full Shilav list by default

### Changed
- **Lists show Shilav's full list by default:** all 86 items, including the 38 from their extended list (crib bumper, night light, baby camera, bottle warmer, …). Recommended items keep their small dot. "Essentials only" is now off by default, and whichever way you set it is remembered.

## 2026-11-21 — Add items per section, last-period date checks

### Added
- **Lists → add items in any section.** Every section (My room, Going out, …) has an "Add item" row at the bottom, Reminders-style: type, press return to add and keep going, tap Done to finish. Your items stay in that section, count toward its progress, can be deleted, and always show — even with "Essentials only" on. Items added before this change stay under "My additions", which also has its own "Add item" row.
- **Edit dates on Today.** "Edit dates" on the summary card changes the first day of your last period; week, due date and checkups update straight away.

### Fixed
- **Last-period date is now checked** during setup and when editing:
  - Not accepted: dates in the future, impossible dates, or more than ~43 weeks ago (e.g. a wrong year), each with a clear message.
  - Asked to confirm: less than 3 weeks ago (usually too early for a test) or past the due date.
  - Every accepted date shows a preview: "That makes you 34 weeks + 2 days · due 31 December 2026".
  - The date picker itself only offers dates in the possible range.
- A saved date that can't be right (e.g. from a typo before these checks) now returns you to the date step of setup, keeping your name, instead of showing wrong weeks.

## 2026-11-16 (evening) — Apple-style design

### Changed
- **New iOS look, following Apple's Human Interface Guidelines.** Apple's system font and text sizes, a light-grey grouped background with white rounded sections, and hairline separators.
- **Large page titles** that shrink into a translucent bar at the top as you scroll.
- **iOS tab bar** pinned to the bottom (translucent, with room for the home indicator) instead of the floating pill.
- **Home** works like Apple Health: a summary card with a progress ring ("33 weeks, 4 days", days to go, trimester bars), a week stepper on the baby card, and Settings-style rows with colored icons for the next checkup and shortcuts.
- **Checkups:** Calendar-app month view (plain numbers, today in the app color, selected day as a circle), a segmented All / Upcoming / Done control, and a grouped list of tests.
- **Lists:** Reminders-style round checkboxes and a proper iOS switch for "Essentials only".
- **Colors:** the 8 themes are now Apple's system colors (Pink, Orange, Yellow, Green, Teal, Blue, Indigo, Purple); your chosen theme carries over.
- Adding the app to the iPhone Home Screen now opens it full screen without Safari's bars.

### Removed
- The custom web fonts and decorative background blobs (the app now uses the phone's own system font, so it also loads faster).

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
