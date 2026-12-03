# Handoff

## Current state
Early playable Three.js first-person spacecraft slice. This is not the finished campaign. Foundation and substantial Stage 3/4 work exist; acceptance testing remains open.

## Repository and live deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Branch: main
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: srv-dc8qeo3m8hqs73c6hde0
- Auto deploy from main: enabled.
- Latest verified gameplay LIVE deployment: dep-dc8ru9vavr4c73flim2g (commit 92c3c5bcf5a0b232176bbb5fe71ef3b4211ec130); Render passed 55/55 Node tests, TypeScript and Vite production build.

## Implemented slice
- Vite + TypeScript + Three.js first-person scene.
- Transit spine, six side compartments and a command/flight deck.
- Procedural floor plates, structural ribs, service trays, hazard markings, alarms and room-specific dressing.
- Keyboard/mouse movement and look; touch joystick/look/action controls.
- Gamepad API movement/look/action mapping.
- Rebindable keyboard controls; persisted look sensitivity and invert-Y.
- Flashlight, pressure doors, terminal, auxiliary power, evidence pickup and local save flags.
- Survival resources and coolant hazard; hostile pursuit with contact damage, geometry-raycast line of sight, closed-door occlusion, distance-scaled search, door-aware multi-room waypoints, crouch stealth, sprint-noise hearing, 10 Hz raycast checks and procedural gait/eye-state animation and a 0.35-second telegraphed attack/impact pose (63/63 tests and production build verified LIVE).

## Current QA hardening
- Fresh-session start resets player position, velocity, view direction, flashlight state, door state, saved flags and stale power/status/objective readouts.
- Side and command-deck doors use edge hinges with direction-aware opening angles rather than center pivots.
- Communications diagnostics must be read before the engineering power panel can restore auxiliary power; this objective progression persists in versioned local save data.
- Restored open doors use the same hinge-specific opening angle as doors opened during the current session.
- A built-in Node test suite now exercises key-binding sanitization and PlayerController behavior; production builds run it before TypeScript compilation and Vite bundling. Latest Render build passed all 10 tests.
- Campaign reference baseline is the Fanon dossier summary (not official canon); the roster preserves disputed/presumed-dead/missing statuses and conflicting evidence.
- A source-attributed six-person crew dossier panel is deployed and accessible from the title screen and terminal; it is not a substitute for later character simulation, dialogue and animation.
- Four crew transmission recorders are deployed in quarters, navigation, medical and signal lab. Their original adaptation transcripts are explicitly labeled as such; discovered recording IDs persist in save schema v4. The transcript archive is reachable by interacting with a recorder or from inventory after at least one has been found. Invisible raycast hitboxes were added at reticle height for the terminal, maintenance case, power panel and recorders. Latest confirmed production build passed 63 automated tests; TypeScript compilation and Vite production build also passed. Engineering restoration now includes physical fault isolation (replace the auxiliary fuse → restore auxiliary distribution → open coolant bypass → stabilize life-support regulator → energize communications relay). Repair/circuit state saves in schema v6; prior saves migrate fuse/coolant flags from existing auxiliary/life-support progress. Survival resources are persisted in schema v7: health, stamina, flashlight battery and medical kits. Sprinting drains stamina, resting recovers it, the flashlight drains its battery, and one medical kit can restore up to 45 health. Procedural Web Audio adds low spacecraft hum, filtered ventilation noise, radio static bursts, door-motor effects and confirmation tones; audio can be switched off in settings and the preference persists.
- Fifty-five automated regression tests pass in the production build.
- Vite separates Three.js into a dedicated vendor chunk; total payload and device performance still require measurement.
- Key rebinding consumes the captured key before gameplay sees it.
- Touch and gamepad look axes are independent; gamepad camera input is time-scaled separately.
- Persisted key bindings are validated for unsupported/reserved keys and duplicate assignments; fallback assignments remain unique even when a custom key collides with another action's default.
- Focus loss and gamepad disconnect clear one-shot input edge state.

## Verification
- Earlier TypeScript/Vite production build passed and prior source/docs revisions deployed.
- Player reset, key-binding collision, hinged-door geometry, terminal progression and saved-door orientation fixes are confirmed LIVE as dep-dc8r0ujdhnjs73btu7vg.
- Browser interactive playthrough not performed.
- Physical iPad and controller testing not performed.
- Performance profiling not performed.

## Important limitations
- Floorplan, room names and terminal narrative are provisional placeholders, not verified canon.
- No canon-verified character chronology or Keys design. The hostile has waypoint-based room-door navigation but not full navmesh/prop avoidance, hiding/vent behavior, multiple attack types, vent behavior and a fully polished attack animation or saved AI state. Ammunition, full engineering campaign, complete audio library and investigation mode remain outstanding.
- Do not describe the game as finished or Stage 3/4 as accepted.

## Next actions
1. Manually test the current hostile in a browser: relay activation, sightline occlusion, closed/open doors, room transitions, crouch stealth, sprint hearing, contact damage and death/restart.
2. Complete actual browser/device acceptance tests; do not mark tests passed without execution.
3. Research primary Jupiter 2011 source continuity and reconcile canon before finalizing ship layout.
4. Continue Stage 5 character simulation and Stage 6 enemy encounter work after source continuity and the open acceptance gates are addressed.
