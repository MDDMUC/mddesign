# Quantum Systems — One-Scroll Application Plan

**Status:** Initial first-iteration slice is committed in `0cc0d94`; the approved top-half narrative is now five sections. The locked hero and five-section direction live in `memory/QUANTUM_TOP_FIVE_HANDOFF.md`. Exact per-section 3D art direction is still open. Not submitted.
**Application:** UX/UI Designer (m/f/d), Quantum Systems GmbH, Gilching
**Job:** https://career.quantum-systems.com/o/uxui-designer-mfd
**Target route:** `/quantum-systems`

## Purpose

Create a separate application one-scroll that uses the proven Blackwave page engine and craft, but demonstrates Martin's fit for Quantum's UX/UI role. The page itself should show how Martin approaches complex product software: from workflow and information architecture through operational UI, reusable components, responsive scale, design rationale, and iteration.

This is an application page, not Quantum's product, not official MOSAIC software, and not a military interface demo.

## Non-negotiable direction

- Keep Blackwave completely untouched.
- Preserve the Blackwave technology: loader, fixed field, Three.js renderer, scroll-controlled interpolation, beat labels, CSS choreography, chapter rhythm, type-on/masked reveals, reduced-motion behavior, and closing field.
- Fork the static page into a new Quantum directory. Do not refactor Blackwave into a shared framework during the first iteration.
- Use a clearly invented interface study. No real unit markings, targeting procedure, customer data, or claim that Martin worked on Quantum software.
- Use simple, grounded loader language. Do not use military-sounding phrases such as “initializing the operational layer.”
- Tracking is a later phase and is out of scope for the first iteration.

## Confirmed interaction decision

Martin approved the interaction model: scroll remains the primary narrative and optional UI specimens may demonstrate capability without introducing friction. The viewer must never click to advance the story. Use no more than two optional specimens in the first iteration: Field / Room and Priority filter.

## Brand cues

Source: https://quantum-systems.com/brand-portal

Use the public brand cues with restraint:

- official Quantum Systems logo/emblem in the loader;
- propeller emblem as a small geometric motif or chapter marker;
- black and white as the base;
- governmental olive `#9f9f00` and commercial blue `#0010ed` only as restrained interface states;
- Montserrat in the Quantum static page if available, without changing mddesign's main Inter/Plex system;
- hollow contour icon language for air / land / sea / sensor markers.

Do not copy the corporate website, reproduce MOSAIC screenshots, or turn the page into a Quantum marketing page.

## Loader

Use the existing Blackwave loader structure with the Quantum logo and simple wording:

```text
[Quantum Systems logo]

Preparing

Martin Drexler
UX/UI Designer
```

The smallest acceptable version is simply the logo and `Preparing`.

## Creative thesis

Recommended opening line:

> Make the next decision visible.

Alternatives to test later:

- Many systems. One picture.
- Complex systems should feel clear.
- One interface. Every mission layer.

The central rendered object is not a drone or aircraft. It is an abstract system/interface study made from a spatial grid, connected nodes, data streams, and an interface state. It can move between system context and readable UI without claiming to be MOSAIC.

## Interactive UI specimens

The scroll remains the primary narrative and input. Do not turn the page into a click-through prototype or require buttons to advance the story. That would weaken the one-scroll experience, interrupt the pacing, create accessibility and mobile problems, and make the application feel like a product demo.

Instead, add one or two optional, small UI specimens inside the scroll. They should be real enough to demonstrate interaction design, but subordinate to the story.

### Recommended specimen 1 — Field / Room

A segmented control changes the same interface between a compact field-device view and a larger command-room view. The content stays the same while density, hierarchy, and grouping change.

### Recommended specimen 2 — Priority filter

Small filter controls such as `ALL`, `STATUS`, and `ALERTS` change which information receives emphasis in the study. The state change should be immediate and legible, with no fake live data.

### Interaction rules

- Scroll is always sufficient to understand the page.
- Controls never gate the next chapter or require a click to continue.
- No scroll-jacking, pointer lock, drag-only interaction, or hidden gestures.
- Controls work with keyboard and touch and have visible focus/selected states.
- The interaction has a static fallback under reduced motion and on narrow screens.
- Keep the number of interactive moments to two at most in the first iteration.
- Every interaction must answer a role requirement; no novelty interaction for its own sake.

## Superseded 11-section planning draft

### 01 — Make the next decision visible

