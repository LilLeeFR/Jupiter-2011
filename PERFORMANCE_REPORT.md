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


## 2026-12-04 — Static geometry instancing
- `WorldBuilder.ts` now shares `BoxGeometry` instances by exact width/height/depth, reducing duplicate geometry allocation.
- `StaticInstancing.ts` batches opaque static boxes only when parent render chunk, geometry and material all match. Batches never cross room/corridor chunk boundaries.
- Parent-relative matrices preserve transforms; instanced bounds and shadow settings are retained. Dynamic observation switches are protected; transparent and unsupported meshes remain individual. Collision and interaction data are independent.
- Added 10 regression tests. Production verification: 713/713 tests pass, TypeScript passes, Vite builds in 1.40s, Render deploy dep-dc9fa89srm7s73b594o0 LIVE.
- Current build: app chunk 159.56 kB minified (54.96 kB gzip), Three.js chunk 506.50 kB (128.30 kB gzip). Three.js remains just above Vite's 500 kB warning threshold.
- Not yet measured: number of instances created in the full scene, before/after draw calls, GPU time, frame-time percentiles, VRAM, long-session performance or physical iPad/desktop results. Do not infer FPS from the passing tests or bundle build.


## 2026-12-04 — Opt-in runtime diagnostics
- Added `PerformanceDiagnostics.ts` with a fixed-capacity 240-frame ring buffer. Recording is O(1); sorting and snapshot allocation occur only during the throttled overlay refresh.
- F3 overlay reports frame-time average/p50/p95/p99/max and estimated FPS, plus Three.js renderer calls, triangles, geometries and textures.
- Door-aware chunk visibility changes record transition duration and visible chunk count. Diagnostics are disabled by default; sampling starts only when F3 is enabled and UI text refreshes at 2 Hz.
- Ten regression tests; production build verified 723/723 tests, TypeScript and Vite (1.78s). Render deploy dep-dc9fdblf04nc73bs84h0 LIVE.
- These are instrumentation capabilities, not collected performance results. No FPS, GPU time or VRAM claim is made until measured in a real browser/device session. Three.js vendor chunk remains 506.50 kB minified (128.30 kB gzip), above Vite's advisory threshold.


## 2026-12-04 — Corridor point-light budget
- Identified 33 authored corridor point lights: 19 ceiling fixtures and 14 warning/alarm fixtures.
- Added distance gating within 24 m, with a 27 m exit threshold for hysteresis. The update runs alongside the existing 0.12 s world chunk refresh and performs no scene traversal or allocation.
- F3 overlay reports active corridor point-light count. Added 14 budget tests and 4 diagnostics tests.
- Production build: 741/741 tests passed, TypeScript passed, Vite built in 1.65s; Render dep-dc9fn2mpb8vc739mp6h0 LIVE.
- Expected effect: fewer active point lights away from the local corridor area. Actual GPU cost and frame-time improvement have not been measured; lighting appearance must be checked on desktop and iPad before changing the radius.

## 2026-12-04 — Distance-tiered character rig updates
- Added deterministic near/mid/far/culled scheduling with 30 Hz and 15 Hz lower-frequency tiers, boundary hysteresis and immediate reactivation.
- Crew apparition updates use accumulated elapsed time; distant visual groups are hidden while encounter clocks continue. Enemy gameplay simulation remains full-rate and independent from rig pose writes.
- Added 12 scheduler tests. Render verification and manual device profiling pending. This change is an optimization strategy, not evidence of measured FPS gains.

## 2026-12-04 — Shared world materials and preload math
- Added descriptor-keyed reuse for repeated world materials; dynamic apparition materials remain independent.
- Added F3 reporting for unique world materials, material cache hits, static instancing batches and instanced source meshes.
- Replaced room-preload `Math.hypot` checks with squared-distance comparisons, retaining the inclusive circular threshold.
- Automated coverage added. Actual draw-call, GPU-time and FPS changes have not been measured; desktop/iPad profiling and visual material-isolation QA remain outstanding.


## 2026-12-04 — Static shadow-caster budget
- Added a conservative static-box shadow eligibility rule. Substantial walls, floors, ceilings, doors and equipment retain shadow casting; thin floor plates, narrow trims, cable strips and small indicator blocks are excluded from shadow-map casting.
- Invalid/non-finite and degenerate dimensions fail closed. Negative dimensions are normalized by absolute size.
- `WorldBuilder.ts` applies the rule at mesh creation and counts eligible/excluded box meshes. The F3 overlay reports casters, total boxes and excluded boxes.
- Added 12 focused classifier tests and three diagnostics tests. Full production verification pending.
- This is a reduction in shadow-map caster submissions for excluded static boxes, not a measured FPS or GPU-time claim. Visual shadow quality and desktop/iPad impact require browser/device profiling.


