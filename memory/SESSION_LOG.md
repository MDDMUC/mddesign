# Session Log

Append-only. Newest entries at the **bottom**.

---

## 2026-08-31 — Grok install (process only)

**Focus:** Set Grok up as design and development assistant. Investigate what the repo already ships. Install skills + in-repo memory + dual-write. Do not redesign the site.

**Investigated:**
- Live site is past the holding page. Rebuild `3065884` (2026-06-10) shipped six case studies, `/studio`, `/colophon`, NavRail + ⌘K, typographic landing + Spline. Follow-up `fe313a3` gates Spline below 720px.
- `CLAUDE.md` (pre-update) still described WebGL2 fluid landing + four-corner chrome + ChromeStrip. Layout actually mounts `NavRail` + `CommandMenu`. Fluid files and `ChromeStrip` exist unmounted.
- All six `/work/[slug]` pages follow SYSTEM §14.9 structurally. Every hero/vignette is `data-status="placeholder"`. `/work` logo cells are `LOGO`.
- Photography treatment locked (option C, 1px hairline). Image pipeline still open in BRIEF §6.
- Design critic already lived at `.claude/agents/design-critic.md`.
- Root `agents/`, `tickets/`, `workflow/`, `content/` remain unused by instruction.

**Shipped (agent install):**
- `AGENTS.md`
- `memory/SESSION_PROTOCOL.md`, `SESSION_HANDOFF.md`, `SESSION_LOG.md`, `PROJECT_MEMORY.md`
- Skills `/mddesign`, `/mddesign-design`, `/mddesign-case-study`, `/mddesign-code`, `/mddesign-critique`
- `.grok/agents/design-critic.md`
- `CLAUDE.md` updated to match the running site
- Dual-write: workspace `mddesign-fed7997e` + global MEMORY.md project block
- `logs/DECISIONS.md` line for the Grok process install

**Open:**
- Case-study photography + `/work` logos
- BRIEF/SYSTEM/colophon drift vs live chrome
- Unmounted FluidCanvas / ChromeStrip (leave until asked)

**Next:** Wait for Martin’s first task.

---

## 2026-08-31 — Composition pass (lane 2) locked

**Focus:** Survey → lane 2 implementation → landing lockup (MARTIN DREXLER / Design Studio) → smooth line-rise → lock, commit, push.

**Shipped:**
- `/` title card: cities, MARTIN DREXLER (caps/bold) + Design Studio (title case), Work link, Spline. No bio, no awards strip.
- Lockup reveal: line-rise at final weight (`--ease-out`). No `wght` 200→700 morph.
- `/work` display-scale ledger, dates printed, no LOGO cells.
- Six type covers (76→7 / €100m / Explore-Discover-Understand / CBDa pack / kit / letterbox).
- Typesetter NavRail (44px Plex Mono). Contact H1 = email.
- Grok process files (`AGENTS.md`, `.grok/skills/`, `memory/`).

**Open:** photography pipeline; Studio still old 7/5; Planetarie `\u2019` glitch.

**Next:** Images.

## 2026-09-04 � Homepage spine (christoph-gey.de structure)

**Focus:** Emulate classmate site structure on `/` � not the Divi look.

**Shipped:**
- Long `/`: hero (Spline contained) ? six case teasers ? news ? competence ? connect ? footer map
- Referrals/essays omitted until real content (critic + BRIEF)
- `site/data/work.ts` + `site/data/home.ts`; `/work` wired to shared data
- BRIEF / DECISIONS / CLAUDE / research note updated
- `npm run typecheck` + `npm run build` clean; HTTP smoke on /, /work, /studio, /contact, /work/cepres

**Open:** photography; referral quotes; essays; interactive browser/mobile pass

**Next:** Martin supplies quotes / images, or photography pipeline lock

## 2026-09-05 � Homepage spine, chrome, cases

**Focus:** Emulate christoph-gey.de structure; polish hero/chrome; expand work.

**Shipped:**
- Long `/`: hero (Spline full-viewport) + awards + client logo marquee + work grid + news + competence + connect
- Retired NavRail bar; `SiteNav` floating Work/Studio/Contact (hide on scroll down, pill on scroll up)
- Client logos from F:\WORK + Wikimedia; Planetarie black PNG; USA Ultimate SVG xxl
- Cases reordered: byte, Creative Consortium, USA Ultimate, Space for Curiosity, then CEPRES�Planetarie
- USA Ultimate case + Vimeo cover `1151639550`; CoverVimeo component; 4:5 cover frames
- Spline watermark disabled via runtime; watermark CSS insufficient (WebGL overlay)
- Docs: BRIEF, DECISIONS, CLAUDE, research note, memory

**Open:** photography pipeline; referrals; essays; mobile visual pass with Martin

**Next:** pull + visual QA; photography; optional self-host USAU video

## 2026-09-07/08 � Keller images, chrome rails, studio portrait, 3D preview

