# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-09
**Session:** Closed. Interview deck logged, committed, and pushed to `main`.

---

## Current focus

1. **Interview deck** — one sequence at `https://www.martindrexler.com/presentation` (`#s=` is 1-indexed, **42 slides**). `/presentation/yca/` still serves the same file. Local: `http://127.0.0.1:3010/presentation/` (`python -m http.server 3010` from `site/public`).
2. **Files** — `site/public/presentation/index.html` is a copy of `site/public/presentation/yca/index.html`. Edit both, or edit `yca/index.html` and copy it up. YCA sheet: `presentation.css?v=240`. Planetarie sheet: `/presentation/planetarie/presentation.css?v=60`.
3. **Order:** 1 Deep Dive. 2 Today (YCA mark, Planetarie mark, Cepres wordmark). 3–22 YCA. 23–38 Planetarie, close on 38. 39–41 Cepres (Private markets, 125,000 filters, Seven scenarios). 42 selected marks.
4. **2022** on the Scaling chart is still `XXX` schools and students.
5. **Do not** edit `/work/planetarie` from this deck. Do not restyle `/blackwave`. Harris medals stay off page 10.

---

## What changed this sitting

- Real Events collage (slide 19) rebuilt: chamber audience, podium and museum swapped, pointing portrait in the top row, museum speaker and bottom-center speaker crops, collage taller, tower photo removed, welcome-table photo added small.
- Engagement stripe (slide 21) and the three group shots share height. The group row is `flex: 0 0 calc((79vw - 1.4rem) / 6 - 25px)`.
- Opening title is DEEP DIVE. Third Today tile is the Cepres wordmark, not the word Marks.
- Logo wall is the last slide. Fifteen squares, layered black shadow. Everhold is drawn black because the source is neon. Sign Mapper and Creative Consortium include the name. Dentistry.one is the vertical lockup. Scales: Lynx and Single Path 1.1, Bella 0.8075, NeuroHope 0.95, Sweetgoat 0.9025, Consortium 0.85. No gold stripe on that slide.
- Cepres is three slides from the UI/UX portfolio PDF, after the Planetarie close. Images are the existing `/images/work/cepres/` rasters.
- Motion: slide fade 220ms ease-out. Headline rise 280ms. Film press scale 0.96. Torch puzzle pieces have no photo outline. Other figure photos keep a 1px black outline at 10% opacity.
- Skills installed, not used together: `.grok/skills/emil-design-eng/` and `.grok/skills/make-interfaces-feel-better/`. The list of seven UI references is in workspace memory `topics/ui-agent-references.md`.
- Vercel hobby deployment storage hit 10 GB because each push stores another ~480 MB copy. Not a single oversized upload. Nothing was deleted.

---

## Left out of the commit on purpose

`.tmp-shots/`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `memory/YCA_ARCHIVE.md`.

## Next

Deck is ready to present. Fill 2022 school and student counts when Martin has the numbers.
