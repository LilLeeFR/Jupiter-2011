# Handoff

## Current state
The project is an early playable Three.js first-person spacecraft slice, not the finished campaign. Work has progressed through the foundation and substantial Stage 3/4 implementation.

## Live deployment
- URL: https://jupiter-2011-last-transmission.onrender.com
- Service ID: srv-dc8qeo3m8hqs73c6hde0
- Branch: main
- Automatic deploy: enabled.
- Latest verified deployed commit: 30bba5913a374f1fe94dd8f5c2def9e0ba335aee
- Latest deploy ID: dep-dc8qmjuc6qcc73cl7d40 — LIVE.

## Current features
- Vite + TypeScript + Three.js.
- First-person corridor and six side compartments plus command deck.
- Procedural floor plates, props, lights, structural ribs, service trays, safety markings, room-specific dressing.
- Keyboard/mouse and touch input.
- Gamepad API polling with common standard mapping and analog deadzone.
- Rebinding with duplicate-key rejection.
- Persisted sensitivity and invert-Y settings.
- Flashlight, doors, raycast interactions, terminal, auxiliary power and evidence pickup.
- Local save flags.

## Verification status
- TypeScript/Vite production build: passed on latest deployed revision.
- Render deployment: live.
- Two intermediate build failures were fixed before final deployment.
- Browser interactive playthrough: not performed.
- Physical iPad and controller testing: not performed.
- Scene performance profiling: not performed.

## Important limitations
- Current layout and terminal content are provisional technical placeholders, not verified canon.
- No original character cast, canonical chronology, Key AI, full campaign, weapons, full engineering tasks, audio library or investigation mode.
- Current spacecraft layout must be revised after source research if it conflicts with established canon.

## Immediate next steps
1. Test the live game in a browser: menu, keyboard/mouse movement, crouch/sprint, flashlight, pressure doors, terminal, power panel, evidence, inventory and reload persistence.
2. Fix any discovered issues and measure performance.
3. Research primary Jupiter 2011 source continuity and lock the canonical spacecraft map before final environment production.
4. Continue with Stage 5 character systems once Stage 3/4 test gates and source requirements are satisfied.