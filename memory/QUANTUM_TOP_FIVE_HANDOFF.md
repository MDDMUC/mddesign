# Quantum Systems - Top Five Handoff

**Status:** Five-section narrative and hero direction locked by Martin. Detailed 3D art direction remains open.
**Owner:** Orchestrator -> Grok after approval
**Target:** Quantum Systems one-scroll, top half only

## Outcome

Build the Quantum Systems half as five distinct chapters in one continuous, elegant 3D scene. Each chapter communicates a different product-design skill, while scroll remains the primary way to move through the story.

## Locked direction

- Hero headline: **Make the next decision visible.**
- Opening graphic: an expansive dot/contour-grid terrain, moving from a reflective sea plane through flat land and rolling hills to an alpine ridge.
- The small plus-mark coordinate grid belongs to the webpage as a separate layer. It is not baked into the terrain asset. It should remain aligned and quiet across the five Quantum chapters.
- The landscape is a conceptual interface study. It does not claim that a Quantum aircraft has a specific maritime, land, or other operational capability.
- The browser viewport acts as the camera. Open on the overview map, dive toward the alpine ridge, then make a fast but controlled flyover over land and out above the sea. The plus grid remains fixed to the page while terrain moves beneath it.
- Ease briefly at the overview and at the final interface signal so the viewer can register the scale and the design point. The viewpoint is abstract; do not show drone footage, a drone model, a targeting view, or weapon-like reticles.
- Keep the existing loader identity and the `INTERFACE STUDY - INVENTED SCENARIO` framing.

## Locked five-section spine

| Section | Headline | What it demonstrates | 3D object / animation |
|---|---|---|---|
| 01 | **Make the next decision visible.** | The promise: complex context can become a clear next action. | The wireframe landscape resolves from sea to alpine terrain. One area gains visual priority, then settles into the opening interface state. |
| 02 | **The user's goal shapes the view.** | Show how the designer begins with a user goal and reconciles product and engineering constraints into a clear flow. | The hero signal becomes a user-goal marker. Three non-boxed spatial line systems or planes - user need, product requirement, engineering constraint - converge into a clear task flow. One illustrative dependency changes the path; a short rationale makes the choice legible. |
| 03 | **Give every signal context.** | Information becomes understandable when its source and relationships are clear. | Abstract signals and sources organize into a coherent structure, without depicting Quantum's actual interface. |
| 04 | **Make the next action clear.** | A clear hierarchy helps users distinguish context, what needs attention, and what they can do. | One signal comes into focus while its supporting context stays visible. Show hierarchy without inventing Quantum data or controls. |
| 05 | **Build patterns that scale.** | Reusable patterns help maintain consistency as products, workflows, and constraints grow. | Abstract states and layouts adapt across contexts, suggesting a scalable design system without implying specific Quantum components. |

All five headlines and their narrative roles are locked. The object/animation descriptions in the table are concept-level direction, not production-ready 3D specifications.

## Section 02 visual direction - proposal for the prototype

The job description explicitly emphasizes turning complex user workflows, product requirements, and technical constraints into clear UX, with design work spanning users, Product, and Engineering. Section 02 should show that design method. It must not present an invented operator procedure as Quantum's actual workflow.

**Proposed composition:** the hero's final signal becomes a marker for one clearly invented user goal. The camera reframes from terrain toward a spatial diagram. Three open line fields or planes enter with the labels `USER NEED`, `PRODUCT REQUIREMENT`, and `ENGINEERING CONSTRAINT`. Their relationships shape one readable flow. A single illustrative dependency bends or branches the flow; an adjacent note explains the design decision. The path then resolves into source nodes for section 03.

Use line, depth, typography, and negative space instead of a stack of outlined cards. Keep the forms abstract enough to avoid implying a real Quantum screen or operating procedure. The concept is a visual direction for Grok's first pass; exact geometry and execution remain for browser art direction with Martin.

## Sections 03-05 content direction - locked

- **03 - Give every signal context.** Show information sources becoming understandable through their relationships and origin. Keep this at the information-architecture level until Quantum's actual UI and workflows are known.
- **04 - Make the next action clear.** Demonstrate hierarchy as a principle: context remains available, attention is guided, and the next action is distinguishable. Use abstract signals and typography, not an invented operational screen.
- **05 - Build patterns that scale.** Show how repeatable design patterns adapt to differing constraints and densities. Use abstract states/layouts; do not imply that these are Quantum's shipped components or design system.