**Focus:** Portfolio PDF ? Keller case; SiteNav rails; /work cover column; studio still; experimental 3D wire preview.

**Shipped:**
- Keller Sports: CoverVideo hero + PDF-extracted vignette images (soft res); case CSS live vignette layout
- SiteNav: left vertical rail on case studies + /studio; top-right on /work index; bar on / + /contact (aligned to pad-page)
- /work: 16:9 landscape covers (video/contain + type fallback); planetarie lowercase
- /studio: white-bg upright still (`martin-portrait-upright.jpg`); Spline portrait removed; left rail
- Homepage: ReturnToTop pill; awards copy tweak; optional portrait plate behind Spline (separate z-layer; no Spline blend hacks)
- Preview: `/preview/martin-3d.html` coarse wire + photo wrap (noindex)
- Docs: CLAUDE, DECISIONS, memory handoff

**Open:** native photo masters for Keller; 3D UV/zoom polish; homepage portrait plate keep/kill; photography pipeline; referrals

**Next:** Martin visual QA after pull; photography masters; decide 3D preview fate

## 2026-09-08/09 � Hero motion, studio Stations, Space for Curiosity film

**Focus:** Homepage hero entrance + SiteNav align; /studio Stations collage; Space for Curiosity film covers and case page; work ledger order sync.

**Shipped:**
- Homepage: removed hero portrait plate behind Spline; sequenced hero fade/slide (titles ? summary lines ? awards ? delayed SiteNav); summary split into five lines; optical -2px on primary; SiteNav bar uses centered max-width shell (no 100vw scrollbar drift)
- /studio: Stations asymmetric mosaic under first fold (6 sharp teaching/studio masters; soft PDF crops deferred)
- Space for Curiosity: self-hosted muted cover loop on / + /work (public/videos/space-for-curiosity/); case page playable YouTube embed (compact 16:9 in fold) + copy from AF description; CoverYouTube helper retained
- Work order unified: Space for Curiosity ? byte ? Creative Consortium ? USA Ultimate ? CEPRES ? Keller ? YCA ? Planetarie (eaturedWork = workItems.slice(0, 4)); pagers/CASE numbers updated
- Docs: DECISIONS, BRIEF studio inventory, CLAUDE, PROJECT_MEMORY

**Open:** native masters for soft PDF stations/Keller; photography pipeline; referrals/essays; 3D preview fate

**Next:** Visual QA after pull (hero timing, Stations, SFC covers, /work order); photography when ready

## 2026-09-09 — Homepage covers, chrome, mobile hero, resume

**Focus:** Case-study video covers + logos; homepage chrome; mobile portrait hero; Keller City Clash; resume PDF for applications.

**Shipped:**
- Homepage Selected work: all 8 cases; white client marks on video covers (PE Analyzer mark, YCA torch cutout, Creative Consortium, etc.)
- Client marquee: Neurohope, Everhold, Bella smiley, YCA; USA Wrestling mono
- byte case photography from Haimish deck; Keller cover = City Clash (`cover.mp4`/`cover.webm`)
- YCA: Vimeo Impact cover (letterbox zoom, start @45s) + edited mark SVG
- Chrome: hero-absolute Work/Studio/Contact; scroll-up left rail past `#clients`
- Mobile hero: upright portrait field ending above awards; short copy; no hero nav
- Resume at `site/public/documents/MartinDrexler-Resume.pdf`

**Open:** photography pipeline; referrals/essays; native masters; visual QA after deploy

**Next:** Confirm live resume URL + portfolio after Vercel deploy; continue visual QA


## 2026-09-09/10 � Cover logos, YCA timing, Manw� experiments

**Focus:** Homepage Selected work logos; YCA cover start; Byte mark from Haimish PDF; Creative Consortium overlay fix; Manw� homepage band (added then removed); CV Manw� stamp test.

**Shipped:**
- Keller Sports cover overlay: `keller-sports.png` (footer K mark) on City Clash video
- YCA Vimeo cover start `45s` ? `80s` (homepage data + case page)
- Byte: replaced fake Inter SVG with real packaging wordmark PNG extracted from Sonic Cleaner Item PDF (high-res); marquee + cover overlay; cover `scaleFactor: 0.85`
- Creative Consortium overlay: fixed SVG viewBox (paths were outside crop ? invisible); dims 512�159
- Manw� `#manwe` homepage band: built then fully removed per Martin (BRIEF stays Spline-only 3D on `/`)
- High Council preview kept: `/preview/high-council.html` + STLs (noindex)
- Local-only CV test PDF (not committed): Manw� full-height right, pedestal clipped � `site/public/documents/MartinDrexler-Resume-manwe-test.pdf`

**Open:** photography pipeline; referrals/essays; native masters; CV Manw� keep/kill; visual QA after deploy

**Next:** Deploy QA on covers (Byte sharpness, CC visible, Keller K, YCA @1:20); decide Manw�-on-CV; photography when ready


