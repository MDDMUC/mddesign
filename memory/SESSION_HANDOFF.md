# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-07
**Session:** YCA interview deck built and set to ship at `/presentation/yca/`.

---

## Current focus

1. **Interview deck** — `https://martindrexler.com/presentation/yca/` once this deploy is live. Local: `http://localhost:3010/presentation/yca/` (port 3000 is Ghostsignal). Source: `site/public/presentation/yca/`. Styles cache-bust with `presentation.css?v=` in `index.html`.
2. **Slide order (23):** Welcome, Overview, YCA plate, Ignite the Olympic Spirit, My starting point, Scaling and IOC, 25 cities, So how did we do it?, gold Carry the Torch, Carry the Torch photos, Audiences, Strategy, museum plate, schools, curriculum, course material, each week, the room, graduation, film, pencil, people, origin.
3. **Film** — the UI/UX portfolio screen. Clicking the player opens `https://vimeo.com/444288343` in a new tab.
4. **Blackwave** — still the application one-scroll. Do not restyle it from this deck. Visit log and Friday call notes stay in the 2026-12-02 log.

---

## Blockers / watchouts

- Do not commit `site/public/videos/yca/` (the large local file). The deck uses Vimeo.
- 2022 on the chart is `XXX schools` and `XXX students`. The 1.25 million+ reach stays.
- Effra is named in CSS and is not installed. Fallback is Avenir Next, Century Gothic, Trebuchet MS.
- Third overview tile is empty. Planetarie is the second mark only.
- `team/site.jpg` is the construction-site group. It is off the people slide and still an overlay on the cities map.
- Gold headlines in a headless screenshot often look pale because the line-rise is frozen. Check in a real browser.
- Do not commit `.env.local`.

---

## Exact next steps

1. Confirm `https://martindrexler.com/presentation/yca/` returns the deck after the Vercel deploy.
2. Fill the third overview tile when Martin names the piece.
3. Swap any starting-point icon if he wants a different mark from `F:\WORK\HAIMISH\YCA\Icons\svg`.