## Detailed 3D art direction - open

The narrative function and transformation for each chapter are locked, but these visual details are not yet specified: exact geometry/silhouette, line or point density, material/shader, depth and scale, camera pose per chapter, detailed timing/easing, plus-grid density, map treatment, source-marker forms, interface panel layout, and accent-color assignments. Plan these with Martin before Grok builds the final 3D sequence.

## Motion and visual behavior

- Treat the five chapters as five states of one persistent scene, not five unrelated 3D clips. Transform terrain into workflow, workflow nodes into system sources, sources into a prioritized interface, then the interface into reusable states and densities.
- In section 01, the locked opening move is overview -> dive toward ridge -> fast controlled flyover across land -> sea -> arrive at a clear interface signal. Let that signal become the bridge into section 02.
- Use smooth scroll-controlled interpolation already established by the Blackwave sibling. Keep the page scroll natural; no scroll-jacking or click-to-advance.
- Motion must explain a change in context, hierarchy, or state. Let the scene settle at each chapter so its headline and UI remain readable.
- Respect the existing reduced-motion path with a complete static reading of every chapter.
- Maintain a near-black field, thin white/gray grid lines, and at most one restrained Quantum accent where it clarifies state. Keep the page-level plus marks lower contrast than the terrain and type.
- Keep the copy factual. Do not present invented data, operational procedures, customer information, or MOSAIC screens as real.

## Existing working-tree changes

At the time this handoff was written, the working tree already contained uncommitted changes to `site/public/quantum-systems-static/index.html` and `parts.css`, plus a deletion of `boot-mark.js`. Those changes update the loader and chapter rail. This planning pass did not edit them. The executor must inspect and preserve/reconcile them with Martin before making overlapping edits; do not reset or overwrite them.

## Full five-section scope after the prototype

- In scope: `site/public/quantum-systems-static/index.html`, `tokens.css`, `parts.css`, and `mission-interface.js`.
- Out of scope: Blackwave source files, the lower About/credentials half, route architecture, visit tracking, application submission, and public deployment.
- Source of truth: this handoff for the locked five-section narrative and its staged implementation packets; `memory/QUANTUM_ONE_SCROLL_PLAN.md` retains the application evidence and technical guardrails.

## Full top-half acceptance checks

- [ ] Five chapters appear in the agreed order, with the agreed headlines.
- [ ] The plus grid is an independent page layer, not a feature baked into the landscape artwork.
- [ ] Each chapter has a distinct 3D state, while transitions read as one continuous environment.
- [ ] Scroll remains natural and sufficient to understand the page; no interaction gates story progress.
- [ ] The invented-study label and factual boundaries are visible and intact.
- [ ] The hero headline and terrain compose cleanly at desktop and 390px mobile widths.
- [ ] Reduced motion presents a complete, legible static path.
- [ ] Blackwave remains untouched; desktop/mobile browser review, typecheck, build, and design-critic pass after implementation.

## Full implementation sequence

The current coding packet below covers sections 01-02 only. After Martin reviews that prototype and art-directs the visual language, Grok can extend the same scene through sections 03-05 in a separate bounded pass. Return changed files, desktop/mobile browser checks, reduced-motion check, typecheck/build results, design-critic feedback, unresolved questions, and the recommended next action.


## Coding-agent packet: hero to workflow prototype

**Status:** Ready for Martin to hand to Grok. This is a written implementation brief; Grok owns all code. The other chapters remain out of this first implementation slice.

### Outcome

Implement a first browser-reviewable prototype of sections 01 and 02. After the existing loader completes, the visitor sees the locked hero statement over an overview of the terrain, follows the camera dive and controlled flyover to a clear interface signal, then can scroll naturally into the workflow scene. The signal becomes the first point in the workflow sequence.

### Scope

