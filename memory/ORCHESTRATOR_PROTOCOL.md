# Orchestrator Protocol

This project uses a two-agent split to keep context lean and execution reliable.

## Ownership

### Orchestrator / architect

Owns the outcome, application strategy, architecture, sequencing, evidence map, scope, decisions, approvals, and durable memory. The orchestrator decides what should be built and why, then hands Grok a bounded implementation packet.

### Grok / executing agent

Owns implementation: HTML/CSS/JS/React, asset preparation, PDF rendering, visual polish, browser checks, typecheck/build, and design-critic iterations. Grok does not silently change the product direction, invent claims, broaden scope, or submit an application.

### Martin

Owns factual truth, creative approval, missing personal decisions, final review, and manual submission.

## Token-efficient context model

Read the smallest sufficient context set. Do not reload the whole repository by default.

1. **Every task:** `memory/CONTEXT_INDEX.md`, current `memory/SESSION_HANDOFF.md`, and the relevant task packet.
2. **Portfolio/site task:** `AGENTS.md`, `CLAUDE.md`, relevant skill, target files, and one neighboring implementation.
3. **Visual task:** add `design/BRIEF.md` §§4–5, relevant `design/SYSTEM.md` section, and tokens.
4. **Application task:** add `memory/APPLICATION_ORCHESTRATOR.md`, the application folder handoff/meta, and only the profile/modules needed for the evidence map.
5. **Session start:** read the complete session protocol and the required recent memory files once; summarize the state into the handoff rather than repeatedly reopening them.

Do not ask Grok to rediscover context already captured in the packet. Link to source files and state the exact relevant sections.

## Task packet format

Every implementation handoff to Grok should contain:

- **Outcome:** one sentence describing what must be true when finished.
- **Scope:** exact files, route, or output folder in scope.
- **Evidence:** source-of-truth files and facts that may be used.
- **Constraints:** locked decisions, exclusions, NDA rules, responsive requirements, and no-go areas.
- **Acceptance checks:** visual, functional, factual, and build checks that can fail.
- **Handoff:** files changed, checks run, unresolved questions, and next action.

If the packet is missing a decision that materially changes the work, stop and ask Martin before implementation.

## Execution loop

```text
intake → evidence map → decision gate → task packet → Grok build → critic → verify → record → handoff
```

- One packet should produce one bounded result.
- Prefer the smallest reversible change.
- Keep application derivatives in Bewerbungen and reusable portfolio systems in mddesign.
- Never edit a sent artifact in place; copy it into the target application folder first.
- Never auto-submit.

## Verification gate

The orchestrator may call work complete only when:

- the requested outcome is present;
- no unsupported factual claim was introduced;
- the relevant browser or PDF check ran;
- `npm run typecheck` and `npm run build` ran for route or visual site changes;
- desktop and mobile were checked for UI work;
- the design critic ran for meaningful visual work;
- changed files, open questions, and next action are recorded.

## Memory writes

- Current state and next action: `memory/SESSION_HANDOFF.md`
- Durable project facts: `memory/PROJECT_MEMORY.md`
- Application strategy and cross-repo coordination: `memory/APPLICATION_ORCHESTRATOR.md`
- Compact routing/index: `memory/CONTEXT_INDEX.md`
- Locked decisions: `logs/DECISIONS.md`
- Session history: `memory/SESSION_LOG.md`

Do not duplicate long descriptions across these files. Put each fact in one canonical place and link to it elsewhere.