## 2026-12-04 — Persistent room harmonic layer
- Added one persistent harmonic oscillator/filter to the existing room ambience graph. It is reused and retuned on room changes rather than allocated per transition.
- The additional voice modestly increases the persistent audio graph by one oscillator and one filter; it does not add per-frame JavaScript work.
- This improves room identity design intent but has not been listening-tested or benchmarked on desktop/iPad. Final recorded room Foley remains outstanding.


## 2026-12-04 — Radio-linked voice queue
- Radio lead-in and interline timing use one tracked timeout at a time; stopping speech cancels the pending timeout and prevents stale lines from resuming.
- No new per-frame processing or persistent audio nodes were added. Static pre-roll reuses the existing transient static effect.
- Actual speech intelligibility, voice selection and device performance have not been measured.


## 2026-12-04 — Directional hostile cue processing
- Stereo panner nodes are created only when an enemy cue is emitted, not during every frame update. Each cue routes its tonal and noise components through the same panner; mono fallback remains available.
- No measured CPU/audio performance benchmark or manual stereo listening test has been performed.


### Directional hostile audio
- Uses one short-lived StereoPannerNode per emitted hostile cue; oscillator and transient noise share it rather than allocating separate panners.
- Panner is not created in the per-frame update loop; cues are emitted by the existing cadence-limited audio scheduler.
- No measured FPS/GPU or audio-latency improvement is claimed. Manual device profiling remains pending.

### Audio graph lifecycle cleanup
- Short-lived hostile cue nodes now disconnect on source completion; transient cues wait for both scheduled sources before releasing shared graph nodes.
- Cleanup is event-driven via source `ended` callbacks, not polling or per-frame work. This reduces lingering graph connections; no measured memory or performance gain is claimed.

### Character speech queue
- Long recordings are split into bounded utterances to avoid browser-specific speech limits.
- A duration-scaled watchdog cancels a stalled utterance before moving to the next segment; queue callbacks are idempotent and playback-token guarded.
- Voice selection is cached per utterance through the browser's available voice list; no per-frame work or render-loop allocation is introduced.
- No measured performance gain is claimed. The 824-test suite and TypeScript/Vite production build passed; browser speech timing and audio output require manual device testing.

## 2026-12-04 — Speech playback resource and queue safeguards
- Long transcripts are segmented into bounded utterances to avoid excessively large individual browser speech requests.
- Queue advancement uses one bounded watchdog timer per active utterance; timer cleanup remains integrated with speech cancellation.
- Voice selection filters available system voices without creating persistent audio nodes or per-frame work.
- No measurable FPS or memory change is claimed; listening and device profiling remain outstanding.


## 2026-12-04 — Battery supply addition
- Added one low-complexity pickup mesh, one emissive surface and one low-intensity point light in storage. No per-frame update loop or new animation system was added.
- The pickup uses the existing interaction-target/raycast path and is constructed once with the world. No performance gain is claimed; target-device profiling remains outstanding.

## 2026-12-04 — Environmental warning feedback
- Added two small pure state machines evaluated in the existing gameplay update loop. Coolant distance checks use squared distance; no extra raycasts, scene objects, animation loops, timers or audio graph nodes were introduced.
- Warning messages are emitted only on severity transitions, limiting DOM updates and toast churn.
- No FPS or memory improvement is claimed; target-device profiling remains outstanding.


## Maintenance-vent air reserve cost
- The air simulation is scalar state math in the existing frame loop; it creates no Three.js objects, geometry, materials, raycasts, or additional animation loops.
- HUD text changes only when the rounded percentage changes; the indicator visibility follows the existing vent state.
- Warning audio uses the existing short-lived alarm pulse path. No persistent audio nodes are added by the air system.
- Automated build passed. No real-device frame-rate or GPU benchmark was performed, so no measured performance improvement is claimed.


## Engineering calibration cost
- The sequence puzzle is a small deterministic state machine with fixed five-element arrays.
- The interface uses existing engineering overlay DOM and three static buttons; it adds no Three.js geometry, materials, raycasts, animation loops, or per-frame processing.
- Render build and automated tests passed. The existing Three.js bundle-size warning remains; no performance gain or real-device frame-rate change is claimed.

