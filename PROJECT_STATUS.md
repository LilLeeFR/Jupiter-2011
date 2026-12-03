# Project Status

**Project:** JUPITER 2011: THE LAST TRANSMISSION  
**Branch:** main  
**Latest source code revision:** cdc54dd5bd680d2947cf41c67e5f687631e8d00a  
**Latest verified deployment:** dep-dc8qolec6qcc73clam7g — LIVE (documentation commit dccef7eeb75d8f2b02d89828ac376212ae2a0625)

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

## Latest QA findings and changes
- Found that a key pressed while rebinding could also reach the gameplay input listener; remapping now consumes the captured key event before gameplay sees it.
- Separated touch look deltas from gamepad right-stick look so simultaneous devices do not multiply or distort each other's camera input.
- Gamepad look is now time-scaled independently of touch input.

## Verification boundaries
- Earlier TypeScript/Vite production build passed on revision 30bba5913a374f1fe94dd8f5c2def9e0ba335aee.
- Render deployment of docs revision 716d97044e963236561822a7299237ba8fba0ccc was confirmed LIVE.
- The QA changes in the current commit still require a fresh Render build/deploy confirmation.
- No interactive browser smoke test has been performed in this environment.
- Physical iPad and Xbox-compatible controller tests have not been performed.
- Scene performance profiling has not been performed.

## Known limitations
- This is an early environment slice, not the full campaign.
- Story text, room names and floorplan are provisional and not verified Jupiter 2011 canon.
- No original character cast, canonical chronology, Keys AI, complete survival systems, engineering puzzles, full audio library or investigation mode.
- Stage 3/4 acceptance gates remain open until real gameplay/device tests and source research are complete.

## Next work
1. Confirm the new QA patch builds and deploys.
2. Perform interactive browser tests for menu, controls, doors, terminals, power, evidence, save/reload and traversal.
3. Test touch controls on a physical iPad and gamepad on supported hardware.
4. Profile scene performance and refine environment collisions.
5. Research primary Jupiter 2011 source continuity before locking the floorplan or writing canonical story content.
