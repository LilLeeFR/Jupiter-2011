# JUPITER 2011: THE LAST TRANSMISSION

A browser-based first-person analog science-fiction horror project.

**Current status:** The repository contains an expanded playable Vite/TypeScript/Three.js spacecraft slice with five campaign chapters, ten mission states, six cinematic sequences, crew records, investigation/debrief and a single selected adaptation ending. This is not yet a finished campaign, and the selected Fanon continuity is not official canon.

## Development
Node.js 20.19+ (or 22.12+); run `npm install`, `npm run dev`, `npm run typecheck`, and `npm run build`.

## Controls
Desktop: WASD move, click viewport for mouse look, Shift sprint, Ctrl/C crouch, E interact, F flashlight, Tab inventory, Esc close panels.

Touch: left virtual joystick, drag right side to look, on-screen action buttons.

## Current slice
Three.js renderer, tiled corridor, first-person movement and collision, flashlight, touch controls, communications terminal, evidence pickup, local save flags and analog/VHS styling.

**Narrative caution:** The game uses a selected fan-created dossier continuity, not official canon. The source-qualified timeline preserves version-dependent incident beats, unknown timestamps and disputed crew outcomes. Original recorder dialogue and added connective story material are clearly identified as game adaptation text.

See PROJECT_STATUS.md, MASTER_ROADMAP.md, and HANDOFF.md before continuing. The latest verified gameplay revision is `29a47d75220a71a8e428f78ec2bcffa829c495c6` (1,143 automated tests; TypeScript and Vite production build passed; Render auto-deployment of the gameplay revision was verified). The current save system includes validated player-position and facing checkpoints while retaining compatibility with older saves.