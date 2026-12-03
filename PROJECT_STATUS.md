# Project Status

**Project:** JUPITER 2011: THE LAST TRANSMISSION  
**Branch:** main  
**Latest gameplay QA source revision:** fae28f76fa8308961ea929582b37b5bbf8a79c80  
**Latest verified production deployment:** dep-dc8qq8tbedkc73c2n2fg — LIVE (commit fae28f76fa8308961ea929582b37b5bbf8a79c80)

## Repository and deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: srv-dc8qeo3m8hqs73c6hde0
- Auto deploy from main: enabled.

## Stage status
| Stage | Status | Notes |
|---|---|---|
| 1. Repository foundation | Implemented; deployment verified | Vite/TypeScript/Three.js and Render static site |
| 2. Core 3D engine | Initial playable scene implemented | Renderer, camera, lighting, collision foundation |
| 3. Player controls | Substantial implementation; acceptance tests pending | Keyboard, mouse, touch, gamepad, rebinding and saved settings |
| 4. Spacecraft construction | Expanded procedural slice; acceptance tests and canon research pending | Six side compartments, command deck and corridor dressing |
| 5–14 | Not started | See MASTER_ROADMAP.md |

## Latest QA source review
- Fresh-session start now resets visible auxiliary-bus, life-support and objective readouts alongside save flags.
- Captured keyboard rebinding events are stopped before gameplay input.
- Touch look deltas and gamepad right-stick input are independent; gamepad look is time-scaled.
- Persisted key bindings are now sanitized against invalid types, duplicates, Escape, function keys and OS modifier keys.
- Focus loss and gamepad disconnect clear edge-trigger state to avoid stale one-shot actions.

## Verification boundaries
- Render's latest production deployment before this batch was LIVE for commit e45cad29d4b4839eb2091d47cccb8a7adb900f59.
- The current source revision fae28f76fa8308961ea929582b37b5bbf8a79c80 was confirmed LIVE on Render as dep-dc8qq8tbedkc73c2n2fg.
- No interactive browser smoke test has been performed in this environment.
- Physical iPad and Xbox-compatible controller tests have not been performed.
- Scene performance profiling has not been performed.

## Known limitations
- This is an early environment slice, not the full campaign.
- Story text, room names and floorplan are provisional and not verified Jupiter 2011 canon.
- No original character cast, canonical chronology, Keys AI, complete survival systems, engineering puzzles, full audio library or investigation mode.
- Stage 3/4 acceptance gates remain open until real gameplay/device tests and source research are complete.

## Next work
1. Verify this input hardening patch builds and deploys.
2. Perform interactive browser tests for menu, controls, doors, terminals, power, evidence, save/reload and traversal.
3. Test touch controls on a physical iPad and gamepad on supported hardware.
4. Profile scene performance and refine environment collisions.
5. Research primary Jupiter 2011 source continuity before locking the floorplan or writing canonical story content.
