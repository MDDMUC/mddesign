# Application Orchestrator

This file is the operating layer between Martin, the mddesign/Blackwave portfolio work, and the parallel Bewerbungen agent.

## Roles

- **Martin:** final creative and factual authority; reviews and submits applications.
- **Orchestrator (this project):** owns strategy, sequencing, requirements, evidence selection, cross-repo coordination, decisions, and handoffs.
- **Grok coding/design agent:** executes approved website, interaction, layout, and PDF implementation work.
- **Bewerbungen agent:** owns application-folder derivatives: fit analysis, CV/resume, cover letter, portfolio PDF variants, and tracker status.

## Pipeline

1. **Intake** — capture the live posting, company, role, location, language, deadline, required fields, uploads, and hard constraints.
2. **Fit map** — translate the posting into evidence categories: product complexity, user/workflow reasoning, interface craft, systems, collaboration, and outcomes. Mark every claim as proven, supportable, gap, or do-not-use.
3. **Story spine** — choose one primary positioning sentence and three proof points. Keep the application coherent across letter, CV, portfolio PDF, and interview site.
4. **Artifact plan** — decide which existing Blackwave/presentation modules are evidence, what needs a small scoped build, and what must remain out of scope. Never rebuild the portfolio wholesale for one role.
5. **Build** — hand implementation tasks to the coding/design agent with an explicit brief, route or output path, acceptance checks, and source-of-truth files.
6. **Review** — check visual quality, factual accuracy, NDA rules, responsive behavior, accessibility, and whether each artifact answers the target role.
7. **Handoff** — write the final paths, status, open risks, and Martin's required decisions into the application folder and session handoff.
8. **Submit** — Martin submits manually. The system never auto-submits.

## Coordination contract