## 2026-11-20 — Studio award index and positioning copy

**Focus:** /studio Index lists award and year only, with a repeated mark per win. Positioning sentence: brand before UI/UX, CEPRES figure, Keller phrasing.

**Shipped:**
- Index: client column removed
- Marks from the homepage awards strip, repeated per win
- Adobe UI and Adobe Xd ribbons from the portfolio PDF, black icons
- Red Dot, German Digital Innovation Award, and CO Cup stay type-only
- Positioning (BRIEF section 3, /studio, homepage, site/data/home.ts): brand, UI/UX, and product systems; CEPRES \+ (CEPRES SuperReturn note, 15 June 2026); Keller Sports as a global e-commerce business

**Open:** source PNGs for Red Dot, German Digital Innovation, CO Cup; photography pipeline

**Next:** Visual QA of the Index on desktop and mobile after deploy

---

## 2026-11-21 — Publish the current Blackwave page at /blackwave

**Focus:** The live `/blackwave` route was still the 15 November vessel study.

**Shipped:** `site/public/blackwave-static/` now matches the application page. `/blackwave` iframes `index.html` instead of the old `explode.html`. Styles `parts.css?v=57`. Script `explode.js?v=144`. The page stays `noindex`. Other uncommitted studio work was left out of this commit.

**Next:** Confirm https://martindrexler.com/blackwave after the Vercel deploy.

---

## 2026-11-21 — Case images committed, day closed

**Focus:** Commit the remaining case-study work and leave the local-only files on disk.

**Shipped:** CEPRES, YCA, and Planetarie case pages now use their image sets. YCA plays Vimeo `444288343` from a poster, with no autoplay until the control. Work covers can play on hover. Soft PDF rasters stay marked as such.

**Left local:** `.tmp-shots/`. `MartinDrexler-Resume-manwe-test.pdf`. `images/clients/_pe-analyzer-src.pdf`. `images/hero/martin-portrait - small.jpg`. `videos/yca/yca-impact.mp4` (about 198MB; the page uses Vimeo).

**Next:** Visual QA of `/studio`, `/work/cepres`, `/work/yca`, and `/work/planetarie` after deploy. Manwë resume test is still undecided. Photography masters are still open.

---

## 2026-11-22 — Hero lockup and studio Index years

**Focus:** Homepage hero title and the `/studio` awards index.

**Shipped:**
- Hero H1 is `Designer`. The subline is `brand · product · systems · UI/UX` (`site/data/home.ts`). `UI/UX` is one item so no middot splits it.
- `/studio` Index no longer prints the year in front of each award. The year strings stay in the awards data. The row grid is name + marks.

**Left local:** `.tmp-shots/`, Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `videos/yca/`.

**Open:** Browser tab title is still `Designer · UI/UX, brand, product systems`. Martin did not ask to change it.

**Next:** Visual QA of `/` and `/studio` after deploy.

---

## 2026-11-22 — Blackwave visit log

**Focus:** Record who opens `/blackwave` and show it on a private page.

**Shipped:** `track.js` posts an open, each chapter that enters the viewport, and link clicks to `/api/blackwave`. `/blackwave/visits` lists those sessions after the read key. A `?ref=` on `/blackwave` is the name on the row. Storage is the Vercel Upstash store `blackwave-visits` (`KV_REST_API_URL` / `KV_REST_API_TOKEN`). The read key is in Vercel Production and Development, and in local `.env.local`. It is not in the repo.

**Next:** Open `/blackwave/visits` after the deploy. Send marked links as `/blackwave?ref=name`.

---

## 2026-11-22 — Blackwave open email

**Focus:** Clear the twelve sample visits. Email Martin when a real session opens the page.

**Shipped:** Sample events removed from `blackwave-visits`. The first `open` in a session sends one mail to `MAIL_TO` through the existing SMTP settings. Later chapters in that session do not send another mail. A local test open returned in about two seconds with no SMTP error, then that test row was deleted.

**Next:** Watch the inbox after the deploy. The visits page should be empty until a real open.

---

## 2026-11-22 — Session close

**Focus:** Close the day. The feature commits were already on `main`. This entry is the full record.

**Shipped, already pushed:**
- `db4781a` — Homepage hero is `Designer`, with `UI/UX` after `systems` on the subline. `/studio` Index no longer shows award years. Years remain in the data.
- `e292983` — `/blackwave` records an open, each chapter that enters the viewport, and link clicks. `/blackwave/visits` lists those sessions. A plain `/blackwave` link is tracked. `?ref=` only names the row.
- `8c379f8` — The first open in a browser session emails `MAIL_TO` through the existing SMTP settings. Twelve sample sessions were written for a layout check, then deleted.

**Infrastructure, not in git:** Vercel account `hello-6738`, project `mddmucs-projects/mddesign`. Upstash Redis `blackwave-visits` is free, in Frankfurt, with auto-upgrade off. Env on the project: `KV_REST_API_URL`, `KV_REST_API_TOKEN`, and `BLACKWAVE_READ_KEY` for Production and Development. The key is also in `site/.env.local`. Preview does not have the read key.

