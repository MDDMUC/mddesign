# Project Memory — mddesign

Durable state. Update when facts change; do not put ephemeral chat noise here.

## Identity

| Field | Value |
|-------|-------|
| Project path | `C:\Users\heyma\mddesign` |
| Purpose | World-class portfolio site for Martin Drexler's freelance design practice |
| Owner | Martin Drexler — hello@martindrexler.com |
| Live | https://martindrexler.com |
| Git | `origin` `MDDMUC/mddesign.git` · `main` (Vercel auto-deploy; root directory = `site/`) |
| Assistant | Grok (design + development), installed 2026-08-31 |

## Application orchestration

- Martin has designated this project session as the main orchestration and organization layer for job applications.
- A parallel agent is working in `C:\Users\heyma\bewerbungen`; coordinate application-specific writing and artifacts with that folder when requested, while keeping mddesign's portfolio and presentation work coherent.
- Active application context: Quantum Systems UX/UI Designer (m/f/d), Gilching. Source: https://career.quantum-systems.com/o/uxui-designer-mfd
- Role evidence to foreground: complex web applications and technical systems; data-heavy dashboards/maps/monitoring/configuration/control interfaces; Figma flows, wireframes, prototypes and production UI; design systems; Product Manager and Software Engineer collaboration; decisions grounded in users, product requirements and technical constraints.
- Operating split: orchestrator/architect owns strategy, evidence, scope, sequencing, approvals, and memory; Grok executes bounded coding/design packets; Martin owns factual truth and final submission. See `memory/ORCHESTRATOR_PROTOCOL.md` and `memory/CONTEXT_INDEX.md`.
- Codex planning support: user-level skill `mddesign-orchestrator` covers orientation, application evidence, scope/decision gates, execution packets, and durable closeout. It complements the `.grok/skills/` implementation skills and routes to canonical sources.

## Stack

- Next.js 16 App Router, React 19, TypeScript
- CSS Modules + `site/styles/tokens.css` (Zion v2: pure white, ink hairlines, no chroma, no radius)
- Inter variable (`opsz`) + IBM Plex Mono via `next/font/google`
- Hybrid Vercel deploy: static pages + one serverless function `/api/contact` (nodemailer, Google Workspace SMTP)
- Spline (`@splinetool/react-spline` + runtime) on `/` only; gated below 720px. `/studio` uses static upright portrait still.
- View Transitions API (`experimental.viewTransition` + `@view-transition { navigation: auto }`)
- No ESLint. Checks: `tsc` + `next build` from `site/`

## Live routes (as of 2026-09-05)

| Route | What it is |
|-------|------------|
| `/` | Long persuasion spine: hero (full-viewport Spline) → client marquee → eight case teasers → news → competence → connect → footer map. Floating SiteNav (no bar). |
| `/work` | Display-scale typographic ledger; shared data in `site/data/work.ts` (order: Space for Curiosity → byte → Creative Consortium → USA Ultimate → CEPRES → Keller → YCA → Planetarie). Homepage featured = first four. |
| `/work/cepres` | Case 01 — fintech UX flagship. PDF rasters (soft; masters pending) |
| `/work/keller-sports` | Case 02 — commerce + brand, in-house HoD. CoverVideo + PDF vignette images (soft; masters pending) |
| `/work/yca` | Case 03 — Olympic Movement program. Vimeo hero + PDF vignette rasters (soft) |
| `/work/planetarie` | Case 04 — CBDa brand → Tanasi acquisition. PDF product/team rasters (soft) |
| `/work/byte` | Case 05 — consumer dental packaging + 3D. Copy shipped; images placeholders |
| `/work/space-for-curiosity` | Case 06 — Space Force / Air Force brand + film. Copy shipped; images placeholders |
| `/studio` | About. H1 = Martin Drexler. White-bg portrait still + left SiteNav rail. Stations collage under fold, then Practice / Teaching / Clients / Recognition / Index |
| `/contact` | Form → `POST /api/contact`. Wireframe-grid background |
| `/colophon` | Plex Mono table (noindex). Still mentions WebGL2 fluid — stale vs live landing |
| `/system` | Design-system reference (noindex) |

Chrome: floating **SiteNav** (bar on `/`+`/contact`; left rail on `/studio`+cases; top-right on `/work`) + **CommandMenu** + homepage **ReturnToTop**. NavRail/ChromeStrip/Fluid unmounted.

**Composition (2026-09-04):** `/` is a long homepage spine (structure after christoph-gey.de; craft stays Zion). Hero keeps the display lockup + Spline (contained). `/work` is display-scale names with dates. Case studies keep the 8-section spine; type covers until photography.