- Application derivatives live in `C:\Users\heyma\bewerbungen\applications\<date>_<company>_<role>\`.
- Portfolio source and reusable visual systems remain in `C:\Users\heyma\mddesign\site\` unless an application-specific artifact is explicitly requested.
- The Bewerbungen profile is the factual source of truth. If a claim is missing, pause and ask; do not infer it from visual work.
- Blackwave is a visual and interaction reference, not a template to clone blindly. Preserve its established field, rhythm, hairlines, restraint, and evidence-first storytelling.
- New pages, major sections, type changes, dependencies, locked signature moves, or public deployment require Martin's confirmation under `AGENTS.md`.

## Current application: Quantum Systems

Source: https://career.quantum-systems.com/o/uxui-designer-mfd

Primary evidence to test and foreground:

- complex web applications, platforms, and technical systems;
- data-heavy dashboards, maps, monitoring views, configuration screens, and control applications;
- user flows, wireframes, interactive prototypes, high-fidelity UI, and Figma;
- reusable design systems and component libraries;
- close Product Manager and Software Engineer collaboration through implementation;
- clear design rationale tied to users, product requirements, and technical constraints.

The role is on-site in Gilching. The application form requires a resume, optional photo, earliest start date, desired annual salary, German level, work authorization, citizenships, on-site availability, additional visual materials, and several optional diversity questions. These are factual Martin decisions, never guessed by the agent.

## Ingested handoff: 2026-12-29

Status is **research only**. No page, CV, letter, or application has been submitted. The canonical application handoff is `C:\Users\heyma\bewerbungen\applications\2026-12-29_quantum-systems_uxui-designer\HANDOFF.md`.

### Company and product context

- Quantum Systems is a European defence/deep-tech company spanning autonomous air, land, and maritime systems.
- The relevant product-design problem is MOSAIC UXS: a shared command layer for multiple platforms and third-party systems, with planning, a 3D mission picture, sensor fusion, and responsive use from a rugged phone to a multi-screen room.
- QBase is the older ground-station context. Do not blur QBase and MOSAIC or imply Martin worked on either.
- Public company numbers and funding figures conflict; treat them as research only and keep them out of application copy.

### Candidate fit and boundaries

- Primary proof: CEPRES PE.Analyzer — research and information architecture for a private-markets analytics platform; 76 roles reduced to 7 use cases; seven full iterations; dashboards; work with domain users while the company scaled.
- Secondary proof: Keller Sports — production UI, reusable visual system, shop UX, and usability/UI recognition. Use only if the systems story needs a second case.
- Figma, English/German, and 15+ years of experience are already supported by the profile.
- Never claim maps, live monitoring, control applications, defence/aviation product work, or a shipped design system inside a hardware company.
- Never use GHOSTSignal, Portco Proof, or the wrong spelling `Heimish`; CEPRES is consulting, not employment.

### Application visual direction

- Build, only after Martin confirms, one English, noindex scroll in the Blackwave family.
- The visual should demonstrate a working interface for a complex system, not repeat Quantum Systems' drone marketing.
- Open: one line on a dark field; no aircraft hero. Register that the interface is how the system is used.
- Stuck object: preferred is a quiet, clearly invented MOSAIC-like study with a map, short mission state, one alert, and one command. Alternative is a component board with buttons, map chips, status, and alert. No real unit markings, targeting procedure, or implication of employment.
- Candidate chapter spine: too many systems / one picture; same components from phone to room; maps, monitoring, configuration, control / one library; a decision defended through user, requirement, usability, and constraint.
- Proof chapter: CEPRES in Quantum's language; Keller only if needed. Close with name, Gilching, English/German, and the visual-PDF link. Salary and start date stay off the public page.

### Decisions required before build

1. Martin chooses the page line and the stuck object.
2. Martin confirms willingness to attend Gilching 3–4 days per week with one flexible remote day.
3. Martin supplies earliest start date and desired annual salary including allowances.
4. Bewerbungen agent creates the application `meta.md`, fit analysis, CV, letter, and portfolio-PDF plan after the above decisions.

Do not start HTML, publish, or submit until these gates are cleared.

## Reusable Blackwave application assets

The Blackwave application is the proven reference package and should be reused by copying, never by editing in place.

- **Sent CV:** `C:\Users\heyma\bewerbungen\applications\2026-11-12_blackwave_senior-brand-designer\Martin_Drexler_CV_Blackwave.pdf`
- **Sent work sample:** `C:\Users\heyma\bewerbungen\applications\2026-11-12_blackwave_senior-brand-designer\Martin_Drexler_Work_Example_Blackwave.pdf`
- **Live application experience:** `https://martindrexler.com/blackwave`
- **Reusable broader portfolio:** `C:\Users\heyma\bewerbungen\applications\2026-11-12_blackwave_senior-brand-designer\MartinDrexler-UIUXPortfolio2026.pdf`
- **Source book used for the work sample:** `C:\Users\heyma\bewerbungen\applications\2026-11-12_blackwave_senior-brand-designer\sources\GVG-Portfolio-Book-V2.pdf`
- **HTML sources:** `cv\index.html` and `arbeitsprobe\index.html` in the same Blackwave application folder.
- **Website source kit:** `site\index.html`, `site\parts.css`, `site\tokens.css`, `site\explode.js`, `site\land.js`, and `site\assets\`.

The copies at `site\Martin_Drexler_CV_Blackwave.pdf` and `site\Martin_Drexler_Work_Example_Blackwave.pdf` have the same SHA-256 hashes as the root sent files. The Blackwave `meta.md` records that Martin submitted the CV and work sample through Personio on 2026-11-22; the URL was the third package component.

For Quantum, create a new application-specific folder and derivative files. Preserve the Blackwave PDFs, HTML, and assets as historical originals. Reuse the production method and visual language, but rewrite the evidence around CEPRES and the Quantum role; do not carry over Blackwave-specific aerospace claims, COPV material, or restricted/irrelevant work.

## Acceptance gate

Before calling an application package ready, confirm:

- live posting rechecked;
- no invented claim, metric, employer, title, or relationship;
- CV, letter, portfolio, and website tell the same story;
- selected work proves the target role rather than merely looking impressive;
- NDA blocklist and portfolio visibility rules are respected;
- all required application fields have an explicit answer or a Martin decision;
- final files render and paths are recorded;
- Martin has reviewed the package and remains the submitter.
