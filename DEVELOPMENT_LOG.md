# Development Log

## 2026-12-03 — Stages 3 and 4 implementation and deployment
- Re-inspected main-branch source before editing.
- Reworked input lifecycle with blur reset, radial gamepad axis deadzone and polling fallback.
- Added duplicate keyboard binding rejection.
- Reworked player movement with acceleration/deceleration, eased crouch camera height and subdivided axis collision sweeps.
- Expanded procedural spacecraft dressing with structural ribs, service trays, hazard strips, alarm fixtures, lockers, cable trunking and distinct room-specific props.
- Added persisted look sensitivity and invert-Y settings, plus gamepad status in settings.
- Diagnosed two failed intermediate builds from Render logs: malformed inserted newline sequences, then incorrect HTMLElement typing for input controls. Corrected both.
- Final revision 30bba5913a374f1fe94dd8f5c2def9e0ba335aee built successfully and deployed LIVE as dep-dc8qmjuc6qcc73cl7d40.
- Physical iPad, gamepad and interactive browser tests remain outstanding.

## Previous foundation
- Repository initially contained only README.md.
- Vite, TypeScript and Three.js foundation and first-person corridor slice were added.
- Render static site created with auto deploy from main.
## 2026-12-03 — Input QA and lore-source audit
- Fixed captured keyboard rebinding events leaking into gameplay input.
- Split touch look deltas and gamepad right-stick input to prevent cross-device scaling.
- Render deployment dep-dc8qo36c6qcc73cl9vfg for commit cdc54dd5bd680d2947cf41c67e5f687631e8d00a reached LIVE.
- Researched the fictional story's provenance. Secondary reporting and fan archive disclosures establish that Jupiter 2011 is collaborative internet fiction with conflicting fan continuities, not a real event or a single official canon.
- Added a sourced reality check and continuity policy to LORE_BIBLE.md; marked crew, Keys biology and spacecraft layout as version-dependent or unverified.
- NASA/JPL references confirm the real 2011 Jupiter mission was the uncrewed Juno spacecraft.
- Interactive browser/device acceptance tests remain outstanding; no runtime test is claimed.


## 2026-12-03 — Persisted input binding hardening
- Validated saved key bindings on load; invalid values and duplicate assignments fall back safely to defaults.
- Rejected Escape, function keys and OS modifier keys during rebinding to avoid conflicts with browser/system shortcuts.
- Cleared one-shot input edge state on window focus loss and active gamepad disconnect.
- Source review only; runtime acceptance remains pending.

- GitHub commit `fae28f76fa8308961ea929582b37b5bbf8a79c80` was pushed to `main`; Render deployment `dep-dc8qq8tbedkc73c2n2fg` reached LIVE. Render build completed successfully; the existing 517 kB minified bundle warning remains.

## 2026-12-03 — Fresh-session UI reset and bundle splitting
- Fresh-session start now resets the auxiliary-bus readout, life-support status and initial objective, preventing stale UI from a previous save.
- Split the Three.js dependency into a dedicated cached vendor chunk to address the oversized single-entry bundle advisory. This changes chunk organization, not the total Three.js payload; measure loading on target devices before calling it an optimization win.
- Render build/deployment verification pending for this revision.


## 2026-12-03 — Fresh-session player reset and binding collision fix
- Added a complete player reset path that clears position, velocity, yaw, pitch and crouch camera state.
- Fresh starts now also restore the flashlight and its HUD state, preventing a restart from inheriting the previous session's orientation or light toggle.
- Reworked persisted binding sanitization into validation and assignment passes so a custom key cannot silently collide with another action's default fallback.
- These are source changes only until a production build/deployment is verified; interactive acceptance tests remain pending.


## 2026-12-03 — Corrected pressure-door hinge geometry
- Side-compartment access doors now pivot from an edge hinge, swing into their own room and use a direction-specific 90-degree opening angle.
- The command-deck bulkhead now pivots from its left edge; the interaction system uses each door's explicit open angle.
- This addresses the center-pivot geometry that left the open leaf obstructing the doorway. Collision and traversal still require a live browser playtest.
- Previous player-reset/key-sanitizer revision c42dab56dad6fe1e675fb12b1c98313afee7eafb was confirmed LIVE on Render as dep-dc8qvt95efls73e35o7g.


## 2026-12-03 — Communications-to-engineering progression gate
- Added a persisted terminal-read flag (save schema v3, with older save fields still read defensively).
- Reading local communications diagnostics advances the objective to the engineering power panel.
- The engineering panel now refuses activation until the diagnostics have been read; removed the terminal's direct power-restoration shortcut.
- The terminal close action remains available, and the power-panel activation still persists through the existing save path.
- Pressure-door hinge revision 8e480712aa0f0b334c30335ca3b0044931f32e89 is confirmed LIVE as dep-dc8r0du0tbcc73ecft50.


## 2026-12-03 — Deployment verification for gameplay progression
- Terminal-to-engineering progression commit 72f44dedcd14541b410aa4d41c25bcde4a6a441c reached LIVE on Render as dep-dc8r0rm8bjmc73ccs070; TypeScript and Vite production build completed.
- Saved-door hinge restoration commit 44b66611afaba05560cb07325294149382191027 reached LIVE as dep-dc8r0ujdhnjs73btu7vg; TypeScript and Vite production build completed.
- Browser gameplay, collision traversal and save/reload acceptance tests remain NOT RUN.


## 2026-12-03 — Automated input binding regression tests
- Extracted the key-binding sanitizer and its constants into a pure TypeScript module so the logic can be tested without browser globals.
- Added Node's built-in test runner with coverage for default fallback, malformed data, duplicate assignments, valid key swaps, custom/default collisions and reserved keys.
- Changed the production build script to run the regression suite before TypeScript and Vite builds.
- Test execution is pending the next Render build; this environment has Node 22.16, while Render currently builds with Node 24.22.1.


## 2026-12-03 — Regression suite verified and campaign continuity recorded
- The first test-enabled Render attempt failed because the extracted binding helpers were not exported; the next attempt passed all five Node tests but exposed a missing Action type re-export during TypeScript compilation.
- Re-exported the Action type and verified the corrected commit cc23afb8cb0caaee5e30ce4f94819e4b5d247197 reached LIVE as dep-dc8r1v0jo6nc73ffd8jg. Render logs show five tests passed, zero failed, followed by a successful TypeScript/Vite build.
- Selected the November 27 Fanon dossier summary as the game's working adaptation branch; updated the character and lore records to preserve its disputed statuses and contradictions, without claiming official canon.
- Browser/device acceptance tests remain outstanding.


## 2026-12-03 — Player movement regression coverage
- Added automated tests for player spawn reset, smooth acceleration, collision sweep blocking, crouch camera easing and pitch clamping.
- Tests use Node's built-in runner and the project's existing Three.js dependency; no new package dependency is required.
- Production test/build result is pending.


## 2026-12-03 — Player regression suite verified
- Commit 2cf6c4f0c0b0589358ec55e5b601269534eb5211 ran ten tests successfully on Render: five input-binding tests and five PlayerController tests.
- TypeScript compilation and Vite production build passed; deployment dep-dc8r2km417fc73a5v7t0 reached LIVE.
- Manual browser, iPad and gamepad acceptance remains outstanding.


## 2026-12-03 — Stage 5 crew dossier foundation
- Added a typed six-entry crew roster from the selected Fanon dossier baseline: Baker, Waldron, O. Algo, Bartolozzi, Watkins and ground-based Stewart.
- Added an in-game crew dossier panel accessible from the title screen and terminal; entries preserve the dossier's survived, presumed-dead, missing, disputed and on-the-ground labels.
- UI explicitly distinguishes fictional character records from the living creators they are associated with.
- Added selection state and responsive crew list/detail layout. Full character AI, dialogue performances and animation remain future work.
- Deployment and regression test status pending.


## 2026-12-03 — Crew dossier build and deployment verified
- Crew dossier commit 949cfa5f4203d8f3c8a3730e01cba94887d6cb76 passed 13/13 automated tests, TypeScript compilation and Vite production build.
- Render deployment dep-dc8r36gu01pc73e67720 reached LIVE.
- Crew dossier panel is now reachable from the title screen and communications terminal. Desktop/touch runtime interaction has not been manually tested.


## 2026-12-03 — Crew transmission evidence system
- Added a typed recording catalog with four attributed, timestamped original adaptation transcripts; none are represented as verbatim canon dialogue.
- Placed physical recorder props in crew quarters, navigation, medical bay and signal lab; each is raycast-interactable.
- Added a transcript panel with recovered-record navigation, inventory review, recovered-log count and local-save persistence (save schema v4, while reading older saves defensively).
- Added Node tests for recording ID uniqueness, required metadata, attribution and lookup validation.
- Render production build and deployment verification pending.


## 2026-12-03 — Crew transmission system production verification
- Two intermediate builds exposed source-ordering and escaped-newline mistakes in WorldBuilder.ts and the stylesheet; both were corrected after reading Render's exact TypeScript/PostCSS diagnostics.
- Final commit 9ec1c334a388cff6ca52fb1a4fd55a3307c7f204 passed all 16 Node tests, TypeScript compilation and Vite production bundling.
- Render deployment dep-dc8r6diths7c73e76l0g reached LIVE.
- Four in-world recorder props and the persistent transcript panel are now deployed. Manual browser interaction remains NOT RUN.


## 2026-12-03 — Reticle-aligned interaction target correction
- Source review found that several existing interactable prop meshes were below the camera's horizontal reticle ray, making terminal, evidence, power-panel and recorder interaction unreliable or impossible despite proximity.
- Added transparent, non-rendering raycast hitboxes aligned to the player's reticle while preserving the visible prop meshes and their placement.
- Extracted the helper into InteractionTargets.ts and added two Three.js tests for scene attachment, authored position, dimensions and transparent/non-rendering behavior.
- Final commit 69ec9c959c82cfa8347d2f83ff030db13815ff12 passed 18/18 tests, TypeScript and Vite; Render deployment dep-dc8r7q0u01pc73e6grpg reached LIVE.
- Actual browser aiming/interaction remains NOT RUN; this is a tested geometry correction, not a claimed playtest.


## 2026-12-03 — Procedural spacecraft audio layer
- Added a Web Audio manager for low-frequency ship hum, filtered ventilation noise, short radio-static bursts, pressure-door motor tones and interface confirmations.
- Audio starts/resumes from the player's Begin Recovery gesture to respect browser autoplay policies; an Ambient Audio setting persists and can mute the master bus.
- Connected sounds to session start, door cycling, terminal access, power restoration and evidence recovery.
- Added two Node tests for safe non-browser fallback and enable/disable behavior.
- Commit a643e2862f14886768d6c116b9516cce0e0b2357 passed 20/20 tests, TypeScript and Vite production build; Render deployment dep-dc8r8o2ths7c73e78gfg LIVE.
- Actual device playback, volume balance, headphone/spatialization and accessibility checks remain NOT RUN.

 
## 2026-12-03 — Sequenced engineering restoration
- Replaced the single-click auxiliary power shortcut with three ordered circuits: auxiliary distribution, life-support regulator and communications relay.
- Reading the communications diagnostics remains the initial interlock; life support cannot be stabilized before auxiliary distribution, and the relay cannot energize before life support.
- Added EngineeringSystem.ts with pure transition, save-sanitization, legacy migration and objective helpers; five automated tests cover interlocks, ordering, completion and migration.
- Added an in-game engineering panel with circuit states, disabled controls until prerequisites are met, and objective updates after each step.
- Bumped save schema to v5 while migrating older completed saves (legacy power=true) as fully restored.
- Commit a9cb7d24de8e5206bfac44fd645fd87ba9a3190a passed 25/26 tests, TypeScript and Vite; Render deployment dep-dc8r9vargr0s73dk9kgg LIVE.
- Browser interaction and save/reload playthrough remain NOT RUN.


## 2026-12-03 — Engineering fault-isolation expansion
- Added physical interaction targets for the failed auxiliary fuse rack and coolant bypass valve in the engineering compartment, plus matching engineering-panel controls and status readouts.
- Added a two-fault repair sequence before circuit restoration: replace the auxiliary fuse, restore the auxiliary distribution bus, then open the coolant bypass before stabilizing life support and energizing the relay.
- Added pure repair transition validation, disabled-state feedback and an additional regression test for the coolant/auxiliary interlock.
- Save schema advanced to v6. Existing saves with auxiliary distribution or life support already restored migrate the corresponding repair flags so prior progress is not stranded.
- Source commit dc869e45aa7e0ed36d21e11769e25d1ed7b1b143 contains the complete fault-isolation patch; Render build/deployment verification pending at log entry time.
- Manual browser puzzle traversal and save/reload acceptance remain NOT RUN.


## 2026-12-03 — Survival resource and field-medical foundation
- Added a typed, bounded survival state for health, stamina, flashlight battery and a two-kit medical inventory; save schema advanced to v7 with safe defaults for earlier saves.
- Sprinting drains stamina and resting restores it. The flashlight consumes battery while illuminated and shuts off at depletion.
- Added a recoverable emergency medical kit in the medical bay and an inventory action that restores up to 45 health, consumes one kit and rejects use at full health.
- Added five pure-system regression tests for resource bounds, stamina drain/recovery, battery drain, damage clamping, medical-kit capacity and use.
- Commit 4726663bbae02b08c0e0bc97e1d95873279530ab passed 32/32 Node tests, TypeScript and Vite; Render deployment dep-dc8rdim0tbcc73ed90fg reached LIVE.
- Health damage is currently exposed as a tested system function but is not yet driven by in-world hazards or enemies. Manual gameplay/device testing remains NOT RUN.


## 2026-12-03 — Survival autosave follow-up
- Added a five-second autosave interval while a recovery session is active, so stamina, flashlight battery, health, medical-kit counts and progression flags are persisted during play rather than only at interaction/unload boundaries.
- Commit 5935c2128621244de39138c190b17e7a33bead7c passed the 32-test suite, TypeScript compilation and Vite production build; Render deployment dep-dc8re5rdhnjs73bu8j90 reached LIVE.
- Manual reload timing and resource persistence remain NOT RUN in a browser.


## 2026-12-03 — First live environmental damage hazard
- Connected the unrepaired engineering coolant bypass to an in-world exposure zone around the valve. The player takes 12 health damage every 1.5 seconds while inside the 2.15 m radius; restoring coolant disables the hazard.
- Added health HUD readout, critical operator-loss screen and restart-from-safe-point flow (respawn at vessel entry with at least 55 health).
- Added four HazardSystem tests covering zone activation, repair shutdown, damage cadence, fatal state and cooldown decay.
- Commit ab9ccf0a8e4933c23118b8bb46324ad197f001ca: 36/36 Node tests PASS, TypeScript PASS and Vite production build PASS; Render deployment dep-dc8rks6m1avs73b1s3fg reached LIVE.
- Manual in-browser hazard traversal, fatal exposure, medkit and restart acceptance remain NOT RUN.


