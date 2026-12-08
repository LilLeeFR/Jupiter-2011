# JUPITER 2011: THE LAST TRANSMISSION

A browser-based first-person analog science-fiction horror project.

**Current status:** Expanded playable Vite/TypeScript/Three.js campaign slice with five chapters, ordered mission progression, crew records, incident reconstruction, evidence/debrief review and a single selected adaptation ending. Parts 59–60 harden post-game archive prerequisites and require sealed-debrief proof at the final epilogue gate. Part 61 enforces chronological ordering across the campaign cinematic sequence, including resumed saves. Part 62 protects safe player checkpoints during elevator travel and validates deck consistency in current saves. Part 63 persists interrupted cinematic playback and resumes it from the last saved dialogue cue checkpoint. Part 64 refreshes restored mission guidance and validates cinematic resumes against campaign order. This remains an in-progress game, not a finished campaign; the selected Fanon continuity is not official canon.

## Development
Node.js 20.19+ (or 22.12+); run `npm install`, `npm run dev`, `npm run typecheck`, and `npm run build`.

## Controls
Desktop: WASD move, click viewport for mouse look, Shift sprint, Ctrl/C crouch, E interact, F flashlight, Tab inventory, Esc close panels.

Touch: left virtual joystick, drag right side to look, on-screen action buttons.

## Current slice
Three.js renderer, tiled corridor, first-person movement and collision, flashlight, touch controls, communications terminal, evidence pickup, local save flags and analog/VHS styling.

**Narrative caution:** The game uses a selected fan-created dossier continuity, not official canon. The source-qualified timeline preserves version-dependent incident beats, unknown timestamps and disputed crew outcomes. Original recorder dialogue and added connective story material are clearly identified as game adaptation text.

See PROJECT_STATUS.md, MASTER_ROADMAP.md, and HANDOFF.md before continuing. Latest verified Part 58 revision: `5c793de050f57aec5abef8101fce438617b79d16` — 1,308/1,308 automated tests passed, TypeScript and Vite production build passed, and Render deployment `dep-dcbhk7mc6qcc73c5fv8g` is LIVE. Manual browser/device acceptance remains outstanding.