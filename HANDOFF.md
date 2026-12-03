# Handoff

## Current state
The repository initially contained only README.md. The first implementation batch added a Vite/TypeScript/Three.js foundation and early playable corridor slice. The first Render static-site deployment is now live.

## Live deployment
- URL: https://jupiter-2011-last-transmission.onrender.com
- Service ID: srv-dc8qeo3m8hqs73c6hde0
- Deploy ID: dep-dc8qeojm8hqs73c6hhh0
- Deployed commit: b66c075e22d98c78d3746fd6598ac21a8d919709
- Branch main auto-deploy is enabled.
- Render build and publish succeeded.

## What exists
- Vite and TypeScript project scripts.
- Three.js corridor with tiled floor, procedural props, lighting and flashlight.
- First-person keyboard/mouse movement and touch joystick/look zone.
- Interaction raycasting, communications terminal and evidence pickup.
- Local save flags.
- Analog-horror menu/HUD/inventory/settings UI.
- Project tracking documents.

## Important limitations
This is not the complete game. Corridor and terminal text are technical placeholders, not verified Jupiter 2011 canon. No original characters, canonical events, Key AI, complete spacecraft, campaign, weapons, full engineering tasks, audio library or investigation mode exist yet.

## Test status
- Render build: PASS.
- TypeScript build: PASS.
- Render deployment: LIVE.
- Browser gameplay smoke test: pending.
- Physical iPad test: not run.
- Gamepad test: not run.
- Vite warns about a 503.77 kB JS chunk; consider code splitting.

## Immediate next steps
1. Manually open the live URL and test menu, movement, collision, flashlight, terminal, evidence and saves.
2. Fix any discovered bugs and reduce initial bundle size.
3. Add automated tests and improve movement/collision.
4. Research primary Jupiter 2011 source continuity before writing story or character content.
5. Continue at Stage 3 only after Stage 1 and Stage 2 acceptance gates pass.

## Render workspace safety
The user's Render workspace contains unrelated Disappearing World and Planetary Dominion services. Do not alter or redeploy them.