**Checked:** Local POST stored a visit and the list API returned it. A later open took about two seconds and logged no SMTP error. Those test rows were deleted.

**Left untracked on purpose:** `.tmp-shots/`, Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `videos/yca/`.

**Open:** Browser tab title still leads with UI/UX. Manwë resume test is undecided. Photography masters are still open. Confirm one real visit after the `8c379f8` deploy.

**Next:** Open `/blackwave` after deploy and confirm the email plus one row on `/blackwave/visits`.

---

## 2026-11-30 — Session close

**Focus:** Find out whether anyone opened `/blackwave`, then make the next open reliable.

**Found:** The visit store was empty. Commit `a44f758` had removed `<script src="track.js">` from the static page on 22 November, so production opens were never stored and never emailed. The live API was still connected: an empty POST returned "Bad event" (HTTP 400). An interview had already happened, and those views cannot be recovered.

**Shipped, already pushed:**
- `476321a` — The open is stored when `/blackwave` is requested. `track.js` is back and records chapters and clicks only.
- `a36d191` — Each visit row keeps country, city, and phone, tablet, or desktop. The IP address is not stored. The open email includes that line.
- `f895c08` — The visit list was briefly left open with no key.
- `5514487` — `/blackwave/visits` asks for a password again, then stays unlocked in that browser for 30 days.

**Checked:** `npm run typecheck` passed after each of those changes. The live page was not opened, so this session created no visit and no email.

**Left untracked on purpose:** `.tmp-shots/`, Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `videos/yca/`.

**Open:** Confirm one real visit after the `5514487` deploy. The application page still does not tell the visitor that the open is logged. Browser tab title still leads with UI/UX. Manwë resume test is undecided.

**Next:** Open `/blackwave` after deploy and confirm the email plus one row on `/blackwave/visits`.

---

## 2026-12-02 — Blackwave call sheet and closing hover

**Focus:** Prep the Peter Zeckai call, then restore the closing-field hover.

**Shipped:**
- Interview cue sheet at `/blackwave/interview`. The call is Friday 4 December, 10:00 CET, 30–40 minutes, Teams. The first motivation line is the why: ownership on one product, in this field. The three audiences are how the work shows up.
- Closing canvas hover. The 1 December fade (`be55f01`) stretched `#end-field` 60vh above `#together`, and the pointer was still measured from the section, so the repel sat about one screen above the cursor. `end-field.js` now measures the pointer against the canvas.

**Checked:** The cue sheet returned 200 from the local dev server. The hover change is the coordinate fix. A cursor was not driven over the page in this session.

**Left untracked on purpose:** `.tmp-shots/`, Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `videos/yca/`.

**Open:** Confirm the dots part around the cursor on the closing screen after reload. Confirm one real visit after the visit-tracking deploy if that is still unchecked.

**Next:** Friday 4 December, 10:00 CET, Peter Zeckai.

---

## 2026-12-02 — Session close

**Focus:** Phone fit for the Blackwave scroll, then visit logging: leave this computer out, and make chapters record.

**Shipped, already pushed before this close:**
- `c93cc60` — Under 700px, body copy is 17px and headlines fit a phone. The vessel camera pulls back on a tall phone. Wider screens stay as they were.

**Shipped in this close:**
- `track.js` is loaded again. An open was being stored, and the scroll never sent a chapter, which is why unmarked rows say "Opened, no chapter yet." Those past rows cannot gain chapters.
- A chapter counts when 40% of the screen is filled. Tall sections used to fail because the test was 40% of the section.
- This computer is not logged. `BLACKWAVE_IGNORE_IPS` is in `site/.env.local` and on the Vercel project. It is not in git. `/blackwave?self=1` sets `bw_self` for about a year so that browser stays out when the address changes.

**Checked:** `tsc --noEmit` passed after the visit change. The phone fit was not rechecked in a browser in this close.

**Left untracked on purpose:** `.tmp-shots/`, Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `videos/yca/`. `.env.local` stays untracked.

**Open:** After this deploy, a real visitor should show chapters. Confirm the closing dots still part around the cursor. Friday call is 4 December, 10:00 CET.

**Next:** Wait for Friday. Open `/blackwave?self=1` once in any other browser that should stay off the list.

---

## 2026-12-07 — YCA interview deck

**Focus:** Build the interview deck and put it on the live site.

**Shipped:** `site/public/presentation/yca/` at `/presentation/yca/`. 23 slides. Welcome and overview stay in the Blackwave look. Every YCA slide uses `data-theme="yca"`. Gold stripe is off on My starting point, the gold Carry the Torch card, the museum plate, and the film page.