## Corridor pressure breach cost
- The hazard is a small deterministic state update inside the existing gameplay frame loop, using squared-distance zone checks and bounded timers.
- The physical control adds a small static panel and one interaction hitbox; no point lights, particle simulation, new animation loop, or additional room chunk was introduced.
- No measured FPS/GPU improvement or regression is claimed; device profiling remains outstanding.

## Environmental forensic stations cost
- Each of six rooms gains a compact static evidence prop (three small reused-material box meshes) and one existing-style interaction hitbox.
- The stations are reparented into their corresponding room render chunks by the existing world-builder bounds pass; hidden rooms remain outside the visible scene traversal behind closed doors.
- No new point lights, particle systems, animation loops, or per-frame clue scans were introduced. Recovery is event-driven.
- Automated tests and production build pass; real FPS, draw-call and GPU-memory measurements remain outstanding.

## Dialogue subtitle rendering cost
- One existing HUD overlay is updated only on speech-line lifecycle events; there is no polling timer, animation loop, or per-frame DOM update.
- The subtitle surface uses text content rather than HTML parsing and is hidden when no speech line is active or when the setting is disabled.
- No performance improvement is claimed; the Render production build passed, while real-device frame-time and accessibility profiling remain outstanding.

## Hidden-room procedural effect budget
- Engineering coolant steam previously updated 24 particle positions and marked its vertex buffer dirty every frame even while its owning room chunk was hidden.
- The frame loop now checks both the effect's own visibility and its parent room chunk's visibility before calculating particle positions or setting `needsUpdate`.
- The effect resumes automatically when the room chunk is visible; no additional loop, timer, geometry, or light was added.
- Two regression tests cover visibility gating. Render verified 899/899 tests, TypeScript and Vite; deployment LIVE.
- This removes known CPU/buffer work while the room is hidden, but no numerical FPS/GPU gain is claimed without device measurements.

## Power-state compartment lighting cost
- Reuses the six existing room point lights; no new light sources, shadow maps, or scene geometry were introduced.
- Profile resolution and color/intensity updates occur only on load, New Recovery, or engineering state changes, not in the render loop.
- Eight state tests pass; Render production build is LIVE. No FPS or GPU improvement is claimed without device measurements.

## Engineering telemetry cost
- Five diagnostic cards are built only when `updateEngineeringUI` runs after state changes or session initialization.
- No new 3D geometry, lights, timers, animation loops, or per-frame DOM polling were added.
- Automated tests and production build pass. No frame-time or GPU improvement is claimed; manual browser/device inspection remains outstanding.

## Final archive ending cost
- The ending uses a single existing-style HTML panel and event-driven text updates; it adds no 3D objects, lights, animation loops, or polling.
- Returning to title sets the gameplay state inactive and stops the simulation update path.
- Four new tests and the 921-test production build pass. No measured performance gain is claimed.

## Save backup implementation cost
- Backup collection and JSON serialization occur only when the player presses Export; parsing and storage replacement occur only on explicit Import.
- No recurring timers, frame-loop work, network calls, or gameplay geometry were added.
- The 2 MiB UTF-8 cap and 64-key limit bound memory use. Automated tests and production build pass; real browser storage quota behavior remains untested.

## Environmental sound caption cost
- Captions are emitted only by selected audio events and clear through one replaceable 1.8-second timeout; there is no polling or render-loop work.
- The overlay uses plain text and a single DOM node; no scene objects, lights, or audio nodes are added for captions.
- Eight tests and the 940-test production build pass. Real screen-reader/device and listening checks remain outstanding.

## Aft service wing streaming budget
- The aft corridor is divided into six 12 m chunks. The entrance segment is door-gated with a 6 m prewarm radius; later corridor segments use local 12 m visibility. Six side rooms are independent door-hidden chunks.
- Floor/ceiling slabs and pipes are segmented rather than stored as one 70 m visible mesh; room geometry remains hidden until entered/opened.
- Added corridor lights reuse the existing local point-light budget. Room lighting reuses existing profile application; no new render loops were added.
- Actual GPU memory, first-open hitch, FPS and iPad profiling remain outstanding.

## Inventory UI cost
- Inventory summaries and DOM cards are built only when the player opens the panel or uses a medical kit; there is no per-frame polling.
- No scene geometry or audio nodes were added for inventory.

