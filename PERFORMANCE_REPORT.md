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


## 2026-12-04 — Door-aware world streaming
- Eight interior areas are isolated into render groups: six side rooms, command deck and forward observation gallery. Seven corridor chunks cover the long transit spine.
- Side rooms remain hidden until entered, their own door opens, or the player approaches within 5.5 metres. Command deck/gallery use a 6-metre prewarm radius. The opaque door remains in the corridor and occludes the prewarmed interior.
- Corridor chunks use a 12-metre near-field radius. Long continuous structural surfaces remain global to avoid seams and geometry gaps.
- Hidden groups are omitted from render traversal, interaction raycasts and hostile sight occluders. Collision remains intact.
- Active raycast/occlusion arrays rebuild only when chunk visibility changes.
- Production verification: 703/703 tests passed; TypeScript passed; Vite built in 1.42s; Render deployment dep-dc9f47j70vvc73bbo5i0 LIVE.
- No measured FPS claim: doorway first-open hitch, GPU memory, draw calls and iPad/desktop frame-time still require manual profiling. The Three.js vendor bundle remains about 503 kB minified (about 128 kB gzip) and still triggers Vite's size advisory.
