# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-02
**Session:** Closed after the phone fit (`c93cc60`) and the visit-log fix. The call is Friday.

---

## Current focus

1. **Blackwave call** — Friday 4 December 2026, 10:00 CET, 30–40 minutes, Peter Zeckai, Teams. Cue sheet: `/blackwave/interview` (German: `?lang=de`). First line is the why: sole-designer ownership on one product, in this field. Customers, candidates, and investors are how the work shows up. Do not open with pay, unemployment duration, GHOSTSignal, or a return to the U.S.
2. **Blackwave visits** — opening `/blackwave` stores the visit (`bw_sid`, country, city, device, no IP). `track.js` on the static page adds chapters and clicks on that same session. A chapter counts when 40% of the screen is filled. This computer is skipped via `BLACKWAVE_IGNORE_IPS` (Vercel production and `site/.env.local`, not in git) and via the `bw_self` cookie from `/blackwave?self=1`. First open in a session still emails `MAIL_TO`. List: https://martindrexler.com/blackwave/visits (password, then 30 days). Rows from before this fix that say "Opened, no chapter yet" cannot be repaired.
3. **Phone scroll** — under 700px, body copy is 17px and the vessel camera pulls back. No second mobile page. Desktop is unchanged.
4. **Closing field** — pointer space is the canvas (`end-field.js?v=3`).
5. **Homepage hero** — H1 is `Designer`. Subline is `brand · product · systems · UI/UX` in `site/data/home.ts`. The browser tab title still says `Designer · UI/UX, brand, product systems`.
6. **`/studio` Index** — award name and repeated marks. Years stay in the data and are not rendered.

---

## Blockers / watchouts

- Do **not** commit `videos/yca/yca-impact.mp4` (~198MB); YCA uses Vimeo.
- Soft PDF station/Keller rasters — need native masters.
- Photography pipeline open (BRIEF §6).
- `design/exports/` gitignored.
- Local only: `MartinDrexler-Resume-manwe-test.pdf` — decide keep/kill before shipping.
- Do not commit `.env.local`. Do not print `BLACKWAVE_READ_KEY`, `BLACKWAVE_IGNORE_IPS`, or the Redis token into the repo.
- The visit-list password lives in `site/app/blackwave/visits/page.tsx`. It keeps casual visitors out. It is not a secret from anyone who can read the repo.
- The application page does not tell the visitor that an open is logged.

---

## Exact next steps (next session)

1. After this deploy, confirm one outside visit records chapters. Open `/blackwave?self=1` on any other browser that should stay off the list.
2. Friday 4 December, 10:00 CET: the cue sheet is the glance page.
3. Reload `/blackwave` and confirm the closing dots part around the cursor, if that look is still open.
4. Visual QA of `/` and `/studio` only if Martin asks. Match the tab title to the hero only if he asks.
5. Decide the Manwë-on-CV test (promote into the real resume or delete the local PDF).