## Aft service connector and forensic stations
- The gallery-to-aft connector is a small static floor/ceiling/wall segment grouped with the gallery chunk. The player hull now extends to the aft service end wall.
- Six additional forensic interaction hitboxes are placed inside existing door-hidden room chunks; no new render loops or lights were added for the stations.
- The aft corridor remains six 12 m local chunks; room contents remain hidden behind doors. Actual first-open hitching and device FPS/memory measurements remain outstanding.


## 2026-12-08 — Part 77: upper transit spine follows local corridor chunks
- Audit found that the upper transit spine's 82 m floor and ceiling slabs, two 80 m cylindrical service runs, and paired 78 m side service rails exceeded the existing 18 m geometry-reparenting depth limit. They remained at the scene root and therefore did not follow corridor chunk visibility.
- Added a bounded, gap-free segment helper and split the upper spine span from Z=-70 to Z=10 into seven sections (six 12 m sections and one 8 m section). Floor, ceiling, both cylindrical runs and both side-rail runs now use matching segment lengths and centers so the existing chunk reparenting pass assigns them to the appropriate corridor group. Floor collision coverage is retained as seven adjacent solid boxes.
- Automated verification: 1,360/1,360 tests passed; TypeScript build passed; Vite transformed 96 modules and built in 1.74 s.
- This removes full-length upper-spine structures from the always-visible scene root. It is a verified scene/chunk ownership correction, not a measured FPS or GPU-time improvement. Actual browser visual inspection, first-open hitch timing, draw-call/frame-time profiling and iPad testing remain outstanding.
- The existing Three.js bundle advisory remains: 506.50 kB minified (128.30 kB gzip). This part did not change the bundle size.


## 2026-12-08 — Part 78: lower-deck side walls follow local corridor chunks
- Audit found lower-deck bulkhead wall runs between aft compartments could be 19.1 m long. The generic geometry assignment accepted pieces up to 24 m and placed each wall by its center into one 12 m corridor chunk, so part of a wall could remain visible in an adjacent corridor section while its owning chunk was hidden.
- Added grid-aligned segmentation anchored at the lower corridor origin Z=-182. Lower side-wall render meshes are now split exactly at the -182, -170, -158, -146, -134, -122 and -110 m chunk boundaries. Each mesh is no longer than 12 m and remains inside one matching corridor chunk.
- Collision behavior is preserved: each original continuous wall run retains one full-length collider with the same inward 0.035 m shrink used previously. Render mesh pieces do not create collider seams or gaps. Door openings remain between the separate wall runs.
- Automated verification: 1,363/1,363 tests passed; TypeScript passed; Vite transformed 96 modules and built in 1.70 s.
- This corrects chunk ownership of lower-deck wall visuals. No FPS, GPU or no-pop acceptance claim is made; manual browser visual inspection, door/elevator transition QA, frame-time profiling and iPad testing remain outstanding.
- Three.js vendor chunk advisory remains 506.50 kB minified / 128.30 kB gzip.


## 2026-12-08 — Part 79: deterministic half-open corridor chunk ownership
- Audit found a mismatch in the world-builder geometry reparenting pass: upper corridor ranges were half-open, but lower-deck corridor lookup used inclusive start and end bounds. A mesh centered exactly on a shared Z boundary could be assigned to the preceding lower-deck chunk, while the upper deck assigned the same coordinate to the next chunk. That could cause geometry at a lower-deck chunk boundary to be hidden with the wrong corridor group.
- Added `worldChunkIndexAt` as a shared coordinate lookup: intervals are half-open [minZ,maxZ), shared boundaries belong to the next chunk, and only the final endpoint belongs to the final chunk. Gaps, malformed intervals, non-finite coordinates and out-of-range positions fail closed.
- Applied the same lookup to upper and lower corridor geometry ownership, replacing the separate special-case upper endpoint branch.
- Automated verification: 1,367/1,367 tests passed; TypeScript passed; Vite transformed 96 modules and built in 1.71 s.
- Existing Three.js vendor chunk warning remains 506.50 kB minified / 128.30 kB gzip. No FPS, frame-time, GPU-memory or no-pop visual improvement is claimed without manual profiling and browser acceptance.


