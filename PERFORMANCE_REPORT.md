# Performance Report

## Current architecture
- WebGL renderer caps device pixel ratio at 1.6.
- Shadow mapping enabled for the current procedural scene.
- Fog, corridor point lights and additional room fixtures create atmosphere.
- Environment is composed of procedural meshes; no GPU instancing pass has been completed.
- Latest production build generated a 513 kB minified JS chunk (about 133 kB gzip) and emitted Vite's advisory above 500 kB.

## Pending
- Desktop FPS and memory measurements.
- Physical iPad GPU/memory profiling.
- Draw-call and texture budgets.
- Low/medium/high quality presets.
- Long-session memory leak test.
- Consider splitting the Three.js vendor chunk and instancing repeated environmental geometry.

## 2026-12-04 — Ambient audio runtime considerations
Room ambience uses one continuously looping oscillator and one looping noise buffer source, with room changes applied through smoothed AudioParam targets rather than allocating a new sound graph per frame. Profile updates are skipped while the room and danger level remain stable. Manual profiling on lower-powered mobile devices and listening for transition artifacts remain outstanding.