**Order that matters:** Scaling and IOC, then 25 cities in 17 countries. Then So how did we do it? (two diamonds: Tell the story, Identify the audiences), the gold Carry the Torch card, the Shreya and Atharva photos, Audiences, Strategy. Curriculum is Journey to Excellence plus the workbook mock-up. The film page is the UI/UX portfolio screen. The play control opens `https://vimeo.com/444288343`.

**Left out of the commit on purpose:** `site/app/page.tsx`, `site/public/videos/yca/`, the Manwë resume PDF, `martin-3d`, and other local experiments.

**Open:** Third overview tile is empty. Planetarie branding is not applied. Effra is not installed. 2022 schools and students stay XXX.

---

## 2026-12-08 — Session close

**Focus:** Stop for the day. No further deck edits.

**Shipped:** Nothing new. The deck from `1a424ad` is already on `main` and answered 200 at `https://martindrexler.com/presentation/yca/` with 23 slides and the Vimeo link.

**Left uncommitted:** `site/app/page.tsx`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, and this close note.

**Next:** Open the live deck when the interview work resumes. Fill the third overview tile only when Martin names the piece.

---

## 2026-12-08 — YCA deck pass, then pause

**Focus:** Keep editing the interview deck, then log, commit, and push before a pause.

**Shipped:**
- Page 4 background replaced with a larger museum frame and pulled back inside the slide.
- Starting point split into photos (with 2019) and challenge tiles. People slide moved to position 7.
- Harris slide, torch animation on the gold card, six Carry the Torch stills, curriculum body shortened onto the existing curriculum page.
- Schools slide is an overlapping collage of eight photos. The four tiles and the Innovation Event card are gone.
- Deck is 24 slides. Program plate is gone.

**Left out of the commit on purpose:** `site/app/page.tsx`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, and other local experiments.

**Next:** Pause. Resume on the live deck.

---

## 2026-12-08 — Planetarie half of the interview deck

**Focus:** Finish the combined interview deck and close the day. One sequence at `/presentation/yca/` (`#s=` is 1-indexed). Planetarie CSS is scoped to `[data-theme="planetarie"]` and loaded after the YCA sheet. Standalone mirror: `/presentation/planetarie/`.

**Shipped:**
- Four slides removed from both decks: “The range / One system.”, “People, then proof.”, “The shop / The site.”, “In market.” Pager is **38**.
- Planetarie run is slides 23–38: welcome, category, Water only, The difference, Values first, The sessions, The system, field plate, Med-tech, Trial and error (32), Direct to consumer (33), Direct to athlete (34), Aha moment (35), The campaigns (36), The outcome (37), close (38).
- Page 32: white lab photo large on the left; bottle and powder pouch stacked on the right at the same height. Class is `slide--trial` so DTC is untouched. Group height 66vh. Images use height 100% and width auto so nothing is cropped.
- Page 33: seven quiet marble stills (`dtc-01`–`dtc-07`) plus the Muscle Rub stick as `.dtc__side`. The colorful campaign set was rejected and is not referenced.
- Page 34: equal-gap grid. Recover Fast and Drink Additive are the two largest, equal width. Other cells use `object-fit: cover`.
- Page 35: all eight images are one collage with equal gaps. Row heights come from aspect sums so photos are not letterboxed or clipped. Side column is the desk clinician and the standing clinician. K-9 Infusion label is in the top row.
- Page 36: campaigns grid flexes into leftover height. `object-fit: contain`. The old `height: 68vh` was clipping the third row.
- Page 37: right image is the awards and certifications sheet (`outcome-awards.jpg`). Outcome copy is unchanged.
- Harris medals image stays off page 10. Academy logo and portrait stay. `/work/planetarie` was not edited. NDA blocklist unchanged.
- Cache: YCA `presentation.css?v=217`, Planetarie `presentation.css?v=60`. Both index files carry `v=60`.

**Checked:** Headless Edge screenshots of pages 32, 34, 35, and 36 at 1920×1080. Page 35 (`aha-grid2.png`) showed all eight images, equal gaps, 35/38.

**Left out of the commit on purpose:** `.tmp-shots/`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `memory/YCA_ARCHIVE.md`.

**Next:** Interview from `https://martindrexler.com/presentation/yca/`. Third overview tile stays “?” until Martin names the piece. 2022 schools and students stay XXX.

---

## 2026-12-09 — Interview deck through Cepres and the logo wall

**Focus:** Finish the combined deck for the morning meeting, then log, commit, and push.