## 2026-12-08 — Part 80: hidden engineering particle effect
- Audit found the coolant-steam `THREE.Points` object was created at the scene origin with particle vertices expressed in absolute world coordinates. The generic render-chunk assignment only computes geometry bounds for meshes/groups; the Points object's origin therefore did not match the engineering room. Its parent remained the always-visible scene, so the existing hidden-chunk effect guard did not suppress its 24-particle position update while engineering was hidden.
- Moved the Points object's origin to the engineering valve and changed its animated vertices to local offsets, preserving the same world-space effect positions. Explicitly parented the effect to the existing ENGINEERING room chunk so the current door/distance visibility logic now gates both rendering and particle updates.
- Automated verification: 1,368/1,368 tests passed; TypeScript passed; Vite transformed 96 modules and built in 1.87 s. Render deployment `dep-dcc3uo0ae00c7387qd90` is LIVE for revision `ee17f487f3f05600e7ea7d7f6185ff2affe32732`. This is a corrected hidden-room effect ownership/update path; no FPS or GPU-time improvement is claimed without profiling.


## Part 81 — crew apparition hidden-room update culling
- Audit found six visual crew apparitions initially attached to the scene root. Their room placement was left to the generic top-level chunk assignment, and their per-frame routine/pose/reaction/footstep work ran even when the owning door-aware room chunk was hidden.
- Crew apparitions are now explicitly parented to the matching room chunk using their authored room coordinates. Their update loop skips hidden-parent apparitions, clears their animation-budget accumulator, keeps encounter age advancing, and suppresses hidden visual/audio work until the room becomes visible again.
- This is a correctness/per-frame-work reduction, not a measured FPS claim. No device profiling or visual acceptance run is represented here.
- Production verification: 1,369 tests passed, 0 failed; TypeScript project build passed as part of the successful chained production build; Vite transformed 96 modules and built in 1.73 s. Render deployment `dep-dcc40kmc6qcc73a2h1s0` is LIVE for gameplay commit `70cb125c47073e547cafc8de21a4bac99160ac39` before this documentation-only follow-up. The Three.js vendor chunk remains 506.50 kB minified / 128.30 kB gzip and retains the existing size warning.


## Part 82 — hidden-room dynamic lighting updates
- Audit found that the observation-gallery main/emergency light intensities and engineering coolant-alarm light intensity were assigned every frame even while their owning door-aware room chunks were hidden.
- The frame loop now performs those intensity writes only while each light's owning parent chunk is visible. Their intensity formulas remain unchanged, so the correct power/alarm state and current sinusoidal phase are applied on the first visible update after re-entry.
- This avoids unnecessary hidden-room property updates; it is not a measured FPS, draw-call or GPU-time claim. Production verification: 1,370 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.66 s. Render deployment `dep-dcc42a6tlv9c73ev21ag` is LIVE for gameplay commit `eced6ee31f751be5b8bfc7b8c7dc304911ecad5b` before this documentation-only follow-up. Three.js remains 506.50 kB minified / 128.30 kB gzip with the existing size warning. Manual visual and device profiling remain outstanding.


## 2026-12-08 — Part 83: bounded open-door chunk retention
- Audit found that any open room/deck pressure door unconditionally kept its chunk visible, regardless of player distance. An open door left behind could therefore pin a previously visited room active indefinitely and accumulate rendered geometry across the vessel.
- Removed the open-door retention override. Non-corridor chunks now remain visible only while the player occupies their bounds or is within the authored prewarm radius. Door state still drives the physical door and audio/navigation behavior; it no longer acts as a global render-retention switch.
- Existing doorway prewarm coordinates/radii are retained, so room contents become visible before the player reaches the threshold. The same bounded rule applies to the command-deck, observation-gallery and aft-service entrance chunks.
- Added unit and world integration regression coverage. Production verification: 1,371 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.71 s. Render deployment `dep-dcc4968u01pc73asqj70` is LIVE for source revision `ddc3fd7d78b117a4d6ec3116afce3217637b0692`.
- This bounds active chunk retention by player location/prewarm distance; it is not a measured FPS, GPU-time, memory or visual no-pop claim. Browser doorway inspection, first-open hitch timing, desktop/iPad profiling and controller acceptance remain outstanding. Three.js vendor chunk remains 506.50 kB minified / 128.30 kB gzip with the existing advisory.


