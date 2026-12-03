# Project Status

**Project:** JUPITER 2011: THE LAST TRANSMISSION  
**Branch:** main  
**Current batch:** Stages 3 and 4

## Repository and deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: srv-dc8qeo3m8hqs73c6hde0
- Auto deploy from main: enabled.
- Previous production build for the corridor/environment commit succeeded. The latest control-settings commit is still deploying.

## Stage status
| Stage | Status | Notes |
|---|---|---|
| 1. Repository foundation | Implemented; build/deploy verified | Render static site live, automatic deploy enabled |
| 2. Core 3D engine | Initial playable scene implemented | Three.js renderer, camera, lighting and collision foundation |
| 3. Player controls | Implementation updated; final regression tests pending | Keyboard, mouse, touch, gamepad polling, remapping, persisted look settings, swept collision |
| 4. Spacecraft construction | Expanded procedural slice; full acceptance pending | Six side compartments, command deck, pressure doors, structural/service details and room dressing |
| 5–14 | Not started | See MASTER_ROADMAP.md |

## Implemented in current batch
- Input reset on browser blur, controller polling fallback and analog deadzone.
- Duplicate key bindings rejected.
- Acceleration/deceleration, crouch eye-height easing and subdivided movement collision sweeps.
- Persisted look sensitivity and vertical-look inversion.
- Corridor ribs, service trays, hazard markings, alarm fixtures, room lockers, cable trunking and room-specific procedural props.

## Known limitations
- This remains an early environment slice, not the full spacecraft/campaign.
- Story text, room names and layout are provisional technical content, not verified Jupiter 2011 canon.
- No original characters, canonical chronology, Key enemies, full survival systems, engineering puzzles, audio library or investigation mode.
- Browser playtest, physical iPad test and physical gamepad test remain outstanding.
- Scene complexity and performance have not been profiled on target hardware.

## Next work
1. Verify the latest Render build and deployed revision.
2. Perform browser smoke tests of movement, doors, panels, room traversal and save behavior.
3. Fix discovered issues and profile draw calls/frame time.
4. Continue into Stage 5 only after the current control/environment gates have meaningful verification.