**Shipped:**
- Public address is `https://www.martindrexler.com/presentation`. Same HTML as `/presentation/yca/`. Pager is **42**.
- Opening title is DEEP DIVE. Today’s third tile is the Cepres wordmark.
- Real Events (19) and the engagement stripe (21) were reworked in the room. CSS is `presentation.css?v=240`.
- Logo wall is slide 42. Fifteen client marks from `F:\WORK`, with the lockups and scales Martin named. No gold stripe on that slide.
- Cepres is slides 39–41, after the Planetarie close: Private markets, 125,000 filters, Seven scenarios. Copy is from `assets/documents/MartinDrexler-UIUXPortfolio2026.pdf`. Images are the existing `/images/work/cepres/` rasters.
- Motion: slide fade 220ms ease-out, headline rise 280ms, film press scale 0.96. Torch puzzle pieces have no outline. Other figure photos keep a hairline outline.
- Two skills are installed and were used one at a time: `emil-design-eng`, then `make-interfaces-feel-better`.
- Vercel’s 10 GB deployment-storage warning is retained copies of every deploy (~480 MB each). The live site is not 10 GB. Nothing was deleted.

**Left out of the commit on purpose:** `.tmp-shots/`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `memory/YCA_ARCHIVE.md`.

**Next:** Present from `https://www.martindrexler.com/presentation`. 2022 schools and students on the Scaling chart stay XXX until Martin has the numbers.

---

## 2026-12-16 — Portco Proof note, then close

**Focus:** Read Parker’s 14 Dec 2026 picks-and-shovels piece, name one offer that uses Martin’s record, file it where a Bewerbungen agent will find it, and make a local visual summary.

**Shipped:**
- The offer is Portco Proof: €9,500 for ten days, then €2,000 a month, capped at four retainers. Canonical text is `C:\Users\heyma\bewerbungen\side-projects\portco-proof\`.
- Local view only: `design/portco-proof/index.html`. Served this session at `http://127.0.0.1:4173/design/portco-proof/index.html`. It is outside `site/`, so it is not a route on martindrexler.com.
- No letter sent. No public page. No new client.

**Left out of the commit on purpose:** `.tmp-shots/`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `memory/YCA_ARCHIVE.md`.

**Next:** Tonight in the plan is still undone: the noindex sales page, and one letter, only when Martin asks.

---

## 2026-12-29 — Restore Quantum lower-half animation renderer

**Focus:** Investigate why the Quantum Systems page lost the Blackwave About/experience animations and restore the copied second act without touching Blackwave.

**Shipped:**
- Restored the missing lower-renderer functions in `site/public/quantum-systems-static/about.js`: life collage, practices, stars, globe/map/city hooks, and the original frame-loop choreography.
- Corrected the copied Blackwave contracts for one-argument easing and `bw-asset` events; these mismatches had caused the lower frame loop to fail or render NaN positions.
- Bumped static cache versions in the Quantum page and verified the complete lower content is present in the browser accessibility tree.
- Blackwave remains untouched. `node --check`, `npm run typecheck`, and escalated `npm run build` pass; build generated all 24 routes including `/quantum-systems`.

**Next:** Review the restored lower-half visuals with Martin, then iterate on any design-level adjustments. Tracking remains deferred.

---

## 2026-12-30 — Quantum one-scroll locked and pushed

**Focus:** Finish the first Quantum Systems one-scroll, match the Blackwave split, restore the missing practice card, lock it, and push.

**Shipped:**
- `/quantum-systems` iframes `site/public/quantum-systems-static/`. Noindex. No visit tracking. Blackwave files were not edited.
- Top: six interface-study chapters on the dark field, with the Blackwave loader, frame, rail, and sticky canvas behavior.
- Bottom: the white about half from Blackwave, including portrait, awards, teaching, practices, quotes, life, and the close. Shared CSS comes from `/blackwave-static/parts.css`.
- GHOSTSignal is the middle practice card again, between Haimish Studio and Martin Drexler Design.
- Lock: `logs/DECISIONS.md`, 2026-12-29. First commit: `0cc0d94`.

**Left out of the commit on purpose:** `.tmp-shots/`, `site/public/videos/yca/`, `martin-3d`, the Manwë resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, `memory/YCA_ARCHIVE.md`.

**Next:** Chapters 07–11, or a Quantum close and PDF, only when Martin asks. Do not submit the application.
---

## 2026-12-30 — Session closeout and commit

**Focus:** Close out the Quantum Systems restoration session and separate committed project work from unrelated untracked assets.

**Shipped:**
- Rewrote `memory/SESSION_HANDOFF.md` so the next session starts from the committed Quantum state rather than the older Portco Proof context.
- Confirmed the Quantum implementation is already committed as `0cc0d94` and the working tree has no modified tracked code.
- Kept `.tmp-shots/`, Martin 3D experiments, YCA video assets, PDFs, and other unrelated untracked work out of the commit.

**Checks:** `node --check public/quantum-systems-static/about.js`, `npm.cmd run typecheck`, and `npm.cmd run build` all pass.

**Next:** Martin reviews the restored Quantum lower-half visuals. Build chapters 07–11 only after approval. Tracking remains deferred.

## 2026-12-30 - Add Codex orchestrator skill and resume Quantum review gate

**Focus:** Install a reusable planning skill, then resume from the Quantum Systems handoff.

