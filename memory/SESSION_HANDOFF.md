# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-02
**Session:** Blackwave call sheet updated and the closing-field hover restored. Commit follows this log.

---

## Current focus

1. **Blackwave call** — Friday 4 December 2026, 10:00 CET, 30–40 minutes, Peter Zeckai, Teams. Cue sheet: `/blackwave/interview` (German: `?lang=de`). First line is the why: sole-designer ownership on one product, in this field. Customers, candidates, and investors are how the work shows up. Do not open with pay, unemployment duration, GHOSTSignal, or a return to the U.S.
2. **Closing field** — `#end-field` on the one-scroll page fades in from 60vh above `#together`. Pointer coordinates are canvas space (`end-field.js?v=3`). Hover still needs a look in the browser.
3. **Blackwave visits** — opening `/blackwave` stores the visit (`bw_sid`, country, city, device, no IP). `track.js` adds chapters and clicks. First open in a session emails `MAIL_TO`. List: https://martindrexler.com/blackwave/visits (password, then 30 days). JSON API still needs `BLACKWAVE_READ_KEY`.
4. **Homepage hero** — H1 is `Designer`. Subline is `brand · product · systems · UI/UX` in `site/data/home.ts`. The browser tab title still says `Designer · UI/UX, brand, product systems`.
5. **`/studio` Index** — award name and repeated marks. Years stay in the data and are not rendered.

---

## Blockers / watchouts

- Do **not** commit `videos/yca/yca-impact.mp4` (~198MB); YCA uses Vimeo.
- Soft PDF station/Keller rasters — need native masters.
- Photography pipeline open (BRIEF §6).
- `design/exports/` gitignored.
- Local only: `MartinDrexler-Resume-manwe-test.pdf` — decide keep/kill before shipping.
- Do not commit `.env.local`. Do not print `BLACKWAVE_READ_KEY` or the Redis token into the repo.
- The visit-list password lives in `site/app/blackwave/visits/page.tsx`. It keeps casual visitors out. It is not a secret from anyone who can read the repo.
- The application page does not tell the visitor that an open is logged.
- One scroll document for every width. Under 900px the practice cards skip the scroll-scrub and show fully. Under 1100px case logos use a pixel top. There is no second mobile page.

---

## Exact next steps (next session)

1. Reload `/blackwave`, scroll to the close, and confirm the dots part around the cursor.
2. Friday 4 December, 10:00 CET: the cue sheet is the glance page.
3. After deploy, open `/blackwave` once and confirm one email and one row on `/blackwave/visits` if that check is still open.
4. Visual QA of `/` and `/studio` only if Martin asks. Match the tab title to the hero only if he asks.
5. Decide the Manwë-on-CV test (promote into the real resume or delete the local PDF).
