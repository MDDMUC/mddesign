# Session Handoff

> Rewrite this whole file at session end. Next session reads this first after the protocol.

**Last updated:** 2026-12-30
**Session:** Quantum ride lines locked beside the drones and committed. Not pushed. Not submitted.

---

## Current focus

1. Quantum Systems UX/UI Designer one-scroll at `/quantum-systems` (iframe of `site/public/quantum-systems-static/`).
2. The opening is a scroll-only landscape ride inside `#open`. Percentage readout is fixed top-left: 0% at the hero, 100% at the end of `#open`.
3. `#story` uses the Quantum headline library (Montserrat). `#about` is unchanged.
4. No visit tracking. Not submitted. Blackwave source was not edited.

## Where the ride is

- Signal color is Mosaic `#c8ff00` (`--qs-signal`). Dots, tags, scroll cue, and the percentage use it.
- Camera between 12% and 34% rides a little closer and lower beside the air drone, then eases back onto the original path by 34%.
- Land dot starts in the mountain corner at `[-6.0, -6.3]`, 0.16 above the local terrain. Pulse scale is 0.036.
- Ride callouts, Montserrat SemiBold, 1px signal leader, always upper-left. The screen position is eased so zoom frames do not kick the line:
  - Air: “Three domains. One picture.”
  - Land: “The environment keeps changing the route.”
  - Sea: “The signal has to hold.”
- Air drone is a small fixed wing and flies off-frame. Sea dot stays at world scale 0.085. Orange camera path and yellow drone paths are hidden.
- Hero framing offset is hero-only. Do not retune the ride when nudging the hero.
- Cache: `tokens.css?v=3`, `parts.css?v=28`, `mission-interface.js?v=69`.

## Next

1. Martin names the next percentage if the callout or the ride still needs a nudge.
2. Do not restyle `#about`. Do not push unless asked.

## Do not commit

Keep unrelated work out unless Martin asks: `.tmp-shots/`, `site/public/videos/yca/`, `site/app/martin-3d/`, `site/public/martin-3d/`, the Manwe resume PDF, `_pe-analyzer-src.pdf`, `martin-portrait - small.jpg`, and `memory/YCA_ARCHIVE.md`.

CEPRES stays consulting. GHOSTSignal stays off CVs. NDA blocklist unchanged.