**Copy (2026-11-22):** Homepage hero H1 is `Designer`. Subline is `brand · product · systems · UI/UX` (`site/data/home.ts`). `/studio` Index shows the award name and marks. Years stay in the awards array and are not rendered.

**Blackwave visits (2026-11-30):** `/blackwave` is the one-scroll application in an iframe (`site/public/blackwave-static/`). The open is stored when the page is requested (`site/middleware.ts` sets `bw_sid`, `site/app/blackwave/page.tsx` calls `recordPageOpen`). Each row keeps country, city, and phone, tablet, or desktop. The IP address is not stored. This computer is left out when `bw_self` is set (`/blackwave?self=1`) or when the address is listed in `BLACKWAVE_IGNORE_IPS` (local env only until the same name is set on Vercel). `track.js` is loaded by the static page and adds chapters and link clicks on that same session. A chapter counts when 40% of the screen, or of a short section, is filled. Tall chapters used to miss that test because the ratio was measured against the whole section. `?ref=` only names the row. `/blackwave/visits` asks for a password, then stays open in that browser for 30 days. The page is noindex. The JSON API still requires `BLACKWAVE_READ_KEY`. Storage is the Vercel Upstash store `blackwave-visits` (free, Frankfurt, auto-upgrade off) via `KV_REST_API_URL` / `KV_REST_API_TOKEN`. The first open in a session emails `MAIL_TO`. The read key is in Vercel Production and Development and in `site/.env.local`. It is not in the repo. Sample rows were deleted. From 22 November until this change, `track.js` was not loaded, so those opens were not stored.

## Locks (do not reopen without Martin)

- Positioning: UI/UX-led, brand-fluent, "design as business strategy." Studio lede is the BRIEF §3 paragraph, verbatim.
- Six case studies + display order + studio-attribution rule (`STUDIO — [name]`). See BRIEF §7.
- NDA blocklist: D&AD Yellow Pencil project, BMW, Red Bull — named in `/studio`, no case studies.
- Type: Inter (display + body, variable opsz) + IBM Plex Mono (data/chrome). No third family without a lock.
- Palette: pure white + ink hairlines. Greyscale ramp for hierarchy. No accent. Landing crest colour is an explicit Martin override (chroma on `/` only, via retired fluid path; Spline scene is its own colour).
- Case-study template: SYSTEM.md §14.9 eight sections. Vignettes load-bearing. Every vignette leads with text (no mechanical image/text alternation). Drop cap is case-study Context only.
- Photography treatment: option C — 1px ink hairline frame, no greyscale, no tint, no shadow.
- Loading language: mono `[STATE]` labels. No spinners.
- Confirm before: new page, type-system change, new dependency, `docs/archive/`, changing a locked signature move.

## Spec vs live (known drift)

BRIEF / SYSTEM.md §14 still describe four signature moves as fluid sim + View Transitions + ⌘K + ChromeStrip. Live site (rebuild `3065884`, 2026-06-10):

- Move A on `/` is a **Spline scene**, not the WebGL2 fluid
- Chrome is **NavRail + ⌘K**, not the bottom ChromeStrip (built, then retired from `layout.tsx`)
- All six case studies have pages (BRIEF inventory still says CEPRES "next")
- Colophon "Rendering" row still says WebGL2 fluid

Treat **live `site/` as what ships**. Update BRIEF/SYSTEM/CLAUDE/colophon when a task touches that surface — do not silently re-implement the retired fluid or ChromeStrip to "match the spec."

## Open product work