**Shipped:**
- Installed the user-level Codex skill `mddesign-orchestrator` for project orientation, application evidence checks, scope and decision gates, bounded executor packets, and durable closeout. It preserves the orchestrator/Grok/Martin split and routes to canonical repo sources instead of duplicating them.
- Added the skill pointer to `memory/CONTEXT_INDEX.md` and `memory/PROJECT_MEMORY.md`.
- Re-read the Quantum plan and confirmed the first slice is committed; no implementation work was started because the lower-half visual review is the open gate before chapters 07-11.

**Limitation:** The browser access host was unavailable in this session, so no fresh visual inspection was possible. Existing unrelated untracked assets remain untouched.

**Next:** Martin reviews the restored Quantum lower-half visuals. Then plan the next slice or record targeted feedback before implementation.


## 2026-12-30 - Lock Quantum hero and plan five-section top half

**Focus:** Define the Quantum hero and propose a five-chapter narrative for the top half of the one-scroll.

**Shipped:**
- Locked the hero headline as `Make the next decision visible.`
- Locked the dot/contour-grid landscape direction and the plus-mark coordinate grid as a separate page-level layer. Kept the terrain a conceptual invented-study visual, not a claim about aircraft capability.
- Wrote `memory/QUANTUM_TOP_FIVE_HANDOFF.md` with five proposed section headlines, 3D states, continuous transition behavior, scope, and acceptance checks. Sections 02-05 remain pending Martin review.
- Updated `logs/DECISIONS.md`, `memory/PROJECT_MEMORY.md`, and `memory/CONTEXT_INDEX.md`.
- This planning pass made no Quantum code edits. Separate uncommitted loader/chapter-rail changes were present in `index.html` and `parts.css`, along with a `boot-mark.js` deletion; these were left untouched and noted in the handoff.

**Next:** Martin reviews the proposed five-section sequence. No implementation packet is authorized until the remaining headlines and section direction are approved.


## 2026-12-30 - Lock Quantum hero camera flight

**Focus:** Refine the approved Quantum hero sequence and make it executable as a bounded visual direction.

**Shipped:**
- Martin locked the browser-viewport-as-camera sequence: overview map, dive to alpine ridge, fast controlled flyover across land and out above the sea, ending at a clear interface signal.
- The page-level plus grid stays fixed while terrain moves. Brief readable anchors at overview and final signal; the signal carries into the workflow chapter.
- Added the sequence and guardrails to `memory/QUANTUM_TOP_FIVE_HANDOFF.md`, `logs/DECISIONS.md`, and `memory/PROJECT_MEMORY.md`.
- Existing uncommitted loader/chapter-rail changes were left untouched.

**Next:** Martin reviews the proposed section 02-05 headlines and content. Then issue the bounded top-half implementation packet.


## 2026-12-30 - Lock Quantum five-section narrative

**Focus:** Confirm the top-half Quantum story and identify the remaining art-direction work.

**Shipped:**
- Martin locked all five section headlines and narrative roles in `memory/QUANTUM_TOP_FIVE_HANDOFF.md`.
- The five chapters form one continuous scene: terrain, workflow, connected information sources, prioritized map/interface signal, and explanatory reusable interface states. Selective Quantum UI cues are approved without copying the referenced product screen.
- Marked the former 11-section proposal as superseded and linked the locked plan from project memory and the context index.
- Confirmed detailed 3D geometry, materials, camera poses, panel layouts, and motion timing are still open.

**Next:** Plan the detailed per-section 3D art direction with Martin, then issue a bounded implementation packet.


## 2026-12-30 - Prepare Grok prototype packet for Quantum hero

**Focus:** Convert the approved story into a code-free, bounded handoff for a first browser-reviewable slice.

**Shipped:**
- Added a detailed Grok packet to `memory/QUANTUM_TOP_FIVE_HANDOFF.md` for sections 01-02 only: hero camera entrance, signal-to-workflow transition, current copy, scope, constraints, review loop, and acceptance checks.
- The packet explicitly leaves code ownership with Grok and reserves 3D styling decisions for live art direction with Martin.
- It protects existing uncommitted loader/rail changes and leaves sections 03-05, the About half, Blackwave, tracking, submission, and deployment outside this first slice.
- No site code was edited in this planning pass.

**Next:** Martin can hand the packet to Grok. Review the first two sections in the browser before expanding the 3D sequence.

---

## 2026-12-30 — Quantum landscape ride, signal color, and headline tokens

**Focus:** Art-direct the scroll-scrubbed opening, then log and commit. Do not push.

**Shipped:**
- `#story` headline tokens: Montserrat 400/500/600/700. Hero 700, chapters 600. `#about` left on the previous display rules.
- Mosaic signal `#c8ff00` on the dots, tags, scroll cue, and percentage.
- Camera from 12% to 34% rides slightly closer and lower beside the air drone, then eases back onto the original path.
- Land dot starts in the mountain corner under the finished air path, 0.16 above local terrain, pulse scale 0.036.
- Confirmed quantum-systems.com exposes no CAD or mesh files. Brand portal states Montserrat. Render zips were not downloaded.
- Cache at this commit: `tokens.css?v=3`, `parts.css?v=27`, `mission-interface.js?v=65`.

