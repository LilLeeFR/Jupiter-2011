# Handoff

## Current state
The project is an early playable Three.js first-person spacecraft slice, not the finished campaign. Work has progressed through the foundation and into player controls/environment construction.

## Live deployment
- URL: https://jupiter-2011-last-transmission.onrender.com
- Service ID: srv-dc8qeo3m8hqs73c6hde0
- Branch: main
- Automatic deploy: enabled.
- Most recent checked environment build succeeded. Confirm the newest settings/UI commit is live before reporting the batch complete.

## Current features
- Vite + TypeScript + Three.js.
- First-person corridor and six side compartments plus command deck.
- Procedural floor plates, props, lights, structural ribs, service trays, safety markings, room-specific dressing.
- Keyboard/mouse and touch input.
- Gamepad API polling with common standard mapping and analog deadzone.
- Rebinding with duplicate key rejection.
- Persisted sensitivity and invert-Y settings.
- Flashlight, doors, raycast interactions, terminal, auxiliary power and evidence pickup.
- Local save flags.

## Important limitations
- Current layout and terminal content are provisional technical placeholders, not verified canon.
- No original character cast, canonical chronology, Key AI, full campaign, weapons, full engineering tasks, audio library or investigation mode.
- Physical iPad and controller tests have not been performed.
- Browser playthrough has not yet been completed.
- Scene performance profiling and JS chunk splitting remain.

## Immediate next steps
1. Confirm latest Render deployment for the settings/UI commit.
2. Run browser smoke test on the live URL; fix any issues.
3. Continue collision/door/room traversal QA and optimize scene draw calls.
4. Research source continuity before implementing canonical story and characters.
5. Continue Stage 5 only after Stage 3/4 gates are genuinely verified.