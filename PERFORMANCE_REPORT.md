# Performance Report

## Current architecture
- Hardware-aware low/balanced/high renderer profiles are selected from CPU concurrency, optional device-memory hints, coarse-pointer status and viewport dimensions.
- Pixel-ratio caps are 1.0 (low), 1.25 (balanced) and 1.5 (high); low/balanced tiers disable shadow maps and antialiasing at WebGL context creation.
- A frame-time governor steps down after sustained slow frames and recovers only after a long stable window to prevent quality oscillation.
- Interaction raycasts reuse preallocated result arrays and precomputed target lookup structures.
- Enemy door references, dynamic collider records and combined collision output buffers are reused; hostile collision no longer allocates a filtered valid-obstacle list for every query.
- Procedural environment still uses many individual meshes; GPU instancing and broader visibility culling have not yet been implemented.
- Latest production build generated a 513 kB minified JS chunk (about 133 kB gzip) and emitted Vite's advisory above 500 kB.

## 2026-12-04 — Adaptive performance guardrails
Added hardware-aware quality selection, frame-time hysteresis, reusable raycast buffers and enemy collision buffers. Production verification: 691/691 tests passed, TypeScript passed, Vite built in 1.77s, Render deployment dep-dc9etlj70vvc73bbj6u0 LIVE. These are code-level safeguards; they do not prove a particular FPS on a user's device.

## Pending measurement and optimization
- Desktop FPS/frame-time distributions and GPU memory.
- Physical iPad GPU/memory profiling, thermal throttling and touch responsiveness.
- Draw-call and texture budgets.
- Long-session memory leak testing.
- GPU instancing for repeated corridor panels, ribs, floor tiles and fixtures.
- Visibility/frustum/room culling and reduced off-screen update work.
- Split the Three.js vendor chunk and evaluate loading behavior.