## 2026-12-03 — First hostile pursuit encounter prototype
- Added a shadow-like hostile actor in the forward transit spine, dormant until the communications relay is restored.
- Implemented a pure AI state machine with corridor perception (22 m baseline, 31 m while the player's flashlight is on), 1.6 seconds of alert buildup, pursuit, five-second last-known-position search and close-contact attacks dealing 18 health every 1.4 seconds.
- Connected enemy damage to survival health, audio/static feedback, autosave and the existing operator-loss/restart flow.
- Added a minimal procedural humanoid silhouette with dim red eyes. This is a placeholder encounter actor, not a completed canonical Keys model or animation set.
- Commit dae6f104591942f98816cf826a3bd946bd64ef60: 41/41 Node tests PASS, TypeScript PASS and Vite production build PASS; Render deployment dep-dc8rmhe7bikc73b6umi0 reached LIVE.
- Enemy currently patrols/pursues along the open transit spine and does not path through side-room doors. Manual in-browser sight, chase, attack and escape testing remains NOT RUN.

## 2026-12-03 — Enemy line-of-sight and occlusion pass
- Added a geometry-backed raycast from the hostile actor toward the player's camera, limited to the enemy's active detection envelope to avoid unnecessary long-range raycasts.
- Excluded the enemy's own model and invisible interaction hitboxes from occlusion checks.
- Blocked sight now prevents detection and contact damage; an active pursuer transitions into a five-second search of its last known position, and a clear sightline can reacquire the player.
- Added two focused regression tests. Updated suite total is expected to be 43; Render test, TypeScript, Vite build and deployment verification are pending.
- Source revision: 9815f5d07803a08022dd46ae2c9017ed63ba2d03.
- Manual browser validation of bulkhead occlusion, room-door traversal, pursuit and contact remains NOT RUN.

- Follow-up source review caught a close-range edge case: an occluded player could still receive contact damage if already within attack distance. The pursuit-to-search transition now also triggers whenever sight is explicitly blocked, preventing attacks through intervening geometry. Corrective source commit: 907dbb2bfbcbb94ee91a1dd1aaeef9d5621f6adf. Render then passed all 43 tests, TypeScript compilation and Vite production build; deployment dep-dc8rpgjisias73eh46kg reached LIVE.

## 2026-12-03 — Door-aware multi-room hostile navigation
- Added a pure navigation planner that routes search movement through authored pressure-door waypoints rather than cutting diagonally across bulkheads.
- The hostile aligns with a room door, waits on the safe side of a closed door, crosses an open door, exits its current room before targeting another room, and pursues directly when already sharing the player's room.
- Removed the corridor-only perception restriction; the geometry raycast now determines visibility in side rooms, and closed pressure-door panels remain sight blockers.
- Search duration scales to the route waypoint distance, bounded to 65 seconds, so a long approach does not expire after a fixed five seconds.
- Added seven navigation tests and expanded enemy state tests. Commit 81fa28a814fa551ed773399c5ee0e08dfb81ea62 passed 53/53 Node tests, TypeScript compilation and Vite production build; Render deployment dep-dc8rs9l11dhc73et88eg reached LIVE.
- Manual room traversal, door-opening timing, line-of-sight and enemy encounter playtesting remain NOT RUN.

## 2026-12-03 — Enemy stealth perception and raycast performance
- Crouching now reduces visual detection range to 12 m without the flashlight or 20 m with it.
- Sprinting creates a short-range 12 m sound cue through occlusion; crouching suppresses that sprint noise. Sound-only detection sends the hostile to search rather than permitting an attack through a wall.
- Throttled geometry line-of-sight raycasts to 10 Hz while the hostile is active and within the maximum detection envelope.
- Added regression coverage for crouch visibility and sprint-noise suppression. Commit 2248b1e47cf4263da30e3d2fdb8a644bb1eebb7f passed 55/55 Node tests; TypeScript and Vite production build passed; deployment dep-dc8rtas5qc1s739eev0g reached LIVE.
- Manual stealth tuning, real-world frame-time profiling and browser encounter tests remain NOT RUN.

## 2026-12-03 — Procedural hostile movement animation
- Added simple alternating leg and arm gait while the hostile searches or pursues.
- Enemy eyes now transition between dim dormant, red search and bright red pursuit states; the placeholder creature remains explicitly non-canonical.
- Commit 92c3c5bcf5a0b232176bbb5fe71ef3b4211ec130 passed 55/55 Node tests, TypeScript compilation and Vite production build; Render deployment dep-dc8ru9vavr4c73flim2g reached LIVE.
- Automated tests do not validate the rendered animation; browser visual inspection and a full attack windup/lunge remain outstanding.

## 2026-12-03 — Telegraph-based hostile contact attack
- Added a 0.35-second attack windup before contact damage. Moving out of range cancels the windup; impact applies 18 damage and starts the 1.4-second cooldown.
- Added a visible attack pose using raised arms, a forward body scale and head tilt; the impact frame is exposed to the animation layer.
- Added regression tests for telegraph timing, cooldown and windup cancellation.
- Commit 29493388e8f9265e9f009aa642b3b9960b959f94 passed 56/56 Node tests, TypeScript compilation and Vite production build; Render deployment dep-dc8rv6k5qc1s739eg9n0 reached LIVE.
- Attack visual inspection and multi-attack variety remain outstanding.

## 2026-12-03 — Hostile AI persistence and save migration
- Bumped the save schema to v8 and persisted the hostile's position, mode, alert, last-known location, search timer, attack cooldown and attack windup.
- Added defensive restoration that clamps coordinates/timers, rejects invalid modes and safely initializes dormant AI when loading pre-v8 saves.
- Added three regression tests for valid state restoration, malformed state sanitization and legacy-save fallback.
- Commit ce8f40f940108f818b188767cbdb77862f390467 passed 59/59 Node tests, TypeScript compilation and Vite production build; Render deployment dep-dc8s0121o9ms7393qeog reached LIVE.
- Browser reload/persistence acceptance remains NOT RUN.

## 2026-12-03 — Locker hiding and hostile stealth interaction
- Added an interactable crew-quarters locker and a reusable hide enter/exit state transition.
- While hidden, player movement and sprinting are disabled, the flashlight is forced off, and the hostile cannot visually detect or hear the player. Pressing interact exits to the saved entry position.
- Added hostile-state coverage for hidden detection and three hide-system tests for entry, exit and invalid transitions.
- Commit ee0bf8ad6c8ddff8fa03605c90762cc6a036e8d0 passed 63/63 Node tests, TypeScript compilation and Vite production build; Render deployment dep-dc8s1pk9v7es73cgbc10 reached LIVE.
- Actual browser interaction and enemy search-around-locker playtesting remain NOT RUN.

- Follow-up stealth review: the hostile now routes to its last seen position when the player hides, rather than using the hidden player's live coordinates as its search destination. Commit f0e79255eeda95dbbc8049759c442120079a2f25 passed 63/63 tests and Vite production build; deployment dep-dc8s2elrh4dc73bqt1p0 is LIVE.

- Added a second interactable hiding locker in the storage room. Commit ce64b0bf7d8c8e6f37df7301bdd9d31e2502cd05 passed 63/63 tests and production build; deployment dep-dc8s386tlv9c73cqt8kg is LIVE.

- Added radio-static bursts and state-specific warning toasts when the hostile transitions into search or pursuit. The hide-exit prompt remains visible for the entire hidden state. Commit 501337ead6f354772a2f9f9d34df7715c1a48929 passed 63/63 tests and production build; deployment dep-dc8s45mtlv9c73cqut60 is LIVE.

- Added a full-screen dark locker-concealment overlay that appears on hide entry and clears on exit; the exit prompt remains visible above it. Commit c8246829248ba1b5d82f11a101eafd7676b8c3db passed the 63-test suite and Vite production build; deployment dep-dc8s53d0qpps73ff06c0 is LIVE.

## 2026-12-03 — Six-character original adaptation dialogue
- Added six short, text-only dialogue beats for Nicholas Stewart, Case D. Baker, Darren Watkins Jr., Joseph J. Bartolozzi, Forrest Waldron and Mateo O. Algo.
- Triggers are tied to terminal diagnostics, coolant repair, auxiliary restoration, life-support stabilization, relay activation and the signal-lab transmission.
- All dialogue is explicitly original game adaptation text, not source quotations or voice imitation. Dialogue-seen IDs are validated and saved in schema v9; older saves safely default to no dialogue seen.
- Added three dialogue-system tests. Commit 2f4aac2d1423c92481e881fca583db27602247e0 passed 66/66 tests, TypeScript and Vite build; Render deployment dep-dc8s6eu8bjmc73e9jnf0 is LIVE.
- Physical crew NPCs, behavior, relationships and animation remain outstanding.

## 2026-12-03 — Source-qualified mission chronology UI
- Added a mission timeline panel accessible from the main menu and crew dossier.
- The timeline covers planning, crew announcement, launch, Jupiter orbit, the Callisto incident recording, final satellite image, rescue attempt and 2016 recorder recovery.
- Entries carry explicit dossier/version-dependent certainty labels; disputed Mateo and Joseph outcomes are not resolved. The UI clearly identifies the source as a fan-created continuity, not official canon.
- Added three tests for chronology ordering, source attribution and uncertainty labels. Commit 980c5b8ae6d367cde76b02f61344010dccdab925 passed 69/69 tests, TypeScript and Vite build; Render deployment dep-dc8s7i3026pc73a2m1r0 is LIVE.
- Browser layout and timeline reading on mobile remain NOT RUN.

- Timeline refinement: split First Contact, Ambush and Survival into separate named entries while preserving unknown timestamps and version-dependent certainty. Commit 6634ce647e9f014e270b8c8b3ab7080987b2f0a9 passed 70/70 tests and production build; deployment dep-dc8s89j026pc73a2mjv0 is LIVE.

- Added a per-character radio log to the crew dossier, marking each original dialogue line RECOVERED or LOCKED and refreshing after triggers/save restoration. Commit 16cbb25e391695188a58ef34bc5b11f26ff8073c passed 70/70 tests and Vite build; deployment dep-dc8s95o9kt9s73fb0eog is LIVE.


## 2026-12-03 — Alternating hostile attack patterns (verification pending)
- Added alternating quick slash and heavy lunge attacks. Slash: 0.35-second windup, 18 damage, 1.4-second cooldown. Heavy lunge: 0.6-second windup, 24 damage, 2.2-second cooldown.
- Persisted and sanitized the attack sequence index; extended hostile attack animation to distinguish the heavy lunge.
- Added two automated regression tests. Expected total: 72 tests.
- Source commits: EnemySystem 69f77a3b77ebea0af0152e6c8f337f0bfe11a877; tests c6000d3c4f46e36420fd7fc514f771dd7e2e863c; main integration a2d14c0dcf1e0d1e2f37967e9c7fedf5e3952ea7.
- Render production build/deployment and browser visual acceptance: pending; do not treat this feature as verified until deployment status is checked.


## 2026-12-03 — Alternating hostile attack patterns verified LIVE
- Final source revision 7d3af47d0b095208e4536aa7528729fcc662db0a passed 72/72 Node tests (zero failures), TypeScript compilation and Vite production build.
- Render deployment dep-dc8saop7lnhs73a5fovg reached LIVE. Build output confirmed 22 modules transformed and production assets emitted.
- Two intermediate builds failed while the new system was being integrated; the cause was an outdated regression expectation for the expanded 0.6-second windup clamp. The test was corrected and the final build passed.
- The heavy lunge is source-integrated and automated-test-covered; visual timing, hit readability, encounter difficulty and device performance remain unverified in a live browser.


## 2026-12-03 — Hostile obstacle avoidance
- Added obstacle-aware corner waypoints to the door-aware hostile route planner. Small active prop colliders that intersect the current route can now be routed around instead of being crossed directly.
- Added three tests for blocked paths, clear paths and empty obstacle lists. Render deployment dep-dc8sc1036c3s738f0sgg (commit 980c1b0be2766e90427d8d9d566b90d27ab40330) verified 75/75 tests, TypeScript compilation and Vite build, and reached LIVE.
- Follow-up source optimization commit 43a6051f6ebbe87f8c6c3c898003332bce41ba51 caches the static obstacle list at scene initialization rather than rebuilding it every frame. Deployment verification for that follow-up is pending.
- This is waypoint-level avoidance for selected small colliders, not a full navmesh or complete enemy collision solver. Manual browser encounter validation remains NOT RUN.


## 2026-12-03 — Obstacle-cache optimization verified LIVE
- The follow-up source commit 43a6051f6ebbe87f8c6c3c898003332bce41ba51 moves static collider filtering out of the animation loop and caches the obstacle rectangles once during scene initialization.
- Documentation revision 4a43ad3c4a1b3a85c0799fbc227b62d175e9bc46 deployed LIVE as dep-dc8scm836c3s738f1cvg. The deployed source includes the obstacle waypoint helper, three new navigation tests and the cache optimization.
- Latest verified suite remains 75/75 PASS, TypeScript PASS and Vite production build PASS. Manual browser encounter validation remains NOT RUN.


## 2026-12-03 — Expanding hostile search sweep (verification pending)
- Added a deterministic eight-point perimeter sweep around the hostile's last known player position. The hostile cycles through nearby search points and increases its radius over the search interval rather than walking directly to one static point.
- Added a dedicated searchElapsed state field, reset when the hostile enters search and sanitized on save restoration. The existing searchTime remains the independent countdown for the search duration.
- Integrated the sweep with the existing door-aware route planner and cached obstacle-corner waypoint system.
- Added five regression tests across navigation and enemy state: expanding radius, eight-point cycle, invalid timer handling, elapsed-time progression and save sanitization.
- Source integration commits: 006588bfe55ba62c96b3342adde424404554055c, 20475d1ae92b02c7c3bdd9c0b52f77f9c76c823f, 3f7435c74c0a2b66e4cd26b6e63b4790da75bd77, 11eb1feffc1405ecbb1736c007f7bfa0c087f427, 86a57286009136b3347a53a15b86c40ed58953f6, db4f04efdfb12b90e4deb1b01408bf6f266802ec, 5300ad388ecb8f737f94d58567ab4497a6a410b3 and ad184afb86b51f507ae6e4907dfc5f11331ffc49.
- Render test/build/deployment verification pending. Browser encounter testing remains NOT RUN.


## 2026-12-03 — Expanding hostile search sweep verified LIVE
- Corrected the search sweep to use a dedicated elapsed timer rather than infer elapsed time from the remaining countdown; this keeps the first search point close to the last known position even for short searches.
- Fixed save restoration to clamp and restore searchElapsed, and corrected the perimeter/radius test inputs. Three earlier deployment attempts failed while the new tests exposed the timer/restore and test-input issues; the final revision corrected all three failures.
- Final branch commit bb4fdbd24f49fdb7ecdf8a091b608eed27c885b3 deployed LIVE as dep-dc8sf3fg7sqs73f97ib0.
- Render build: **80/80 Node tests PASS, zero failures**; TypeScript compilation PASS; Vite production build PASS (22 modules transformed).
- Browser testing of the sweep's visual movement, reacquisition and pressure-door/obstacle interactions remains NOT RUN.


## 2026-12-03 — Multi-obstacle hostile pathfinding (verification pending)
- Added a visibility-graph planner that creates padded corner nodes around static rectangular colliders, checks line-of-sight between nodes and selects the next waypoint using shortest-path search. This replaces the previous single-obstacle corner detour in the live enemy update path.
- The path planner can route around multiple pieces of room dressing in sequence, with direct movement retained when no obstacle intersects the route.
- Added regression cases for a two-obstacle route, a clear route and an empty-obstacle route.
- Throttled path recalculation to 5 Hz (every 0.2 seconds) rather than running graph construction every rendered frame.
- Source commits: 1efffc1aeec1acd8341451a7f8cb82811ee730da, 8ee6b0f49ddc98c56383d237c78f3a1471cfc508, f6c11e2b73be7f53f2163f7374fccfa2b1da9132, c6da07afb646b232269d0a203a5c6562fa3aaea3.
- Render test, TypeScript, production build and deployment verification pending. Browser navigation and performance acceptance NOT RUN.


## 2026-12-03 — Multi-obstacle hostile pathfinding deployed
- Corrected the first integration build failure: TypeScript's no-unused-local check identified the superseded single-obstacle helper import; removed it and redeployed.
- Final source commit dc948d06e661e9050914ce49b89370371c81673e deployed LIVE as dep-dc8slgo9kt9s73fba290.
- Render production build: **83/83 Node tests PASS, zero failures**; TypeScript compilation PASS; Vite production build PASS (22 modules transformed).
- Three new visibility-graph tests cover a route around two obstacles, an unobstructed direct route and empty obstacle input.
- Browser gameplay and runtime performance acceptance remain NOT RUN.
\n\n## 2026-12-03 — Bound hostile navigation graph work deployed\n- The visibility-graph planner now rejects malformed obstacle rectangles and ignores scenery outside a three-metre-expanded route envelope before generating graph nodes. This limits unnecessary node growth in long corridor scenes while preserving nearby obstacles that may obstruct a detour.\n- Added regression coverage for malformed rectangles, distant scenery filtering and non-finite enemy coordinates.\n- Source commits: 00e7e5d771643ca9188a4098de00b62dbd9bd208 and 192b8c32b21cadaf77293fcca62a09d2b4fd05eb.\n- Source deployment dep-dc8sn3g9kt9s73fbbcbg reached LIVE. Render logs confirm 86/86 tests PASS, zero failures, and Vite production build PASS; TypeScript build gate completed without a reported error. Manual browser navigation and performance profiling remain NOT RUN.\n

## 2026-12-03 — Connected maintenance duct implementation deployed
- Added a starboard service duct between two marked hatches along the transit spine. Duct walls and roof are represented as scene geometry/colliders; player progress is constrained to the route and only endpoint exits are accepted.
- Added a pure `VentSystem` with safe entry, forward/reverse progress, route-position interpolation and endpoint exit. The camera remains controllable while crawling. A player inside the duct is concealed from the hostile; the hostile currently searches the last known position and does not yet traverse vents.
- Added six tests for hatch selection, traversal bounds, mid-duct exit rejection, endpoint exit and invalid input. Render build and manual traversal verification pending.
- Source commit `997af61e1bba6f4dd78fc35a9038b6cfee7fcde2` reached LIVE as Render deployment `dep-dc8spg4tif2c73cfvt70`. Render logs confirm **92/92 tests PASS**, zero failures, TypeScript build gate PASS and Vite production build PASS (23 modules transformed). The first test revision exposed a test-input/newline issue; the regression inputs were corrected before this successful deployment. Browser traversal, visual clearance and runtime collision acceptance remain NOT RUN.


## 2026-12-03 — Hostile vent routing deployed
- Added `enemyVentWaypoint` to route the hostile to the nearest connected hatch before traversing the duct toward the last heard crawl location. Doorway routing remains active when approaching from a side room. Entering a vent records the hatch and a short point inside as the last heard position, not the live player position.
- Four new regression tests cover hatch selection, in-duct movement, side-room door approach and non-vent targets.
- Source/test commit `a1b62c65bbba78ec99b1d3ef4901eef7bc96368b` is LIVE as `dep-dc8sqcc84ncc73altuq0`. Render verified 96/96 tests PASS, TypeScript build gate PASS and Vite production build PASS (23 modules transformed). Browser encounter validation remains NOT RUN.


## 2026-12-03 — Hostile crawling pose implementation (verification pending)
- Added pure `EnemyAnimation.ts` pose calculation with horizontal vent posture, alternating arm/leg crawl cycles, idle vent pose, upright locomotion and attack telegraph values.
- Integrated the pose with the Three.js enemy group and limb meshes. The enemy adopts the crawl posture only when inside the service-duct corridor and returns upright outside it.
- Corrected a route-goal asymmetry so both coordinates target the last known position while the player is inside a vent. Five animation tests added. Render build and browser visual acceptance pending.


## 2026-12-03 — Hostile crawl animation production verification
- Fixed the crawl pitch direction and aligned the idle-pose regression expectation. Final source/test commit `cc5363fc73820db8cc6b9852cf97d76addd212c6` is LIVE as `dep-dc8ss1jdrqsc73dbrcug`.
- Render build logs confirm **101/101 Node tests PASS**, TypeScript gate PASS and Vite production build PASS (24 modules transformed). Manual browser animation, duct clearance and encounter acceptance remain NOT RUN.


## 2026-12-03 — Articulated hostile creature rig
- Rebuilt the hostile in `src/main.ts` from a single capsule/sphere silhouette into a multi-part skeletal creature with skull, jaw, neck, rib/spine plates, pelvis, shoulder joints, articulated upper/lower arms, claws, thighs, knees, shins, feet and talons.
- Added pivot groups and expanded `EnemyAnimation.ts` with elbow bend, shoulder roll, head yaw and torso lean. Main scene drives those channels for vent crawling, idle/search scanning and attack telegraphs. Added three focused animation tests. Production verification pending.
- Visual browser inspection and vent collision/clearance validation remain required; the creature's anatomy is still a procedural prototype rather than a finished bespoke art asset.

## 2026-12-03 — Hostile attack animation phase pass
- Replaced the single generic attack pose with attack-type-aware slash and lunge anticipation/strike curves.
- Added jaw articulation, torso twist, wrist snap, attack-driven shoulder/elbow movement, subtle idle breathing, and vent idle motion.
- Expanded animation tests to cover distinct attack styles and progression through windup.
- Render build verified: 108/108 tests pass, TypeScript gate passes, Vite production build passes. Deployment is live. No manual browser/device playtest has been performed.

## 2026-12-03 — Hostile attack follow-through
Implemented explicit post-hit recovery windows for slash and lunge attacks. The hostile remains in its attack animation briefly after damage is applied, preventing an abrupt snap back to locomotion and avoiding repeated damage during one strike. Range escape and loss of pursuit cancel the recovery state. Added save restoration bounds and regression tests.

## 2026-12-03 — Graded hostile sound perception
Added graded movement noise to the hostile AI. Walking can attract investigation at a shorter range and slower suspicion rate; sprinting is substantially louder; crouching suppresses footstep noise. Sound investigations update the last-known position and transition into search after suspicion builds. Hidden/vent movement remains silent to the hostile. Added tests for all three movement profiles.

## 2026-12-03 — Deliberate hostile search inspection
Changed the search waypoint schedule: the hostile first checks the exact last-known position for 1.2 seconds, then sweeps eight perimeter points with a 2.4-second cadence. Search radius expansion is slower to make nearby inspection legible and less mechanically frantic. Added tests for the initial inspection, eight-point sequence and expanding radius.

## 2026-12-03 — Fair hiding-place inspection
Added hide-spot coordinates to HideState and connected them to the hostile search AI. When a searching hostile reaches within 1.65m of the actual hiding space, it pauses for 1.5 seconds to inspect before moving on. It does not automatically discover the occupant, attack through the locker, or receive live player coordinates. Added tests for inspection pause, non-discovery, distant spots, and hide-location state transitions.

## 2026-12-03 — Varied hostile search patterns
Added four deterministic orientations for the hostile's eight-point perimeter sweep. The orientation is selected from the last-known location, so searches differ between encounter locations but remain reproducible for saves/retries at the same location. Added tests for variation and determinism. Render verification pending.


## 2026-12-03 — Environmental sound investigation
Added `src/game/NoiseSystem.ts` with finite-coordinate sanitation, normalized intensity, a ten-event cap, 3.2-second decay/expiry and strongest-audible event selection. Integrated sound emissions with successful door cycles, terminal access, engineering repairs/circuit activation and evidence/transmission recovery. The hostile now investigates an audible event's source position while dormant/searching, but does not replace an active visual pursuit. Added focused acoustic lifecycle and AI response tests. Verification pending.


## 2026-12-03 — Environmental sound verification
Render build verified **129/129 tests passing**, TypeScript and Vite production build successful. Deployment `dep-dc8t8nobhdps73do4gkg` is LIVE for commit `5cb8900a640ca7d8facb2a1835e37af712148feb`. Manual browser/audio/device testing remains outstanding.


## 2026-12-03 — Coolant machinery alarm
Extended `NoiseSystem` with an alarm-active latch and 4.5-second repeat cadence, emitting from the coolant bypass coordinates rather than the player. Connected the sound to hostile acoustic investigation, added a short two-tone `AudioManager.alarmPulse`, and placed a pulsing red warning light at the faulty valve. Alarm stops and light extinguishes when coolant flow is restored. Added cadence, repair-shutdown and no-browser-audio tests.


## 2026-12-03 — Coolant machinery alarm verification
Render confirmed **134 tests passed, 0 failed**, with Vite production assets generated. Deployment `dep-dc8takune75s73a0enf0` is LIVE for commit `02f66bd2f9a095804d18b9b484ba0c0ec7285dbe`. Manual beacon visibility, audio balance, gameplay and device validation remain outstanding.


## 2026-12-03 — Coolant leak visual feedback
Added a lightweight 24-point vapor plume around the coolant bypass. Particle positions are updated deterministically from elapsed time; the plume is visible only while the fault is active and disappears when coolant flow is restored. This avoids introducing a continuous loud hiss or extra interaction burden.


## 2026-12-03 — Source-specific acoustic propagation
Implemented distinct propagation ranges for machinery, doors, repairs, terminals and evidence interactions. The noise resolver returns the selected event's effective hearing radius; hostile AI consumes that value rather than applying one universal radius. Added regression coverage proving machinery is audible farther away than evidence handling and that the hostile respects a supplied event-specific range. Render LIVE: `dep-dc8tfms1fsvs73focsq0`; **136/136 tests PASS**, TypeScript and Vite build PASS.


## 2026-12-03 — Deliberate hostile search pacing
Adjusted `enemySearchWaypoint` so each perimeter point remains active for 6.5 seconds, enough time to traverse even the largest current offset at the hostile's 1.25 m/s search speed. The sweep expands every four legs (26 seconds) instead of widening too quickly. Added tests for dwell timing, transitions and radius expansion. Render test/build verification pending.


## Acoustic bulkhead attenuation — 2026-12-03 (verification pending)
`NoiseSystem.ts` now estimates sound transmission across the side-room bulkhead boundaries. Open doorways transmit 0.88, closed doorways 0.22, and crossings outside a doorway 0.10; paths that do not cross a bulkhead remain unchanged. The hostile's strongest-audible-noise query receives current door states, so closed room doors can muffle an event without changing visual pursuit. Four regression tests added. Render build verification and deployment pending; manual in-game sound testing remains outstanding.


## Acoustic bulkhead attenuation — verified 2026-12-03
Render deployment `dep-dc8tjndb2utc739cnug0` is LIVE for source commit `e3a307b9cdf775947f41d213e5b2ad6ca2f3192b`. Build logs confirm **142/142 tests passed**, TypeScript compilation passed and Vite production assets were generated. The four new acoustic tests passed. Manual browser sound/gameplay testing remains NOT RUN; attenuation values are an initial gameplay tuning pass and still need in-game validation.


## Hostile search-duration correction — 2026-12-03 (Render verification pending)
Corrected an AI pacing issue: searches that began close to the last-known position previously received only a five-second timer, shorter than the 1.2-second exact-position inspection plus the 6.5-second waypoint dwell. Minimum search duration is now 16 seconds, allowing the hostile to inspect at least two nearby perimeter legs. Distance-based searches now add a 16-second inspection allowance to estimated travel time, capped at 65 seconds. Applied to lost-visual-contact searches, player-noise searches and environmental-disturbance searches. Added three regression tests. Render test/build verification pending; manual gameplay validation remains outstanding.


## Hostile search-duration correction — verified 2026-12-03
The environmental-sound regression fixture was adjusted to allow the existing alert-acquisition threshold to build before asserting the resulting search timer. The final Render deployment `dep-dc8tmh95efls73cclqdg` is LIVE for commit `e0984355482b328f74a977e347826d84d456a054`. Render build logs confirm **145 tests passed, 0 failed**; TypeScript and Vite production build completed successfully. The 16-second minimum search window and 16-second travel-time allowance are now deployed. Manual in-game hostile behavior testing remains outstanding.


## Sound-retarget investigation window — 2026-12-03 (Render verification pending)
Fixed an AI edge case where a new environmental sound could redirect an already-searching hostile but leave it with only a few seconds before its previous search timer expired. A genuinely new source more than 1.2m from the prior investigation target now grants a fresh minimum 16-second search window, scaled by travel distance and capped at 65 seconds. Repeated samples from the same source do not restart the timer or reset the search sweep, preventing an alarm from trapping the hostile in a perpetual restart loop. Added two regression tests. Render verification pending; manual gameplay testing remains outstanding.


## Hostile search/navigation refinement — five implementation stages (2026-12-03)
1. **Arrival-based search sweep:** the hostile's eight-point search phase now advances only after it reaches the current navigation waypoint, preventing the sweep clock from skipping locations while it is still travelling. The overall search-duration budget remains distance-scaled.
2. **Hull-bounded search:** both the initial last-known-position inspection and perimeter points are clamped inside the playable spacecraft bounds.
3. **Obstacle-safe investigation target:** if a generated search waypoint falls inside a rectangular obstacle, the path planner projects the goal to a reachable padded corner before constructing the visibility route.
4. **Sound-source hysteresis:** during search, the current investigation source is preferred while it remains audible and retains at least 72% of the strongest competing sound's score; a substantially stronger new sound can still retarget the hostile.
5. **Compartment-aware sweep:** pressure-door topology constrains search points to the hostile's current room or the transit spine, so a perimeter leg does not jump across a bulkhead into a neighboring compartment.

Regression coverage added for waypoint dwell, hull limits, obstacle-contained targets, sound-source stability and compartment bounds. Render deployment for source commit `34e23dd36013fe6a9b562c69968ab1af69ad8456` is LIVE; build logs confirm 155 tests passed, 0 failed, TypeScript compilation passed, and Vite production build completed. Earlier intermediate builds exposed two regression-test expectation/bounds issues; both were corrected before this successful deployment. No manual browser, touch, controller or vent encounter validation has been performed. These are navigation/AI prototype improvements, not proof of final Keys behavior or canon accuracy.


## 2026-12-03 — collision-safe hostile pursuit and hull-bounded detours
Updated `EnemySystem` so pursuit movement follows the navigation waypoint already produced by the room/door/vent/obstacle routing pipeline. This closes a mismatch where route planning could produce a safe corner but pursuit movement still steered straight at the player. Updated `EnemyNavigation` to filter obstacle corner candidates and visibility-graph nodes against the playable hull bounds. Added routed-pursuit and forward/aft boundary regression cases. Git commits: `dde21447` (pursuit movement), `5b1efc5f` (hull-bounded path nodes), `5a0d6814` and `d4638a99` (tests). Render deployment `dep-dc8ueoau06gc73ch2fcg` is LIVE; 164 tests pass, TypeScript and Vite build pass. Manual gameplay validation remains open.

## 2026-12-03 — nearest doorway selection and hull-safe goal projection
Changed `roomDoor` to select the closest qualifying door on the hostile's side instead of returning the first array match. Constrained candidate corners used when projecting an obstacle-contained goal to the playable hull. Added regression cases for two competing room doors and embedded targets at the forward/aft hull. Commits: `b3ee45ff` (hull-safe embedded target candidates), `93340cb5` (nearest-door selection), `1d4e2084` (embedded-target tests), `8fb08dc2` (nearest-door test). Render deployment `dep-dc8ufieba5cc739g26lg` is LIVE; 167 tests passed, TypeScript and Vite production build succeeded. Manual game testing remains open.

## 2026-12-03 — vent route correctness and validation
Replaced fixed-length vent movement math with route-relative distance, passed `SPINE_VENT` into the main crawl update, and calculated exit positions from each route's endpoint direction. Added validation for malformed/zero-length routes and invalid entry sides; corrupted progress no longer produces a false hatch exit. A first regression fixture failed because its chosen speed did not reach the endpoint; corrected the fixture and reran the full build. Final Render deployment `dep-dc8ugj67696c739fng80` is LIVE. 171 tests passed, TypeScript and Vite build succeeded.

## 2026-12-03 — hostile static collision and wall sliding
Created `src/game/EnemyCollision.ts`, wired it into the main hostile update, and added regression coverage for tunnelling, wall sliding, hull bounds, malformed obstacle data and invalid destinations. Initial automated failures exposed a real tunnelling flaw: absolute interpolated samples could jump beyond a collider after a blocked sample. Reworked the solver to apply incremental deltas from the last accepted position, then adjusted the diagonal wall-slide assertion to check partial progress around the obstacle. Final Render deployment `dep-dc8uifp5efls73ce5tk0` is LIVE; 176 tests passed, TypeScript and Vite production build succeeded. No manual gameplay validation is claimed.

## 2026-12-03 — dynamic pressure-door collision
Fixed the mismatch between doorway navigation and physical collision: the hostile now receives current door-leaf collider bounds each simulation tick, and open doors are excluded while closed doors block. Route planning uses the same live obstacle set on refresh. Door closure is prevented when either the player or hostile occupies the threshold. Added three regression tests; Render deployment `dep-dc8ujdsfe5mc73fabplg` is LIVE; 179 tests passed, 0 failed; TypeScript and Vite build passed. Manual in-game movement testing is not claimed.

## 2026-12-03 — hostile doorway alignment
Tightened the doorway alignment gate from 1 m to 0.35 m on both room-side and corridor-side approaches. The creature now completes a closer alignment step before attempting to pass the open pressure-door leaf; closed doors continue to block. Added three regression tests for the two traversal directions and closed-door waiting. Render deployment `dep-dc8ulukh2j6c73atts2g` is LIVE; 182 tests passed, 0 failed; TypeScript and Vite production build passed. Manual gameplay validation is not claimed.

## 2026-12-03 — mirrored doorway and physical gap tests
Added left-side mirror coverage and a path-planner fixture built from the spacecraft's authored bulkhead segment and open-leaf bounds. This verifies that the centerline remains a clear crossing path. Render deployment `dep-dc8umnppa3es73fad320` is LIVE; 184 tests passed, 0 failed; TypeScript and Vite build passed. Manual in-game traversal remains unverified.

## 2026-12-03 — hostile movement-facing and smooth turns
Changed hostile orientation to follow its actual collision-resolved movement vector, avoiding sideways-looking pursuit during obstacle detours. Added a smooth shortest-arc yaw turn with safe handling for invalid timing and coincident targets. Render deployment `dep-dc8unqvpmjuc73a47vb0` is LIVE; 189 tests passed, 0 failed; TypeScript and Vite build passed. Visual quality still requires manual gameplay review.

## 2026-12-03 — movement-aware creature gait
Added a collision-resolved motion estimator and fed it into the hostile pose system. Gait now stops when the creature is blocked and scales in amplitude/cadence with actual movement speed, including vent crawling. Three regression tests cover blocked idle, speed scaling and invalid timing. An initial TypeScript build caught an unused integration variable; corrected the animation call and verified the corrected commit. Render deployment `dep-dc8uqb6q1p3s73b6d1ug` is LIVE; 192 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual review remains outstanding.

## 2026-12-03 — articulated lower-limb animation
Rebuilt the creature's lower leg as an upper-leg pivot, independent knee/lower-leg group, and ankle/foot group. Added gait-phase knee flex and ankle pitch, with separate crawl and attack-brace values. The first integration build caught missing pose fields in the upright return object; corrected the pose and verified the follow-up commit. Render deployment `dep-dc8ur69pa3es73fafuvg` is LIVE; 195 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual inspection remains outstanding.

## 2026-12-03 — chest breathing and attack tension
Added a subtle chest expansion value to the hostile pose and applied it to torso scale. Calm idle breathing remains restrained; the attack windup uses a higher tension envelope. The first regression run showed idle could exceed attack tension at one phase, so the envelopes were separated and the corrected build verified. Render deployment `dep-dc8us949v7es73b97kq0` is LIVE; 198 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual inspection remains outstanding.

## 2026-12-03 — neck follow-through
Added a bounded neck-pose helper and applied a smaller neck rotation beneath the hostile's head yaw/pitch. This adds secondary movement during search scans and attack posture changes without allowing extreme or invalid values through. Two tests cover the follow-through and input bounds. Render deployment `dep-dc8uspb1r82c73etf77g` is LIVE; 200 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual review remains outstanding.


## 2026-12-03 — smooth hostile animation transitions
Implemented `blendEnemyPose` in `EnemyAnimation.ts` and integrated it into the main simulation loop. Pose channels transition with frame-time-aware exponential smoothing, including crawl/upright, locomotion/search and attack-state changes. Added three regression tests. Final verified Render deployment `dep-dc8uu88m7kps73f3gfrg` is LIVE for commit `335f61c8481b1728f1eb67dd64fbce6e027b8769`; 203 tests passed, 0 failed, TypeScript and Vite production build passed. Two initial test-build issues were fixed before the successful deployment. Manual visual review remains outstanding.


## 2026-12-03 — secondary hostile locomotion motion
Added gait-phase-driven lateral weight shifts and torso counter-rotation to upright locomotion, with a smaller separately tuned counter-motion for vent crawling. The feature uses the existing smoothed animation pose channels. Added two regression tests. Render deployment `dep-dc8uuv6i1gcs73fefqtg` is LIVE for commit `a252bfbf18c9d7d63e9c4c15f67781790222a0f6`; 205 tests passed, 0 failed; TypeScript and Vite production build passed. Visual browser validation is still outstanding.


## 2026-12-03 — hostile combat cooldown fix
A code review of the active hostile AI found that `attackCooldown` was initialized from saved state and set after damage, but was never decremented. This meant the creature could successfully attack once and then remain unable to attack again. The timer now decreases by the clamped simulation step. Added regression coverage for countdown and the subsequent slash-to-lunge sequence. Render verified deployment `dep-dc8v42d69vvs73c6lck0` is LIVE; 207/207 tests passed, TypeScript and Vite production build passed. Real gameplay tuning/visual validation remains open.


## 2026-12-03 — Damped secondary neck motion
Implemented `blendEnemyNeckPose` and wired its persistent smoothed state into the hostile render rig. The neck now trails head turns with frame-rate-aware exponential damping and bounded target angles. Added tests for immediate lag, stable convergence, and invalid-delta protection. GitHub commits: `be9cad7bb53f6ed4f993eec28c6e086296e38b0f` (animation helper), `dac3d59ffc97c305b7c2b78a6341f646e5401eca` (tests), `847f23e449c13f51fc2c710fdac3e49bcd28c4ab` (main integration). Render deploy `dep-dc91hsc3s6es73ad0de0` is LIVE; 209 tests passed, zero failed; production build succeeded. No manual visual playtest was performed.


## 2026-12-03 — Rounded hostile collision clearance
Replaced expanded-AABB corner collision with closest-point circle-vs-rectangle distance in `resolveEnemyPosition`. The swept axis-separated movement solver and .38 m radius remain; diagonal clearance is now rounded rather than square, reducing false corner blocks. Added safe-clearance and must-block regression tests. GitHub commits: `7ce234998b1af00623b3f0cc73d742045ed7a125` (solver), `aadc0fb70fa943a23121503db789b5b620bf67ff` (tests). Render deployment `dep-dc91j32fj3vc73b6e0fg` is LIVE; 211 tests passed, zero failed; production build succeeded. Manual in-game pathing validation remains outstanding.


## 2026-12-03 — Alternating foot clearance and ankle compensation
Added `enemyFootPlacements` to calculate independent swing-foot lift and ankle counter-rotation. Integrated per-foot transforms into the hostile rig; vent crawl and attack bracing suppress the ground-walking lift. Added regression tests for phase alternation, level-foot compensation, and invalid inputs. GitHub commits: `61a600aaaf3215dab8aad869b21ad6a8d04d2452` (placement helper), `1b052cf0eadeeab1eb76b460cb2a575bcf5905e0` (tests), `5d76fed35b18a5d1011b952ba94a2269f3551673` (main integration). Render deployment `dep-dc91jpdb47ls73fq7tk0` is LIVE; 214 tests passed, zero failed; production build succeeded. Manual visual testing remains required.


## 2026-12-03 — Weighted attack impact follow-through
Added recovery-timer-driven recoil to `enemyPose` and passed the live `attackRecovery` state from the main loop. The torso/head counter-recoil, torso twist unwinds, and striking arm/wrist relax over the recovery window; lunge recoil is stronger than slash recoil. Tests initially caught an omitted recoil initialization and signed-zero edge case; both were fixed before release. Final GitHub integration: `cb1097cae43ed9b19e35174771e520f9b01429a1`, followed by fixes `a8bdb28a17461ecac8e21721a36369e61c276923` and `b479621834b96a139b4cd1893e65abc464b0034a`. Final Render deployment `dep-dc91krut2fps73fqdmmg` is LIVE with 217 tests passing and a successful Vite build. Manual visual review remains required.


## 2026-12-03 — Screen-space damage feedback
Added `DamageFeedback.ts` with bounded pulse accumulation and time-based decay, integrated with hostile contact and coolant exposure. Added a non-interactive radial vignette layer beneath the HUD. Three automated tests cover fade, stronger repeated impacts, and invalid inputs. Commits: `fd7869400d5cb6435a9e783140f80b8cbfd5ba13` (state helper), `ab8bf84de252a313216fb3a1e6d6339a595bc880` (tests), `a869e63cfeb3a951a8ad0bc3bf418868a11f30d0` (markup), `2502d9b2113013cbee1be2384ec252dab68fed6e` (styling), `f3bb66f98257b3136b637630cf0466208c64acdf` (integration). Render verification reported 220 passing tests and successful Vite build. Final deployment status is being confirmed; manual appearance/accessibility review remains open.


## 2026-12-03 — Ten-stage survival and accessibility batch
Completed ten focused improvements: (1) finite-safe survival delta, (2) normalized survival state before simulation, (3) robust damage/medical inventory state, (4) no medical-kit revival after fatal damage, (5) health condition bands, (6) finite hazard coordinates and timing, (7) normalized hazard cooldown and shared damage path, (8) frame-rate-independent damage fade, (9) persisted reduced-flashing preference, and (10) accessible low-health HUD warning with change-only live-region updates. Added regression tests across survival, hazards and damage feedback. Intermediate Render builds caught and exposed a Node ESM extension issue and an outdated test import; both were corrected. Final source commit `c89ce6f5f58da983cc8f7fdcdfccde8fc535a214`; Render deployment `dep-dc91stqfj3vc73b6jvi0` LIVE; 228/228 tests passed, TypeScript and Vite build passed. Manual browser/accessibility acceptance remains open.


## 2026-12-03 — Ten-stage input and movement reliability batch
Completed ten improvements: finite-safe analog helpers; radial gamepad deadzones; PlayerController input/time sanitization; exponential movement response; 30/60 Hz regression coverage; InputManager focus/visibility reset; page-hidden touch UI reset; joystick pointer cancellation/lost-capture cleanup; touch-look cancellation/lost-capture cleanup; and pointer-captured sprint/crouch buttons. Initial automated runs exposed a Node ESM import path and stale assertions after smoother collision approach; both were corrected. Final source commit `f999f11b4eda77009f6f3af653bea499a6edca41`, Render deployment `dep-dc92csu7bikc738gritg` LIVE, 235/235 tests pass, TypeScript and Vite build pass. Manual gamepad/touch device validation remains open.


## 2026-12-03 — Ten-stage player collision fidelity batch
Completed ten focused collision-quality stages: (1) circular player footprint against rectangle colliders, (2) vertical overlap checks for crouch/overhead clearance, (3) inactive and malformed collider handling, (4) tangent-contact tolerance, (5) 0.04 m movement sweep substeps, (6) full-body hull margin, (7) diagonal corner-clearance tests, (8) wall sliding and wall-end traversal tests, (9) crouch-only low-machinery clearance, and (10) regression coverage for diagonal speed, frame spikes, wall approach and collision stability. An initial wall-slide test exposed a test-design error: it expected the player to remain blocked even after moving beyond the wall end. The test was corrected to assert both phases. Final commit a6ccfcb36c30a566a6fd80d82bde43c721aa55c7; Render deployment dep-dc92fd6c6qcc73dl1elg LIVE; 249/249 tests pass, TypeScript and Vite production build pass. Manual browser and iPad acceptance remains open.


## 2026-12-04 — Ten-stage input reliability batch
Completed ten focused input hardening stages: editable-field filtering, IME filtering, bound-key-only default prevention, finite-safe touch axes, normalized touch action state, capped and one-frame pointer-look deltas, guarded Gamepad API polling, malformed axis/button neutralization, analog button threshold support with edge-trigger semantics, and recovery from stale/disconnected gamepad slots. Rebinding/default restoration also clears stale held/edge state. Added 12 dedicated InputManager tests. The first run found an ESM extension issue (`./bindings`); changed the import to `./bindings.ts` and verified the full build. Commit `0712b3936942e59070a6965970bfddaf964ff308`; Render deployment `dep-dc92h93rjlhs73fgam20` LIVE; 261/261 tests pass, TypeScript and Vite production build pass. Physical controller, iPad and browser accessibility checks remain open.


## 2026-12-04 — Ten-stage interaction line-of-sight batch
Implemented a world-occlusion check for reticle interactions. The new pure `interactionVisible` policy blocks targets behind nearer world geometry, ignores geometry behind the target, excludes the target's own mesh, and uses a small surface tolerance. Invalid target/tolerance values fail closed; malformed blocker samples are ignored. Added ten regression cases and wired the policy into `main.ts`. Render verified 271/271 tests, TypeScript compilation and Vite production build. Gameplay commit `18ebcfac819ea4fc6895ddd5f2bfb1e766c460ea`; deployment `dep-dc92iia1rhus73dajd6g` LIVE. Manual desktop and touch acceptance remains open.


## 2026-12-04 — Interaction hitbox hardening
Hardened the interaction hitbox factory: invalid positions and non-positive/non-finite dimensions are rejected before geometry allocation; hitboxes now carry stable debug metadata, are explicitly invisible without depth writes, remain raycastable, precompute bounds and can be cleanly detached/disposed. Added 12 targeted tests. The first test run found an incorrect exact-hit-count assumption for double-sided geometry; corrected the test to assert that raycasting still works. Final Render verification: 281/281 tests, TypeScript and Vite passed. Gameplay commit `f0a4be5a4c633e2f9b27b60bf8f374f6e7d0bfdb`; deployment `dep-dc92kbgm7kps73fee8gg` LIVE.


## 2026-12-04 — Pressure-door transition integrity
Added a pure `DoorInteraction` transition planner and wired the live door interaction through it. Invalid transforms/angles now fail closed; signed open angles are preserved; a closing attempt checks the proposed door volume against player and hostile bodies and rolls back cleanly if occupied. Collider activation is derived from the committed transition. Added 11 focused tests. Render verification: 292/292 tests passed, TypeScript and Vite build passed. Integration commit `6fcbbe044ab26b00441c4d11bbb66e6e9fb91fa9`; deployment `dep-dc9c1eu9d1ac73e2q7og` LIVE. Physical browser QA remains outstanding.

## 2026-12-04 — Character voices and gameplay audio
Added six distinct original crew voice profiles and a transcript parser that excludes non-spoken recorder cues. Recovered Forrest, Mateo, Joseph and Darren recordings now speak through a queued browser speech-synthesis path, with visible transcripts, replay/stop controls and personnel-archive radio playback. Newly triggered crew dialogue is spoken as well. Speech stops when the user stops playback, closes the relevant archive or disables game audio. Expanded procedural sound coverage with movement-synced footsteps, vent-crawl sounds, pickup/repair/injury cues, hostile vocalizations and a continuous coolant-leak hiss tied to the active engineering fault. Added eight voice parser/profile tests. The first test deployment caught a malformed regex in a stage-cue assertion; simplified it to a string-prefix check. TypeScript then caught an unused state property, which was removed. Final Render verification: 300/300 tests pass, TypeScript and Vite production build pass. Integration commit `d8fed5dc344cb1f84ba92c3d41b4aa1e30a20e01`; deployment `dep-dc9c8vgm7kps73fql320` LIVE. Important limitation: Web Speech uses voices installed by the browser/device and profile pitch/rate changes; these are not professionally recorded, fixed character voices. Real voice performances, complete Foley, enemy movement/attack sounds and full room ambience remain future production tasks. Manual device playback/mix QA remains open.


## 2026-12-04 — Hostile movement and attack audio follow-up
Added `EnemyAudioSystem.ts`, a stateful scheduler that emits cues from hostile mode, actual collision-resolved movement, attack windup/recovery and player distance. The hostile now has separate movement footfalls and vent scrapes, anticipatory slash/lunge windups, different strike impacts, spaced search calls and pursuit breathing/growl. Cues attenuate with distance; the existing hostile sight-ray occlusion result also lowers gain and applies a low-pass filter as a provisional bulkhead/room muffling effect. `AudioManager.enemyCue` layers oscillator and filtered-noise components. Nine focused tests cover cue transitions, cadence, attack timing, distance and occlusion. The first test run caught a duplicated search transition cue assertion; corrected the test to enforce a single cue. Final Render verification: 309/309 tests pass, TypeScript and Vite production build pass. Main commit `6b4c695eb95ef3e7f99144921459526a95260ab1`; deployment `dep-dc9cg760tbcc73dg33og` LIVE. Effects remain procedural prototypes; no manual listening/device QA or final recorded Foley acceptance is claimed.


## 2026-12-04 — Room-specific ambient audio implementation
Added RoomAudioSystem.ts with nine distinct authored ambience profiles and a deterministic world-position-to-room resolver. AudioManager now creates a continuous, low-level tonal layer plus filtered noise and crossfades profile parameters with AudioParam smoothing. main.ts selects the active soundscape from the player's location, switches to the maintenance-vent profile during duct traversal, and raises ambience intensity for the coolant emergency/hostile pursuit. Added ten focused tests for all room mappings, distinct profile frequencies, vent override, invalid coordinates and danger clamping. Final automated build and Render deployment verification are pending.


## 2026-12-04 — Dialogue-aware ambience mix
Added AudioMixSystem.ts with normalized, deterministic gain policy. AudioManager now ducks the active room tone and filtered-noise layers during character voice playback and smoothly restores their current target gains when playback finishes, is stopped or is cancelled. The mix preserves a quiet ambience bed and reserves headroom under danger. Corrected transcript whitespace normalization in the speech path. Added eleven regression tests for ducking, restoration and invalid gain inputs. Render verification pending.


## 2026-12-04 — Explicit mission progression
Added MissionProgressionSystem.ts with deterministic stages for diagnostics, maintenance evidence, fuse replacement, auxiliary distribution, coolant restoration, life-support stabilization, communications relay and final crew-transmission recovery. Replaced the HUD's scattered objective strings with a mission-facts resolver and refresh objectives after evidence/recording collection and engineering changes. Added eleven tests for stage ordering, prerequisite gates, final completion and progress clamping. Render build verification pending.


## 2026-12-04 — Post-incident evidence investigation
Created InvestigationBoardSystem.ts to catalog the maintenance case and four crew transmissions, calculate hypothesis support/counter/missing evidence, and determine when the five-file archive is complete. Added three deliberately non-exclusive interpretations rather than presenting uncertain incident details as settled canon. Integrated a responsive in-game evidence board with sealed/recovered file states, transcript links, persistent investigator selection and a chronology unlock after complete recovery. Added eleven automated tests. Render verification pending.


## 2026-12-04 — Four-part post-incident debrief
Added DebriefSystem.ts with a four-step review state machine, defensive state restoration, progress calculation and theory-specific report text. Integrated an archive-completion gate so the final review cannot begin before all five evidence records are recovered. The interactive panel covers evidence preservation, chronology reconstruction, selected hypothesis assessment and an unresolved closing statement with counter-indicators. Progress persists independently in local browser storage. Added eleven automated tests. Production verification pending.


## 2026-12-04 — Post-incident exploration gallery
Added PostgameSystem with an explicit debrief-completion unlock requirement, three validated optional discoveries, defensive restoration, progress and completion checks. Extended the spacecraft beyond the command deck with a gated pressure bulkhead, observation gallery, exterior starfield window, journal terminal, flight-recorder cache and crew memorial. Added separate localStorage persistence and an in-game archive reading/preservation panel. Ten automated state tests cover unlocking, fragment gating, duplicate recovery, catalog validation, restoration and completion. Production verification pending; manual traversal and mobile QA remain outstanding.


## 2026-12-04 — Observation-array restoration puzzle
Added GalleryPowerSystem with a three-step isolate → route → stabilize sequence, out-of-order protection, safe reset, bounded progress and defensive persistence restoration. The observation gallery now contains a physical array console, animated switch levers and a power-gated fourth archive discovery containing a return-pulse trace. Successful restoration switches the gallery from emergency lighting to stable illumination. The archive progress display now tracks four fragments. Automated tests cover the sequence and state integrity; production verification pending. Manual full-gallery interaction QA remains outstanding.


## 2026-12-04 — Postgame archive integrity and persistence
A code-path review uncovered three connected issues in the newly added observation gallery: array power was initialized from the default in-memory value rather than its saved localStorage value; the archive preserve-button handler still used an outdated three-fragment allowlist, so the fourth return-pulse item could be opened but not preserved; and the power requirement was enforced only in the interaction handler rather than the archive domain function. Fixed startup restoration and initial switch synchronization, introduced catalog-backed fragment ID validation and a shared debrief/power availability rule, enforced the power gate in recoverPostgameFragment, made the progress denominator catalog-driven, and made New Recovery reset debrief/archive/array state while Continue Recording retains it. Regression coverage now verifies all catalog IDs and the power gate. Render confirms 389/389 tests, TypeScript and Vite production build pass; browser reload and full walkthrough remain outstanding.


## 2026-12-04 — Persistent spacecraft environmental survey
- Added src/game/ExplorationSystem.ts with a nine-zone survey catalog, catalog-backed ID validation, safe restoration, idempotent discovery, normalized progress and completion checks.
- Added original environmental notes for the transit spine, crew quarters, navigation, medical bay, engineering, storage, signal lab, command deck and forward observation gallery. The notes distinguish observation from inference and do not declare a canonical incident cause.
- Integrated zone discovery into the live player update, added a HUD survey counter and an inventory-accessible archive. Unvisited room notes remain concealed until the player enters the zone.
- Survey data is stored under its own local-storage key; New Recovery resets it and Continue Recording retains it.
- Added 15 Node regression tests. Commit 9055101d49d4d4ae8f188bc07458d1cc21ca25c3 reached LIVE as Render deployment dep-dc9dcfmmhmes738caae0. Render confirms 404/404 tests passed, TypeScript compilation and Vite production build succeeded. Physical room traversal, reload and reset acceptance remain NOT RUN.


## 2026-12-04 — In-world crew memory stations
- Added src/game/CrewMemorySystem.ts with six original personal memory entries, catalog-backed identifiers, safe restore/recovery, idempotence, progress/completion and crew voice routing.
- Added six physical stations to crew quarters, navigation, medical, engineering, storage and signal lab. Each station is a raycastable in-world interaction target.
- Integrated independent persistence in jupiter2011-crew-memory-v1. New Recovery clears it; Continue Recording retains it.
- Added a dedicated responsive memory panel, original character dialogue playback through the existing browser speech system, and explicit stop/close handling.
- Added 15 automated regression tests. Source commit d51ca1794eb1d9d3b48a06e7161d9dd0acb182e0 reached LIVE as Render deployment dep-dc9dfru0tbcc73dhqs60. Render confirms 419/419 tests passed, TypeScript compilation and Vite production build succeeded. Physical traversal/voice acceptance remains NOT RUN.


## 2026-12-04 — Crew presence echoes
- Added src/game/CrewPresenceSystem.ts with six catalog-backed character encounters, proximity radius, one-time encounter state, sanitized restore and progress.
- WorldBuilder now creates six translucent holographic silhouettes in crew quarters, navigation, medical, engineering, storage and signal lab. Silhouettes have deterministic phase, subtle drift/flicker, distance fade and no collision bodies.
- Main loop detects proximity, persists the encounter in jupiter2011-crew-presence-v1, plays the character-specific original line with radio static and keeps a brief apparition fade-out. New Recovery clears the archive; Continue Recording preserves it.
- Added an archive progress readout and 15 tests.
- Render deployment dep-dc9dhpa1rhus73dhtjh0 is LIVE for commit f382c876aba4a76061fe16766b11b834a926a0fa. 434/434 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual/voice traversal is outstanding.


## 2026-12-04 — Reactive crew apparition behavior
- Added `src/game/CrewBehaviorSystem.ts` with deterministic time-based pose output, six unique gesture profiles, bounded approach motion, player-facing yaw, head tracking, breathing/bob, gait settling, fade and malformed-input rejection.
- Added 17 tests in `tests/crew-behavior-system.test.mjs`.
- Rebuilt each crew echo as a procedural articulated rig with torso, head, independent arms and legs; integrated its pose into the main animation loop.
- First Render build caught an unused frame-delta variable; corrected the validation path and redeployed.
- Final commit `7fd20cad3e5536cdcc2f05b8ee8031987a8569ae` is LIVE as `dep-dc9dk095efls73apur80`; 452/452 tests passed, 0 failed, TypeScript and Vite production build passed.
- No interactive browser/device visual test was performed. Gestures, silhouette quality, clipping, and voice timing remain to be manually reviewed.

- Continuity review caught that Nicholas Stewart is the ground-based CAPCOM/Flight Director in the selected working dossier. Changed his echo to a remote radio-only encounter and restricted physical rigs to the five onboard crew; added a regression test. This avoids implying Nicholas is physically aboard the ship.


## 2026-12-04 — Crew workstation routines and movement
- Added `CrewRoutineSystem.ts`: 10.8-second sequence with reveal, eased walk to a short in-room station offset, task phase, player reaction and fade.
- Assigned Case to manifest checks, Forrest to navigation adjustments, Mateo to medical examination, Darren to engineering work and Joseph to signal tuning. Nicholas remains radio-only as ground-based CAPCOM.
- Added separate forearm pivots to each procedural rig and animated task-driven forearm/hand motion, torso/head response and alternating leg gait.
- Added `CrewFootstepSystem.ts` for a bounded per-character cadence and integrated it with the existing footstep synthesizer.
- Added 17 routine tests and 9 footstep tests; updated the behavior duration regression tests. Verified production result: 479 tests passed, 0 failed; TypeScript/Vite passed.
- Final code commit `f2ff68c73e60dda754f7e2ec03a67a75b5f6be1c`, Render deployment `dep-dc9do53sb24c73e49m70` LIVE.
- Browser/device manual QA remains outstanding. The echoes are authored visual memory reenactments; no canonical survival implication is introduced.


## 2026-12-04 — Context-aware crew reactions
- Added `CrewReactionSystem.ts` to compute attention, fear, startle, flashlight look-away, defensive arm lift and recoil based on player distance/speed, crouch, flashlight, health and hostile distance.
- Authored five distinct original warning lines for Case, Forrest, Mateo, Darren and Joseph. Nicholas remains remote radio-only.
- Integrated reactions into crew head/arm/torso pose and opacity. Crew now has a warning cue and a stronger distress cue when the threat escalates.
- Added `CrewReactionCueSystem.ts`: independent per-echo cue state, one warning, one possible distress escalation, no repeats or downgrade; restored-state sanitizer.
- Added 16 reaction tests and 11 cue-state tests. Render verified **506 tests passed, 0 failed**, TypeScript passed and Vite built successfully.
- Code commit `5aac5073d8d4b4f706fda47d525b86e0f2ad91e1`, deployment `dep-dc9dr33rjlhs73fv9g00` LIVE.
- Manual visual and audio QA remains outstanding.


## 2026-12-04 — Crew emergency evasion
- Implemented bounded retreat vectors in `CrewEvasionSystem.ts`; echoes turn away and move from active threats. Retreat distance is capped at 0.72m and smoothed at a bounded rate, then eases back to the authored station when danger leaves range.
- Corrected threat input so a dormant hostile at its spawn position cannot create false fear. Only active search/pursuit coordinates influence the crew response.
- Integrated evasion into the procedural gait, forearms and footsteps. Existing one-shot warning/distress voice cues now persist across reloads in a dedicated localStorage key; New Recovery clears that state.
- Added 22 evasion tests and 2 cue continuity tests. Deployment and final test/build results to be recorded after Render completes.


### Final verification — crew emergency evasion
- Full production suite passed: **530/530, 0 failed**.
- TypeScript and Vite production build passed; Vite reported `built in 1.29s`.
- Deployment `dep-dc9dtv95efls73aqfgpg` LIVE, code commit `ac5926d9d25c4914623442a9b573a7a83754b8e0`.
- The yaw direction assertion was corrected after initial failed test runs. The final build is clean. Manual visual/audio acceptance remains open.


## 2026-12-04 — Role-specific crew emergency responses
- Added `CrewAlarmSystem.ts`. Coolant leak produces a warning-level bracing response; active hostile pursuit escalates to distress. Intensity fades in and is interpolated with bounded acceleration/recovery.
- Five onboard characters have distinct emergency body language: Case signals/commands, Forrest turns toward route information, Mateo braces protectively, Darren uses a stronger engineering brace, and Joseph turns toward the signal console.
- Authored unique warning and distress dialogue per onboard crew member. Main loop only plays these cues after the relevant echo is encountered; it reuses persisted cue gating and won't repeatedly speak the same warning or distress line.
- Integrated head, torso, arm and leg pose offsets; reset transient response state on New Recovery.
- Added 26 tests. Render verification pending.


### Final verification — crew alarm response
- Render production build passed **556/556 tests, 0 failed**.
- TypeScript passed; Vite production build passed (`built in 1.51s`).
- Deployment `dep-dc9e01f3fafs73bp5hbg` status **LIVE**, deployed documentation commit `379b88b00c0eb169594ea0812f2747a68dfe09cf` with the complete source changes.
- Manual browser/audio acceptance remains open.


## 2026-12-04 — Crew-to-crew archival cross-talk
- Added `CrewCoordinationSystem.ts` with four paired exchanges: Case/Darren (engineering check-back), Forrest/Joseph (raw navigation/signal trace), Mateo/Case (preserving original measurements), and Nicholas/Forrest (remote CAPCOM heading request).
- Exchanges unlock only when both crew presence IDs are in the encountered set and the newly encountered echo participates. The resolver returns all eligible pairs in deterministic catalog order, avoiding lost interactions where one character participates in multiple pairs.
- Integrated exchange playback with the discovery line in one `AudioManager.speakLines` call. This matters because AudioManager intentionally cancels any currently playing speech when a new speech sequence begins.
- Saved delivered exchange IDs under `jupiter2011-crew-exchanges-v1`, restored with catalog validation, preserved on Continue Recording, and cleared on New Recovery.
- The conversations are authored archival reconstructions, not newly asserted canonical incident dialogue or evidence of additional character relationships.
- Added 26 tests. Deployment verification pending.


### Verification closeout — 2026-12-04
- Production suite: **582/582 tests passed, 0 failed**.
- TypeScript compilation passed; Vite production build passed (`built in 1.39s`).
- Render deployment `dep-dc9e30umhmes738cqsb0` completed its test/build pipeline and emitted `Your site is live`; deployment status confirmation is pending.
- Manual browser test of paired speech ordering, echo encounter gates and reload persistence remains NOT RUN.


## 2026-12-04 — Crew task acknowledgement system
- Created `CrewTaskResponseSystem.ts` and mapped six concrete gameplay milestones to role-appropriate remote acknowledgements.
- Responses are not broadcast before the responsible crew echo is encountered. If a player completes an engineering or recording task first, its event is retained; discovering the relevant echo later unlocks the response.
- The resolver can release several pending acknowledgements in deterministic catalog order when a new echo is encountered.
- Integrated responses with existing crew dialogue, cross-talk and echo discovery so they enter a single `AudioManager.speakLines` sequence instead of interrupting one another.
- Saved completed task events and delivered responses under `jupiter2011-crew-task-events-v1` and `jupiter2011-crew-task-responses-v1`. Continue Recording preserves both; New Recovery clears both.
- These are archival reconstructions, not evidence that a living crew member is physically responding in real time. Added 24 regression tests.


### Production verification — 2026-12-04
- Render test run: **606 tests, 606 passed, 0 failed**.
- TypeScript compilation passed with no reported errors.
- Vite production build passed (`built in 1.33s`).
- Render deployment `dep-dc9e5kdg1s2s73ak7sjg` is **LIVE**; build log confirms `Your site is live`.
- Browser/manual QA remains NOT RUN: verify each of the six gameplay event triggers, pending responses after delayed echo discovery, voice sequencing, Continue Recording restoration and New Recovery clearing.


## 2026-12-04 — Adaptive crew behavior implementation
Added `CrewAdaptiveBehaviorSystem.ts` and 20 regression tests. The five onboard crew now have distinct emergency task interruptions during coolant instability and changed workstation tasks after major system restoration. `main.ts` maps these states into existing procedural apparition movement, pose, arm task motion and footsteps. Hostile pursuit is represented as urgency separately from the coolant condition. Focused tests pass 20/20 locally; full repository suite, TypeScript, Vite and Render verification are pending. Browser/device QA is not performed. Already-faded one-shot echoes do not respawn; the adaptive task is selected from the restored mission facts when an echo is encountered.


### Adaptive crew behavior — production verification closeout
Render deployment `dep-dc9e8pu9d1ac73e4bvh0` is LIVE at commit `631e5b2875d36f5f1dc24d2a8c36a04842fad976`. Production tests: **626/626 passed, 0 failed**. TypeScript compilation passed; Vite production build passed (`built in 1.50s`); Render emitted `Your site is live`. The pre-existing Three.js chunk-size warning is non-fatal. Manual browser/device animation, audio, and save-flow acceptance remains NOT RUN.


## 2026-12-04 — Persistent crew echo continuity
Added `CrewEchoReplaySystem.ts` and 20 tests. First discovery records the current task baseline without replaying. If mission facts change while an echo is active, its behavior changes in place; if a faded echo later acquires a previously unseen adaptive task, it reappears once with a brief static cue and a task label. Replay history is bounded, validated, per-character and persisted independently. New Recovery clears it; Continue Recording restores it. Nicholas remains radio-only. Full suite/build/deploy verification pending; browser/device QA not performed.


### Persistent crew echo continuity — production verification closeout
Render deployment `dep-dc9ebabv73ms7382vh5g` is LIVE at commit `c9804d2674a61b3b929f8bc5e877120e766e91cc`. Production suite: **646/646 passed, 0 failed**. TypeScript passed; Vite production build passed (`1.76s`); Render confirms `Your site is live`. Existing Three.js chunk-size advisory is non-fatal. Manual browser/device QA remains NOT RUN.


### Mission-aware paired crew scenes — 2026-12-04
Implemented `CrewSceneSystem.ts` and 24 regression tests. Six original paired archival scenes unlock only after the matching task milestone and discovery of both participants. Scene variants preserve the observed order of auxiliary/coolant and life-support/relay events. A task completed before an echo is found remains eligible and releases when the second member is discovered. Paired lines are appended to the existing voice sequence; event order and played IDs persist separately in `jupiter2011-crew-scenes-v1`. New Recovery clears the scene record. Nicholas is not included as a physical apparition participant. First production run exposed two test fixture mistakes in progress assertions; corrected them. Final Render deploy `dep-dc9eo1uc6qcc73fdtorg` is LIVE: 670/670 tests passed, TypeScript passed, Vite built in 1.48s, and `Your site is live`. Manual browser/audio/device QA remains outstanding.


### Performance guardrails — 2026-12-04
Implemented adaptive graphics quality and removed repeated hot-loop allocations. PerformanceSystem.ts selects low/balanced/high profiles from hardware concurrency, optional device memory, coarse-pointer and viewport hints. Pixel ratio is capped per tier; low/balanced profiles disable shadow maps and antialiasing at renderer creation. A frame-time governor steps down after sustained slow frames (>22ms, with stronger weight above 30ms) and only recovers after 600 consecutive sub-14ms frames. Interaction raycasts now reuse hit arrays, precompute target meshes and use a mesh-to-target map; blocker visibility is checked without building filtered/mapped distance arrays. Enemy door references are cached, door state is copied into preallocated records, collision obstacle output reuses a stable buffer, and collision validation no longer builds a filtered obstacle array. Final deployment dep-dc9etlj70vvc73bbj6u0 is LIVE: 691/691 tests passed, TypeScript passed, Vite built in 1.77s, and Render confirms the site is live. Earlier builds caught test expectation and no-unused TypeScript errors; both were fixed before the final live deployment. No browser FPS or device GPU measurements have been performed.


### Door-aware spacecraft render streaming — 2026-12-04
Added `WorldChunkSystem.ts` and post-build world grouping in `WorldBuilder.ts`. Six side rooms, command deck and forward observation gallery each have separate hidden groups; the transit spine is divided into seven 12-metre sections. Room chunks activate when the player enters, the corresponding door opens, or the player approaches the closed door within 5.5 metres (6 metres for command/gallery). This prewarms geometry behind the still-closed opaque door so GPU buffer creation can happen before the player sees inside. Long continuous floor/ceiling/duct/service runs remain shared to avoid broken geometry. Main loop refreshes chunk visibility at 0.12-second intervals; active interaction raycasts and enemy sight occluders are rebuilt only when visibility changes. Physical colliders remain active and are not tied to render visibility. Production Render deploy `dep-dc9f47j70vvc73bbo5i0` is LIVE at `ce81185df00d7f41cc1812d657b48466c8b64cce`: 703 tests passed, zero failed, TypeScript passed, Vite built in 1.42s, and `Your site is live`. Browser/device profiling and visual doorway inspection have not yet been performed.


### Static geometry instancing — 2026-12-04
Cached `BoxGeometry` by dimensions in `WorldBuilder.ts`, tracked static box candidates, and protected the three physical observation-array switches from batching. Added `StaticInstancing.ts` to instance opaque static boxes only when they share exact parent, geometry and material; this keeps each batch inside its own streamed render chunk. Instance matrices preserve transforms relative to the chunk parent, instance bounds are recomputed, and shadow flags are retained. Transparent meshes, unsupported geometry, singletons and detached candidates remain ordinary meshes. Collider boxes and interactive hitboxes are separate, so gameplay collision/interaction references are not replaced. Added 10 tests. Production Render deploy `dep-dc9fa89srm7s73b594o0` LIVE at `03a183a994dcba0cf43bc736e69fcbf3f54c5902`; 713 tests passed, TypeScript passed, Vite built in 1.40s. Browser FPS, GPU draw calls, memory and device QA remain unmeasured.


## 2026-12-04 — Runtime performance diagnostics
Implemented `src/game/PerformanceDiagnostics.ts`: a fixed-capacity 240-frame rolling sample buffer, nearest-rank p50/p95/p99, average/max frame time and estimated FPS. Renderer telemetry exposes draw calls, triangles, geometry and texture counts. Door-aware chunk changes record transition duration and visible chunk count. F3 toggles a hidden developer overlay; it is off by default, samples only while enabled, and refreshes its text twice per second. Ten tests cover capacity, wraparound, invalid samples, percentiles, render counters, chunk timing, reset and empty state. Render verified 723/723 tests, TypeScript and Vite build; deploy dep-dc9fdblf04nc73bs84h0 LIVE. No actual device FPS claim is made.


## 2026-12-04 — Local corridor light budget
Created `src/game/LightingBudgetSystem.ts` to gate 33 corridor point lights by player distance. Ceiling and alarm fixtures remain authored in place; only lights outside the 24 m active radius are hidden, and already-active lights use a 27 m exit threshold for 3 m hysteresis. Updates share the existing 0.12 s chunk-visibility cadence. F3 overlay now includes active corridor light count. Added 14 lighting budget tests and 4 diagnostics tests. Corrected a malformed diagnostics-module edit discovered by Render's build; the repaired build passes 741/741 tests, TypeScript and Vite in 1.65s. Render deploy dep-dc9fn2mpb8vc739mp6h0 LIVE. Manual lighting/FPS QA remains outstanding.

## 2026-12-04 — Distance-tiered rig animation budget
- Added a pure animation scheduler with near (every frame), mid (30 Hz), far (15 Hz) and culled tiers. Hysteresis prevents rapid tier changes; re-entering range triggers an immediate pose refresh.
- Crew apparition visual/behavior work is skipped between scheduled updates, with accumulated delta passed to routines, behavior, alarm/evasion smoothing and footsteps. Encounter age still advances on skipped frames.
- Creature pose/rig writes are distance-budgeted independently from the full-rate enemy simulation. Enemy AI, route refresh, collision, attacks/damage and audio remain active regardless of visual tier.
- Added 12 automated tests. Render verification pending; manual visual and device profiling remains outstanding.

## 2026-12-04 — Shared spacecraft material cache
- Added a generic lazy material cache keyed by stable authored descriptors. Cache hits return the same material instance; factory errors do not leave a poisoned entry.
- Reused identical standard materials throughout the world builder and shared repeated ceiling-panel, medical-tank glass, lab-vial glass, crew-memory screen and recorder-display materials. Animated crew echo materials remain isolated because their opacity is changed per apparition.
- Added static-world material/cache and instancing totals to F3 diagnostics.
- Changed room chunk prewarm radius checks to squared-distance math without changing the inclusive radius boundary.
- Added 19 regression tests across material caching, diagnostics and chunk preload boundaries. Production verification pending.


## 2026-12-04 — Static shadow-caster budget
- Inspected current main-branch world construction, static instancing and diagnostics before changing the render path.
- Added a pure, finite-safe classifier that retains shadow casting for substantial structural geometry and excludes thin/decorative static boxes.
- Integrated the classifier in `WorldBuilder.ts`; the world now exposes eligible/excluded caster totals. Added F3 reporting without traversing the scene every frame.
- Added 12 classifier tests and three diagnostics tests. Render production verification pending.


## 2026-12-04 — Room-specific mechanical harmonic layer
- Extended all nine ambient profiles with distinct harmonic frequency and gain values to make spaces more identifiable than the previous single low tone plus filtered noise.
- Added one persistent triangle oscillator and low-pass filter, retuned smoothly with the existing room profile; no new oscillator is created on each room transition.
- Danger subtly shifts harmonic pitch/level. Dialogue ducking also attenuates the added layer, and disposal clears its references.
- Added 10 regression tests for profile validity, room differentiation, danger clamping and room/vent resolution. Render verification pending.


## 2026-12-04 — Radio-linked character voice delivery
- Marked Joseph and Nicholas as radio-linked delivery profiles while keeping Case, Forrest, Mateo and Darren direct/onboard.
- Added a short static pre-roll, reduced speech gain and longer interline spacing for radio-linked lines; direct voices keep a shorter pause and no radio pre-roll.
- Speech queue timers are now tracked and cancelled by stop/dispose, with token checks before delayed lines can resume. Empty recordings now return before dialogue ducking is enabled.
- Added five focused regression tests. Production build/deployment verification pending; browser speech playback has not been manually listened to.


## 2026-12-04 — Directional hostile audio
- Added a pure relative-bearing resolver for hostile audio pan using the player's view yaw; pan is finite-safe and bounded to [-1, 1].
- Enemy oscillator and impact/step/vent noise now share a StereoPannerNode when available. Browsers without it retain mono playback.
- Main loop supplies player position, hostile position and camera yaw. Added six regression tests covering left/right, front/back, rotation, malformed input and coincident positions.
- Production build and Render deployment verification pending; stereo listening QA not performed.


## 2026-12-04 — Directional hostile audio verification
- Split spatial pan resolution into `EnemyAudioPanSystem.mjs` and added six focused tests in `tests/enemy-audio-pan.test.mjs`.
- Removed orphaned assertions left during test separation; corrected accidental routing edits so only hostile cue generation uses the panner.
- Hostile oscillator and transient-noise paths now share a connected stereo panner; browsers without `createStereoPanner` use the existing mono route.
- Verified Render build: 808 tests passed, zero failed; `tsc -b` succeeded; Vite production build succeeded (1.45s). Deployment `dep-dc9gudjrjlhs73e5nnmg` LIVE.
- No manual listening or device QA claimed.

## 2026-12-04 — One-shot hostile audio graph lifecycle
- Added `AudioNodeCleanupSystem.ts` with end-counted, idempotent disconnection for short-lived audio graphs.
- Integrated cleanup with hostile oscillator and optional transient-noise sources. The shared stereo panner is disconnected only after all connected sources end.
- Added six tests for single/multi-source completion, duplicate callbacks, disconnect exceptions, malformed counts, and fractional counts.
- Render verification: 814/814 tests passed, TypeScript build passed, Vite production build passed (1.58s). Deploy `dep-dc9gvnu5uj3c739kigsg` LIVE.
- Manual audio-device profiling not performed.

## 2026-12-04 — Character voice playback resilience
- Hardened transcript speaker alias normalization against punctuation and spacing variants.
- Added spoken-text sanitization and bounded chunking for long utterances and oversized tokens.
- Added deterministic preferred-English voice selection and fallback behavior.
- Added a duration-scaled watchdog; stalled speech is cancelled before queue advancement, while a per-utterance guard prevents duplicate advancement.
- Added ten focused regression tests. Render verification: **824/824 tests passed**, TypeScript passed, Vite production build passed in 1.50s; deploy `dep-dc9h4qihfp6c73fkdleg` LIVE. No manual listening QA is claimed.

## 2026-12-04 — Character voice playback resilience
- Normalized crew speaker aliases so punctuation and spacing variations resolve consistently.
- Sanitized spoken text and excluded control characters.
- Added deterministic preferred-English voice selection with fallback for incomplete browser voice entries.
- Split long dialogue into bounded chunks without changing the speaker profile.
- Added a bounded per-utterance watchdog so a missing SpeechSynthesis completion/error callback cannot permanently stall the recording queue.
- Added regression tests for parsing, cleanup, chunking, voice choice, malformed voice metadata and watchdog bounds. Browser/device listening remains unperformed.


## 2026-12-04 — Emergency flashlight battery supply
- Added a dedicated, defensive battery-cell recovery system: one cell restores 50 charge points, clamps at 100%, and rejects repeat recovery.
- Placed one interactable emergency cell in the storage compartment with a compact emissive indicator and low-intensity locator light.
- Added the `battery-cell` pickup target type and interaction handling; successful collection plays the existing pickup cue and displays a clear confirmation.
- Persisted `batteryCellFound` in save schema v10; old saves without the field safely treat the cell as uncollected. New Recovery resets the flag.
- Added three regression tests covering bounded restoration, duplicate recovery, malformed charge fallback, and input immutability.
- Render verification: 828/828 tests PASS; TypeScript compilation PASS; Vite production build PASS; deployment dep-dc9hcmmc6qcc73fiq7s0 LIVE at commit 96c353d7e21a20843e5b448591f9c8d2af2e7b08.
- Manual in-browser pickup, save/reload and device QA remain outstanding.

## 2026-12-04 — Environmental warning feedback
- Implemented `HazardWarningSystem.ts`: caution, danger and exposure tiers around the existing coolant hazard; squared-distance thresholds; exit hysteresis; repair/exit clearing; escalation-only messages.
- Integrated warning transitions into `main.ts` without adding render objects or per-frame scene work.
- Implemented `BatteryWarningSystem.ts`: low, critical and empty charge tiers, one-shot transition messaging and recharge hysteresis; existing zero-charge flashlight shutdown is unchanged.
- Added dedicated regression suites for both warning state machines. Render build verification is being finalized.


## 2026-12-05 — Maintenance-vent air reserve
- Added `src/game/VentAirSystem.ts` and integrated it into the maintenance-vent traversal loop.
- Air drains only while the operator is inside the duct (1.65 percentage points/second) and recharges outside (18 points/second).
- Added low (35%), critical (15%), and depleted (0%) warnings with hysteresis, bounded frame deltas, and respiratory damage after depletion (5 health/second).
- Added a vent-only AIR HUD readout and audible alarm pulses on warning transitions. Leaving the vent stops respiratory damage and clears partial damage timing.
- Added 10 focused tests. Render verified 858/858 tests, TypeScript compilation, and Vite production build; deployment LIVE at `e86e0b81c910e2ca533db8818897b72283a81a66`.
- Manual gameplay, audio, and device testing remain outstanding.


## 2026-12-05 — Engineering signal-calibration puzzle
- Added `src/game/CircuitCalibrationSystem.ts`: distinct five-pulse patterns for auxiliary, life-support, and communications circuits; observe/input/success/failed phases; strict input validation; three-error lockout; and retry handling.
- Integrated the calibration challenge into the existing engineering restoration controls. Circuit activation now requires the player to observe and repeat the correct five-step signal before the existing engineering interlocks can complete.
- Added a responsive A/B/C control panel, temporary signal reveal, progress feedback, reset behavior, and existing alarm/confirmation audio cues.
- Added 10 automated tests covering all circuit patterns, phase transitions, correct and incorrect input, lockout, retry, progress, and invalid actions.
- Render verified 868/868 tests, TypeScript compilation, and Vite production build. The application bundle warning for the existing Three.js chunk remains; this feature adds no scene geometry or render loops.
- Manual puzzle usability, touch controls, and actual audio checks remain outstanding.

## 2026-12-05 — Repairable corridor decompression breach
- Added a bounded pressure-breach state machine with approach/exposure warnings, a 1.8-second grace period, rate-limited suit damage, fatal-state reporting, and safe coordinate/frame-delta handling.
- Added a physical corridor pressure-seal control; isolating the breach stops exposure and persists through the existing save/Continue flow. New Recovery resets the seal.
- Added 11 automated regression tests for warning escalation, grace timing, damage cooldown, leaving/re-entering, repair idempotence, fatal damage, and malformed state.
- Integrated the hazard into the existing frame loop and existing audio/damage feedback; added only a small static control panel and hitbox, with no new render loop or lights.
- Initial strict TypeScript build exposed an unused function parameter; corrected it. Render verified **879/879 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.39s`), and deployment `dep-dcabev73idrs738ermhg` is LIVE.
- Manual traversal, repair interaction, save/reload, and desktop/iPad/gamepad testing remain outstanding.

## 2026-12-05 — Six physical environmental forensic discoveries
- Added `ForensicEvidenceSystem.ts` with six distinct, room-specific recoverable records: quarters assignment strip, navigation buffer cache, medical inventory seal, engineering work tag, storage transfer receipt, and signal spectrum printout.
- Placed a small physical evidence station in each of the six side compartments; each target is parented into its matching room render chunk, so closed doors continue to hide the station and its room geometry.
- Integrated one-time recovery, separate local persistence, New Recovery reset, static survey archive display, and save schema version 12.
- Opening the survey or crew-memory archive now pauses gameplay; Escape closes these archives consistently.
- Added 11 automated tests for catalog integrity, identifiers, duplicate recovery, immutability, malformed saves, progress, and note completeness.
- Render verified **890/890 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.99s`); gameplay deployment `dep-dcabif40916s73dg9otg` LIVE.
- Manual room traversal, station reachability, save/reset behavior, and desktop/iPad/gamepad testing remain outstanding.

