# Project Status

**Project:** JUPITER 2011: THE LAST TRANSMISSION  
**Branch:** main  
**Latest verified source/deploy revision:** 30bba5913a374f1fe94dd8f5c2def9e0ba335aee

## Repository and deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: srv-dc8qeo3m8hqs73c6hde0
- Auto deploy from main: enabled.
- Latest verified deployment: dep-dc8qmjuc6qcc73cl7d40 — LIVE.
- Render production build: passed (TypeScript + Vite).

## Stage status
| Stage | Status | Notes |
|---|---|---|
| 1. Repository foundation | Implemented; deployment verified | Render static site live, automatic deploy enabled |
| 2. Core 3D engine | Initial playable scene implemented | Renderer, camera, lighting, collision foundation |
| 3. Player controls | Substantial implementation; acceptance tests pending | Keyboard, mouse, touch, gamepad polling, remapping, persisted look settings, swept collision |
| 4. Spacecraft construction | Expanded procedural slice; full acceptance pending | Six side compartments, command deck, pressure doors, detailed technical dressing; canonical layout research pending |
| 5–14 | Not started | See MASTER_ROADMAP.md |

## Current batch implementation
- Input reset on browser blur, controller polling fallback and analog deadzone.
- Duplicate keyboard bindings rejected.
- Acceleration/deceleration, crouch eye-height easing and subdivided movement collision sweeps.
- Persisted look sensitivity and vertical-look inversion.
- Corridor ribs, service trays, hazard markings, alarm fixtures, room lockers, cable trunking and room-specific procedural props.

## Verification
- TypeScript/Vite production build: PASS on revision 30bba5913a374f1fe94dd8f5c2def9e0ba335aee.
- Render deployment: LIVE on revision 30bba5913a374f1fe94dd8f5c2def9e0ba335aee.
- Earlier intermediate deploys failed during the settings wiring (literal newline and DOM element typing); both causes were corrected and the final revision built successfully.
- Browser interactive smoke test: NOT PERFORMED in this environment.
- Physical iPad and gamepad tests: NOT PERFORMED.
- Scene performance profiling: NOT PERFORMED.

## Known limitations
- This remains an early environment slice, not the full spacecraft/campaign.
- Story text, room names and layout are provisional technical content, not verified Jupiter 2011 canon.
- No original characters, canonical chronology, Key enemies, full survival systems, engineering puzzles, audio library or investigation mode.
- Stage 3 and 4 acceptance gates remain open pending playtesting and canonical layout research.

## Next work
1. Browser-test the deployed controls, doors, panels, room traversal and saves.
2. Fix issues discovered and profile draw calls/frame time.
3. Research primary Jupiter 2011 source continuity before locking spacecraft layout or writing canonical story content.
4. Then proceed to Stage 5 character systems.