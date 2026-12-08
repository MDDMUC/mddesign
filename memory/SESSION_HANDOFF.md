# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-08
**Session:** Closed. Combined YCA + Planetarie interview deck logged for commit and push to `main`.

---

## Current focus

1. **Interview deck** — one sequence at `https://martindrexler.com/presentation/yca/` (`#s=` is 1-indexed, **38 slides**). Local: `http://127.0.0.1:3010/presentation/yca/` (`python -m http.server 3010` from `site/public`; port 3000 is Ghostsignal).
2. **Files** — `site/public/presentation/yca/index.html` is the combined deck. YCA sheet: `presentation.css?v=217` (do not restyle YCA to fix Planetarie). Planetarie sheet: `/presentation/planetarie/presentation.css?v=60`, loaded after YCA, scoped with `[data-theme="planetarie"]` and **no space** before the slide class. Standalone mirror: `site/public/presentation/planetarie/index.html` (relative `img/` paths, same `?v=60`).
3. **Planetarie order (23–38):** welcome + badges, category + Pioneer logo, Water only, The difference, Values first, The sessions, The system, field plate, Med-tech, Trial and error (32), Direct to consumer (33), Direct to athlete (34), Aha moment (35), The campaigns (36), The outcome (37), close (38). Page 30 is the gray field plate.
4. **Film** — clicking the player opens `https://vimeo.com/444288343` in a new tab.
5. **Blackwave** — still the application one-scroll. Do not restyle it from this deck. Do not edit `/work/planetarie`.

---

## What changed this sitting

- Removed four Planetarie slides (range, people/proof, shop/site, in market). Pager is 38.
- Page 32 Trial and error: lab left, bottle and pouch stacked right, full frames, 66vh.
- Page 33: seven marble stills plus Muscle Rub stick. Colorful DTC set is unused.
- Page 34: Recover Fast and Drink Additive are the two largest cells; equal 0.55rem gap; cover.
- Page 35: eight-image aspect-fit collage (recover, K-9, month, Chris, kit, infusion, desk clinician, standing clinician). Equal gaps. No letterbox, no clip.
- Page 36 campaigns: flex grid, contain, nothing clipped at the bottom.
- Page 37 right image is `outcome-awards.jpg`.
- Type is Futura PT on Planetarie only. Pager: `.stage[data-theme="planetarie"] .pager`.
- Fit rule when Martin rejects bars and crops: size the row from the image aspects (`height: 100%; width: auto`). Do not use `object-fit: contain` inside a stretched cell. Specificity: `[data-theme="planetarie"] .aha figure` beats a later two-class rule. Bump `?v=` in **both** index files.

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

1. Open `https://martindrexler.com/presentation/yca/#s=35` after Vercel and hard-refresh so `presentation.css?v=60` loads.
2. Fill the third overview tile when Martin names the piece.
3. 2022 on the YCA chart stays `XXX schools` and `XXX students`.