Sparse field. One invented interface state. Small label: `INTERFACE STUDY — INVENTED SCENARIO`.

### 02 — Start with the workflow

Show a simple path: `plan → configure → monitor → act → review`. One step is highlighted. This demonstrates user-flow thinking.

### 03 — Many systems. One picture.

Air, land, sea, and sensor nodes connect to one readable layer. Avoid tactical or weapon imagery.

### 04 — Put signal before noise.

The rendered system becomes a data-heavy view: spatial field/map, system status, alert, timeline, source indicator, next action. Reveal in order: context → state → anomaly → action.

### 05 — Make the system explain itself.

Transition into a configuration screen with dependencies, unavailable states, validation, and an explanation for restrictions.

### 06 — One rule, every surface.

Deconstruct the interface into reusable components: status, alert, map chip, command, filter, timeline, configuration row, system identity. Show default / active / warning / unavailable / confirmed states.

### 07 — The decision survives the screen.

Compress the same interface into a rugged phone view, then expand it into a larger command-room arrangement. Preserve hierarchy rather than simply scaling the desktop.

### 08 — Every choice has a reason.

Show a design-review overlay:

```text
USER NEED — See what requires attention now.
PRODUCT REQUIREMENT — Support multiple systems in one view.
USABILITY PRINCIPLE — Prioritize state before detail.
TECHNICAL CONSTRAINT — Keep the interaction legible at different densities.
```

### 09 — The first version is a question.

Show a before/after iteration: V1 has equal visual weight; V2 makes alert, status, and action distinct.

### 10 — Complex information is familiar territory.

CEPRES is the primary real-world proof: 76 roles reduced to 7 use cases, seven full iterations, dashboards, information architecture, and work with domain users. Keller is optional secondary proof for production UI and reusable systems.

### 11 — Clear enough to act.

Close with Martin Drexler, UX/UI Designer, English / German, Puchheim → Gilching, portfolio PDF, email, and LinkedIn. Keep salary and start date off the public page.

## Role-to-page coverage

| Quantum requirement | Page evidence |
|---|---|
| Complex web applications and technical systems | Invented operational interface study |
| Complex workflows and requirements | Workflow chapter and decision path |
| User flows, wireframes, prototypes, high-fidelity UI | Progression from flow to interface states |
| Dashboards, maps, monitoring, configuration, control | Renderer and interface chapters |
| Product Manager and Engineer collaboration | Requirement / constraint / design-review overlay |
| Design systems and component libraries | Component deconstruction chapter |
| Feedback and iteration | V1 → V2 chapter |
| Defend design decisions | User / product / usability / technical rationale |
| Product-design proof | CEPRES chapter |

## Factual boundaries

- Do not claim prior production experience with maps, live monitoring, control applications, defence/aviation products, or a shipped design system inside a hardware company. The invented study may demonstrate those interface patterns as a clearly labelled design exercise.
- Do not use GHOSTSignal or Portco Proof.
- Use `Haimish`, never `Heimish`.
- CEPRES is consulting, not employment.
- The study must be visibly labelled as invented.

## Technical target

Create:

```text
site/public/quantum-systems-static/
  index.html
  tokens.css
  parts.css
  mission-interface.js
  boot-mark.js
  end-field.js
  assets/
```

Then add `site/app/quantum-systems/page.tsx` as a noindex iframe route. Do not add tracking yet. The future tracker must be Quantum-specific and separate from Blackwave's visit system.

## First-iteration acceptance checks

- Blackwave route and files are unchanged.
- Quantum page loads independently at `/quantum-systems`.
- Loader uses Quantum identity and simple `Preparing` language.
- Existing renderer technology remains present and scroll-controlled.
- The central object reads as an interface/system study, not a military simulation.
- Scroll remains the primary narrative; optional UI specimens do not gate progress.
- At least one accessible interaction works with mouse, keyboard, and touch.
- At least the first six role-relevant chapters are present.
- Desktop and 390px mobile view hold the longest headlines.
- Reduced motion still provides a complete static reading path.
- No unsupported claim or copied Quantum product screen appears.
- Run `npm run typecheck` and `npm run build` from `site/`.
- Run the design critic before calling the visual iteration complete.

## Out of scope for first iteration

- Quantum tracking;
- application submission;
- salary/start-date content;
- real MOSAIC screenshots or product data;
- broad refactor of Blackwave;
- final Quantum PDF package;
- public deployment without Martin's approval.
