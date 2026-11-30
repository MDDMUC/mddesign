# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-11-30
**Session:** Blackwave visit tracking repaired and pushed. Latest commit is the session close after `5514487`.

---

## Current focus

1. **Blackwave visits** — opening `/blackwave` stores the visit on the server (`site/middleware.ts` sets `bw_sid`, `site/app/blackwave/page.tsx` calls `recordPageOpen`). The row keeps country, city, and phone, tablet, or desktop. The IP address is not stored. `track.js` adds chapters and clicks on that same session. `?ref=` only names the row. The first open in a browser session emails `MAIL_TO`. The list is https://martindrexler.com/blackwave/visits and asks for a password, then stays open in that browser for 30 days. The JSON API still requires `BLACKWAVE_READ_KEY`.
2. **Missed visits** — from 22 November until `476321a`, `track.js` was not on the page, so those opens were not stored and did not email. The store was empty when checked on 30 November. That gap cannot be recovered.
3. **Homepage hero** — H1 is `Designer`. Subline is `brand · product · systems · UI/UX` in `site/data/home.ts`. The browser tab title still says `Designer · UI/UX, brand, product systems`.
4. **`/studio` Index** — award name and repeated marks. Years stay in the data and are not rendered.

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

---

## Exact next steps (next session)

1. After the `5514487` deploy, open `/blackwave` once and confirm one email and one row on `/blackwave/visits`.
2. Visual QA of `/` and `/studio` only if Martin asks. Match the tab title to the hero only if he asks.
3. Decide the Manwë-on-CV test (promote into the real resume or delete the local PDF).
4. Native photography masters when ready.
5. Referrals / essays still wait on real content.
