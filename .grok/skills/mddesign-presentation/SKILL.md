---
name: mddesign-presentation
description: >
  Build a one-scroll in the Blackwave visual language: the interview deck,
  or a new employer application cloned from the Blackwave page. Use for the
  Wednesday interview piece, a portfolio one-scroll, a presentation site,
  Quantum Systems, or /mddesign-presentation.
---

# Portfolio presentation

Interview: second round, 45 minutes, show 2–3 pieces. The page is the thing he drives in the room. It is a sibling of `/blackwave`, outside the white Inter portfolio chrome.

## Before any file under `site/`

Ask which 2–3 pieces, in speaking order, and the route name. Do not pick them. Do not start a page, a section, or a dependency until he confirms both.

## Look

Read these and match them. Do not restate their values in new CSS.

- `site/public/blackwave-static/tokens.css` — field, hairlines, type, radius 0
- `site/public/blackwave-static/parts.css` — chapter rhythm, rail, boot
- `site/public/blackwave-static/index.html` — one document, scroll story

Inherit: `#010101` field, Helvetica stack, uppercase tracked labels, 1px hairlines, radius 0, no accent fill, one document at every width, scroll locked until the loader finishes, headline type-on only after the curtain is gone, `prefers-reduced-motion` honored.

Leave behind: the job pitch, Peter, pay, audiences, vessel, COPV, Falcon, visit tracking, and the interview crib. Those belong to the application.

Phone CSS stays inside the existing breakpoints (700 / 900 / 1100). Do not change the desktop Blackwave page while building this.

## Shape of a session

1. One outcome, a quality bar, and a check that can fail.
2. Plan the scroll in chapters before writing motion. Each chapter is one piece or one bridge. He can reach any chapter from the rail during a 45-minute call.
3. Build one chapter, then look at it in the browser at desktop and at 390px. Then the next chapter.
4. When a chapter works, say what to freeze into this skill. Do not add a fact that already lives in `tokens.css`.

## Done

- The named 2–3 pieces are on one scroll, in his order, each openable from the rail in a few seconds.
- A cold load on the desktop he will use reaches the first headline with no jump and no type-on during the curtain.
- Desktop and a phone width both hold the longest headline without a clipped mask.
- Nothing on `/blackwave` changed.

## New employer one-scroll

Quantum Systems is the next one. Wait for Martin's handoff. Do not invent the role, the chapters, or a route.

Build it as a copy, not an edit of Blackwave. The method is in workspace topic `blackwave-build.md`. Short version:

1. Duplicate `site/public/blackwave-static/` to a new static folder. New `site/app/<route>/page.tsx` iframes it the way `site/app/blackwave/page.tsx` iframes `/blackwave-static/index.html` (fixed, inset 0, z-index 80).
2. Keep the machine: `tokens.css`, `parts.css`, boot (`html.is-booting` until `bw-live`), `smoke.js` type-on only after the curtain, chapter rail, `h1.h-rise`, `prefers-reduced-motion`, one document at every width, phone rules inside 1100 / 900 / 700 / 480.
3. Replace the employer layer: pitch copy, vessel, COPV, satellite, Falcon, the Blackwave logo trace, PDFs, visit tracking, and the interview crib. Do not point the copy at `/api/blackwave`.
4. `explode.js` is the scroll clock. If the new story has no vessel, do not keep that scene running behind empty chapters. Cut or replace the clock with the new chapters. Bump `?v=` on every file you change.
5. Do not edit `site/public/blackwave-static/` or `/blackwave` while the copy is in progress. People still open the live Blackwave page.
6. Plan chapters before motion. Build one chapter, then look at it at desktop and at 390px.