## 2026-12-08 — Part 84: enforce drawing-buffer pixel budgets
- Audit found that the low/balanced/high profiles exposed `maxPixelCount` but renderer pixel ratio was capped only by fixed tier ratios. A large CSS viewport could therefore exceed the stated drawing-buffer budget, including after the adaptive governor changed tiers.
- Profile resolution now computes `pixelRatio = min(tierRatioCap, sqrt(maxPixelCount / viewportCssPixels))` when viewport dimensions are known. This bounds the theoretical drawing-buffer pixel count (`width × height × pixelRatio²`) to the tier's existing maximum: low 1.8M, balanced 2.8M, high 4.8M. The tier budgets and quality feature choices are unchanged.
- Adaptive tier changes now pass the current viewport area into the profile calculation. Window resize recomputes the pixel ratio for the current tier and updates renderer size/shadow settings. Unknown viewport dimensions preserve the original fixed ratio cap for compatibility.
- Added regression coverage for 4K low-tier sizing, balanced/high profile limits, all runtime tiers on a large viewport, resize downscaling/recovery, and unknown viewport fallback.
- Production verification on `51bbc41f54c3499b6f617c42a0ef3ddef213581a`: 1,377 tests passed, 0 failed; TypeScript passed; Vite built in 1.98 s. Render deployment `dep-dcc4c410rdis73dpeah0` is LIVE.
- One earlier test run exposed an incorrectly chosen high-tier test viewport (the automatic profile selector correctly classified it as balanced); the fixture was corrected to a viewport inside the high-tier selection range, then the complete production build passed. This was a test-fixture correction, not a runtime failure.
- This enforces the configured drawing-buffer pixel budget; it does not claim measured FPS/GPU improvement. Browser resize inspection and desktop/iPad performance profiling remain outstanding. The existing Three.js vendor bundle advisory remains.


## 2026-12-08 — Part 85: preserve render-state semantics in static instancing
- Audit found the static-box instancer grouped by parent, geometry and material only, then promoted `castShadow`/`receiveShadow` with an any-source rule. It also left the new `InstancedMesh` on default camera layers and frustum-culling behavior. For mixed source settings this could alter shadow participation, camera visibility or culling after instancing.
- Batch compatibility now also requires matching cast-shadow, receive-shadow, layer-mask and frustum-culling settings. The generated instance object copies those exact shared settings; incompatible singleton meshes remain ordinary meshes rather than being merged or promoted.
- Added regression tests for mixed shadow flags, different layer masks and different frustum-culling policies. Render production verification: 1,381/1,381 tests passed; TypeScript passed; Vite transformed 96 modules and built in 2.01 s. Render deployment `dep-dcc4qp17lnhs73flcog0` is LIVE for commit `3aff89c042a6efdb05a9c78316b8bc11dd1ede1a`.
- The first two deployment attempts exposed incorrect test expectations/fixtures: an older test expected unlike shadow settings to merge, and the new receive-shadow fixture did not set its positive cases to `true`. Both fixtures were corrected; the successful final build has zero failures. No FPS/GPU improvement is claimed. Browser visual inspection and desktop/iPad profiling remain outstanding.


## 2026-12-08 — Part 86: preserve custom per-mesh render hooks
- Extended the static-box instancer's conservative eligibility check. A mesh with a custom depth material, custom distance material, `onBeforeRender`, or `onAfterRender` now remains an ordinary mesh; these object-specific hooks/overrides cannot be faithfully transferred to a shared instance batch.
- Added three regression tests covering custom depth material, custom distance material and per-object callbacks. Existing static instancing tests continue to prove compatible boxes still batch and render-state compatibility from Part 85 remains enforced.
- Verification: 1,384/1,384 tests passed; TypeScript passed; Vite transformed 96 modules and built in 2.21 s. Render deployment `dep-dcc55597lnhs73flvuq0` is LIVE for commit `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`.
- The first attempt exposed that Three.js represents default custom shadow overrides as `undefined` in this runtime, not only `null`; the guard was corrected to treat both nullish values as absent. The corrected final build passed all tests. This is a correctness guard, not a measured performance gain. Browser/device profiling remains outstanding.

## 2026-12-08 — Part 87: preserve per-object shadow callbacks
- Static box instancing now excludes meshes with custom `onBeforeShadow` or `onAfterShadow` callbacks, preserving their individual shadow-render behavior just as the existing safeguards preserve custom depth/distance materials and normal render callbacks.
- Added two focused regression tests. GitHub Actions run `48144488362` passed the complete production command: 1,386/1,386 tests, TypeScript, and Vite build (96 modules; 2.16 s).
- Three.js vendor chunk remains 506.51 kB minified / 128.30 kB gzip and still triggers Vite's advisory. This correctness fix has no measured FPS/GPU benefit. Render deployment is blocked by exhausted pipeline minutes; browser visual inspection and device profiling remain outstanding.
