# Handoff

## Current state
Early playable Three.js first-person spacecraft slice. This is not the finished campaign. Foundation and substantial Stage 3/4 work exist; acceptance testing remains open.

## Repository and live deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Branch: main
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: srv-dc8qeo3m8hqs73c6hde0
- Auto deploy from main: enabled.
- Latest confirmed LIVE deployment: dep-dc8qolec6qcc73clam7g (documentation commit dccef7eeb75d8f2b02d89828ac376212ae2a0625). The current gameplay source changes are in cdc54dd5bd680d2947cf41c67e5f687631e8d00a.

## Implemented slice
- Vite + TypeScript + Three.js first-person scene.
- Transit spine, six side compartments and a command/flight deck.
- Procedural floor plates, structural ribs, service trays, hazard markings, alarms and room-specific dressing.
- Keyboard/mouse movement and look; touch joystick/look/action controls.
- Gamepad API movement/look/action mapping.
- Rebindable keyboard controls; persisted look sensitivity and invert-Y.
- Flashlight, pressure doors, terminal, auxiliary power, evidence pickup and local save flags.

## Current QA patch
- Key rebinding now stops the captured key from also triggering gameplay.
- Touch and gamepad look axes are independent; gamepad camera input is time-scaled separately.

## Verification
- Previous TypeScript/Vite build passed on 30bba5913a374f1fe94dd8f5c2def9e0ba335aee.
- Revision 716d97044e963236561822a7299237ba8fba0ccc was confirmed LIVE on Render.
- Current QA patch deployment is pending confirmation.
- Browser interactive playthrough not performed.
- Physical iPad and controller testing not performed.
- Performance profiling not performed.

## Important limitations
- Floorplan, room names and terminal narrative are provisional placeholders, not verified canon.
- No canonical character cast/chronology, Keys enemy AI, full campaign, weapons, full engineering tasks, complete audio library or investigation mode.
- Do not describe the game as finished or Stage 3/4 as accepted.

## Next actions
1. Verify Render build/deploy for the latest QA patch.
2. Complete actual browser/device acceptance tests; do not mark tests passed without execution.
3. Research primary Jupiter 2011 source continuity and reconcile canon before finalizing ship layout.
4. Continue Stage 5 character systems only after Stage 3/4 acceptance gates close.