- Work only on the Quantum static page files needed for the two-section prototype: `site/public/quantum-systems-static/index.html`, `tokens.css`, `parts.css`, and `mission-interface.js`.
- Inspect and extend the current Three.js scene and page structure. Three.js is already present; do not add a dependency or refactor the Blackwave renderer into a shared framework. Bump cache query versions for changed static resources.
- Leave the current section 03-06 content and the lower About/credentials half in place for this prototype. Do not silently remove or rewrite later chapters to force the final five-section structure early. If the current rail/index becomes misleading, report the issue and the smallest correction before making scope-breaking changes.
- Do not edit `site/public/blackwave-static/`, `about.js`, `end-field.js`, or `site/app/quantum-systems/page.tsx` for this slice.

### Locked copy and behavior

- Section 01 headline: **Make the next decision visible.**
- Section 02 headline: **The user's goal shapes the view.**
- Section 01 supporting copy remains `Complex systems, one picture an operator can act on.` Section 02 supporting copy is open; do not treat the current `The picture follows the job, not the other way around.` line as locked.
- The loader remains the existing Quantum-branded loader. The hero entrance begins after its completion signal; scrolling then drives the move from the final hero signal into the workflow path. Do not block or hijack scroll.
- Keep the chapter sequence `Plan`, `Configure`, `Monitor`, `Act`, `Review`. The current draft highlights `Configure`; retain it for the first pass unless the scene needs a different visible stage, and report any proposed change.

### Visual direction for the prototype

- The browser viewport is the camera. Start with a legible overview of the dot/contour landscape, dive toward the alpine ridge, then make the controlled fast flyover across land and out above the sea. Briefly hold the overview and the ending signal. Let that signal turn into the first workflow node.
- The terrain is an invented conceptual environment, not a map of Quantum aircraft capabilities. Use no vehicle model, drone footage, targeting reticle, weapon imagery, real location, or operational data.
- The plus marks form a separate, stable page layer over the scene. Do not bake them into the terrain geometry or image. Their exact spacing, size, and contrast are open for Martin's art direction; make a quiet first pass and show it in the browser.
- Borrow only selected cues from the [Sensor Data Fusion reference](https://quantum-systems.com/wp-content/uploads/2025/07/QS_Sensor_Data_Fusion-1440x1440-1.jpg): dark grayscale map context, restrained source markers, and compact layer-panel hierarchy. Do not trace or reproduce the reference's controls, map, locations, labels, icons, data, colors, or detection placements.
- Make the terrain, plus grid, and workflow path read as one continuous environment. Choose an initial line density, material treatment, and camera easing that gives Martin something concrete to art-direct; do not treat these first-pass values as final locks.
- Keep the invented-study label visible. Use synthetic, generic labels only. No live or fabricated operational data.

### Working-tree protection

Before editing, inspect the current `git status` and diff. At packet creation time, uncommitted edits already existed in `index.html` and `parts.css`, and `boot-mark.js` was deleted. The edits appear to replace the loader mark with inline SVG and add chapter-rail progress. Preserve and reconcile those existing changes. Do not reset, restore, stage, commit, push, or deploy them as part of this task unless Martin separately directs it.

### Art-direction loop

Build the two-section vertical slice as a first visual pass, then pause for Martin's browser review before extending the scene to sections 03-05. Present the live route plus desktop and 390px mobile views. Martin will art-direct mesh density, contrast, camera pace, viewpoint, plus-grid treatment, and the moment the interface signal appears. Exact duration and camera keyframes are intentionally left for that review.

### Acceptance checks

- The finished first slice has the exact locked section 01 and 02 headlines.
- A cold load completes the loader first, then plays the overview-to-flyover-to-signal entrance without a flash, blank canvas, or text appearing behind the curtain.
- Natural scroll continues the scene from the signal into the five-stage workflow; no click is required to understand or advance the story.
- The page-level plus marks remain independent and stable while terrain geometry moves.
- Text and workflow remain readable at desktop and 390px mobile widths; no camera/terrain movement hides the chapter copy.
- Reduced-motion preference leaves a complete static reading path and does not run the flyover.
- Later sections, the About half, route architecture, Blackwave, tracking, submission, and deployment remain untouched.
- Run the repo-required typecheck and build, verify the live route at desktop and mobile, and send meaningful visual work through the design-critic step after Martin's first review.

### Return to Martin

Report the files changed, the browser route checked, desktop/mobile and reduced-motion behavior, typecheck/build results, design-critic feedback when applicable, remaining assumptions, and the next proposed slice. Do not continue into sections 03-05 until Martin has reviewed this prototype.