**Open:**
- Martin still reviews the corner start, the 12–34% ease, and the land pulse size in the browser.
- Not pushed. Not submitted.

**Next:** Take the next camera note from the percentage readout.

---

## 2026-12-30 — Quantum ride lines locked beside the drones

**Focus:** Put one line on each domain and keep the callout steady, then log and commit. Do not push.

**Shipped:**
- Air: “Three domains. One picture.” Land: “The environment keeps changing the route.” Sea: “The signal has to hold.”
- Each line sits upper-left of its drone with a 1px Mosaic leader, Montserrat SemiBold, from the `#story` type tokens.
- The callout no longer flips sides. Zoom frames that throw the projection are ignored, and the line eases toward the drone.
- Cache: `parts.css?v=28`, `mission-interface.js?v=69`.

**Open:**
- Not pushed. Not submitted.

**Next:** Wait for the next percentage note.

---

## 2026-12-30 — Pin the ride leader to the drone

**Focus:** Stop the “Three domains. One picture.” leader from jumping with scroll speed. Commit and push.

**Shipped:**
- The HTML leader is hidden. The pointer is a scene line from the drone up-left toward the words.
- It uses the drone mesh position and the camera, not scroll layout.
- Cache: `parts.css?v=30`, `mission-interface.js?v=72`.

**Next:** Wait for the next percentage note.


## 2026-12-30 - Refocus Quantum section 02 on the user

**Focus:** Replace a generic invented operator sequence with a job-grounded design-method story.

**Shipped:**
- Locked section 02 headline as `Always start with the user.`
- Reframed section content around translating a user goal, product requirement, and engineering constraint into a clear UX flow, as stated in the job description.
- Added a non-boxed spatial diagram proposal to the Grok handoff. It is an illustrative design method, not Quantum's claimed workflow; exact 3D forms remain open for live art direction.

**Next:** Grok implements the hero-to-section-02 prototype from the written packet after Martin hands it over; Martin art-directs the browser pass.


## 2026-12-30 - Refine Quantum section 02 headline

**Focus:** Make the user-centered purpose of the 2D transition explicit in the section headline.

**Shipped:**
- Refined the section 02 headline to `The user's goal shapes the view.`
- Updated the Quantum top-five handoff and decision log. The 2D map transition is now explicitly tied to the user's goal determining what the interface brings into focus.
- No site code changed.

**Next:** Grok can use the updated headline in the section 01-02 prototype; Martin will art-direct the visual pass.


## 2026-12-30 - Lock Quantum sections 03-05 content direction

**Focus:** Define the final three section headlines and principle-led content without inventing Quantum's interface.

**Shipped:**
- Locked section 03 as `Give every signal context.`: explain information through source and relationships.
- Locked section 04 as `Make the next action clear.`: show hierarchy from context to attention to available action.
- Locked section 05 as `Build patterns that scale.`: show reusable design patterns adapting to product constraints and information density.
- Updated `memory/QUANTUM_TOP_FIVE_HANDOFF.md`, `logs/DECISIONS.md`, `memory/PROJECT_MEMORY.md`, and `memory/CONTEXT_INDEX.md`.
- Kept the content principle-led and abstract because Quantum's actual interface/workflows are not known. No site code changed.

**Next:** Discuss what abstract material belongs in each section, then let Grok implement the approved prototype and Martin art-direct it in the browser.

## 2026-12-31 — Quantum sections 2–5, then close

**Focus:** Finish the top half of the Quantum one-scroll after the locked section 1 ride. Log, commit, and push. Do not submit.

**Shipped:**
- Section 1 ends overhead, edge to edge. The dot field fades into `satellite-topo.jpg` with **Always start with the user.** A light public-screen chrome follows: view settings, Swarm Delta, minimap, aircraft marker. No town names, no detection plot.
- Section 3 is a pinned scrub. The bar fills and the step changes: Wide look, Air, Land, Water, Report. The source diagram highlights the active one.
- Section 4 is the shorter scrub: The rest stays, One comes forward, Look closer. Signal-green bar.
- Section 5 is the close, replacing “Build patterns that scale.” First: **A clearer interface pays for itself.** Sources: McKinsey 2018 and BMJ Quality & Safety 2020, named as studies of other fields. Then: **A faster, clearer decision is a life.**
- Headline rise on the single lines matches the Blackwave mask.
- Cache at push: `parts.css?v=45`, `mission-interface.js?v=106`.
- Decision log records the section 05 close.

**Open:**
- Martin still art-directs the scrub spacing and the source diagram.
- Not submitted. `#about` and Blackwave were not edited.

**Next:** Wait for Martin’s notes on sections 3 and 4 before adding more interface.