## 2026-12-05 — Live character dialogue subtitles
- Added a safe caption resolver that uses the same spoken-text sanitizer as browser voice playback, retaining speaker labels and preventing markup interpretation.
- `AudioManager` now exposes a token-safe speech-line lifecycle; captions appear when each utterance begins and clear on completion, errors, cancellation, stop, or audio disable.
- Added an accessible `aria-live` subtitle surface, responsive styling, and a persistent settings toggle (enabled by default).
- Added seven regression tests for speaker formatting, sanitization, control characters, empty cues, invalid lines, and plain-text safety.
- Render verified **897/897 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.52s`); deployment `dep-dcabjkn3idrs738eudd0` LIVE at commit `1775d5e46a205ecea0efb7b44729889f63c192dc`.
- Manual voice timing, subtitle readability, mobile layout, and screen-reader acceptance remain outstanding.

## 2026-12-05 — Hidden-chunk procedural effect budget
- Added `shouldUpdateChunkEffect` to the world chunk system and gated the engineering coolant steam vertex animation on both the effect's own visibility and its owning room chunk visibility.
- When engineering is hidden behind its pressure door, the 24-particle position update and buffer dirty flag are skipped; the animation resumes automatically when the room becomes visible. No new timers, loops, lights, or geometry were added.
- Added two regression tests for visible/hidden combinations and malformed flags.
- Render verified **899/899 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.41s`); deployment `dep-dcabkb8ic9ks73ff7710` LIVE at commit `74b7a83387e887985474a130fc935ec314172bcc`.
- No measured FPS gain is claimed; real-device profiling remains outstanding.

