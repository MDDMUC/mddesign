# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-08
**Session:** Paused. YCA interview deck edits are committed and pushed to `main`.

---

## Current focus

1. **Interview deck** — `https://martindrexler.com/presentation/yca/`. Local: `http://127.0.0.1:3010/presentation/yca/` (port 3000 is Ghostsignal). Source: `site/public/presentation/yca/`. Styles cache-bust with `presentation.css?v=` in `index.html` (last used `v=158`).
2. **Slide order (24):** Welcome, Overview (“Portfolio / Deep Dive.”), YCA plate, Ignite the Olympic Spirit, The starting point (photos + 2019), The starting point (tiles), The people of YCA, Scaling and IOC, 25 cities, Harris, So how did we do it?, Carry the Torch photos, gold Carry the Torch + torch animation, Audiences, Strategy, The curriculum, The schools (photo collage), Course material, Each week, The room, Graduation, The film, The pencil, What YCA is.
3. **Film** — clicking the player opens `https://vimeo.com/444288343` in a new tab.
4. **Blackwave** — still the application one-scroll. Do not restyle it from this deck.

---

## What changed this sitting

- Page 4 museum background is the larger Jason O’Rear frame (`strategy/museum-arup.jpg`), no longer blown past the slide.
- Starting-point collage is two slides. Page 5 is photos plus the seal and the year 2019. Page 6 is the challenge tiles.
- People slide is position 7: Harris, Jeremy Reeves, Martin Drexler, Tad Vannaman, Donna Nelson.
- Harris slide: campus at 15% opacity, portrait and IOA mark, headline “Harris.”
- “So how did we do it?” is two bold lines. The torch animation lives on the gold Carry the Torch card.
- Carry the Torch photos: six stills, no subhead, 3×2.
- Curriculum (page 16) keeps the journey diagram and workbook, with a short body about choosing a subject and practicing speaking in a group.
- Schools (page 17): eight-photo overlapping collage. Innovation Event card is off. Tiles are gone. The one-line sub remains.

---

## Blockers / watchouts

- Do not commit `site/public/videos/yca/`. The deck uses Vimeo.
- 2022 on the chart is `XXX schools` and `XXX students`.
- Effra is named in CSS and is not installed. Fallback is Avenir Next, Century Gothic, Trebuchet MS.
- Third overview tile is a large “?”. Planetarie is the second mark only.
- Gold headlines in a headless screenshot often look pale because the line-rise is frozen.
- Do not commit `.env.local`, `site/app/page.tsx` (unrelated local edit), `martin-3d`, or the Manwë resume PDF.
- Work was committed from `main`. `refactor/design-system-cleanup` does not have this deck pass.

---

## Exact next steps

1. Confirm `https://martindrexler.com/presentation/yca/#s=17` shows the schools collage after Vercel finishes.
2. Fill the third overview tile when Martin names the piece.