1. **Photography pipeline** — still open in BRIEF §6. AVIF/WebP/PNG sizes; manual vs build-step. Blocks real case-study images / homepage visual teasers.
2. **Case-study images** — Keller, CEPRES, YCA, Planetarie, and Byte have live images. CEPRES/YCA/Planetarie/Keller rasters are soft PDF extracts (cap at intrinsic px). Space for Curiosity, Creative Consortium, and USA Ultimate are not in `assets/documents/MartinDrexler-Portfolio2025-2.pdf`. Native masters still open.
3. **Homepage referrals** — section mounts when Martin supplies publishable quotes (`site/data/home.ts`).
4. **Homepage essays / `/journal`** — only when writing exists.
5. **Doc reconciliation** — SYSTEM §14 / colophon still mention fluid / ChromeStrip in places.
6. **`/work/archive`** — phase 3. Do not start without Martin.
7. **Portco Proof note** — local only, `design/portco-proof/index.html`. The words live in `C:\Users\heyma\bewerbungen\side-projects\portco-proof\`. Not a public route. Do not deploy it as the sales page unless Martin asks.
8. **Quantum Systems one-scroll** — `/quantum-systems`, iframe of `site/public/quantum-systems-static/`. Locked 2026-12-29 in `logs/DECISIONS.md`. Top half is the scroll-scrubbed landscape study: hero through the dark chapters in `#story`. Bottom `#about` stays the Blackwave about half. No tracking. Not submitted. Blackwave files were not edited. Plan: `memory/QUANTUM_ONE_SCROLL_PLAN.md`. Narrative packet: `memory/QUANTUM_TOP_FIVE_HANDOFF.md`. As of 2026-12-30 the scene is art-directed in the browser: scroll-only camera, hidden paths, Mosaic signal `#c8ff00` on the dots, Montserrat headline tokens on `#story` only, land dot small and a fixed 0.16 above local terrain starting in the mountain corner under the air drone. Ride lines sit beside each drone: “Three domains. One picture.”, “The environment keeps changing the route.”, “The signal has to hold.” The callout leader is drawn in the scene on the drone, up-left, and does not follow scroll speed. Cache: `tokens.css?v=3`, `parts.css?v=30`, `mission-interface.js?v=72`.
   Sections 03 and 04 are pinned scroll chapters in the Anatar pattern: a bar fills and the headline changes. 03 steps are Wide look, Air, Land, Water, Report. 04 steps are The rest stays, One comes forward, Look closer. Section 05 is the close, not “Build patterns that scale.” First hold: “A clearer interface pays for itself.” with McKinsey 2018 and BMJ Quality & Safety 2020 cited as studies of other fields. Then: “A faster, clearer decision is a life.” Cache as of 2026-12-31: `parts.css?v=45`, `mission-interface.js?v=106`. Satellite photo: `satellite-topo.jpg`.

9. **Interview portfolio one-scroll** — 45 minutes. Public address is `https://www.martindrexler.com/presentation` (same deck as `/presentation/yca/`). **42 slides** as of 2026-12-09. Order: Deep Dive, Today (YCA, Planetarie, Cepres logo), YCA, Planetarie through the close (38), Cepres 39–41, selected-marks wall 42. YCA CSS `presentation.css?v=240`. Planetarie CSS `?v=60`. 2022 school and student counts stay XXX. Do not edit `/work/planetarie` from the deck. Harris medals stay off. Vercel hobby deployment storage is cumulative copies of every deploy (~480 MB each because of `site/public` video); do not delete deck assets to free it.

## Design process (installed 2026-08-31)

In-repo memory + Grok workspace dual-write. Skills in `.grok/skills/`. Design critic at `.grok/agents/design-critic.md` (Claude copy also at `.claude/agents/design-critic.md`).

Do not populate root `agents/`, `tickets/`, `workflow/`, `content/` unless Martin asks. Prior multi-agent flow got in the way.

## Blackwave portrait (locked 2026-12-03)

The About bust is the Martin 3D Test cage, baked to `site/public/blackwave-static/assets/martin-portrait-test.glb`. Black lines, no texture, uniform scale, fitted over `martin-cutout.png`. Scroll animation is unchanged. On a portrait frame the bust sits right of the greeting and uses less of the width. Do not restore `martin-portrait-wire-fit.glb`. Do not sculpt the mesh.

## Anime.js (noted 2026-12-03, not installed)

Martin asked to learn [animejs.com](https://animejs.com/) for later animation work. Do not add the dependency until he asks. It is a new library, so it also needs his confirmation under the existing rule.

Anime.js (package `animejs`, current release **5.0.0**, 2026-12-01) is a modular animation engine plus a visual editor. Import named functions (`animate`, `createTimeline`, `stagger`, `onScroll`, `splitText`). The old `import anime from 'animejs'` is v3 and is wrong. Docs: https://animejs.com/documentation. Editor: https://animejs.com/editor.

Useful later, in this order: one timeline for a loader handoff (count, fade, then type); `splitText` for line and character reveals; `onScroll({ sync: true })` for scrubbed one-scroll beats; SVG draw, morph, and motion path for diagrams; the Three.js adapter (`animejs/adapters/three`) for mesh spin and material fades. `createScope` can retarget a move for portrait. Import only the modules a page uses. Keep `prefers-reduced-motion`. v5 makes `duration` read-only (use `stretch()`), and a newer animation replaces an older one on the same property.