## 2026-12-05 — Power-state compartment lighting
- Added `RoomLightingSystem.ts` with deterministic emergency, auxiliary-only, and fully stable light profiles.
- Exposed the six existing compartment point lights from `WorldBuilder.ts`, retaining their original per-room base colors.
- `main.ts` now applies power-state profiles after save restoration, New Recovery, and successful engineering circuit activation. Auxiliary restoration lifts emergency lighting; life-support stabilization restores normal output. No new lights or per-frame lighting updates were added.
- Added eight regression tests for power-state transitions, invalid state handling, deterministic profiles, and bounded values.
- Render verified **907/907 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.59s`); deployment `dep-dcablb48srqc73bqrr20` LIVE at commit `8d67cf5bbc37987774c17b6e56777c4da7a68bc8`.
- Manual lighting appearance, readability, and device performance QA remain outstanding.

## 2026-12-05 — Live engineering fault telemetry
- Added `EngineeringDiagnosticsSystem.ts`, which derives five read-only diagnostic cards from fuse, coolant, auxiliary bus, life-support regulator, and communications relay state.
- Each card reports a state-specific reading, severity, explanatory detail, and the next valid action; interlock guidance changes as upstream repairs complete.
- Added a responsive telemetry section to the existing engineering panel. It is refreshed only when engineering UI state changes; no render-loop work or new scene objects were added.
- Added 10 regression tests for initial faults, fuse/coolant prerequisites, downstream interlocks, fully restored state, read-only behavior, and stable ordering.
- Render verified **917/917 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 2.62s`); deployment `dep-dcabmjk63mjs73acirag` LIVE at commit `a2519d672faf1421cfaa05048c2c7e5fc12ec701`.
- Manual panel readability, repair walkthrough, and device testing remain outstanding.

## 2026-12-05 — Evidence-gated final archive ending
- Added a final recovery-report epilogue that unlocks only after all four postgame fragments are preserved, including the signal trace that requires restored gallery-array power.
- The report closes the 2016 recovery archive without declaring a definitive cause or converting the selected fan-created continuity into verified canon. It preserves the unresolved return-pulse question as the final horror beat.
- Added a dedicated ending panel, archive annotation, static cue, Escape handling, and a return-to-title action that stops gameplay while preserving the Continue save.
- Added four regression tests for gating, complete recovery, uncertainty language, and immutable report retrieval.
- Render verified **921/921 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.31s`); deployment `dep-dcabnp48srqc73bqtbg0` LIVE at commit `b3065eb592119db0a633da8068eae2f13f952f10`.
- Manual full-story completion, ending presentation, and save/return/reload QA remain outstanding.

## 2026-12-05 — Local save export and validated restore
- Added `SaveBackupSystem.ts` with a versioned JSON backup format, strict `jupiter2011-` key namespace, 64-entry cap, and 2 MiB UTF-8 size limit.
- Added Settings actions to export all local game progress/settings or import a previously exported backup. Import validates before touching storage, asks for explicit replacement confirmation, snapshots current entries, and attempts rollback if writing fails; successful import reloads the game to rehydrate state.
- Export uses compact JSON so a valid near-limit backup remains importable.
- Added 11 regression tests for format/version, namespace filtering, round-trip, malformed files, size limits, UTF-8 byte accounting, entry caps, and immutability.
- Render verified **932/932 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.66s`); deployment `dep-dcabp54ec2ms73a9jjf0` LIVE at commit `17b4d4adea189963c914725a0a15e9ce9d684f18`.
- Manual browser download, file import, quota-failure rollback, and cross-device backup QA remain outstanding.

## 2026-12-05 — Environmental sound captions
- Added `SoundCaptionSystem.ts` to map important nonverbal events to concise captions: pressure doors, repair, pickup, injury, alarms, radio static, vent scraping, and hostile movement/search/attack/breath cues.
- Hostile footstep captions include camera-relative LEFT/RIGHT direction when the stereo pan is sufficiently clear; malformed pan values remain direction-neutral.
- `AudioManager` emits event-driven captions with one bounded 1.8-second clear timer; audio disable/dispose clears the caption. No per-frame caption polling was added.
- Added a separate accessible `aria-live` sound-caption surface and persistent Settings toggle, enabled by default; dialogue subtitles remain independently configurable.
- Added eight regression tests for cue coverage, direction, invalid input, and deterministic mapping.
- Render verified **940/940 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.49s`); deployment `dep-dcabqf95gl4c73bddtbg` LIVE at commit `f92347e3c13eaec5ed9eb7ea16f97d5fc8d11395`.
- Manual listening, caption timing, screen-reader, and mobile layout QA remain outstanding.

## 2026-12-05 — Aft service wing and expanded exploration
- Expanded the spacecraft beyond the observation gallery with six additional rooms: armory, cargo bay, security station, airlock vestibule, escape-pod bay, and auxiliary-power room.
- Added an auxiliary-power-gated access bulkhead, six independently streamed 12 m corridor chunks, and six door-hidden room chunks. The aft corridor is not pre-rendered from the main deck; its entrance prewarms near the bulkhead and later segments load by local distance.
- Added distinct room ambience profiles, six environmental survey entries, lower-wing hostile navigation bounds, and stateful room lighting for the additional compartments.
- Added regression coverage for the new survey/ambience entries, expanded navigation hull, and door/prewarm/local corridor chunk behavior. The area is an aft service wing on the current deck; a true vertically separate deck/lift remains outstanding.

## 2026-12-05 — Inventory loadout and protected records
- Added an eight-slot inventory summary with per-unit slot costs, weapon/ammunition/tool/medical categories, safe quantity normalization, over-capacity reporting, and protected essential item rules.
- The inventory panel now lists the maintenance access key, carried medical kits, recovered voice recordings, forensic records, and crew memories. Mission records are weightless and cannot be discarded; medical kits occupy one slot each.
- The system supports weapon/ammunition slot accounting, but no weapon pickup or ammunition firing loop has been added yet; weapon types and their effect on Keys remain unconfirmed by the selected source continuity.
- Added 10 inventory tests. Latest verified Render build at commit `a1215ef02673dc14faa380df7f41f59ba5ca7949`: **959/959 tests passed**, TypeScript and Vite production build passed. Later inventory display commits are building/deploying.
- Manual traversal, armory/cargo/security/airlock/escape-pod interaction, inventory use, and desktop/iPad testing remain outstanding.

## 2026-12-05 — Aft service forensic stations and single-ending continuity
- Added six physical forensic stations to the aft service wing: armory inventory ledger, cargo transfer manifest, security access buffer, airlock cycle recorder, escape-pod launch register, and auxiliary distribution trace. The original six compartments retain their original six records; total forensic records are now 12.
- New records explicitly preserve gaps and uncertainty: no weapon identity/use is inferred from incomplete armory marks, no additional escape outcome is created, and the selected campaign remains single-ending with Case D. Baker escaping in the pod.
- Added the connector landing between the observation gallery and aft service bulkhead, extended player collision bounds through the wing, and retained six locally streamed corridor chunks plus independent room chunks.
- Automated verification: **963/963 tests passed**, TypeScript project compilation passed, Vite production build passed (`✓ built in 1.52s`); Render deployment `dep-dcac1l95gl4c73bdi6ng` LIVE at commit `09f3a3d343d294816f36c56db8bd9b62f42583c3`.
- Manual full traversal, forensic station interaction, door gating, and device performance testing remain outstanding.


## Story campaign guidance reliability foundation

- Audited the latest main-branch story campaign implementation and found that a recent player-relative navigation change referenced undefined safePosition and safeYaw identifiers. The resulting Render deployment failed because the story guidance tests threw ReferenceError.
- Corrected the resolver to use sanitized player coordinates and an explicit, finite-safe yaw parameter.
- Exposed the player's current camera heading through a read-only PlayerController.facingYaw getter.
- Connected live story guidance to the actual player heading so directional instructions rotate as the player turns.
- Added a bounded 5 Hz refresh after player movement, ensuring the HUD destination, direction and distance respond during play without recalculating on every render frame.
- Added regression tests for camera-relative direction, nearest-recording guidance and malformed coordinate/heading inputs.
- Verified Render deployment dep-dcacjg4ec2ms73aa33vg is LIVE for commit c0429ab06ae2bb8958c3eac31deeac4ebc9e258d; automated suite: 971 passed, 0 failed; production Vite build completed.
- Manual browser, controller and touch acceptance has not been performed.
- Remaining story work: complete chapter-by-chapter narrative, fuller mission sequencing and objectives, story-triggered world events, and a real cinematic cutscene framework. These remain the top development priority.


## 2026-12-06 — Part 2: campaign director and cinematic story sequences

- Re-audited the live main branch before implementation and preserved the existing mission-stage and source-continuity systems.
- Added CampaignDirectorSystem.ts: five ordered chapters map all nine current StoryStageId values without gaps or duplicate ownership. Each chapter supplies a story summary and an archive goal.
- Added CinematicDirectorSystem.ts: three deterministic cinematic definitions with timed camera keyframes, eased interpolation and speaker dialogue cues.
- Integrated chapter summaries and archive goals into the live objective HUD.
- Added a cinematic overlay with title, dialogue text, progress bar and skip action. Three.js camera choreography uses relative positions so the shots remain anchored to the current in-world location.
- New game plays the recovery opening; relay activation plays the return-trace scene; recovery of the final listed recorder plays the archive reconstruction. Continue-session does not replay the opening.
- Integrated voice delivery through the existing browser voice engine. The script is original adaptation dialogue, not a real person's voice or a verbatim recovered recording.
- Adjusted the opening shot path to remain inside the spacecraft rather than crossing the forward hull boundary.
- Automated tests: 980 passed, 0 failed. Render production TypeScript gate and Vite build passed.
- Source commit 27475b19e5bd62baf1c581504baad62a61899876; Render deployment dep-dcacm9463mjs73ad69u0 LIVE.
- Manual browser/device gameplay, camera framing, audio playback and full-story playthrough remain NOT RUN.


## 2026-12-06 — Part 3: playable chapter narrative and cinematic progression
- Re-audited the current main branch after Part 2 and preserved the existing mission progression, selected fan-created continuity, evidence archive and one-ending rules.
- Expanded all five campaign chapter definitions with a location, narrative purpose, chapter objective, required interactions, discoveries, story trigger, conclusion, transition and explicit source basis.
- Updated the live story briefing to display the current chapter location and narrative purpose while retaining the existing stage objective and player-relative navigation.
- Added a maintenance-case review cinematic triggered on first recovery of the sealed evidence packet.
- Added a life-support-stable cinematic triggered after successful life-support restoration.
- Added a dedicated cinematic-history module. Save schema v13 stores validated seen-scene IDs; duplicate/unknown IDs are removed, scenes are marked seen before playback, repeated interaction does not replay them, and New Recovery clears the history.
- Added focused tests for chapter narrative completeness, detached briefing data, cinematic catalog IDs and safe one-time history persistence.
- Render deployment `dep-dcacprc0916s73dhdbqg` is LIVE for source commit `a898e4eb324d8b5c96450eee2fa9ff7630cfa00c`.
- Automated suite: **985 passed, 0 failed**. TypeScript project compilation and Vite production build passed; the existing Three.js chunk-size advisory remains non-fatal.
- Manual browser cinematic framing, skip/trigger/reload behavior, voice playback, physical-device checks and complete campaign playthrough remain NOT RUN.
- The story campaign remains in progress; this part improves actual chapter/cinematic implementation but does not claim the full narrative is finished.


## 2026-12-06 — Part 4: playable incident chronology and debrief gate
- Re-audited the source timeline and investigation/debrief flow before changing the campaign.
- Added `IncidentReconstructionSystem.ts`, using the existing 11 dossier entries rather than duplicating or rewriting chronology facts.
- Added individual MARK ENTRY REVIEWED controls to the timeline. These remain locked until the player has recovered the maintenance case and all four crew transmissions.
- Added safe restoration, duplicate filtering, canonical ordering, progress reporting and completion checks.
- Persisted chronology review progress in its own local-storage record; Continue/reload restores it and New Recovery clears it.
- The debrief's chronology section now requires all 11 entries to be reviewed before progression. Evidence preservation, chronology review, theory assessment and closing statement remain separate steps.
- Added regression tests for evidence gating, invalid IDs, one-time review, restoration sanitation, progress and debrief gate behavior.
- Initial Render build exposed a Node test-runner extension-resolution issue in the new module import; corrected it to an explicit `.ts` import before the successful build.
- Source commit: `369bf8d75e69d433d1a4f607ec7ae0191200ba9e`; Render deploy `dep-dcad2o49v7es73fmitvg` LIVE.
- Automated tests: **993 passed, 0 failed**; TypeScript and Vite production build passed. Existing Three.js chunk-size advisory remains non-fatal.
- Manual browser review actions, reload persistence, New Recovery reset and full campaign acceptance remain NOT RUN.


## 2026-12-06 — Part 5: crew personal logs and physical recovery stations
- Re-audited the crew memory catalog, physical station placement, archive UI and persistence before extending the system.
- Expanded six original personal memories to twelve records, adding one second personal log for each crew member.
- Added six physical stations adjacent to the existing stations in the same compartments; no additional room chunks or heavy assets.
- Updated the in-game memory archive counter to 12 entries.
- Kept the existing persisted ID format; old saves containing the original six IDs remain valid and now correctly represent half of the expanded catalog.
- New adaptation dialogue distinguishes observations from interpretation and does not resolve disputed incident outcomes.
- Automated suite: **996 passed, 0 failed**; TypeScript compilation and Vite production build passed.
- Gameplay commit: `d6c20b8e8cb275a899ed2750f8f1836dec50b980`; Render deploy `dep-dcad5as63mjs73adg82g` LIVE.
- Manual browser station interaction, room clearance, voice playback and save/reload QA remain NOT RUN.


## 2026-12-06 — Part 6: event-driven crew relationship milestones
- Re-audited existing crew exchanges, task responses, paired scenes, persistence and New Recovery reset before adding another character layer.
- Added pair-specific relationship progression driven only by existing authored crew events. Case–Darren, Forrest–Joseph and Mateo–Case receive recognition and trust milestones; Nicholas–Forrest receive remote-channel recognition.
- Added original two-person dialogue for each milestone and connected it to the existing voice/subtitle queue when its shared evidence or repair events become available.
- Relationship history is sanitized and persisted in a dedicated local-storage key; duplicate signals and already-delivered beats are idempotent; New Recovery clears the relationship history.
- No new 3D assets, geometry, chunk loading, always-on AI or per-frame relationship calculations were introduced.
- First test run exposed one incorrect expectation in the malformed-input test; corrected the test to assert that a non-array signal payload is ignored. Final Render run: **1,013 passed, 0 failed**.
- TypeScript compilation and Vite production build passed. Final Render deployment `dep-dcad7bcipgvc73a9aomg` is LIVE for commit `878de9ecd3b494ed29f2b1a7730dd13659b538c4`.
- Manual browser dialogue playback/subtitle order, save/reload and New Recovery QA remain NOT RUN.


## 2026-12-05 — Part 7: Key archetype tactics and pressure-door acoustics
- Re-inspected the current enemy simulation, navigation, sightline raycast, hiding flow, audio cues, save schema and existing noise transmission before changing behavior.
- Added seven validated tactical profiles: Stalker, Swarm, Mimic, Ceiling, Hunter, Giant and Dormant. Profiles tune perception, alert gain, pursuit/search speed, attack damage and hiding-place inspection time.
- Kept the currently instantiated encounter as Stalker; the remaining profiles are behavior data for future distinct encounters, not a claim that all seven entities/abilities now exist in the world.
- Persisted archetype identity in the existing enemy state. Archetype is retained across every simulation tick; old saves and invalid IDs safely restore as Stalker.
- Direct player-noise hearing now uses the shared pressure-door acoustic transmission model. Closed bulkheads attenuate direct footsteps/sprinting; open doorways transmit more sound.
- No new geometry, lights, particles, background workers or pathfinding frequency increase. Existing route refresh remains throttled to 5 Hz and room chunk loading remains untouched.
- Two intermediate Render builds caught test/module integration issues: Node needed an explicit TypeScript module extension, and the archetype had to be preserved in returned simulation state. Both were corrected; the final run passed **1,025/1,025 tests**.
- TypeScript compilation and Vite production build passed. Deployment `dep-dcadanojp5vs73a66s0g` is LIVE for source commit `d49985247619e96c4ae71db750c2c8194269c876`.
- Manual browser acoustic/stealth checks, archetype encounter balance and performance profiling remain NOT RUN.

- Added a regression for the Giant's longer hiding-place inspection and expanded save restoration bounds so the heavy archetype can finish its deliberate search without being clamped to the Stalker timer.


## 2026-12-06 — Part 8 survival endurance pacing
- Re-inspected existing survival, inventory, battery pickup, vent-air, hazard, save/load and player movement paths before changing the system. Kept the existing health, medkit, flashlight, air and hazard behavior intact.
- Added a 0.9-second post-sprint recovery delay. Continuous sprint remains continuous; the delay applies only after sprinting stops.
- Stamina regenerates at 7.5 points/second while moving and 18 points/second while stationary. Zero stamina prevents sprint until recovery begins.
- Added EXHAUSTED/RECOVERING indicators to the HUD and inventory stamina readouts.
- Persisted `staminaRecoveryDelay` in save schema v14. Legacy saves safely default to zero; battery-cell pickup now preserves the full survival object.
- Avoided extra per-frame normalized-state allocation in sprint eligibility checks. No new meshes, lights, continuously running systems or background processes were introduced.
- Corrected regression tests discovered in intermediate Render builds (zero-delta state mutation and outdated sprint-eligibility expectations) before final verification.
- Final Render verification: **1,032 tests passed, 0 failed**; TypeScript compilation and Vite production build PASS. Deployment `dep-dcadf48ae00c73dtu930` LIVE at gameplay commit `f1bc345e35aae5ac46cd82c032c976cc5cb519bf`.
- Manual sprint feel, stamina balance, inventory display, save/reload and device performance QA remain NOT RUN.


## 2026-12-06 — Part 9 ship atmosphere and life-support consequences
- Added `CabinAtmosphereSystem.ts`, a shipwide backup-air reserve distinct from the existing maintenance-vent breathing reserve.
- Cabin reserve drains at 0.08 percentage points per second while life support is offline and replenishes at 1.6 points/second after the life-support regulator is restored.
- Added LOW (35%), CRITICAL (15%) and EMPTY (0%) warnings with recovery hysteresis. At zero reserve, respiratory damage applies four health points every five seconds; restoring life support stops the damage accumulator immediately.
- Integrated cabin reserve into the active gameplay tick, HUD, inventory and engineering status. Modal panels pause the existing gameplay simulation, so the new atmosphere system does not drain in menus.
- Advanced save schema to v15. Legacy saves lacking atmosphere state safely restore a full reserve; new recovery resets atmosphere state.
- Added 12 tests covering drain/recovery, warning thresholds, hysteresis, respiratory damage timing, legacy/corrupt saves, invalid frame deltas and input immutability.
- An intermediate Render test run exposed a warning-hysteresis regression caused by normalizing the saved level on every tick. Preserved valid hysteresis bands during state restoration and reran the complete suite.
- Final Render verification: **1,044 tests passed, 0 failed**; TypeScript compilation PASS; Vite production build PASS (1.66s). Deployment `dep-dcadip29lscs73agk52g` LIVE at source commit `79d9f6e947bcabc7fdf0b0ac8cd55e8aa3841003`.
- Existing Three.js chunk-size advisory remains non-fatal. No new meshes, lights, particle systems or background timers were added.
- Manual browser pacing, save/reload, controller/touch and target-device performance checks remain NOT RUN.


## 2026-12-06 — Part 10 source-qualified incident reconstruction cinematic
- Re-inspected the selected Fanon dossier summary, mission timeline, chronology review gate, debrief step order, cinematic history and existing camera playback path.
- Added a 12-second archive reconstruction cinematic with four original recovery-record cues: First Contact, Ambush, Survival and the limits of the selected record.
- Used only the selected dossier's supported summary details; kept incident times unknown, statuses qualified and contradictions unresolved. The sequence is explicitly a fan-created branch, not official canon or a real event.
- Triggered playback once when the player advances from the chronology debrief section after all 11 timeline entries are reviewed. The new ID uses the existing validated, saved cutscene-history system.
- Two intermediate Render builds caught a malformed cinematic catalog boundary and an outdated catalog-order test expectation; both were corrected before the final build.
- Final Render verification: **1,046 tests passed, 0 failed**; TypeScript compilation PASS; Vite production build PASS (`✓ built in 1.49s`). Deployment `dep-dcadlcoae00c73du3su0` LIVE for gameplay commit `7d644b1661e237400f87f909aa990ef05220941c`.
- Manual browser playback, camera movement, speech/subtitle synchronization, skip behavior, debrief sequencing and save/reload QA remain NOT RUN.


## 2026-12-06 — Part 11 hostile animation input hardening
- Continued from the existing articulated hostile animation system on main; retained the existing locomotion, vent crawl, neck follow-through, foot placement, attack windup, impact and recovery behavior.
- Fixed a malformed-timer edge case in `enemyPose`: NaN or infinite attack windup time previously propagated through the windup progress calculation and could produce non-finite joint values.
- Invalid windup values now safely restart at the beginning of the attack telegraph. Finite values are clamped to the valid attack duration, so negative or oversized timers cannot create out-of-range animation progress.
- Added three regression tests for invalid timer values, interval clamping and finite pose blending.
- Render deployment `dep-dcadot3tqb8s73fvhokg` is LIVE for source commit `5c45909e964d42d09d8d35021038babb60f5035f`. The production build ran `npm test && tsc -b && vite build`: **1,049 tests passed, 0 failed**; TypeScript passed; Vite production build passed (`✓ built in 1.57s`). Browser visual inspection and encounter balance remain NOT RUN.


## 2026-12-06 — Part 12 story waypoint guidance hardening
- Fixed the fixed-waypoint branch in `resolveStoryGuidance` to measure distance from `safePosition`, matching the already-sanitized coordinates used by the directional cue.
- Before the fix, non-finite player coordinates could make the guidance distance NaN for diagnostics, evidence, fuse, auxiliary, coolant, life-support and relay objectives. This could leak an invalid value into the mission guidance display.
- Added regression coverage for all seven fixed mission stages and verified that malformed coordinates use the same safe fallback as the origin.
- Render deployment `dep-dcadq6c9v7es73fn4fag` is LIVE for gameplay commit `f87b61c5a6f354d2505c99e5d0f6126bf18b088c`: 1,051/1,051 tests PASS, TypeScript PASS and Vite production build PASS (`2.40s`). Browser-level objective HUD walkthrough remains NOT RUN.


## 2026-12-06 — Part 13 campaign progression integrity
- Hardened `missionStage` so every mandatory objective gate accepts only explicit boolean `true`. Truthy strings and objects can no longer skip diagnostics, maintenance evidence, fuse, auxiliary power, coolant, life support or relay.
- Missing/null mission facts and malformed nested fault/engineering state now safely hold the player at the earliest incomplete stage.
- Normalized required recording count before recovered count, preventing malformed/oversized save values from producing progress above the required total.
- Added five focused regression tests. The first Render run correctly caught an error in the new malformed-state test fixture itself; corrected the fixture and reran the complete production gate.
- Final Render deployment `dep-dcadrl68bjmc7396bleg` LIVE for commit `85ebf417a63f55a84d749a8d708f712ffdc9ac6f`: **1,056/1,056 tests PASS, 0 failed**, TypeScript PASS, Vite production build PASS (`1.60s`).
- Browser walkthrough and end-to-end save/reload campaign acceptance remain NOT RUN.

## 2026-12-06 — Part 14 contextual crew-scene dialogue
- Audited the actual mission-event/crew-scene integration. Found that repair-order variants were selected and persisted, but the main game always spoke the catalog's default lines; alternate repair order therefore had no narrative consequence.
- Added variant-specific dialogue for coolant-first repair, relay-before-life-support, and life-support-before-relay. Existing event order, scene unlock conditions, persistence and one-time delivery behavior are retained.
- Added three focused regression tests for the contextual dialogue branches.
- Render deployment `dep-dcadt567bikc739om5dg` LIVE for gameplay commit `e47e4fdeda59345cda3fc0f76f8c045e54202608`: **1,059 tests passed, 0 failed**; TypeScript PASS; Vite production build PASS (`✓ built in 1.79s`).
- Browser voice playback, subtitle timing and end-to-end campaign acceptance remain NOT RUN.

## 2026-12-06 — Part 15 reliable crew-scene delivery
- Fixed a persistence edge case where scenes were marked played before AudioManager confirmed that speech playback could start. Disabled audio or missing browser SpeechSynthesis could permanently skip crew scenes.
- Added `requeueUndeliveredCrewScenes`, which restores the previous delivered-scene set while retaining the newly recorded mission event history. Integrated the result of `audio.speakLines` into crew-message, fuse-repair and crew-echo task delivery paths.
- Added two regression tests for requeueing, event-history retention and preservation of earlier delivered scenes.
- The first production run caught a missing test import; corrected it in a follow-up commit. Final Render deployment `dep-dcadui4s728c738srl8g` is LIVE for test-fix commit `6ee9f745b1a9c59e2966cfdd55572bad195226cb` (gameplay implementation `ca5374e131f2f6c8214477cd40d9d4ac7cb49d59`): **1,061 tests PASS, 0 failed**, TypeScript PASS, Vite production build PASS (`✓ built in 2.42s`).
- Manual browser testing for disabled audio, unsupported speech synthesis, subtitle presentation and save/reload remains NOT RUN.

## 2026-12-06 — Part 16 actual speech completion tracking
- Corrected the Part 15 delivery test: `speakLines()` returning true only confirmed that the browser queue accepted speech, not that the utterance actually completed.
- AudioManager now exposes a completion callback for the full speech queue. It succeeds only after every utterance ends and fails on speech errors, watchdog timeout or explicit interruption/cancellation.
- Crew scenes are rolled back to the previously played set when speech delivery fails, retaining all mission-event history. Immediate unsupported/disabled-browser failure continues to requeue immediately.
- Added three tests for completion, utterance failure and explicit stop. The first test run caught a flaky asynchronous multi-utterance test; simplified it to deterministic single-utterance timing and reran successfully.
- Final Render deployment `dep-dcadvqa9lscs73agvo2g` is LIVE for commit `79945b5f690c0a3c93831600d9d0d054cd6268d4`: **1,064 tests PASS, 0 failed**, TypeScript PASS, Vite production build PASS (`✓ built in 1.49s`).
- Existing Vite advisory remains: Three.js vendor chunk is approximately 506.50 kB minified (500 kB warning threshold). Build succeeded; this part does not claim to solve bundle size or rendering performance.
- Actual browser voice behavior, player interruption and save/reload acceptance remain NOT RUN.

## 2026-12-06 — Part 17 campaign cinematic persistence
- Fixed premature one-time cinematic history persistence. Starting a cutscene no longer records it as seen; natural completion and deliberate skip do, while an interrupted playback remains eligible for replay.
- Added regression tests for interrupted playback, successful completion and idempotent skip completion.
- Initial implementation build caught a TypeScript listener signature mismatch; corrected by wrapping the finish call in the click handler. Final gameplay commit `888f44c6ae83006cd0c82e8b3cddd41ba56d036a` deployed LIVE as `dep-dcae16bbc2fs73ee0m70`.
- Final production checks: **1,066 tests passed, 0 failed**, TypeScript PASS, Vite build PASS (`1.84s`).
- Browser reload/skip acceptance not yet performed.

## 2026-12-06 — Part 18 resume pending story cinematics
- Fixed the reload half of Part 17's interrupted-cinematic behavior. An unseen cinematic whose one-time event trigger already happened could remain unseen but never be triggered again after loading a save.
- Added deterministic pending-cinematic selection on Continue, based on restored story facts, with chronological priority across the six campaign cinematics. Active cutscenes cannot be replaced by another trigger.
- Added four tests for replay, order, eligibility and save/history validation.
- Gameplay commit `bf502d93f3a693b227f32ec9fe5c4ebd03b84dd7` deployed LIVE as `dep-dcae27oae00c73duduu0`: **1,070 tests PASS, 0 failed**, TypeScript PASS, Vite build PASS (`1.51s`).
- Existing Three.js chunk warning remains; manual browser reload/replay test not run.


## 2026-12-06 — Part 19 chapter-five post-game guidance
- Audited the final campaign handoff and found the active HUD stopped after crew transmissions, leaving the debrief-unlocked observation-array and post-incident archive outside the objective/destination flow.
- Extended the existing story guidance to direct the player to restore the array, preserve the four fragments in authored narrative order, and recognize completion. The new destination sequence uses the existing WorldBuilder interactables and saved PostgameState/GalleryPowerState.
- Added regression coverage for unlock gating, array-console routing, archive ordering and completion. The first build exposed a syntax error in the new HUD objective expression; it was corrected in a follow-up commit before the final production gate. Final gameplay commit `e341f795dfac7d34af89c3272034d2622c742838` is LIVE as `dep-dcae485hsj3c738bogqg`: **1,074 tests passed, 0 failed**, TypeScript PASS and Vite build PASS (`1.64s`). The Three.js 506.50 kB chunk advisory remains. Manual browser route validation is still outstanding.


## 2026-12-06 — Part 20 final investigation handoff
- Audited the live Chapter Five flow and found that the HUD continued to display a generic completed-transmissions objective while the player still needed to review all 11 chronology entries and progress through the four-step debrief.
- Extended the existing story guidance state with live evidence-completion, chronology-completion and debrief-step facts. The HUD now names the exact review step and gives instructions before the observation archive unlocks.
- Added regression coverage for evidence gating, chronology routing, and all four debrief steps. The first Render run found two pre-existing no-state guidance tests whose expected legacy archive destination had not been updated; the implementation now preserves that fallback for callers that do not supply final-review state, while the main game supplies full live state. Two follow-up runs exposed the same underlying legacy API expectation: when callers omit final-review state, the previous archive destination must remain. The review-stage branch is now fully scoped inside the supplied-state check. Final gameplay commit `d3dea67c1a685bce97c2d096be93046e55192ed4` is LIVE as `dep-dcae670ae00c73dugn40`: **1,079/1,079 tests passed, 0 failed**, TypeScript project check PASS, Vite production build PASS (`1.59s`). The existing Three.js chunk-size advisory remains. Browser walkthrough/manual saved-session validation is still outstanding.


## 2026-12-06 — Part 21 cinematic continuation
- Campaign audit found that pending cinematic resolution ran at session start only. A story trigger reached during another active cinematic could be ignored by the active-playback guard and remain unseen until the player restarted the game.
- Added a post-completion resolver pass so eligible unseen story cinematics continue in authored order after a cinematic naturally finishes or is deliberately skipped. Reuses the existing progression facts and history; no duplicate cinematic state is introduced.
- Added regression coverage for the complete six-cutscene sequence and later story-gate behavior. Final gameplay commit `0069bd5cff368136297ade3257631b22ee1b6592` is LIVE as `dep-dcae7hbtqb8s73fvu2sg`: **1,081/1,081 tests passed, 0 failed**, TypeScript project check PASS and Vite production build PASS (`1.72s`). Existing Three.js bundle-size advisory remains. Manual browser cinematic playback, overlapping trigger, reload and skip acceptance remain NOT RUN.


## 2026-12-06 — Part 22 cinematic integration correction
- Part 21's pure pending-cinematic resolver and sequence tests passed, but the main runtime wiring was not covered: the helper body had become a self-call, creating infinite recursion after cinematic completion/skip. The saved-session branch also retained a duplicate inline resolver.
- Replaced the recursive helper with the actual resolver call using live restored story facts, and routed Continue through the same helper to keep both entry paths consistent.
- Added a source-level integration regression test for resolver delegation, returned cinematic startup, absence of self-recursion and saved-session helper reuse. Production gate pending.


## 2026-12-06 — Part 22 mission/objective integration and cinematic correction
- Re-audited the main-branch runtime. Found the Part 21 pending-cinematic helper had remained a recursive self-call due to a broad source replacement; corrected it to call resolvePendingCutscene with current saved campaign facts and routed saved-session Continue through the shared helper.
- Added integration coverage to ensure the helper resolves and starts the next eligible beat, does not recurse, runs after natural completion/skip and is reused on Continue.
- Compared StoryCampaignSystem fixed waypoint coordinates and the four recording guidance points with WorldBuilder authored interaction locations. Added regression coverage for the communications terminal, sealed maintenance case, fuse rack, engineering power panel, coolant bypass and all four recorders.
- Found a progression loophole: the mission stage required the sealed maintenance case before engineering, but fuse/coolant repairs and circuit activation only checked diagnostics/fault dependencies. The player could reach Engineering and restore systems before recovering mandatory evidence.
- Added explicit evidenceRecovered requirements to repairFault and activateCircuit, wired both to persisted logFound state, and blocked engineering-panel access until the maintenance case is recovered. Existing diagnostic and dependency gates remain intact.
- Expanded engineering tests for evidence prerequisites and source-level runtime wiring. Intermediate production runs exposed test fixture and source matcher mistakes; corrected them before final verification.
- Final commit `0400161e9ca6d4ac41f7de5520784d5f2ae8ed52`: **1,088/1,088 tests passed, 0 failed**; TypeScript project check PASS; Vite production build PASS (`2.05s`). Render deployment `dep-dcaed0u8bjmc7396r110` LIVE. Existing Three.js 506.50 kB advisory remains.
- Manual browser playthrough, cinematic audio/skip/reload, engineering puzzle sequence, and desktop/touch/controller acceptance remain NOT RUN.


## 2026-12-07 — Part 23 save-backup import/export integrity
- Re-inspected current main branch and the existing `SaveBackupSystem` implementation, UI import/export handlers, and backup tests.
- Found export enumerated `localStorage` without guarding storage access; privacy/security settings can throw and abort the click handler.
- Found import's snapshot/remove/write/rollback transaction was duplicated inside the main UI event handler, leaving the critical recovery behavior without direct unit coverage.
- Added `collectSaveEntries` to read only game-namespaced keys and return a safe failure result when storage reads are blocked.
- Added `replaceSaveEntries` to validate the bundle, snapshot existing Jupiter entries, replace only those entries, preserve unrelated storage, and attempt restoration of the snapshot on any removal/write failure.
- Rewired export/import UI to the shared tested helpers. Failed imports do not reload the page; successful imports reload only after replacement completes.
- Added simulated Storage tests for blocked reads, quota/write failures, removal failures, unrelated keys, invalid input and rollback. Added source integration tests verifying the actual UI invokes the helpers.
- Gameplay commit `7721f533269b78af30f9bad0deede3679105b25a`: **1,096/1,096 tests passed, 0 failed**; TypeScript PASS; Vite PASS (`1.57s`). Render deployment `dep-dcbbn84ipgvc73bd5oh0` LIVE.
- Browser file-picker/download, cross-profile import, Safari/iPad and real quota-exhaustion acceptance remain NOT RUN. Rollback is best-effort when browser storage continues rejecting writes.


## 2026-12-07 — Part 24 safe player checkpoint persistence
- Re-audited the actual main branch's version-15 Save type, five-second autosave loop, PlayerController and Continue path. The autosave persisted campaign flags and systems but omitted player x/z and facing yaw, so reloads restarted at the default constructor spawn.
- Added `SaveCheckpointSystem` to validate finite coordinates within the playable hull and normalize heading. Save schema advances to version 16; older saves without checkpoint data remain supported and safely use the original spawn.
- Added PlayerController safe-checkpoint validation and restoration. It checks current active collision geometry and hull limits before applying position, yaw, camera transform and zero velocity; rejected checkpoints leave the player unchanged.
- Wired autosave to preserve the last safe standing checkpoint. Hiding and vent traversal do not overwrite it. Load restores saved open-door collider state before testing the checkpoint so valid positions near open doors are not rejected by stale closed-door collision.
- Added unit and integration coverage for valid/invalid checkpoint values, legacy fallback, yaw normalization, camera restore, collision/hull rejection, velocity reset and main save/load wiring.
- Gameplay commit `e2c161127990d76baa7a11c4eab9fa5b4fbf6694`: **1,104/1,104 tests passed, 0 failed**; TypeScript PASS; Vite PASS (`1.55s`). Render deployment `dep-dcbcd6gae00c73f1qdgg` LIVE.
- Existing Three.js 506.50 kB chunk-size advisory remains. Browser reload at real room positions, hide/vent checkpoint behavior, Safari/iPad and controller acceptance remain NOT RUN.


## 2026-12-07 — Part 25 fresh-browser save recovery
- Audited the live save backup flow and found `replaceSaveEntries` treated an empty Jupiter localStorage namespace as an error because `collectSaveEntries` returns `null` for both empty and unreadable storage.
- Added `readSaveSnapshot`, which returns an explicit success/failure result and permits a successfully read empty namespace. Kept `collectSaveEntries` semantics unchanged for the export UI.
- Updated `replaceSaveEntries` to use the snapshot result, allowing a validated save bundle to be restored into a clean browser while continuing to preserve unrelated keys and best-effort rollback behavior.
- Added fresh-browser import, partial-write quota rollback, read-denial no-mutation and snapshot-contract tests. A first production build caught a stale source assertion that expected the old collector call; updated it to the new snapshot contract.
- Final production gate: **1,108/1,108 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`2.33s`). Gameplay implementation commit `f81678d210d64c39bbb0c6966be4d4536b77b7e3`; final verified main commit `ef6b63b4ec9e07ffc045d60686f3e5c5ba42e29a`; Render deployment `dep-dcbcigs0916s73en9g20` LIVE.
- Manual fresh-profile file import, export/download, Safari/iPad and browser storage quota acceptance remain NOT RUN.


## 2026-12-07 — Part 26 campaign save-envelope validation
- The main campaign save loader previously parsed the JSON and immediately applied it without checking the serialized version or collection/container shapes. This could accept a future save format or malformed values and partially apply the contents.
- Added `src/game/SaveValidationSystem.ts`. It accepts version 15 (legacy) and 16 (current), rejects unknown/future versions, requires a boolean `started` flag, validates optional boolean flags, verifies state containers are object-shaped, and verifies dialogue/cutscene/recording/open-door collections are arrays of strings.
- Integrated the validator before any saved campaign fields are applied. Invalid data now leaves initialized defaults intact and reports an incompatible/damaged save. Existing subsystem restore functions remain responsible for bounded numeric sanitization and checkpoint collision validation.
- Added 12 targeted tests for valid current saves, version-15 compatibility, unsupported versions, malformed root/flags/containers/arrays, input immutability and loader wiring.
- Final production gate: **1,120/1,120 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`1.70s`). Gameplay commit `6d9d5b568aa10ab58adecc5293cacdb16480f7eb`; Render deployment `dep-dcbcku4ipgvc73berf1g` LIVE. Three.js chunk-size advisory remains non-fatal.
- Manual browser tests with deliberately corrupted localStorage, real version-15 save migration and cross-browser recovery remain NOT RUN.


## 2026-12-07 — Part 27 post-game archive dependency reconciliation
- Audit found the startup loader restored `jupiter2011-postgame-v1` before restoring `jupiter2011-gallery-power-v1`. The `signal-echo` fragment requires a powered observation array during live collection, but the restore path did not enforce that same prerequisite.
- Updated startup order: restore gallery power first, then reconcile post-game fragments using the verified gallery completion flag.
- Updated `restorePostgame(value, debriefComplete, galleryPowerComplete)` to reject malformed array roots, gate archive unlock on a sealed debrief, and discard `signal-echo` unless gallery power is complete. Unknown and duplicate IDs remain normalized to the catalog.
- Added six regression tests, including a source integration assertion for restore ordering.
- Final production gate: **1,126/1,126 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`1.97s`). Gameplay commit `65ebe787663f71548635bb1362c057463fbb2e30`; Render deployment `dep-dcbcmfe7bikc73atgo10` LIVE. Manual browser backup/import acceptance remains NOT RUN.


## 2026-12-07 — Part 28 crew relationship save reconciliation
- The relationship save restore path accepted known `seenBeats` regardless of whether the saved pair-specific shared signals had earned the milestone. A corrupted save could report a trusted relationship with only one qualifying signal, or a signal from another pair.
- Updated `restoreCrewRelationships` to sanitize signals first, calculate each saved beat's own pair signal score, and retain recognized milestones only with at least one distinct valid signal and trusted milestones only with at least two.
- The live resolver already used these thresholds; restoration now matches it. Valid earned history is preserved, while unearned saved beats are removed so they can be earned normally rather than falsely recorded as delivered.
- Added five regression tests for recognized/trusted thresholds, pair isolation, unknown/duplicate signals and resolver behavior after sanitization. Updated the progress test to model a legitimately earned full state.
- Production deployment `dep-dcbco04ipgvc73bf1eb0` LIVE for commit `0f4978e149de9b7671f1bda99cb4dafc363fe360`. Production test command, TypeScript and Vite passed; Vite build completed in 2.08s. Existing Three.js chunk-size advisory remains non-fatal.
- Initial CI caught a stale test assumption and failed; the test was corrected and the subsequent full production build passed. Manual browser backup import/reload and dialogue replay acceptance remain NOT RUN.


## 2026-12-07 — Part 29 debrief progression save integrity
- Re-verified the latest Part 28 repository state and the Render static-site service configuration before changes.
- Audited DebriefSystem.ts and its integration with post-game archive unlocks. Found that restore trusted the saved active step independently of the ordered visited milestones.
- Reworked restoreDebrief to reject malformed roots, sanitize known milestones, retain only a contiguous ordered prefix, derive the next step from that prefix, and derive completion from all four completed steps.
- Added five regression tests covering skipped chronology, closing without prerequisites, completed-state round trip, malformed array roots, and stale completion flags.
- The first integrated test run caught one stale assertion that expected the old step instead of the next unvisited step. Corrected the assertion and reran the complete production gate.
- Final result: 1,136/1,136 tests passed, 0 failed; TypeScript passed; Vite production build passed in 1.98s. Existing Three.js chunk-size advisory remains non-fatal.
- Render deployment dep-dcbcqp463mjs73b0tftg is LIVE for commit 9c963858f9906a28af4f5cc9ac00af903fe76f78.
- Manual browser save/reload and debrief UI acceptance remain NOT RUN.


## Part 30 — Full Chapter 5 campaign completion gate (implemented and production-verified)
- The campaign previously marked the mission complete immediately after all four crew transmissions were recovered, even though the evidence board, 11-entry chronology, four-step debrief, observation-array restoration and four post-game fragments were still outstanding.
- Added an explicit final-review facts contract to mission progression. The player now remains in the Chapter 5 investigation stage until primary evidence, chronology, sealed debrief, gallery power and all required archive fragments are complete.
- Chapter 5 now explicitly maps both `investigation` and `complete` stages. Dynamic archive guidance remains active during final review; the completion state is reserved for the fully preserved post-game archive.
- Both runtime mission/HUD resolvers now pass the same final-review state, preventing inconsistent objective text and premature completion reporting.
- Added eight regression checks across mission progression, chapter mapping, story guidance and runtime wiring. The complete suite passed: 1,143/1,143 tests, 0 failed. TypeScript passed; Vite production build passed in 2.23s.
- Two intermediate automatic builds failed during incremental commits: one ran before the new StoryStageId was present, and another ran before the campaign-stage expectation was updated. The final complete branch build passed; these were corrected integration-order issues, not left unresolved.
- Render deployment dep-dcbcsv15gl4c73c1jgvg is LIVE for gameplay commit 29a47d75220a71a8e428f78ec2bcffa829c495c6.
- Manual full-campaign browser playthrough, cinematic sequencing, save/reload across all final-review stages, controller and touch acceptance remain NOT RUN.


## Part 31 — Dedicated final archive ending cinematic and narrative acceptance
- Added a seventh, 10-second final archive-ending cinematic with four timed dialogue cues. It presents the selected Case D. Baker escape-pod ending as this game's single adaptation outcome, preserves disputed crew statuses and leaves the return-pulse origin unresolved.
- The new cinematic is gated on all four post-game archive fragments being preserved. The fourth-fragment interaction requests the shared pending-cinematic resolver, so any earlier eligible unseen story scenes still play in authored order before the final ending.
- Expanded cinematic history coverage to verify the final scene remains locked before archive completion, plays once after completion and appears as the seventh/last beat in the ordered cinematic chain.
- Added full narrative acceptance checks for five chapters, 11 unique source-qualified chronology entries, all seven cinematic beats and the requirement to review every chronology entry before reconstruction is complete.
- Automated production suite: **1,148/1,148 passed, 0 failed**. TypeScript PASS. Vite production build PASS (1.71s). Existing Three.js >500 kB chunk advisory remains non-fatal.
- Two intermediate automatic builds failed on stale/incorrect acceptance assertions during incremental commits; both assertions were corrected. The final complete build passed.
- Render deployment dep-dcbd0kk9v7es738sgd80 is LIVE for 2f1dfc14f0fba93c98039c9c4f96144fef040365.
- Manual full-campaign playthrough, ending playback/audio in browser, save/reload at each stage, iPad and controller acceptance remain NOT RUN.


## Part 32 — Early-campaign contextual crew storytelling
- Added distinct original character dialogue when the sealed maintenance packet is recovered and when the first crew transmission is collected.
- Added two persistent paired crew scenes: Case/Darren preserve the original maintenance readings separately from repair notes; Forrest/Mateo compare the first transmission against navigation evidence without treating a missing reply as proof of lost contact.
- Both scenes are driven by real in-world recovery events, use the existing crew voice/subtitle delivery path, and wait until both required crew echoes have actually been encountered. If the player reaches the story event first, the event remains saved and the scene can play when the second echo is later discovered.
- Added queued one-time crew task responses and relationship signals for both early story events. Existing repair-order variants and previous save data remain compatible through the current validated event/scene restoration filters.
- Added automated tests for dialogue IDs, pending responses, encounter-gated scenes, one-time delivery, relationship progression and runtime wiring.
- Production verification: **1,154/1,154 tests passed, 0 failed**; TypeScript PASS; Vite production build PASS (1.66s). The existing Three.js >500 kB advisory remains non-fatal.
- Render deployment dep-dcbd2a8ic9ks7383lhhg is LIVE for deployment commit db792d9d3c7778de9373c13d2ac347c71436b2fa; gameplay change commit 8daf9d35985e0b288c47afb193148137eb3c5c6d is included.
- Manual browser playback, real browser speech/subtitle synchronization, save/reload across both new scene gates, full campaign, controller and touch acceptance remain NOT RUN.


## Part 33 — Chapter 1 and Chapter 2 playable narrative expansion
- Chapter 1: the first communications-terminal interaction now records a dedicated `diagnostics-read` event. A new Case/Nicholas CAPCOM scene is queued until both crew echoes have been encountered, while Case's one-time task response preserves the initial diagnostic snapshot and Nicholas's ground-side receipt as separate evidence.
- Chapter 2: life-support restoration now supports an additional Darren/Mateo engineering handoff alongside the existing Mateo/Case scene. It focuses on pressure-cycle validation and comparison with the medical sample timestamps; it does not equate a stable repair with an explanation of the original incident.
- Added distinct Case/Nicholas and Darren/Mateo relationship arcs. Events, responses, scene playback and relationship milestones use the existing validated save-persistent systems and are delivered once through the established crew voice/subtitle path.
- Added automated coverage for terminal event wiring, queued CAPCOM scene delivery, the additional engineering scene, task response persistence and both relationship arcs.
- One intermediate Render build failed on an overly narrow test text expectation; the assertion was corrected to match the authored diagnostic wording. Final production verification: **1,159/1,159 tests passed, 0 failed**; TypeScript PASS; Vite production build PASS (2.23s). The existing Three.js >500 kB advisory remains non-fatal.
- Gameplay source commit `26ed3c9c8f7a5d7838dc53951b9a2c07d32b98c8` is included in LIVE Render deployment `dep-dcbd4roae00c73f3432g` for deployed branch commit `b1d32abad32826937c3cd0a4459ee88a5b1a326d`.
- Manual browser playback, voice/subtitle timing, scene ordering after reload, full Chapter 1/2 playthrough, controller and touch acceptance remain NOT RUN.


## Part 34 — Environmental exploration and evidence cross-referencing
- Added six evidence-pair cross-references. Each analysis becomes available only after the player has physically recovered both original records, and the player must explicitly review it in the Vessel Survey journal. Reviewed comparisons persist separately from the original forensic collection.
- Added cautious analyst prompts and conclusions for habitation/storage, navigation/security clocks, medical/engineering, signal/airlock, armory/cargo and escape/auxiliary-power records. The comparisons preserve source limitations and do not invent a culprit, cause, extra escape outcome or alternate ending.
- Fixed an existing exploration-mapping defect: the six lower-deck rooms were present in the 15-zone survey catalog, but runtime zone selection mapped them to the generic command deck. Added a centralized room-name resolver so Armory, Cargo Bay, Security, Airlock, Escape Pod Bay and Auxiliary Power now each record their own survey discovery. Maintenance vents and corridor fallbacks retain their prior behavior.
- Updated the survey panel instructions and corrected its initial zone count from 9 to 15. Added unit and integration tests for cross-reference unlock/review/persistence safety and all six lower-deck room mappings.
- Two intermediate Render builds exposed a mismatched uncertainty assertion and a TypeScript narrowing issue; both were corrected. Final production verification: **1,171/1,171 tests passed, 0 failed**; TypeScript PASS; Vite production build PASS (2.39s). The existing Three.js >500 kB advisory remains non-fatal.
- Verified gameplay source commit `1a0c36001932c06ecd1ec5f669fee9bfca04359f` in LIVE Render deployment `dep-dcbd7fu8bjmc73ac05t0`. Manual browser exploration, cross-reference UI review, save/reload and controller/touch acceptance remain NOT RUN.


## Part 35 — Interactive lower-deck environmental inspections
- Added six physical, interactable environmental inspection stations in Armory, Cargo Bay, Security, Airlock, Escape Pod Bay and Auxiliary Power. These are separate from the forensic pickup stations, so each lower-deck compartment now has a room observation as well as its forensic record.
- Added six original room-specific inspection notes: rack seal audit, cargo restraint rail, security console buffer, inner airlock seal, escape-pod checklist fragment and auxiliary distribution bus. Notes describe what the player can observe and explicitly preserve the limits of what that observation proves.
- Added a dedicated room-inspection state system with duplicate prevention, safe save restoration, invalid-ID filtering and completion tracking. Inspection results persist in their own local save key and appear in the Vessel Survey journal under a separate six-entry section.
- Interaction is wired through the existing proximity/raycast target system, uses the established audio feedback, and returns the player to the updated survey journal. Existing forensic pickups, evidence cross-references, crew memory and campaign progress are not overwritten.
- Production verification: **1,179/1,179 tests passed, 0 failed**; TypeScript compilation passed; Vite production build passed (`✓ built in 1.69s`). The existing Three.js >500 kB chunk advisory remains non-fatal.
- Verified source commit `5c0d31482649c094f2aa22700571d8a428cb170c` in LIVE Render deployment `dep-dcbd98ivrdfs73eev1fg`.
- Manual browser interaction, physical station reachability, journal save/reload, controller/touch and visual-layout acceptance remain NOT RUN.


## Part 36 — Optional lower-deck survey wayfinding
- Connected the six room inspections added in Part 35 to a distinct optional field-survey objective in the in-game mission HUD. The primary campaign objective, chapter, destination and instructions remain unchanged; the survey appears as a secondary task only after auxiliary distribution is online and the player enters the aft/lower service deck.
- Added a nearest-uninspected-station resolver using the actual six inspection hitbox coordinates. It provides room name, inspection title, relative direction and distance, advances to the next nearest remaining station after each discovery, and reports a completed survey when all six are inspected.
- Added an explicit arrival cue when the player is already at the target, preventing a misleading behind/ahead direction at zero distance. Malformed coordinates/headings are sanitized; saved inspection state remains the single source of completion truth.
- Added a compact HUD readout styled separately from the mandatory campaign objective. This keeps the main narrative route intact while giving the player a clear optional destination during lower-deck exploration.
- Production verification: **1,186/1,186 tests passed, 0 failed**; TypeScript compilation passed; Vite production build passed (`✓ built in 1.52s`). The existing Three.js >500 kB chunk advisory remains non-fatal.
- Gameplay source commit: `6a1ce220092c1b1262dcbcb6d707dfe82ecbd428`; latest test/integration commit: `038c65a5b3bf705999edeb019773e7053807176b`. Verified in LIVE Render deployment `dep-dcbdccviu5ks738agl00`.
- Manual browser acceptance of the six route cues, interaction reachability, save/reload, visual layout and controller/touch remains NOT RUN.


## Part 37 — True vertical lower deck and functional elevator
- Re-audited the latest main branch rather than restarting the existing work. Confirmed the aft rooms were being reparented under a lower-deck root at Y = -8, with lower-deck collision boxes translated by the same offset.
- Verified the elevator state machine supports upper/lower landings, bounded smooth travel, closed landing gates while moving, player transport when inside the cabin, and empty-cabin calls from either landing.
- Added an auxiliary-power interlock to all three elevator controls: the upper landing call panel, lower landing call panel and cabin selector. The runtime rejects operation until engineering.auxiliary is restored.
- Generalized createInteractionHitbox to accept any Three.js Object3D parent. This fixes the cabin and lower landing controls being children of moving/chunked groups and ensures their hitboxes follow their owning objects.
- Added a low-level synthesized elevator motor loop, started and stopped with travel, and a point light attached to the cabin so the light moves through the shaft with the lift.
- Expanded the save envelope to version 18. It now records the player's safe checkpoint deck and the elevator's current landing independently. Empty-cabin arrival triggers a save; versions 15–17 remain accepted and derive an initial elevator landing from the saved player deck when the new field is absent.
- Verified the existing deck-aware chunk visibility and recent hostile AI/audio/animation deck separation work. Lower-deck rooms remain hidden from the upper deck even at identical X/Z coordinates.
- During integration, caught and corrected three issues before final verification: a stale save test assertion, a Scene-only hitbox helper signature that rejected Group parents at TypeScript compile time, and a malformed test string introduced during the save-version assertion update. These are resolved in the final passing branch state.
- Final production verification: **1,214/1,214 tests passed, 0 failed**; TypeScript project build (tsc -b) passed; Vite production build passed in 2.06s. The existing Three.js >500 kB chunk-size advisory remains non-fatal.
- Latest verified Render deployment: dep-dcbdkss9v7es738tnfn0 LIVE for 6f6cff7f7a6bd7b63f5791e9d44d1a7618d0a327.
- Manual browser acceptance remains NOT RUN: physical elevator traversal in both directions, empty-cabin calling, auxiliary-power denial/release, shaft collision, different player/elevator deck save restore, audio/light presentation, controller/touch and responsive visual layout.


## Part 38 — Elevator cabin/deck surface alignment
1. Rechecked the actual `main` branch, current Part 37 handoff, package scripts, source implementation and Render service/deployment configuration.
2. Audited `DeckElevatorSystem.ts`, `WorldBuilder.ts`, `PlayerController.ts`, elevator integration tests and all runtime cabin positioning paths in `main.ts`.
3. Compared the cabin floor geometry with the player platform elevation, lower-deck transform and shaft/landing arrangement.
4. Identified a mismatch: the cabin floor was still based at Y=-1.65 while the player and deck system use upper Y=0 and lower Y=-8.
5. Added `ELEVATOR_CABIN_BASE_Y=-0.14` as the single source of truth; the cabin floor box's top face is now at the deck surface.
6. Updated the constructed cabin and every runtime placement path (travel interpolation, initial setup, fresh reset and save restore) to use the shared constant.
7. Added a unit regression assertion proving the cabin floor top aligns at both Y=0 and Y=-8.
8. Updated source-level integration assertions. The first full run found two stale assertions hard-coded to the former -1.65 value; corrected both without weakening the assertions.
9. Verified the final Render production gate: 1,215 tests passed, 0 failed; TypeScript project build passed; Vite production build passed in 2.02s. The Three.js chunk-size advisory remains non-fatal.
10. Updated handoff, status, roadmap, changelog and test documentation; verified the gameplay/test changes are on `main` and Render is LIVE. Manual browser acceptance remains pending.


## Part 39 — lower-deck campaign integration
1. Audited the current main branch, Chapter 4/5 campaign director, mission progression, story guidance, lower-deck room geometry, inspection stations and persisted inspection state.
2. Confirmed that all six aft-deck rooms and their inspection stations existed, but none was a mandatory campaign objective; the main campaign transitioned from four crew transmissions directly to final investigation.
3. Selected the existing Escape Pod Bay launch-checklist inspection as the required lower-deck record. Its authored note already states that the checklist documents preparation, is not a second launch record and does not change the single-survivor outcome.
4. Added strict podRecordRecovered mission fact and a pod-record stage after all four transmissions and before final review.
5. Added Chapter 4 guidance to the physical checklist station at X=-12.25, Z=-172.65, reached by the elevator and aft service corridor. The waypoint matches the existing world placement calculation.
6. Extended Chapter 4 / CREW RECORDS narrative, interactions, discoveries, transition and source-basis documentation. Kept the five-chapter structure and Chapter 5 / INCIDENT RECONSTRUCTION unchanged.
7. Connected both runtime mission resolvers to the existing jupiter2011-room-inspections-v1 state. Existing players who have already inspected the checklist satisfy the new gate; no save schema migration or deletion of progress is needed.
8. Updated the inspection interaction to refresh the mission objective and waypoint HUD immediately after the checklist is preserved.
9. Added regression coverage for mandatory stage ordering, strict boolean gating, final-review transition, physical waypoint coordinates, inspection-station mapping and chapter-stage coverage.
10. The first partial auto-deploys exposed stale assertions in the test suite; updated the campaign and progression expectations. The final complete production run passed **1,219/1,219 tests, 0 failed**; TypeScript project build passed; Vite production build passed in 1.63s. No tests were skipped or removed. The existing Three.js chunk-size advisory remains non-fatal.
11. Verified Render deployment dep-dcbdrtfja79c73ap09c0 is LIVE for commit 9091ac23210115727b50df8e64b5fbfec4d93e4c.
12. Manual browser acceptance remains pending: physical elevator boarding/travel, lower-deck corridor and room access, checklist interaction and HUD transition, save/reload, controller/touch and responsive layout.


## Part 40 — cinematic and mission-transition synchronization
1. Audited the cinematic catalog/history, pending-cutscene resolver, campaign director, recording interaction, inspection interaction and UI close handlers.
2. Found two paths that could violate the new Chapter 4 order: the resolver treated all transmissions as sufficient, and the final transmission interaction directly called the archive cinematic without consulting the resolver.
3. Added the existing Escape Pod Bay checklist state as a second eligibility fact. Archive reconstruction now requires all four transmissions AND the mandatory checklist inspection.
4. Removed the direct cutscene start from the final-transmission interaction. The resolver remains the single source of cutscene eligibility.
5. Deferred cinematic handoff until the recording or environmental-inspection journal closes, either through its close button or Escape. This prevents the cinematic overlay from appearing underneath an open journal.
6. Updated Chapter 4's story trigger and conclusion to describe the new order: final transmission, lower-deck checklist, archive-reconstruction cinematic, final review.
7. Preserved existing save compatibility and cutscene history; an already-inspected checklist remains credited and unseen eligible cinematics can resume on saved-session startup.
8. Added regression tests for both cutscene prerequisites, blocked early archive playback, journal dismissal handoff, no direct trigger bypass and campaign narrative ordering.
9. The first test runs exposed stale assumptions in two cinematic resolver tests; corrected the fixtures and reran the complete production gate. Final result: **1,221/1,221 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.76s. Existing Three.js >500 kB warning remains non-fatal.
10. Verified Render deployment `dep-dcbduhhikr3c738b0ojg` is LIVE for commit `16c9e8da99d415740aa99f951e3fea5a8b716f10`.
11. Manual browser acceptance remains pending for the full mission/cinematic sequence, close/escape behavior, skip, save/reload, prior checklist credit and controller/touch.

## Part 41 — dialogue-aware cinematic playback
1. Audited all seven cinematic cue timelines, cue text lengths, character voice rates, radio pre-roll/interline delays and the AudioManager speech watchdog.
2. Confirmed the runtime previously advanced the camera independently of voice playback. Fixed cue timestamps could start a new utterance before the previous line finished, causing AudioManager to cancel the previous utterance.
3. Added a pure playback-clock module with finite-value handling, frame-delta bounds, duration bounds and a speech-pending hold.
4. Added a per-cinematic speechPending flag. Each cue's AudioManager completion callback releases the hold only if its original cinematic is still the active instance.
5. Preserved the no-audio fallback: if speech synthesis is disabled or unavailable, the audio manager returns false and the cinematic timeline keeps moving.
6. Preserved skip and completion behavior. The active scene is cleared before stopping speech, so the cancellation callback cannot mutate the completed scene; normal completion still records history and resolves the next pending story beat.
7. Added unit tests for pause/resume, duration and delta clamps, NaN handling and monotonic time, plus source-level integration assertions for callback ownership and skip wiring.
8. The first full build caught a strict floating-point equality in a test (2.4499999999999997 versus 2.45); changed that assertion to a tight tolerance. No runtime workaround or test removal was used.
9. Final production gate on commit e51700acce7e6088131c4f48e7749112f8d26db1: **1,226/1,226 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.66s. Existing Three.js >500 kB warning remains non-fatal.
10. Verified Render deployment dep-dcbe19eq1p3s73ff8ia0 is LIVE.
11. Manual browser acceptance remains pending for real browser speech/camera synchronization, no-audio fallback, skip, subtitle display and device controls.

## Part 42 — cinematic character identity and presentation
1. Audited the current cinematic overlay and cue catalog. Dialogue already had a text caption, and spoken lines already had a separate general subtitle component, but the cinematic archive cue itself did not identify its speaker.
2. Added a typed canonical label resolver for the four speaker IDs present in the cinematic cue catalog: Case D. Baker, Forrest Waldron, Joseph J. Bartolozzi and Nicholas Stewart.
3. Wired the resolver into the cue-change branch so the speaker label, title and dialogue text change atomically as one authored cue is selected.
4. Added a neutral source-identification placeholder when a cinematic starts, avoiding a stale speaker name before the first cue.
5. Added a dedicated attribution element between title and dialogue text. Marked both speaker and dialogue elements as polite live regions, while leaving the user's existing general subtitle and sound-caption preferences intact.
6. Styled the attribution with the existing muted amber, compact monospace archive treatment and preserved the existing mobile cinematic layout rules.
7. Added four automated tests covering exact canonical names, all cue speaker IDs, runtime cue update wiring, accessible markup and styling.
8. Production verification on commit `27f23fc0de403b5da2d44db50205892f8edba645`: **1,230/1,230 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.92s. The existing Three.js chunk-size warning remains advisory.
9. Verified Render deployment `dep-dcbe2vd9pp7s73fveesg` is LIVE.
10. Manual browser acceptance remains pending for all seven scenes, voice identity match, subtitle settings, small-screen layout and assistive-technology announcements.

## Part 43 — canonical subtitle identity
1. Audited the existing dialogue subtitle and voice profile systems. The cinematic overlay showed canonical full names, but the regular spoken-dialogue caption reduced known crew speakers to internal IDs.
2. Connected the voice label resolver to the existing CrewSystem roster, avoiding duplicated identity strings and keeping the roster authoritative.
3. Updated subtitle rendering to use canonical names for known crew members while retaining the existing generic normalized fallback for non-roster identifiers.
4. Left the spoken text sanitizer, subtitle timing, voice delivery profiles, and subtitle preferences unchanged.
5. Added regression tests for all six canonical names and an automated check that voice labels remain synchronized with CrewSystem.
6. Production build and deployment verification pending.

## Part 44 — fail-closed debrief chronology progression
1. Audited `DebriefSystem.advanceDebrief`, its runtime call site and the debrief regression suite.
2. Found that the chronology-completion parameter defaulted to `true`. The current runtime passed the actual completion state, but the pure progression API remained permissive for any future caller that omitted the argument.
3. Changed the default to `false`, requiring callers to explicitly establish completion before leaving the chronology step.
4. Preserved the runtime's existing explicit guard and user-facing explanation.
5. Updated valid-path tests to pass explicit proof and added a regression for the omitted-argument case.
6. No persistence schema, mission content or canonical story outcome changed.
7. The first production test run exposed two older happy-path tests that still relied on the permissive default. Updated those tests to pass explicit chronology proof; the follow-up full gate passed **1,233/1,233 tests, 0 failed**. TypeScript passed and Vite production build completed in 1.58s.
8. Render deployment `dep-dcbe75fb9u1s73fndvhg` verified LIVE for commit `c329c49bfa217923507dc584547cd7ee909136b7`.


## Part 45 — evidence chronology context
1. Audited the canonical 11-entry mission timeline and four recovered crew recordings.
2. Confirmed that the four recorder timestamps (2011-08-28 22:14:06; 2011-08-29 00:31:52; 02:08:19; 03:42:11) precede the dossier's 2011-08-29 07:30 incident-recording entry.
3. Added a pure resolver that presents those records as temporally earlier anomaly reports without claiming they prove or explain the incident.
4. Added a timeline context panel preserving each record's own timestamp, title, speaker and location. Other chronology entries receive no unsupported links.
5. Added eight automated regression tests.
6. The first two automated deployment attempts exposed timestamp-parser syntax issues (initially over-escaped regex delimiters, then a parser ambiguity around the middle-dot separator). Replaced the parser with explicit separator normalization and strict date/time validation; no permissive parsing fallback was added.
7. Final production gate: **1,241/1,241 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.16s.
8. Render deployment `dep-dcbedi7n46os73eukj10` verified LIVE for commit `19521c052bb6acf6730ccec2a75c3b945230136b`. Manual browser acceptance remains pending.


## Part 46 — discovery-gated chronology context
1. Reviewed the Part 45 evidence-context resolver and its runtime call site.
2. Found that `renderTimeline()` passed the full static `recordings` catalog instead of the player's recovered set, revealing all four reports prematurely.
3. Changed the runtime to filter records through `foundRecordings.has(record.id)` before deriving the context panel.
4. Updated the resolver's description to reflect the number of recovered records actually supplied, including singular wording; empty discovery yields no context.
5. Added three regression tests for partial recovery, singular copy and empty discovery.
6. Production gate: **1,244/1,244 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.82s. The existing Three.js >500 kB chunk advisory remains non-fatal.
7. Render deployment `dep-dcbegg9ikr3c738bett0` verified LIVE for commit `ba17ea57265206e0d6a7533d31f7781e055f9161`. Manual browser acceptance remains pending.


## Part 47 — chronology spoiler gate
1. Audited the timeline renderer against the existing five-file investigation archive gate.
2. Found that chronology dates and descriptions rendered unconditionally even though review buttons were disabled before evidence completion.
3. Added `timelineEventsForArchive(archiveComplete)` as a pure visibility policy and wired the renderer to show a sealed message until the maintenance case and four crew recordings are recovered.
4. Kept the existing 11 timeline records, source labels, certainty classifications, reviewed IDs, temporal evidence context and progression gates unchanged.
5. Added three regression tests covering locked state, complete reveal and canonical list immutability.
6. Production gate for code commit `d65521b8411a6961669966d713ffaf802a5fc486`: **1,247/1,247 tests passed, 0 failed**; TypeScript passed; Vite production build completed in 2.01s. Three.js >500 kB advisory remains non-fatal.
7. Manual browser verification has not been performed; fresh-save, partial recovery, complete recovery, reload and responsive/keyboard acceptance remain open.


## Part 48 — crew memory / forensic evidence context
1. Audited `CrewMemorySystem`, `ForensicEvidenceSystem`, the existing six forensic cross-reference pairs and the memory/exploration UI. Personal memories and physical records were displayed separately even when they were authored for the same compartment.
2. Added `CrewMemoryForensicContextSystem`, which requires both IDs to be in their respective recovered sets and matches the compartment labels exactly. It does not create a new relationship from timestamp, author, or narrative similarity.
3. Mapped all 12 memory entries to one same-location physical record across Crew Quarters, Navigation, Medical Bay, Engineering, Storage and Signal Lab.
4. Added an accessible live-region panel inside the recovered-memory view. It displays only the matching already-recovered record and carries an explicit location-only / no-causation caveat.
5. Added eight automated tests covering discovery gating, all six compartments, both memory entries per compartment, unrelated locations, invalid IDs, cautious wording and immutable source/discovery arrays.
6. Initial Render builds caught unused type-only imports in the new module. Removed the imports; the corrected build completed successfully.
7. Final production gate: **1,255/1,255 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed. Render deployment `dep-dcbeoqae8djc739jbcjg` LIVE for code commit `4c84ac1b689a157e4f8c08b593d1894da2bd3840`.
8. Manual browser/device acceptance remains outstanding; no claim of visual or voice playback validation is made.


## Part 49 — bidirectional crew-memory / forensic archive context
1. Re-audited the Part 48 memory-to-forensic resolver and the Vessel Survey forensic cards. The memory panel exposed a recovered physical record, but the forensic archive did not provide the reverse lookup.
2. Added `resolveForensicCrewMemoryContext`, requiring the physical forensic record and each returned personal memory to be independently recovered before matching their authored compartment labels.
3. Added reverse context to each forensic card in the Vessel Survey. It lists only already-recovered personal memories from that exact compartment; DOM nodes use textContent rather than interpolated HTML.
4. Added restrained archive styling. No save keys, save schema, mission gates, evidence IDs, chronology or ending changed.
5. Added eight regression tests for dual-discovery gating, all six location mappings, partial recovery, unrelated locations, invalid IDs, uncertainty wording and non-mutation.
6. A local clone/build could not be run because outbound DNS resolution for github.com failed in this environment. Render's production test/build is the authoritative gate for this part and will be recorded after deployment.

7. The first Render test run exposed an incorrect expectation in the catalog-wide test: six lower-deck forensic records have no crew-memory counterpart. Corrected the test to assert no reverse link for those records and to require both memories only in the six crew-memory compartments. This preserves the intended non-inference rule.


## Part 49 — production correction and verification
7. The first Render run found one faulty catalog-wide test expectation: it assumed every forensic record had two crew memories, but the six lower-deck records intentionally have no personal-memory pairing. The test now checks for no context in those compartments and requires both memories only in the six crew-memory compartments.
8. Corrected production run: **1,263/1,263 tests passed, 0 failed**. TypeScript passed and Vite production build completed in 1.70s.
9. Render deployment `dep-dcbfapsipgvc73aknhdg` verified **LIVE** for code commit `df4f5fb76b6a21199f340d0a8c34d1dbbd1b80d8`.
10. The existing Three.js chunk-size advisory remains non-fatal. Manual browser/device acceptance remains outstanding.


## Part 50 — actionable bidirectional crew-memory archive navigation
1. Reviewed the Part 49 forensic-card reverse context and confirmed it displayed matching recovered memory titles as plain text only. The player could not open a linked memory from the forensic side of the archive.
2. Added `canOpenForensicCrewMemory`, which delegates to the existing reverse resolver and returns true only for a memory present in the independently recovered, same-compartment result set.
3. Added a keyboard-focusable button for each eligible recovered memory in its forensic record card. The button carries both source IDs and an explicit accessible label; its action revalidates both discovery sets before opening the existing crew-memory viewer.
4. Kept the original forensic and personal-memory records independent. No new discovery, save key, save migration, mission gate, chronology, ending or evidence content was introduced.
5. Added regression tests for positive navigation, each independent recovery gate, cross-compartment denial, lower-deck records with no memory counterpart, invalid IDs and resolver-limited targets.
6. Browser interaction and assistive-technology acceptance remain open; automated production verification follows.

## Part 50 — production verification
1. Render ran the full production test gate: **1,265/1,265 tests passed, 0 failed**.
2. TypeScript project build passed; Vite production build passed in 2.05s with 92 modules transformed. The existing Three.js chunk-size advisory is non-fatal.
3. Render deployment `dep-dcbfho0ae00c73favh8g` verified LIVE for source commit `7dbabed6b5715ce386bd4450cf02ad2473beabd0`.
4. No manual browser/device or assistive-technology acceptance is claimed.


## Part 51 — chronological prelaunch archival prologue
1. Re-audited the campaign's actual opening path. The mission chronology contained planning, crew announcement, launch and Jupiter-orbit dates, but a fresh game began directly with the 2016 recovery-record cinematic.
2. Added three ordered cinematic records for the selected fan-created dossier's planning entry (2009-02-04), crew announcement (2010-11-29), launch (2011-03-23) and Jupiter orbit (2011-03-26).
3. Kept the scene text source-qualified: dates are attributed to the selected fanon dossier, the dialogue is original game adaptation text, and no missing transit events or incident timestamps are invented.
4. Added the scenes to the existing pending-cutscene resolver and routed fresh-session startup through that resolver. Existing saves that already recorded the 2016 recovery opening skip the new prelaunch scenes, avoiding an unexpected replay in established sessions. No save schema change was made.
5. Added regression tests for chronology/date content, scene catalog ordering, full ten-scene sequence, progression gates, fresh startup and legacy-save behavior.
6. The first deployment attempt exposed a missing scene-array comma. The next verification run exposed stale tests that still expected the seven-scene sequence and the old fresh-start branch. Corrected the syntax and all affected acceptance tests; no failed build was treated as successful.
7. Final production gate on source/test commit `27d4e892bdf90f1cd68bd59cf5afea3754a09ebd`: **1,269/1,269 tests passed**, TypeScript project build passed, Vite production build passed in 1.70s (92 modules transformed).
8. Render deployment `dep-dcbfvjoae00c73fbro00` verified LIVE for commit `27d4e892bdf90f1cd68bd59cf5afea3754a09ebd`.
9. Manual browser playback, voice/subtitle timing, skip/reload, keyboard/screen-reader, tablet and controller acceptance remain NOT RUN. The prelaunch prologue is a cinematic archival reconstruction, not a completed playable incident campaign.


## Part 52 — separate chronological incident-review cinematics
1. Continued from the existing Part 51 campaign implementation and audited the current cinematic catalog, pending-scene resolver, incident chronology gate, legacy cutscene history restoration and campaign acceptance tests.
2. Expanded the prior combined incident-reconstruction content into three separately staged cinematic beats: First Contact, Ambush and Survival. The scene cues remain explicitly attributed to the selected fan-created dossier; they do not invent incident timestamps, undocumented actions, or certainty where the dossier records disputed outcomes.
3. Connected the three beats to the existing incident-review progression gate and kept the final archive ending behind its independent post-game completion gate. The old combined `incident-reconstruction` definition remains in the catalog for compatibility, while legacy history restoration marks all three expanded beats as already seen when that old ID is present.
4. No save schema, evidence discovery state, mission evidence, ending outcome or character-status record was changed.
5. The first Render attempts caught a missing scene-array separator and then stale assertions for the expanded cinematic catalog, sequence length and legacy history fixture. These failures were corrected in source/test commits; no failed attempt was reported as a pass.
6. Final production gate on source/test commit `f0666f90cfc88ad4f33c11ddbcf64cb4a982415d`: **1,272/1,272 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.27s (92 modules transformed).
7. Render deployment `dep-dcbgmirbc2fs73ab1nng` verified **LIVE** for source/test commit `f0666f90cfc88ad4f33c11ddbcf64cb4a982415d`.
8. The existing Three.js chunk-size advisory remains non-fatal. Browser playback, spoken cue timing, subtitles, skip/resume, keyboard/screen-reader, tablet/controller and save/reload acceptance remain NOT RUN.
9. This completes an archival incident-review sequence only. The full playable 2011 incident campaign and end-to-end campaign acceptance remain incomplete.


## Part 53 — physical incident archive station and mission progression
1. Audited the Part 52 campaign resolver, mission facts, Chapter 5 destination guidance, 11-entry chronology, forward observation gallery chunk and runtime interaction dispatch before editing.
2. Added a physical incident reconstruction terminal to the existing forward observation gallery chunk. Its geometry is grouped with the gallery's door-aware chunk; the station adds no new render loop or background update.
3. Added a dedicated mission stage after the mandatory lower-deck escape-pod checklist. The player is directed to the terminal and must activate it before the final investigation stage becomes current.
4. Activation is gated by all five primary evidence files (maintenance case plus four crew transmissions). It opens the existing 11-entry source-qualified chronology. The old menu shortcut remains usable for reference but does not set the mission gate.
5. Added `IncidentArchiveStationSystem.ts` for strict boolean restoration and evidence-gated activation. The access record is persisted in its own local-storage key and reset on a fresh recovery session; no save envelope/schema migration was needed.
6. Preserved the selected dossier's unknown incident times, disputed crew statuses, single ending and unresolved signal origin. No unverified incident actions were invented. This feature is an in-world archive mission interaction, not a playable reenactment of the 2011 incident.
7. Initial Render production attempts exposed stale campaign stage expectations and reference-identity assertions in the new station tests. Those failures were corrected; the final run is the only passing result reported.
8. Final Render build for commit `31686a68c7b16b2f5cc3e57cf0ab800fb4297d61`: **1,278 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.70s (93 modules transformed).
9. Render deployment `dep-dcbgqn60tbcc73d2308g` verified **LIVE** for commit `31686a68c7b16b2f5cc3e57cf0ab800fb4297d61`.
10. Manual browser, collision/raycast, timeline, save/reload, screen-reader, tablet and controller acceptance remain NOT RUN. The playable incident-era campaign remains incomplete.


## Part 54 — ordered physical incident reconstruction missions
1. Audited the Part 53 mission gate, Chapter 5 stage resolver, cinematic catalog/history, pending-scene queue, Forward Observation Gallery, Signal Lab and lower-deck Armory before changes.
2. Added `IncidentBeatMissionSystem` to restore a strictly contiguous ordered state for First Contact, Ambush and Survival. Unknown IDs, malformed arrays and out-of-order completions fail closed.
3. Added three physical archive stations to existing door-aware world chunks: First Contact in the Forward Observation Gallery, Ambush / signal interruption in the Signal Lab, and Survival in the lower-deck Armory. The station descriptions explicitly identify these as 2016 archive interactions, not a recreation of undocumented incident actions.
4. Added three mandatory Chapter 5 mission stages with actual waypoint guidance. Each station starts its corresponding existing source-qualified cinematic; the objective is completed only after natural playback or deliberate skip. Later stations remain locked until the prior beat is completed.
5. Removed the three incident-review scenes from the automatic pending-cinematic queue. They now require player movement and interaction. Existing legacy history remains compatible; if a legacy save already saw a scene, its station credits that beat when reached.
6. Persisted the ordered progress under `jupiter2011-incident-beats-v1`; fresh recovery sessions reset the state. No save-envelope/schema migration.
7. First Render run exposed five stale/incorrect assertions: old mission-stage expectations and the previous auto-play cinematic sequence, plus missing Chapter 5 mappings for the new stages. Corrected the chapter map and expectations before final verification.
8. Final production gate for correction commit `3b186dd44573671d089c3cfa62d651f23433a1c6`: **1,286 tests passed, 0 failed**; TypeScript passed; Vite production build passed in 1.63s (94 modules transformed).
9. Render deployment `dep-dcbgu4ek1f9s73dsgbk0` verified **LIVE** for commit `3b186dd44573671d089c3cfa62d651f23433a1c6`.
10. Manual browser interaction, station raycast/collision, cutscene playback/skip, persistence, controller/touch and assistive-technology acceptance remain NOT RUN. This route is an investigator's archive reconstruction, not a playable reenactment of the undocumented 2011 incident actions.


## 2026-12-07 — Part 55: playable pre-launch and departure sequence
1. Re-audited the dossier's planning, crew-announcement and launch/orbit dates, existing cinematics, roster, room chunks, save flow and pending-cutscene resolver.
2. Added `CrewEraMissionSystem` with three ordered objectives: planning (2009-02-04), crew announcement (2010-11-29), and launch/Jupiter orbit (2011-03-23 / 2011-03-26). Restoration accepts only a contiguous chronological prefix.
3. Added physical dossier stations to existing Navigation, Crew Quarters and Command Deck chunks. Each opens a readable source-qualified panel and requires explicit preservation.
4. Gated the 2016 recovery-opening cinematic until all three checkpoints are preserved. Legacy saves already containing `recovery-opening` migrate to completed prelaunch state; storage migration is guarded.
5. Added HUD guidance and separate `jupiter2011-crew-era-v1` persistence without changing the save envelope/schema.
6. Stations are original gameplay presentation, not claims about undocumented planning decisions, transit actions or dialogue.
7. Initial production attempt found two test failures (restore order and test wording); both were corrected. The next run passed 1,293/1,293.
8. Expanded each checkpoint into a readable source-qualified panel with explicit PRESERVE action; updated title-screen language to introduce the reconstruction.
9. Final production gate for `da059e6499c9b3e4c6636c9700153fdd01b34559`: 1,294 tests passed, 0 failed; TypeScript passed; Vite passed in 1.75s (95 modules transformed).
10. Render `dep-dcbh5jgae00c73fe4f70` verified LIVE.
11. Manual browser interaction, room access, panel/preserve, reload/resume and 2011→2016 transition remain NOT RUN.

12. Follow-up Chapter 1 narrative integration preserved the campaign chronology contract used by existing tests. Two intermediate builds exposed a quote syntax issue and then an existing narrative-phrase assertion; both were corrected without weakening the test. Final run passed **1,295/1,295**, TypeScript passed, Vite passed in 1.55s (95 modules), Render `dep-dcbh7bkipgvc73aodr30` LIVE for commit `0ba754f825cf5aeb9771dd456dc7bdf0e1798c91`.


## Part 56 — First Contact field investigation
- Added `FirstContactReviewSystem` with strict ordered state restoration and three source-limited passes.
- Added three physical analysis consoles to the existing forward observation gallery chunk; no new chunk or render loop was introduced.
- The player must preserve the location anchor, subject/role reference and unresolved time/sequence passes before the existing First Contact cinematic station becomes the next objective.
- Reused the established dossier panel and preserve control. Progress is stored separately and reset on a new recovery; no save-envelope migration.
- All copy distinguishes the selected fan-created dossier from verified canon and avoids inventing event actions or timings.

- Production verification: **1,300/1,300 tests passed, 0 failed**; `tsc -b` passed; Vite production build passed in 1.71s. Render deployment `dep-dcbhed60tbcc73935vq0` reached LIVE for commit `779b2670a542d413a646863465c19e594f85623e`.
- A first production attempt correctly exposed stale integration expectations and a missing resolver import; those were fixed in follow-up commits and the final full production gate passed. No failed attempt is represented as a successful deployment.
- Manual browser playthrough and device/accessibility acceptance remain NOT RUN.

- Follow-up waypoint acceptance regression: after the three First Contact analysis passes are preserved, the objective and compass destination now advance from the analysis bench to the physical First Contact archive station. Added a focused regression test. Final gate: **1,300/1,300 tests passed**, TypeScript passed, Vite built in 1.92s, Render deployment `dep-dcbhed60tbcc73935vq0` LIVE for `779b2670a542d413a646863465c19e594f85623e`.


## Part 57 — fail-closed campaign progression
- Campaign progression now treats missing incident-beat history as incomplete and begins at First Contact instead of falling through to completion.
- Incident beats are accepted only as a contiguous First Contact → Ambush → Survival sequence; later saved entries cannot skip an earlier beat.
- First Contact fieldwork accepts only a contiguous location-anchor → subject-reference → time-uncertainty prefix.
- Missing final-review facts keep the investigation active. Missing fragment-count metadata defaults to the four required post-game fragments; explicit requirements cannot be reduced below four.
- Added regression coverage for missing proofs, out-of-order beats and passes, missing final review, and fragment-count fallback.
- Production gate: **1,305/1,305 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.69s (96 modules transformed).
- Render deployment: `dep-dcbhik3bc2fs739iith0` — **LIVE** for main revision `c1ec117e98d7f51816f2904bcfab18fc804326e4`.
- Manual browser playthrough, save/reload, controller/touch and screen-reader acceptance remain NOT RUN.


## Part 58 — physical incident station prerequisite enforcement
- Found and closed a physical-interaction bypass: the First Contact reconstruction station previously checked archive access and beat order, but did not independently require completion of all three First Contact analysis passes.
- Added `canActivateIncidentBeat` as a fail-closed authorization gate used directly by the world interaction handler. First Contact now requires archive access, the correct beat order, and a complete location-anchor → subject-reference → time-uncertainty fieldwork sequence.
- Ambush and Survival still require the immediately preceding beat; all three stations require the physical archive terminal to have been accessed. Invalid IDs and non-boolean prerequisite values fail closed.
- Added three regression tests for the First Contact fieldwork lock, sequential Ambush/Survival station access, and malformed/unknown input.
- One intermediate production build caught an obsolete unused import after the new gate was wired in; removed it before final verification.
- Final production gate: **1,308/1,308 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed (96 modules transformed, 1.68s).
- Render deployment: `dep-dcbhk7mc6qcc73c5fv8g` — **LIVE** for code revision `5c793de050f57aec5abef8101fce438617b79d16`.
- Manual browser interaction, station collision/raycast reachability, cinematic skip/resume, save/reload, controller/touch and screen-reader acceptance remain NOT RUN.


## 2026-12-07 — Part 59: Post-game prerequisite integrity
- Audited post-game state restoration, debrief prerequisite proof, gallery-power dependency for the return-pulse fragment, final epilogue access and campaign completion facts.
- Made post-game prerequisite checks strict: a debrief must be literal `true`, and the signal-echo fragment requires gallery power literal `true`.
- Changed the unlock transition to revoke stale unlock/recovered-fragment state when the debrief proof is invalid, rather than preserving an already-unlocked state.
- Added three regressions for stale unlock revocation, malformed proof values and epilogue closure after revocation.
- Verified on Render: 1,311 tests passed, zero failed; TypeScript and Vite production build passed; deployment dep-dcbhm473l46c738b5ef0 LIVE.
- Manual browser and full-playthrough acceptance remain outstanding.


## 2026-12-07 — Part 60: Final epilogue authorization
- Audited the full final-review → debrief → post-game archive → epilogue path.
- The final epilogue retrieval helper now requires explicit literal-true debrief completion in addition to the completed four-fragment archive. Both UI call sites supply the live debrief completion result.
- Added regression coverage for false, malformed and omitted debrief proof while all archive fragments are present.
- No ending text, selected-dossier outcome or canon interpretation was altered.
- Render verification: 1,313 tests passed, zero failed; TypeScript and Vite production build passed; deployment dep-dcbmc5t9lljc73doul5g LIVE.
- Manual gameplay and accessibility/device acceptance remain outstanding.


## 2026-12-07 — Part 61: Campaign cinematic chronology
- Audited campaign chapter mapping, physical objective triggers, cutscene definitions, pending resolver, save-history migration and checkpoint restore integration.
- Enforced immediate predecessor completion for recovery-opening → maintenance-case-review → life-support-stable → relay-return → archive-reconstruction → final-archive-ending. Later system facts cannot cause a cutscene to overtake an earlier narrative beat when resuming a partially completed save.
- Preserved the legacy combined incident reconstruction migration and physical player-triggered incident beat scenes.
- Added three sequence/resume regression tests and aligned the source integration assertion.
- Render verification: 1,316 tests passed, zero failed; TypeScript and Vite production build passed; deployment dep-dcbmdrbj11ns73dlsctg LIVE.
- Manual gameplay and device/accessibility acceptance remain outstanding.


## 2026-12-07 — Part 62: Safe checkpoint integrity
- Autosave now skips player checkpoint replacement while the deck elevator is moving; the last confirmed safe landing checkpoint remains authoritative until the cabin reaches its destination.
- Version-18 validation rejects contradictory checkpoint deck versus elevator landing fields. Matching upper/lower pairs are accepted and legacy saves continue to use their migration defaults.
- Added regression tests for contradictory pairs, matching pairs and moving-elevator autosave protection.
- Manual browser tests for elevator travel save/reload, cinematic interruption/resume, controllers/touch and accessibility remain outstanding.


### Part 62 production verification
- Render deployment `dep-dcbmfbd9lljc73dp0j8g` is LIVE for source/test commit `027b5e62d1d22884f02c40739bfeece11318c316`.
- Automated suite: 1,319/1,319 passed, zero failures.
- TypeScript project build passed; Vite production build passed (96 modules transformed; 2.04s).
- Manual browser elevator-travel save/reload, cinematic interruption/resume, controller/touch and accessibility acceptance remain NOT RUN.


## 2026-12-07 — Part 63: Interrupted cinematic recovery
- Save data now persists the active cinematic's ID, elapsed timeline position, camera origin and yaw. A snapshot is saved immediately at scene start and at dialogue cue boundaries.
- Loading validates the snapshot and resumes the pending cinematic at its last saved cue checkpoint. Voice playback for that cue is restarted, avoiding an apparently frozen timeline after a reload.
- Skip/normal completion continues to use the existing completion-history path and clears the active snapshot. Older saves without cinematic state remain valid.
- Invalid IDs, time values, camera coordinates and yaw are rejected by the snapshot restorer.
- Verification: 1,322 tests passed, zero failures; `tsc -b` passed as part of the production build; Vite build passed (96 modules transformed, 1.81s). Render dep-dcbmh9askpls73foq44g LIVE.
- Manual browser reload/voice interruption and device/accessibility acceptance remain outstanding.


## 2026-12-07 — Part 64: Mission restoration and cinematic resume gating
- Added an explicit mission guidance refresh after the save loader and legacy crew-era migration complete. Current chapter, objective, destination and navigation are derived from the restored source-of-truth mission facts.
- Added a campaign-order guard for saved cinematic recovery. A snapshot resumes only if its scene ID is the earliest eligible unseen scene under restored progression facts; stale or out-of-order snapshots are discarded.
- Resume is triggered after cinematic playback functions are initialized, preserving the validated scene timestamp and camera origin from Part 63.
- Verification: 1,326 tests passed, zero failed; TypeScript project build and Vite production build passed (96 modules, 1.78s). Render dep-dcbmjc1ksfps73calfh0 LIVE.
- An initial integration assertion expected the UI refresh before the legacy crew-era migration; the assertion was corrected to verify refresh after migration. Final production gate is fully green.
- Manual browser chapter-boundary reload, objective/waypoint validation, cinematic reload, controller/touch and accessibility acceptance remain outstanding.


## Part 65 — Mission progression integrity

**Finding:** `missionStage` previously normalized `recordingsRequired` with a zero fallback. A legacy save with a missing or malformed requirement could therefore report zero required crew recordings and advance directly to the lower-deck checklist or later campaign stages.

**Change:** `src/game/MissionProgressionSystem.ts` now treats four as the immutable minimum and safe default: `Math.max(4, boundedCount(value, 100, 4))`. This keeps the authored four-recorder campaign sequence mandatory without changing valid saves that already require four or more.

**Regression tests:** Added coverage for missing, null, string and NaN requirement values; undersized values 0–3; and the exact transition from three recovered transmissions to the lower-deck checklist at four.

**Verification:** Render deployment `dep-dcbmnajtqb8s73fjcg20` is LIVE for commit `29f740fa81387112d07155bf87b3aced3435c94c`. Build log reports 1,329 tests, 1,329 pass, 0 fail; TypeScript project build passed; Vite transformed 96 modules and built in 1.53s.

**Not verified manually:** Full browser playthrough, revisiting earlier areas, import/reload of historical saves, controller/touch behavior and accessibility acceptance.


## Part 66 — Objective and waypoint synchronization

**Finding:** The crew-recorder interaction saved the recovered ID and refreshed the objective text, but it did not explicitly invoke the story-guidance resolver in that same interaction. Destination and directional guidance could therefore lag behind the newly advanced mission state until a subsequent guidance update.

**Change:** After a new recorder is added and saved, `src/main.ts` now calls `updateStoryGuidanceUI()` immediately after updating the objective instruction. The resolver therefore sees the same recovered-record state for both objective text and navigation target.

**Regression test:** Added an integration assertion against the physical recorder handler to verify that the recorder is added before guidance is recalculated and that both objective and destination refresh paths are present.

**Verification:** Render deployment `dep-dcc1ct95efls73a4otfg` is LIVE for commit `fad8a541344ea80ec9b38a53640a6cc0a54b390d`. Build log reports 1,330 tests, 1,330 pass, 0 fail; TypeScript project build passed; Vite transformed 96 modules and built in 3.56s.

**Not verified manually:** Physical recorder pickup and room revisit in browser, old-save import/reload, controller/touch behavior and accessibility acceptance.


## Part 67 — Campaign transition guidance synchronization

**Finding:** Several mission-changing interactions updated `currentMissionObjective()` but did not explicitly invoke `updateStoryGuidanceUI()` in the same handler. The normal periodic guidance refresh could eventually catch up, but the objective line and destination/waypoint were not guaranteed to change together at the interaction boundary.

**Change:** Added immediate guidance refreshes after reading the communications terminal, recovering the maintenance case, repairing the fuse or coolant system, activating auxiliary/life-support/relay circuits, and activating the incident archive. The refreshed resolver reads the already-updated canonical state, so the next destination is recalculated from the new mission stage.

**Regression test:** Added a world-integration test that inspects each physical/engineering transition handler and asserts that the guidance resolver is invoked for all these stage changes.

**Verification:** Render deployment `dep-dcc1et3tqb8s73822oq0` is LIVE for commit `a4b9dc9407a94a005f5ed52348888703e99bbf7e`. Build log reports 1,331 tests, 1,331 pass, 0 fail; TypeScript project build passed; Vite transformed 96 modules and built in 1.63s.

**Not verified manually:** Full browser campaign traversal, physical interaction/waypoint checks, room revisits, historical-save import/reload, controller/touch behavior and accessibility acceptance.


## Part 68 — Final investigation guidance synchronization

**Audit finding:** The final investigation stage updates several independent progression stores: chronology review, debrief step, observation-array power and recovered post-incident fragments. Their UI handlers persisted state but did not all explicitly refresh the navigation resolver. The periodic update could eventually catch up, but the objective and next destination were not guaranteed to move together at the state-change boundary.

**Change:** Added immediate `updateStoryGuidanceUI()` calls after chronology review, debrief advancement, postgame unlock/console access, observation-array circuit changes and post-incident fragment recovery. Existing final-fragment pending-cutscene behavior is preserved.

**Regression coverage:** Added world-integration checks for debrief and chronology callbacks, array completion, fragment destination advancement, archive unlock refresh and the final pending-cutscene trigger.

**Verification:** Render deployment `dep-dcc1miu7bikc738uier0` is LIVE for commit `93c1cd328c32e5f101e8d9a4760a21a523c0a6ad`. Build logs report 1,334 tests, 1,334 pass, 0 fail; TypeScript project build passed; Vite transformed 96 modules and completed the production build.

**Not verified manually:** Browser completion of all chronology/debrief steps, observation-array operation, four-fragment recovery, final cinematic playback, save/reload, controller/touch and accessibility acceptance.


## Part 69 — Current save checkpoint integrity

**Audit finding:** `Save` version 18 declares `checkpoint` and `elevatorDeck` as required fields. The writer always emits them, but `validateSaveEnvelope` previously treated the checkpoint as optional and only compared deck values when both happened to exist. A truncated or hand-edited current-version save could therefore pass validation without a restorable player location.

**Change:** Version-18 saves now require a checkpoint object with finite x/z/yaw values, a valid explicit deck, a valid elevator landing, and matching checkpoint/elevator deck identifiers. Older versions retain their existing migration allowance.

**Regression coverage:** Added tests for missing checkpoint, null checkpoint, missing elevator deck, missing coordinate/yaw fields, invalid coordinate values, missing checkpoint deck, mismatched decks, and legacy version-17 compatibility.

**Verification:** 1,336 tests passed, 0 failed. TypeScript project build passed. Vite transformed 96 modules and built in 1.65s. Render deployment `dep-dcc1o0lg1s2s73ej7afg` is LIVE for gameplay/test commit `bd14e5141124f7b6bb8a30d71e5565908ee02899`.

**Not verified manually:** Importing malformed saves in a browser, restoring upper/lower deck checkpoints in an actual session, and full campaign reload acceptance.

## Part 70 — Investigation persistence damage reporting

- Audited separately persisted campaign investigation records: debrief, incident chronology reconstruction, archive station access, incident-beat reviews, First Contact review, pre-launch crew-era progress, gallery-array power, and post-game archive progress.
- Previously, malformed JSON in these records was caught and silently replaced with initial state. This could make players believe their review progress was retained when it had actually been reset, and could leave dependent archive/post-game state inconsistent.
- Startup now records damage when any of these persisted records cannot be parsed and displays one clear warning after the toast UI is ready. The affected record still resets safely through its existing fail-closed initializer; unrelated records are retained. Missing keys remain normal for a new game and do not trigger the warning.
- Regression coverage checks every critical story record catch path and the visible warning.
- Automated tests: pending Render build verification. Manual corrupted-storage/browser recovery acceptance remains outstanding.

## Part 71 — Strict debrief record validation

- Audited valid-JSON but inconsistent debrief records. The previous restore path inferred completion from the `visited` list and silently corrected stale `step` / `closed` fields. A parseable but contradictory record could therefore be promoted to a sealed debrief without a canonical state transition.
- Debrief restoration now accepts only the exact canonical representation: `visited` must be a duplicate-free contiguous prefix of the four ordered steps; `step` must identify the next step (or remain at closing after all steps); and `closed` must be true if and only if all four steps are visited. Any contradictory, malformed, unknown, duplicated, skipped, or out-of-order record resets to the safe initial debrief.
- Added regression coverage for stale completion flags, future step claims, duplicate entries, invalid sequence order, and JSON round trips for every legitimate partial and complete checkpoint.
- Render automated build verification: pending. Browser acceptance and legacy saved-debrief imports remain outstanding.

### Part 71 verification addendum

- The first deployment exposed one stale test expectation that still expected the old permissive sanitization behavior for a skipped chronology step. The test was corrected to assert fail-closed reset; the implementation itself passed its new canonical-record cases.
- Final gameplay/test deployment: `dep-dcc1r2jtqb8s7382pccg` — LIVE.
- Final automated suite: **1,339 passed, 0 failed**. TypeScript project build passed. Vite transformed 96 modules and the production build completed successfully.
- Documentation deployment verification follows the final documentation commit.

## Part 72 — Strict archive and gallery-power persistence

- Audited parseable but contradictory post-game and observation-gallery power records.
- Gallery-power restore now accepts only a finite canonical step from 0 through 3 and a boolean completion flag that is true exactly at step 3. It no longer clamps an impossible step such as 999 into a completed power state.
- Post-game restore now requires exact boolean/array field types, known unique fragment IDs, a sealed debrief before archive unlock, no fragments while locked, and completed gallery power before accepting the return-pulse fragment. Contradictory records fail closed to the initial state rather than silently retaining a partial subset.
- Startup now detects these structurally invalid but valid-JSON records and raises the existing campaign investigation data warning. Absent keys remain normal new-game defaults.
- Added regression tests for impossible and contradictory gallery checkpoints, malformed archive roots/fields, duplicate and unknown fragments, missing prerequisite proofs, legitimate JSON round trips, and the startup warning integration.
- Final Render deployment: `dep-dcc1t8btqb8s7382tfh0` — LIVE.
- Automated verification: 1,349 tests passed, 0 failed; TypeScript build passed; Vite transformed 96 modules and completed the production build in 1.64 seconds.
- Manual browser acceptance for intentionally corrupted localStorage records and restoration of real campaign progress remains outstanding.


## Part 73 — Final investigation-to-ending progression gates

- Tightened the ordered cinematic resolver so the archive-reconstruction cinematic is eligible only after all crew transmissions, the lower-deck escape-pod checklist, and the completed eleven-entry incident chronology review are all proven.
- Tightened the final archive-ending cinematic so it additionally requires explicit sealed-debrief proof as well as all four post-incident archive fragments. The runtime supplies these facts to both fresh cinematic selection and saved-cinematic resume validation; a stale or incomplete investigation can no longer unlock the ending scene.
- Added regression coverage for the missing chronology gate, the independent debrief gate, the ordered campaign queue, and runtime fact wiring.
- Automated verification and live deployment are recorded after the branch is merged and Render finishes the deployment. Manual in-browser full-campaign acceptance, save/reload acceptance, controller/iPad, and accessibility testing remain outstanding unless separately recorded.


### Part 73 progression handoff correction

- The debrief transition handler now calls the ordered pending-cinematic resolver after each step update. When the chronology is complete and the player enters the assessment step, the newly eligible archive-reconstruction scene is requested immediately rather than waiting for an unrelated panel-close or Escape action.
- The full Render build after this correction is the authoritative test/build result for Part 73.


## Part 74 — Structural validation for debrief persistence

- Added a canonical debrief-record validator that checks the ordered prefix of evidence, chronology, assessment, and closing steps; rejects duplicate/skipped/future milestones and contradictory closed flags; and accepts every legitimate partial checkpoint plus the fully sealed state.
- Startup now distinguishes an absent debrief key (normal new session) from a present but structurally invalid JSON record. Invalid persisted records still fail closed to the initial debrief, but now also set the existing campaign-persistence warning so players know progress was reset and can recheck the investigation.
- Added unit coverage for all canonical stages and invalid structural examples, plus a runtime integration assertion for the warning path.
- Automated verification and Render deployment results are to be confirmed against the merged main revision. Manual browser corruption/recovery acceptance remains outstanding.


### Part 74 verified delivery

- GitHub `main` includes the completed implementation and regression tests at source revision `0296143cc3008d4080f85671c3adccd175ec16d9`, with documentation consolidated through `880f5d7f28edc2e4a97d048cf9276c86bcfae5cf`.
- Render production build executed `npm test && tsc -b && vite build`: **1,351 tests passed, 0 failed**, TypeScript passed, and Vite transformed 96 modules and completed successfully. Render deployment `dep-dcc3jj9srm7s73e0dem0` is LIVE for the documented `main` revision.
- Manual browser testing with deliberately corrupted localStorage and verification of recovery messaging remains unperformed; do not treat automated source assertions as a substitute for that acceptance test.


## Part 75 — Incident chronology persistence integrity

- Added strict validation for the separately persisted eleven-entry chronology review. Valid records must contain only known event IDs, no duplicates, and IDs in the canonical dossier order; valid records may still be any noncontiguous subset because players can inspect events in any order.
- Unknown IDs, duplicates, wrong order, non-array data, nulls and other invalid structures now fail closed to an empty review state rather than being silently filtered/reordered. Startup distinguishes an absent key (new session) from a present but invalid JSON record and raises the existing campaign-investigation recovery warning.
- Added unit tests for canonical partial records and malformed records, plus runtime integration coverage for the startup warning path.
- Automated build and deployment verification are recorded after the Part 75 branch is merged. Manual browser storage-corruption acceptance remains outstanding.


### Part 75 verified build and deployment

- Verified Part 75 source and regression-test commits: `db344acf3758836e32e98c1352251abef5b1757f` (validator), `ddc6a963b2c7c65c9e84aabc2150125adc3fb629` (runtime), `17026f187fa00f33efccd609d38e4522054399dd` and `48876e5f85bb69c1b42cdcebfe11a22c588fba58` (unit tests), and `4be575f5db94e222f00a11579b7fd6f0217edb2c` (runtime integration test).
- Render production command `npm ci && npm run build` completed successfully: **1,353 tests passed, 0 failed**; TypeScript build passed; Vite transformed 96 modules and completed the production bundle in 3.64 seconds.
- Render deployment `dep-dcc3ln0jo6nc739oak3g` is LIVE for source revision `5b95120dc5497d4db03c85abc4b4aed4a4fedfa6`.
- Manual browser validation using intentionally corrupted chronology localStorage, restoration messaging, and persistence through a complete play session remains outstanding.


## Part 76 — Validate full save backups before replacement

- Backup creation and parsing now require the core `jupiter2011-save-v1` entry. Its JSON must parse and pass the same `validateSaveEnvelope` checks used by the live save loader (including supported legacy versions and the current version-18 checkpoint/elevator consistency rules).
- A settings-only, partial, malformed-JSON, unsupported-version, or structurally incomplete backup is rejected before the storage replacement transaction starts. This prevents a seemingly valid partial bundle from deleting existing progress. Existing rollback behavior for storage quota/removal failures and preservation of unrelated site keys remains intact.
- Added unit cases for partial/invalid backup rejection and integration coverage for the shared save-envelope validator. Verification and Render deployment are recorded after the branch is merged.
- Manual import/export testing in an actual browser, including cross-browser restore and storage quota behavior, remains outstanding.


### Part 76 verified production result

- GitHub `main` includes the validated backup importer at source revision `aa2dda25b550796f4676097a0cf2789c77d8332a`, backup regression tests at `9568aeaa2bc545f4b57fe115a3508a45e81bc20f`, and integration assertions at `b6bd7ca6b997d936fd7e1f09f9232fbdc0c0da35`.
- Render production build completed successfully: **1,356 tests passed, 0 failed**; TypeScript build passed; Vite transformed 96 modules and completed the production bundle in 1.83 seconds.
- Render deployment `dep-dcc3nbgae00c7387ba20` is LIVE for source revision `60a21ebd177fb1f1cf650a42dd7555c1ea518a5f`.
- Manual browser import/export acceptance, cross-browser restore and storage-quota fault injection remain outstanding.


## Part 77 — Upper transit spine geometry now follows corridor streaming
- Audited `WorldChunkSystem.ts`, `WorldBuilder.ts`, the render loop, performance diagnostics, tests and current build output.
- Found the upper transit spine's 82 m floor/ceiling slabs, 80 m cylindrical service runs and 78 m side rails were not reparented into corridor chunks because the existing assignment pass accepts only geometry up to 18 m deep. They remained visible at the scene root.
- Added `splitWorldSpineSegments` with fail-closed invalid-range handling and a progress guard. Split the -70 to +10 m spine into seven adjacent segments (6 x 12 m + 1 x 8 m). Rebuilt floor/ceiling, side rails and cylinders from those sections, aligned to existing corridor chunk bounds. Kept floor collision boxes solid and contiguous.
- Added three helper tests and one world-builder integration assertion.
- Source/test commit sequence: `1ffb53ba306aaa5d690a36a212d3ec67531bd343` (helper), `b2f8fe8caf381f7d81e0ca6b454aeab4d4d3f05a` (world builder), `f6d6ec960363f7c68c368c453b7a36823a8e2180` (unit tests), `3b0a4bcc749ad10864562045ab1818bca1adbf9e` (integration), `8bbd40a06ad0572a5532cfa70ccd862d682b0468` (syntax correction), `31a03ca6b4b7faed629a1ac304eb04611555c9c2` (non-progress guard and final main head).
- Verification: 1,360/1,360 tests passed; TypeScript build passed; Vite 96 modules, 1.74 s. Render deployment `dep-dcc3q09srm7s73e0qlag` LIVE.
- No measured FPS/GPU/memory improvement is claimed. Manual visual/door transition testing and device profiling remain open. Three.js chunk warning remains 506.50 kB minified / 128.30 kB gzip.


## Part 78 — Lower-deck side walls now respect corridor chunk boundaries
- Audited the six lower corridor chunks, six aft room chunks, elevator landing, lower-deck root transform and generic geometry-to-chunk assignment.
- Found long side-wall runs between aft rooms could span 19.1 m. The generic assignment allowed up to 24 m and selected one chunk from the mesh center, so the wall extended beyond the chunk that controlled its visibility.
- Extended `splitWorldSpineSegments` with optional grid-origin alignment. Lower wall runs are split against the existing 12 m grid anchored at Z=-182, producing render meshes fully contained by one corridor chunk.
- Added `lowerWallRun`: it emits the aligned visual mesh sections while retaining one full-length collider with the previous 0.035 m inward bounds adjustment. This preserves collision continuity and door openings.
- Added unit tests for grid-aligned split boundaries, partial edge segments and invalid grid origin; added world-builder integration assertions for chunking and continuous collider preservation.
- Source/test commits: `718847d78c77a3bae5f5e25d004e6a8f39d4804e` (grid-aware helper), `f77a72be45374100dbf201f0f8e65257c84405d7` (first wall split), `d0131c126024cea1bd73d025e71ef87be4788b8e` (tests), `80365d0ebd4a8117fc356b0a181761dd979de22c` (floating-point tolerance), `fe81336641b7fcb8af5d5074899e4f11e07ca031` (continuous collider), `b276e4f4f30fc02f4b40d140023409976dd56f9a` (integration assertion / main head).
- Verification: 1,363/1,363 tests passed; TypeScript passed; Vite 96 modules, 1.70 s. Render deployment `dep-dcc3rl9srm7s73e0ucc0` LIVE.
- No FPS/GPU or manual visual acceptance claim. Browser inspection, elevator/door transitions, iPad/controller and frame-time profiling remain outstanding. Three.js warning remains 506.50 kB minified / 128.30 kB gzip.


## Part 79 — deterministic upper/lower corridor chunk ownership
- Continued from the verified Part 78 lower-deck wall segmentation work. Audited the lower and upper corridor geometry reparenting pass.
- Found the lower corridor lookup used `z>=minZ && z<=maxZ`, whereas upper corridor lookup used half-open intervals plus a special final endpoint. At a shared boundary, lower-deck geometry could be attached to the preceding group rather than the next group.
- Added `worldChunkIndexAt(positionZ,chunks)` to `WorldChunkSystem.ts`. Shared boundaries resolve to the next chunk; only the final endpoint is inclusive. Non-finite positions, malformed ranges, gaps and out-of-range values return -1.
- Updated both lower and upper corridor geometry reparenting to use the shared helper.
- Added three unit tests for shared boundaries, final endpoint, and invalid/gapped inputs, plus one integration test guarding both world-builder call sites.
- Commits: helper `fc5d260205f7a24ea1057dafcd1a9f8896e095fd`; world-builder `d866d6b73d65f49f093d3a7dfd0d081b94a0a6de`; unit tests `959f0ecc2b60b61244ba0697daa2ef3c2cfbdcdd`; integration `5dff3a5bae06aebbb79b1729360cb50bd2856a37`.
- Verification: 1,367/1,367 tests passed; TypeScript passed; Vite transformed 96 modules and built in 1.71 s. Render deployment `dep-dcc3sts9v7es73e48k5g` LIVE.
- Manual browser visual testing, lower-deck elevator/door traversal and device profiling were not performed. Three.js warning remains 506.50 kB minified / 128.30 kB gzip. No FPS improvement claimed.


## Part 80 — engineering coolant-steam chunk ownership
- Audit found the coolant-steam `THREE.Points` object was left at scene origin while its particle positions were written as absolute world coordinates. The chunk assignment pass does not derive bounds for Points, so the effect stayed under the always-visible scene root. Consequently, the existing parent-visibility guard did not stop its per-frame 24-particle update while the engineering room was hidden.
- Set the Points origin to the engineering valve at (12.1, 0.05, -37.5); particle vertices now use local offsets, preserving the authored world-space motion. Explicitly reparented the effect into the existing ENGINEERING room chunk.
- Added a world-builder/main-loop integration regression test for the local origin, room-chunk parent, local vertex offsets and parent-visibility update guard.
- Verification: 1,368/1,368 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.87 s. Render deployment `dep-dcc3uo0ae00c7387qd90` LIVE for `ee17f487f3f05600e7ea7d7f6185ff2affe32732`. No FPS gain claimed; visual/browser acceptance remains outstanding.


## Part 81 — crew apparition hidden-room culling
- Reviewed the current chunk assignment and the six visual crew apparition models. Although the generic scene-root assignment could infer their room from geometry bounds, the ownership was implicit and the apparition loop did not consult parent-chunk visibility.
- Explicitly moved each apparition group into its matching room chunk. Added an early hidden-parent guard in the main update loop; it removes stale animation-budget state, advances an existing routine age by frame delta, hides the group, and skips animation, adaptive response, reaction, footsteps and voice cue work while the room is hidden.
- Added an integration test asserting explicit room parenting and the hidden-parent update guard.
- Production gate passed: 1,369 tests, 0 failures; TypeScript passed; Vite transformed 96 modules and built in 1.73 s. Render deployment `dep-dcc40kmc6qcc73a2h1s0` LIVE for gameplay commit `70cb125c47073e547cafc8de21a4bac99160ac39`. Manual visual/device acceptance remains outstanding.


## Part 82 — hidden-room dynamic light updates
- Found that three dynamic lighting paths were writing intensity every frame irrespective of room visibility: observation-gallery main/emergency lighting and engineering coolant alarm lighting.
- Guarded the gallery lights with the main gallery light's parent-chunk visibility and the coolant alarm light with its own parent-chunk visibility. No authored intensity or power/alarm formula was changed; hidden lights receive the current values on the first visible frame after re-entry.
- Added an integration regression test for both guarded update paths. Production gate passed: 1,370 tests, 0 failures; TypeScript passed; Vite transformed 96 modules and built in 1.66 s. Render deployment `dep-dcc42a6tlv9c73ev21ag` LIVE for gameplay commit `eced6ee31f751be5b8bfc7b8c7dc304911ecad5b`. Manual visual/device acceptance remains outstanding.


## Part 83 — bounded open-door chunk retention
- Continued the world-streaming audit after Parts 77–82. Found that `shouldRenderWorldChunk` returned true for any room/deck whose pressure door was open, even if the player had moved far away. Since doors can remain open after departure, this could keep multiple old room chunks active and weaken the door-aware culling system.
- Removed the unconditional open-door visibility override. Room and deck chunks now render when occupied or within their existing authored prewarm radius. All current room, command-deck, observation-gallery and aft-service entrance descriptors already provide the prewarm data needed to show geometry before the player reaches a doorway.
- Kept physical door state handling elsewhere unchanged; this change affects chunk visibility only. No save format, campaign progression, colliders, room geometry, door animation, or audio behavior was changed.
- Replaced the old distant-open-door expectations with regression cases proving that open doors do not pin room, command-deck or aft-service chunks active at a distance. Added a world integration guard for the bounded retention rule.
- Source branch: `part-83-open-door-chunk-retention`; source/unit-test/integration commits: `25969a756d190f25ee28f7e54559744cda4c386c`, `34c459143403f7c40201ebf6382510f3deb06340`, `ddc3fd7d78b117a4d6ec3116afce3217637b0692`. Main was fast-forwarded to `ddc3fd7d78b117a4d6ec3116afce3217637b0692`.
- Production verification: 1,371 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.71 s. Render deployment `dep-dcc4968u01pc73asqj70` is LIVE.
- The existing Three.js vendor chunk advisory remains 506.50 kB minified / 128.30 kB gzip. No measured FPS, GPU-time, memory or no-pop visual claim is made. Manual browser doorway inspection, desktop/iPad profiling, controller testing and first-open hitch measurement remain outstanding.


## Part 84 — enforce drawing-buffer pixel budgets
- Continued performance audit after Part 83. Found that `maxPixelCount` existed in each profile but was not used to derive renderer pixel ratio. Fixed ratio caps alone could exceed the stated budget on high-resolution viewports.
- Updated `profileForTier` to accept viewport CSS-pixel area and clamp pixel ratio using the square-root relation between CSS area and drawing-buffer pixels. `selectPerformanceProfile` now routes through the same calculation so initial and runtime profiles share one implementation.
- Adaptive governor tier changes now provide current viewport area. The resize handler recalculates the active tier profile before resizing the renderer and updates shadow-map settings, preventing the drawing buffer from exceeding the active tier's configured budget after a display-size change.
- Tier caps remain unchanged: low 1.8M, balanced 2.8M, high 4.8M. Unknown viewport size keeps the previous fixed ratio cap. No changes to campaign, saves, controls, world geometry or input handling.
- Added six regression tests covering large low/balanced/high viewport budgets, runtime tier budgets, resize recalculation, and unknown-dimension fallback.
- Source branch: `part-84-enforce-render-pixel-budget`; commits: `8a5c7b477dd96641ef2b54317610c60cf552c44e`, `f29ac701ab259fda7b2664e74bea8526fddcf595`, `9a94611c650343392b27d898a22ab383b24331ef`, `6b0c04885dd111bbe801e1fe43fc167e681cf86c`, and corrected high-tier test fixture `51bbc41f54c3499b6f617c42a0ef3ddef213581a`. Main is at `51bbc41f54c3499b6f617c42a0ef3ddef213581a`.
- An initial production test run reported one failure because the test viewport exceeded the automatic high-tier selection threshold and was correctly classified as balanced. The test fixture was corrected to remain within the high-tier threshold; the subsequent complete build passed.
- Production verification: 1,377 tests passed, 0 failed; TypeScript passed; Vite built in 1.98 s. Render deployment `dep-dcc4c410rdis73dpeah0` is LIVE.
- The existing Three.js vendor bundle warning remains. No measured FPS/GPU improvement is claimed. Browser resize/profile transition inspection and desktop/iPad profiling remain outstanding.


## 2026-12-08 — Part 85: static instancing preserves source render state
- Audited `StaticInstancing.ts` and found that candidate meshes were grouped only by parent, geometry and material. The resulting `InstancedMesh` used `some()` for shadow flags and default layer/frustum settings, so source meshes with different render semantics could be silently changed when combined.
- Extended the batch key with `castShadow`, `receiveShadow`, `layers.mask` and `frustumCulled`. New instance batches copy the common values exactly. Groups that do not contain at least two compatible sources remain ordinary meshes; interactive/protected, transparent, detached and otherwise ineligible meshes retain the existing safeguards.
- Added coverage for mixed cast/receive shadow flags, layer masks and frustum-culling policies. Two initial build attempts failed only in the newly authored tests: the legacy test still expected unlike shadow flags to merge, and the receive-shadow test had not enabled the positive fixtures. Updated the assertions/fixtures and reran the full production build successfully.
- Final verification: 1,381 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 2.01 s. Render deployment `dep-dcc4qp17lnhs73flcog0` is LIVE for commit `3aff89c042a6efdb05a9c78316b8bc11dd1ede1a`.
- No measured FPS, GPU-time or memory improvement is claimed. Browser visual inspection and desktop/iPad profiling remain outstanding.


## 2026-12-08 — Part 86: preserve custom per-object render behavior
- Continued the static-instancing audit. `InstancedMesh` has one shared object-level callback/shadow-override state, so source meshes that provide custom depth/distance materials or custom `onBeforeRender`/`onAfterRender` callbacks cannot safely be merged without losing their individual behavior.
- Added conservative eligibility checks that preserve such meshes as ordinary objects. Default `null`/`undefined` shadow overrides remain eligible. Added regression coverage for custom depth material, custom distance material and custom callbacks.
- First deployment build caught an assumption that Three.js defaulted the custom override fields to `null`; the runtime represents the defaults as nullish, including `undefined`. Corrected the guard to use nullish checks and redeployed.
- Final verification: 1,384 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 2.21 s. Render deployment `dep-dcc55597lnhs73flvuq0` is LIVE for commit `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`.
- No FPS/GPU gain is claimed. Manual browser rendering checks and desktop/iPad profiling remain outstanding.


## 2026-12-08 — Part 87: preserve per-object shadow callbacks
- Audited the Part 86 static-instancing safeguard against Three.js `Object3D` callbacks. Two shadow-map hooks were still unguarded: `onBeforeShadow` and `onAfterShadow`. These are per-renderable-object callbacks; replacing several meshes with one `InstancedMesh` would collapse their invocation to one object and lose the original per-mesh behavior.
- Static candidates with either custom shadow callback are now retained as ordinary meshes, alongside the existing custom depth/distance material and normal render callback exclusions. Added separate regression tests for each shadow callback.
- Production test/build and Render deployment verification pending.

## 2026-12-08 — Part 87: preserve per-object shadow callbacks
- Audited the Part 86 static-instancing safeguard against Three.js `Object3D` callbacks. Two shadow-map hooks were still unguarded: `onBeforeShadow` and `onAfterShadow`. Static candidates with either custom callback are now retained as ordinary meshes, preserving per-mesh behavior. Added separate regression tests for each callback.
- Added `.github/workflows/build.yml` to run `npm run build` on pushes to `main` and on manual dispatch, providing a build-verification path independent of Render's exhausted pipeline quota.
- GitHub Actions run `48144488362` completed successfully: **1,386 tests passed, 0 failed**; TypeScript passed; Vite transformed 96 modules and built in 2.16 s.
- Render attempts for Part 87 remain blocked before build execution by `pipeline_minutes_exhausted`; no Part 87 Render deployment is claimed. Last verified LIVE deployment remains Part 86, `dep-dcc55k2vf9sc738ldfk0`.
- Existing Three.js chunk advisory remains (506.51 kB minified / 128.30 kB gzip). Manual browser/device rendering and performance acceptance remain outstanding.


## 2026-12-11 — Parts 93–95: crew voice and relationship polish
- Part 93 rewrote the early crew exchanges to give each speaker more conversationally distinct phrasing while preserving the same mission triggers, cast, evidence boundaries and scene delivery state.
- Part 94 deepened the existing crew relationship milestones with more personal, responsive dialogue. Relationship thresholds, IDs, signals and persistence schema are unchanged.
- Part 95 added regression coverage for dialogue uniqueness and recognizable character voice traits. Part 92's clearer crew-recording guidance remains in the verified campaign progression.
- Verification is being run through GitHub Actions for the exact `main` revisions. Earlier intermediate runs failed on unescaped apostrophes introduced in authored dialogue; those punctuation issues were corrected in follow-up commits. No manual browser/device playthrough or Render deployment is claimed here.


## 2026-12-11 — Parts 96–98: crew apparition visual refinement
- Part 96 adds layered flight-suit construction details: a front closure, harness webbing, reinforced seams and utility pockets.
- Part 97 adds cheek, eyelid, iris, nostril, mouth and chin geometry to make the face less mannequin-like while retaining the synchronized apparition material and animation pivots.
- Part 98 adds a compact radio/life-support pack, antenna, microphone, belt pouches, individually modeled fingers/thumbs and boot soles.
- Added regression assertions for the new geometry. Exact-revision GitHub Actions verification is running; no Render deployment or manual visual acceptance is claimed. The crew figures are still translucent stylized silhouettes, not photorealistic human models. Naturalized browser speech remains synthetic; recorded human voice acting is not yet supplied.


## 2026-12-11 — Parts 99–101: individual crew visual identity
- Part 99 adds geometric rank bars, nameplates and role patches to distinguish the six established crew identities.
- Part 100 adds role-linked carried props: Case's command slate, Forrest's navigation pad, Mateo's scanner and sample vial, Darren's wrench, Joseph's sensor case; Nicholas remains a radio-only presence by design.
- Part 101 introduces subtle silhouette proportions per character without changing the shared animation pivots, translucent material fade or existing animation behavior.
- Regression tests cover all three changes. These are stylized low-poly translucent crew echoes, not photorealistic humans; recorded actor voice assets remain outstanding.
- Render is still blocked by the workspace pipeline-minute quota. No live deployment is claimed until Render confirms a successful deploy.

- Verification follow-up: corrected the regression test's escaped string delimiters and removed an unreachable Nicholas/3D branch because his catalog entry intentionally remains radio-only. GitHub Actions run `48824131086` passed the full test, TypeScript and Vite production-build gate at `37f60ed75732b45922a7ecde8e7e62da647b5d3a`. A subsequent comment-only cleanup was committed as `5458a5f42b6a1ee9ef472dabdda906c34fa82123`; no runtime behavior changed. Render auto-deploy remains quota-blocked.


## 2026-12-11 — Parts 102–104: audio readability and dialogue delivery
- Part 102 updates sound-caption handling so up to three distinct nearby cues remain visible together; duplicates are suppressed and older items roll off the stack.
- Part 103 makes caption dwell time responsive to text length, bounded between 1.8 and 4.2 seconds, improving readability for longer descriptions.
- Part 104 differentiates the six crew members' interline cadence. Radio-linked speakers now receive a 380 ms static lead-in, allowing the authored static burst to finish before the spoken line begins.
- Added tests for caption aggregation, deduplication, timing bounds, individual crew cadence and radio lead-in. These changes improve synthetic browser voice pacing but do not replace recorded human performances.


## Parts 102–104 verification — 2026-12-11
- Verified cumulative revision `7662ea5a42e3aef894f6b46c4b247260637b4495`; GitHub Actions run `48824598561` completed successfully.
- Automated suite: **1,408 passed, 0 failed**.
- TypeScript check: passed.
- Vite production build: passed (96 modules; 2.07 s).
- A preceding run exposed three test expectation/timing issues; tests were corrected to reflect the 320 ms minimum onboard cadence and one-item minimum caption stack. The final cumulative run passed.
- Render auto-deploy remains blocked by `pipeline_minutes_exhausted`; no live deployment is claimed.


## 2026-12-11 — Parts 105–107: crew motion quality
- Replaced wall-clock oscillators in the crew apparition update loop with encounter-age-driven phases for work gestures, gait and apparition pulse. This prevents time jumps when animation updates are budgeted or temporarily culled.
- Added a low-amplitude breathing signal to the crew pose, applied to the torso pivot. Breathing is phase-distinct, neutral outside the apparition lifetime and modestly amplified by fear/alarm response.
- Added focused tests for the breathing envelope and a source-level integration check that crew oscillations no longer depend on `performance.now()`.


## 2026-12-11 — Parts 108–110: elevator ride refinement
- Added a smoothstep vertical travel curve to the elevator cabin so it accelerates away from a landing and decelerates into the opposite landing without changing the underlying progress or deck-state model.
- Added a finite, bounded travel-speed profile. It is zero at both endpoints and symmetric around the shaft midpoint.
- Connected the speed profile to the mechanical elevator loop: motor pitch and gain now respond to actual cabin velocity rather than remaining at a fixed sound throughout the ride.
- Added tests for easing, speed bounds/symmetry and main-loop/audio integration. The mechanical audio remains synthesized; final recorded sound design and device listening checks remain separate acceptance work.


## Parts 108–110 verification — 2026-12-11
- Verified cumulative revision `152db4219f784003eb2bd0c24d6c4eb5591d3424`; GitHub Actions run `48827654970` completed the test, TypeScript and production-build workflow successfully.
- Automated suite: **1,418 passed, 0 failed**.
- TypeScript check: passed.
- Vite production build: passed (built in 1.61 s).
- Earlier intermediate runs caught an easing-helper formatting issue and an incorrect velocity test bound; both were corrected before the passing cumulative run.
- Render automatic deployment remains blocked by `pipeline_minutes_exhausted`; this source revision is not claimed live.


## Part 111 — First Contact progress continuity
- Corrected a mission-HUD progress defect in `MissionProgressionSystem`: once all three First Contact analysis passes were completed, the stage advanced to the archive station but displayed `0/3`, which looked like progress had reset. First Contact now uses a four-step objective total (three analysis passes plus physical archive review), showing `3/4` while the station review remains outstanding.
- The subsequent Ambush and Survival stages retain their ordered incident-sequence progress values.
- Added regression coverage for each First Contact pass count and the subsequent Ambush/Survival progression. Automated CI verification is pending.


## Part 111 — First Contact progress continuity (verified)
- Corrected a mission-HUD progress defect in `MissionProgressionSystem`: after all three First Contact analysis passes, the stage advances to the archive station but now displays `3/4` rather than resetting to `0/3`. The four-step total includes the physical archive review as the final required step.
- The subsequent Ambush and Survival stages retain their ordered incident-sequence progress values.
- Added regression coverage for each First Contact pass count and the subsequent Ambush/Survival progression.
- Final cumulative verification: GitHub Actions run `48828522148`, revision `085662947eb196d792ef37ac6ea8729e9724d3b5`; **1,420 tests passed, 0 failed**, TypeScript passed and Vite production build passed (2.00 s).
- Render auto-deploy remains blocked before build by `pipeline_minutes_exhausted`; do not treat this revision as live.
