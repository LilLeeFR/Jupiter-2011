# Handoff

## Project state
**JUPITER 2011: THE LAST TRANSMISSION** is an expanded playable Three.js first-person campaign slice, not a finished game. It includes a first-person pre-launch/departure segment with ordered physical dossier checkpoints for planning, crew announcement and launch/Jupiter orbit, followed by the 2016 recovery investigation. The five-chapter campaign director, fifteen recovery/investigation mission stages, twelve active cinematic sequences, crew scenes, forensic cross-references, lower-deck inspections, evidence/debrief flow, post-game archive, engineering/survival systems and hostile prototype are implemented to varying degrees; the playable incident-era sequence, manual acceptance and final campaign completion remain outstanding.

## Repository and live deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Branch: `main`
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: `srv-dc8qeo3m8hqs73c6hde0`
- Auto-deploy from `main`: enabled
- Latest verified gameplay/source commit: `0ba754f825cf5aeb9771dd456dc7bdf0e1798c91` (Part 55 playable pre-launch checkpoints and Chapter 1 narrative integration).
- Latest verified test/integration commit: `0ba754f825cf5aeb9771dd456dc7bdf0e1798c91`.
- Latest verified gameplay LIVE deployment: `dep-dcbh7bkipgvc73aodr30`.
- Latest verified Render build: **1,295/1,295 Node tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.55s`, 95 modules transformed). The existing Three.js chunk-size advisory remains non-fatal.

## Implemented systems
- Vite + TypeScript + Three.js first-person scene, procedural transit spine, six provisional side rooms and command/flight deck.
- Keyboard/mouse, touch joystick/look/actions and Gamepad API controls; rebindable keys, sensitivity and invert-Y settings.
- Flashlight, raycast interactions, pressure doors, communications terminal and a gated engineering restoration sequence.
- Four recoverable crew transmission records, a dossier archive and evidence pickup. Adaptation dialogue is original game text, not canon quotations.
- Survival/save schema v14: bounded health, stamina, flashlight battery and medical-kit inventory; coolant/pressure hazards, vent air reserve, damage, death screen and safe-point restart. Sprinting drains stamina; after sprint release, recovery pauses for 0.9 seconds, then regenerates more slowly while moving (7.5/s) than while stationary (18/s). HUD and inventory show EXHAUSTED/RECOVERING, with RECOVERING shown only after sprinting stops. Legacy saves without the recovery timer default safely; battery-cell pickups preserve the complete survival state.
- Procedural Web Audio ambience, radio static, door motors and confirmation tones with a persistent audio toggle.
- Hostile prototype: relay-gated activation, flashlight-sensitive visual range, geometry-raycast sight occlusion (including closed doors), corridor/room perception, door-aware waypoints, multi-room exit routing, distance-scaled search, crouch stealth, sprint-noise hearing and 10 Hz sightline checks.
- Hostile animation: procedural gait, state-dependent eye glow and alternating telegraphed attacks: quick slash (0.35 s, 18 damage, 1.4 s cooldown) and heavy lunge (0.6 s, 24 damage, 2.2 s cooldown). Leaving contact range cancels the windup. Attack-pattern revision is Render-verified; browser visual acceptance remains NOT RUN.
- Crew-quarters and storage locker hiding: player movement stops, flashlight switches off, and the hostile cannot see or hear the player. The hostile investigates the last position it saw, not the hidden locker. Exiting returns the player to the saved entry position, and a dark concealment overlay plus persistent exit prompt remain visible. Radio static and state-specific warnings signal hostile alert changes.
- Save schema v8 persists sanitized hostile position, mode, alert/search timers, last-known location, attack cooldown and attack windup. Save schema v9 adds validated dialogue-seen IDs. Older saves without these fields safely restore defaults. Hide state itself is transient.
- Six original text-only crew dialogue beats are triggered by progression for all six dossier characters and can be reviewed in the per-character crew radio log. These are original game adaptation lines, not source quotations or voice imitations.
- The mission chronology panel shows the selected fanon dossier timeline from planning to recorder recovery, separates First Contact/Ambush/Survival and labels unsupported incident timestamps unknown.

## Story continuity and character safeguards
- The selected working baseline is the Creepypasta Fanon Wiki / Fanon dossier revision summarized by the Jupiter 2011 Incident archive. It is a fan-created continuity, **not official canon or a real event**.
- The working roster is Case D. Baker, Forrest Waldron, Mateo O. Algo, Joseph J. Bartolozzi, Darren Watkins Jr. aboard; Nicholas Stewart is CAPCOM/Flight Director on the ground.
- Preserve dossier labels: Case survived; Forrest and Darren presumed dead; Mateo missing; Joseph disputed; Nicholas on the ground.
- Mateo's recovery and Joseph's final voice remain contradictory evidence. Do not invent definitive outcomes.
- Do not portray the real creators as having gone to space, died, or participated in a real incident. Do not clone their voices. Use original game dialogue and clearly mark adaptation material.
- The ship floorplan and room dressing are provisional, not canon-verified.

## Verification boundaries
- Automated tests: **75/75 PASS** on the latest verified production deployment.
- TypeScript and Vite production build: PASS.
- Manual browser playthrough: NOT RUN.
- Physical iPad and controller testing: NOT RUN.
- Active-encounter save/reload, locker hiding, door traversal and enemy pacing: NOT manually tested.
- Performance profiling: NOT RUN. The 10 Hz raycast throttle is a code-level optimization, not a measured performance claim.
- Never report the game or a stage as finished based only on automated tests.

## Main remaining work
1. Perform a real browser playthrough: start/continue, engineering sequence, coolant hazard, locker entry/exit, enemy sightline/door/room navigation, telegraphed attack, death/restart and save/reload.
2. Complete hostile navmesh/robust prop avoidance, vents, richer attack types, hiding variety and encounter progression. Expanding eight-point search sweep is implemented and Render-verified; visual browser acceptance remains NOT RUN.
3. Implement physical crew presence, character behavior, relationships and animation; six text-only original dialogue beats are already wired to progression. Expand the timeline only when source-backed details are verified.
4. Build the complete chronological campaign, evidence chain, locations and aftermath from the selected source branch; keep conflicting claims explicitly unresolved.
5. Complete full physics/zero-gravity gameplay, weapons/ammunition, expanded inventory, investigation mode, accessibility and performance acceptance.
6. Test keyboard/mouse, touch/iPad and Xbox-compatible gamepad on actual devices.

## Key project documents
`PROJECT_STATUS.md`, `MASTER_ROADMAP.md`, `DEVELOPMENT_LOG.md`, `CHANGELOG.md`, `TEST_PLAN.md`, `TEST_RESULTS.md`, `LORE_BIBLE.md`, `CHARACTER_DATABASE.md`, `ENEMY_DATABASE.md`, `ENVIRONMENT_DATABASE.md`, `GAMEPLAY_SYSTEMS.md`, `ASSET_REGISTER.md`, `PERFORMANCE_REPORT.md`, `DEPLOYMENT.md`, and this handoff.
\n\n## Latest navigation work — production verified\n- Visibility-graph construction now filters malformed obstacle bounds and scenery outside a three-metre-expanded route envelope, and returns a finite fallback for invalid enemy coordinates. Three regression tests were added. Source commits: 00e7e5d771643ca9188a4098de00b62dbd9bd208 and 192b8c32b21cadaf77293fcca62a09d2b4fd05eb.\n- Source deployment dep-dc8sn3g9kt9s73fbbcbg is LIVE; Render logs confirm 86/86 tests PASS and Vite production build PASS. Browser path quality and performance remain untested.\n

## Maintenance vent implementation — production verified
- `src/game/VentSystem.ts` defines a connected 49.6 m starboard service-duct route with start/end hatch entry, bounded forward/reverse crawl progress, route interpolation and endpoint-only exits.
- `WorldBuilder.ts` builds the duct shell and two interactable hatch targets. `main.ts` handles traversal, keeps look input active, labels the location and treats the player as concealed while inside. The hostile approaches the nearest real hatch and follows the duct to the last heard crawl position; it does not receive live player coordinates while the player is concealed.
- Six new tests were added. Expected suite count 92; wait for Render verification before claiming this slice passes. Browser traversal and collision clearance remain untested.
- Source commit `997af61e1bba6f4dd78fc35a9038b6cfee7fcde2` is LIVE as `dep-dc8spg4tif2c73cfvt70`. Render logs confirm 92/92 tests PASS, TypeScript build gate PASS and Vite production build PASS. Six vent regression tests are included. Browser traversal, collision clearance and visual acceptance remain untested.


## Latest hostile vent routing — verified build, manual test pending
- `enemyVentWaypoint` chooses the nearest real hatch, respects door routing from side rooms, then follows the duct to the last heard position. The player remains concealed and is not live-tracked through the duct.
- Commit `a1b62c65bbba78ec99b1d3ef4901eef7bc96368b` is LIVE as `dep-dc8sqcc84ncc73altuq0`; 96/96 tests PASS, TypeScript and Vite production build PASS. Browser encounter validation NOT RUN.


## Hostile vent crawl animation — verification pending
- `src/game/EnemyAnimation.ts` returns a horizontal low-profile pose and alternating limb movement for duct traversal, plus idle and normal attack poses. `main.ts` applies the pose when the hostile is inside the single service duct.
- The hostile's X/Z route goal now remains at the last known duct location while the player is concealed. Five new tests are included. Wait for Render verification; browser visual validation remains required.


## Latest hostile animation verification
- `EnemyAnimation.ts` supplies horizontal vent crawling, alternating limb movement, idle vent pose and upright attack poses. The main scene applies this when the hostile is within the duct; hidden-player route targeting retains both last-known coordinates.
- Commit `cc5363fc73820db8cc6b9852cf97d76addd212c6` is LIVE as `dep-dc8ss1jdrqsc73dbrcug`; 101/101 tests PASS, TypeScript and Vite build PASS. Manual visual and gameplay acceptance remains outstanding.


## Latest hostile creature rig work — verification pending
- `main.ts` now builds a multi-part skeletal creature with separate head/jaw/neck, spine and rib plates, pelvis, shoulder pivots, upper/lower arms, hands/claws, legs, knees, feet and talons. Limb groups rotate at pivots instead of rotating centered capsules.
- `EnemyAnimation.ts` includes elbow bend, shoulder roll, head yaw and body lean. Search head scanning and attack telegraph channels are integrated. New tests added; await Render verification. Browser appearance and vent clearance still need manual acceptance.

## Latest verified change — 2026-12-03
The hostile animation pass now has separate slash/lunge phase curves and articulated jaw, wrist, shoulder, elbow, and torso channels. Current verified main commit: `07439250cb180e66e9fdd12537a54a6f24e7dc98`. Render build: 108 tests passed, TypeScript gate passed, Vite production build passed; deployment live. Do not treat automated pose tests as visual acceptance: browser playtesting and device checks remain outstanding.

## Latest in-progress change — 2026-12-03
Hostile attacks now retain a short post-impact recovery pose (0.32s slash / 0.55s lunge), with no repeated damage during recovery and cancellation on range escape. New tests cover these cases. Awaiting Render build verification for this latest commit.

## Latest in-progress update — 2026-12-03
Hostile perception now responds to graded movement noise (walk/sprint/crouch) rather than sprinting alone. New tests cover walking investigations, crouch suppression and quiet movement. Awaiting Render build verification for the latest changes.

## Latest verified deployment — 2026-12-03
Graded hostile footstep perception is live. Final source commit `c3c7fbe66c56f06da095e17f649b2a17f8033770`; Render deployment `dep-dc8t1fg9kt9s73fbitng` is LIVE. Build reports 114/114 tests passing and Vite production build passing. Sprint compatibility regression found during rollout was fixed before this live deployment. Manual browser/device playtesting has not been performed.

## Latest in-progress update — 2026-12-03
Hostile search behavior refined: the creature inspects the last-known location before sweeping an eight-point perimeter at a slower cadence. New tests cover pause, waypoint sequence and radius expansion. Awaiting Render verification.

## Latest verified gameplay deployment — 2026-12-03
Hostile last-known-position inspection and measured perimeter search are live. Source commit `bacfce99934f01e6400f1c0f5abbdf3c5942dd8e`; Render deployment `dep-dc8t3ics728c73fhbg6g` is LIVE. Build reports 116/116 tests passing and Vite production build passing. Manual browser/device validation has not been performed.

## Latest in-progress update — 2026-12-03
Hiding-place investigation has been implemented: the creature can pause to inspect a hiding space it physically reaches, but does not automatically reveal the player. Hide coordinates and AI inspection progress are tracked separately from the player's return position. Awaiting build verification.

## Latest verified gameplay deployment — 2026-12-03
Fair hiding-place inspection is deployed. Render deployment `dep-dc8t4fjdrqsc73dc1c50` is LIVE; source/docs commit `9361b2dab064241905d2dd05dd9ddeb7d965d089`; build reports 119/119 tests passing and Vite production build passed. Latest code commit `61d6b87bd8196169be91ddb3d30dabe9738c89df`. Manual browser/device validation remains outstanding.

## Latest in-progress update — 2026-12-03
Hostile search patterns now vary deterministically by last-known location, retaining the same expanding perimeter and timing. Tests and Render build verification pending.

## Latest verified gameplay update — 2026-12-03
Search patterns now vary deterministically by last-known location. Render deployment `dep-dc8t517avr4c73fnp9vg` is LIVE for source commit `3c070c27d2bc1a82f36ae942086da0d6d8282888`; 119/119 automated tests passed and Vite production build completed. Manual visual/browser/device validation remains outstanding.


## Latest implementation in progress — environmental sound investigation
Added `NoiseSystem.ts` and integrated event emissions for doors, terminal use, engineering repairs/circuit activation and evidence/transmission recovery. Hostile AI can investigate the event's source location using a short-lived, distance/intensity-limited acoustic cue; active visual pursuit has priority. Tests were added for event lifecycle and AI response. Check the latest Render build/deployment and update this handoff with verified test totals before claiming this feature is live. Manual browser/audio/device validation remains outstanding.


## Environmental sound investigation — verified 2026-12-03
The feature is live at `https://jupiter-2011-last-transmission.onrender.com`. Render deployment `dep-dc8t8nobhdps73do4gkg` is LIVE for commit `5cb8900a640ca7d8facb2a1835e37af712148feb`; build logs confirm **129/129 tests passed**, TypeScript completed and Vite assets were generated. New source: `src/game/NoiseSystem.ts`; tests: `tests/noise-system.test.mjs` and additions to `tests/enemy-system.test.mjs`. Manual browser/audio/device testing is not performed. Continue next with richer environmental disturbance sources and validate AI response in actual gameplay.


## Latest work — coolant machinery alarm (verification pending)
Added recurring coolant fault alarm pulses at the valve source, a two-tone synthesized player warning, and a pulsing red beacon. The hostile can investigate the alarm source without learning the player's position. Repairing coolant flow stops the pulses/beacon. Tests added in `tests/noise-system.test.mjs` and `tests/audio-manager.test.mjs`. Check Render logs/deployment before marking this work verified; manual gameplay/audio checks are still required.


## Coolant machinery alarm — verified 2026-12-03
The alarm is live in the browser build. Render deployment `dep-dc8takune75s73a0enf0` is LIVE for commit `02f66bd2f9a095804d18b9b484ba0c0ec7285dbe`; build logs confirm **134/134 tests passed** and Vite production assets generated. The active coolant bypass now emits immediate and recurring sound from the valve, plays a two-tone player warning and pulses a red point light; repair stops future warnings. New coverage is in `tests/noise-system.test.mjs` and `tests/audio-manager.test.mjs`. Manual gameplay/audio/device checks remain unperformed.


## Follow-up visual feedback — coolant leak vapor
Added a small animated 24-particle plume around the faulty coolant bypass. It is visible only while coolant flow is unrepaired and disappears after repair. Changes are in `src/game/WorldBuilder.ts` and `src/main.ts`; Render build verification pending.


## Coolant vapor visual verification — 2026-12-03
The plume implementation is included in the LIVE deployment `dep-dc8tb7bn47kc73c21l2g` for commit `1b87ad532a6561620ad599b9e20615b93797e467`; the Render build passed **134/134 tests** and generated Vite production assets. Documentation commit `0771711f1dcf070d58995933018b9b15fc869c71` also reached LIVE. Manual in-game visual inspection remains outstanding.


## Latest verified change — acoustic propagation
- `NoiseSystem.ts` assigns different effective propagation radii to machinery, doors, repairs, terminals and evidence handling; the strongest audible event includes its range.
- `EnemySystem.ts` respects that event-specific range when investigating environmental disturbances. Visual pursuit priority is unchanged.
- Render deployment `dep-dc8tfms1fsvs73focsq0` is LIVE for commit `a04cd5055d885e0ff39bc04d255a67117b5a558b`; **136/136 automated tests PASS**, TypeScript and Vite production build PASS.
- Manual browser/audio/gameplay/device testing has not been performed. Next: continue expanding environmental events and hostile investigation behavior, then pursue the outstanding full-story, level, asset and device-validation work.


## Pending verification — hostile search pacing
- `EnemyNavigation.ts` now holds each perimeter search waypoint for 6.5 seconds and expands the search radius every four legs (26 seconds). The initial 1.2-second last-known-position inspection remains.
- Regression tests were added for dwell stability, phase transitions, eight-point uniqueness and radius expansion.
- Source commits: `d5255077edb108871ea81f0245050f440549fd82`, `f1df464f817675d0c8d783fe989f208da9784628`, `8ec9f614a94b15c63731c961669de3064df26332`.
- Render test/build verification and deployment are still pending. Do not claim this change is live until the deployment for the latest `main` commit reaches LIVE.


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


## Latest continuation point — 2026-12-03
Recent hostile AI changes: pursuit movement follows the safe route waypoint instead of steering directly through geometry; obstacle-corner candidates and visibility-graph nodes are constrained to hull bounds x -13.7..13.7 and z -80.8..8.9. Tests cover safe-waypoint pursuit, direct fallback without a waypoint, and forward/aft hull-edge detours. Render deployment `dep-dc8ueoau06gc73ch2fcg` is LIVE; 164 tests pass, 0 fail, TypeScript and Vite build pass. Manual browser, touch, controller, doorway, and vent encounters are still unverified. Continue by reviewing live pursuit route recalculation, doorway transitions, vent entry/exit behavior and physical collision in the actual browser game; do not claim these systems are complete based only on unit tests.

## Latest continuation update — 2026-12-03
Hostile navigation now selects the nearest qualifying pressure doorway instead of the first array match. When a route destination is embedded in an obstacle, candidate projection corners are filtered to stay inside the playable hull. Regression coverage includes multiple nearby doors and embedded targets near forward/aft boundaries. Render deployment `dep-dc8ufieba5cc739g26lg` is LIVE; 167 tests pass, 0 fail, TypeScript and Vite build pass. Manual doorway, vent and full in-game pursuit testing remains outstanding.

## Latest continuation update — 2026-12-03
Vent-system hardening is complete: crawl distance is calculated from route length, exit coordinates derive from route endpoint direction, malformed routes and invalid entry sides are rejected, and corrupted progress cannot trigger an exit. Main now supplies the active vent route during crawl updates. Render deployment `dep-dc8ugj67696c739fng80` is LIVE; 171 tests pass, 0 fail, TypeScript and Vite build pass. Manual gameplay validation remains outstanding.

## Latest continuation update — hostile collision
Added and integrated `src/game/EnemyCollision.ts`. Hostile movement uses incremental substeps and axis-separated collision against static obstacle rectangles, allowing wall sliding while preventing tunnelling and enforcing hull bounds. The first implementation failed three tests; root cause was stepping over a blocked obstacle after a rejected absolute-position sample. The incremental movement correction now passes all tests. Render deployment `dep-dc8uifp5efls73ce5tk0` is LIVE for commit `f0b062e04ac154f1fde0dab2423ef1f8c4861a4a`; 176 tests passed, 0 failed, TypeScript and Vite build passed. Manual gameplay and dynamic door collision validation remain outstanding.

## Latest continuation update — dynamic pressure doors
The hostile collision system now merges static scenery with currently active door-leaf colliders every simulation tick. Closed doors block; open doors are removed from the collision set. The route planner uses this refreshed set, and the door interaction refuses closure when either player or hostile occupies the threshold. Added three regression tests. Render deployment `dep-dc8ujdsfe5mc73fabplg` is LIVE for commit `98901080fb7d758055d58b4e3663b9ee539c41f9`; 179 tests passed, 0 failed; TypeScript and Vite build passed. Manual gameplay validation remains outstanding.

## Latest continuation update — hostile doorway clearance
Tightened the hostile's doorway alignment tolerance from 1 m to 0.35 m before it crosses an open pressure-door threshold. This applies on both room-side and corridor-side approaches; closed doors still block passage. Added three regression tests. Render deployment `dep-dc8ulukh2j6c73atts2g` is LIVE for commit `4cb01b64256c7de2702b33424b30f8fee87c8d9e`; 182 tests passed, 0 failed; TypeScript and Vite build passed. Manual in-game traversal remains unverified.

## Latest verification addendum — doorway geometry
Added mirrored left-side doorway tests and a path-planner fixture matching the actual bulkhead gap and open pressure-door leaf bounds. Latest Render gameplay deployment `dep-dc8umnppa3es73fad320` is LIVE for commit `de28b7a9e1a37da07ea2fd898ed487f17af00d65`; 184 tests passed, 0 failed; TypeScript and Vite build passed. The latest code is on `main`; manual traversal still needs real gameplay validation.

## Latest continuation update — hostile movement-facing
The hostile now turns toward its actual collision-resolved movement direction rather than looking at the player while moving laterally around obstacles. A smooth shortest-arc yaw function handles angle wraparound and invalid inputs. Render deployment `dep-dc8unqvpmjuc73a47vb0` is LIVE for commit `5bf22f98ba087a3ccbdea88c40c47d5f3bce790c`; 189 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual validation remains outstanding.

## Latest continuation update — movement-aware creature gait
Creature locomotion now derives from collision-resolved displacement rather than AI mode. It stops walking in place when blocked and scales gait cadence/amplitude with measured speed, including vent crawling. Added three regression tests. An initial integration build caught an unused variable; fixed the call site and verified the corrected commit. Render deployment `dep-dc8uqb6q1p3s73b6d1ug` is LIVE for commit `4cf9a77f1a32006eefe9ae79dad4b072a3503d05`; 192 tests passed, 0 failed; TypeScript and Vite build passed. Manual animation review remains outstanding.

## Latest continuation update — articulated hostile lower limbs
The creature rig now has separate knee and ankle/foot pivots. Lower-limb animation flexes through the walking gait, adapts to vent crawling, settles when still, and braces for attacks. Added three regression tests; corrected missing upright-pose fields after the first integration build caught them. Render deployment `dep-dc8ur69pa3es73fafuvg` is LIVE for commit `1f7ce9de6da452b613b7c74bf006c6fe1f77d4a2`; 195 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual review remains outstanding.

## Latest continuation update — chest breathing and attack tension
Added visible chest expansion/relaxation to the hostile's idle and vent poses, with a stronger tension envelope during attack windup. Added three regression tests; the first run caught overlap between idle and attack ranges, which was corrected before the live build. Latest Render deployment `dep-dc8us949v7es73b97kq0` is LIVE for commit `ed3c2ea949cb1612785eb506d150d77399ea1d2c`; 198 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual review remains outstanding.

## Latest continuation update — neck follow-through
Added bounded secondary neck movement that follows head yaw/pitch during scans and attack poses. Two regression tests cover reduced follow-through and invalid/extreme input handling. Latest Render deployment `dep-dc8uspb1r82c73etf77g` is LIVE for commit `776a79f314cec96fdab4ceccb8fcd962de1f5792`; 200 tests passed, 0 failed; TypeScript and Vite build passed. Manual visual review remains outstanding.


## Latest continuation point — 2026-12-03
The newest verified feature is smooth hostile animation transition blending. `src/game/EnemyAnimation.ts` exports `blendEnemyPose`, and `src/main.ts` applies the smoothed pose each simulation tick, resetting it on a fresh session. Three tests cover interpolation, convergence and invalid input. Latest LIVE Render deployment: `dep-dc8uu88m7kps73f3gfrg`; source commit `335f61c8481b1728f1eb67dd64fbce6e027b8769`; 203 tests passed, 0 failed; TypeScript and Vite production build passed. The earlier missing test import and test assertion issue were corrected before this deployment. Do not claim visual acceptance: browser creature animation, attack transitions, vent posture and doorway traversal still require hands-on testing. Continue with higher-quality creature animation/articulation and prioritize an actual browser QA pass when available.


## Latest continuation point — 2026-12-03
The latest verified gameplay change adds subtle gait-phase-driven lateral weight transfer and torso counter-rotation to upright creature movement, with a reduced independent profile for vent crawling. The changes live in `src/game/EnemyAnimation.ts`; two tests were added in `tests/enemy-animation.test.mjs`. Latest LIVE deployment: `dep-dc8uuv6i1gcs73fefqtg`, commit `a252bfbf18c9d7d63e9c4c15f67781790222a0f6`; 205 tests passed, 0 failed; TypeScript and Vite production build passed. The existing Three.js chunk-size advisory remains. Do not claim visual acceptance: actual browser review of gait, creature silhouette, attack animation and vent crawl is still outstanding.


## Latest continuation point — hostile repeated-attack fix (2026-12-03)
Fixed a significant combat timing defect in `src/game/EnemySystem.ts`: `attackCooldown` now decreases by the clamped simulation delta on each active AI tick. Before this fix, the hostile could attack once and then never attack again because the cooldown was never reduced. Added two tests in `tests/enemy-system.test.mjs` for per-tick cooldown countdown and the next alternating lunge attack. Gameplay source commit `ed1bf4b94928996d85aa6b72ce8184fdfe49267d`; test commit `8974a797a76db86c94d069d1a4de0a04276119a4`. Render deployment `dep-dc8v42d69vvs73c6lck0` is LIVE with 207/207 tests passing, TypeScript and Vite production build passing. Existing bundle-size advisory remains. Manual combat/browser/device validation is still required. Continue with a broad hostile AI state-machine audit and real gameplay QA; do not infer complete game status from automated tests.


## Latest continuation point — 2026-12-03
Latest verified gameplay change: damped secondary neck follow-through for the hostile creature. `src/game/EnemyAnimation.ts` exports `blendEnemyNeckPose`; `src/main.ts` keeps a smoothed neck pose and applies it separately from the head rotation. Tests cover lag, convergence, and invalid timing. Latest integration commit: `847f23e449c13f51fc2c710fdac3e49bcd28c4ab`. Render deploy `dep-dc91hsc3s6es73ad0de0` is LIVE with 209 tests passing and a successful Vite production build. Next quality work should prioritize manually reviewing the creature rig/locomotion in-browser, then fix any observed issues before adding further procedural detail. Do not claim visual validation without performing it. The full game is not complete.


## Latest continuation point — 2026-12-03
Latest verified gameplay change: hostile obstacle collision uses exact closest-point circle-vs-rectangle clearance rather than a square-expanded rectangle. The .38 m radius, swept substeps, and hull bounds remain. Regression tests cover both safe diagonal clearance and genuine corner collision. Latest test commit `aadc0fb70fa943a23121503db789b5b620bf67ff`; Render deployment `dep-dc91j32fj3vc73b6e0fg` is LIVE with 211 tests passing and a successful production build. Next work should continue to prioritize observed navigation and collision quality; manually test actual doors and room props before claiming the pathing is visually or physically validated. Full game remains incomplete.


## Latest continuation point — 2026-12-03
Latest verified gameplay change: alternating hostile foot placement. `enemyFootPlacements` provides independent swing-foot lift and ankle counter-rotation; `src/main.ts` applies each foot's transforms and suppresses lift during vent crawl and attack bracing. Three regression tests cover alternation, compensation, and invalid inputs. Latest integration commit `5d76fed35b18a5d1011b952ba94a2269f3551673`; Render deployment `dep-dc91jpdb47ls73fq7tk0` is LIVE with 214 tests passing and a successful production build. This is not full world-space foot locking; visually inspect floor contact in browser before claiming realistic planting. Full game remains incomplete.


## Latest continuation point — 2026-12-03
Latest verified gameplay change: recovery-timer-driven hostile impact recoil. `enemyPose` accepts `attackRecoveryRemaining`; main passes `enemyState.attackRecovery`. Torso/head counter-recoil, torso twist unwind, and arm/wrist relaxation create follow-through; lunge response is stronger than slash. Final gameplay commit `b479621834b96a139b4cd1893e65abc464b0034a`; Render deployment `dep-dc91krut2fps73fqdmmg` is LIVE with 217 tests passing and a successful production build. Earlier intermediate builds failed due to caught test/code defects; they were fixed before this verified deployment. Visual in-game validation remains outstanding. Full game remains incomplete.


## Latest continuation point — 2026-12-03
Latest gameplay addition: screen-space damage vignette. `src/game/DamageFeedback.ts` provides bounded pulse accumulation and time-based decay; hostile damage and coolant exposure trigger it. `index.html` adds `#damage-vignette`, `src/style.css` styles the non-interactive radial overlay, and `src/main.ts` drives opacity each frame. Three tests added; Render reported 220 passing tests and a successful production build. Integration commit `f3bb66f98257b3136b637630cf0466208c64acdf`; deployment `dep-dc91lql76cfc738l7f40` was still in progress at documentation time. Confirm LIVE status before representing the deployment as complete. Manual visual and accessibility review remain outstanding.


## Latest continuation point — ten-stage survival/accessibility batch
Ten focused stages are complete. Survival timing/state and medical inventory are now finite-safe; medical kits cannot revive zero-health states; health is classified stable/injured/critical; coolant hazard coordinates/timing/cooldown are guarded and use the central damage helper; vignette fading is exponential and frame-rate independent; a persisted Reduce Flashing Effects setting scales the vignette to 25%; the HUD announces health changes and applies injured/critical styling without rewriting its live region every frame. New tests bring the Render suite to 228 passing, 0 failing. Latest source commit `c89ce6f5f58da983cc8f7fdcdfccde8fc535a214`; deployment `dep-dc91stqfj3vc73b6jvi0` LIVE. Manual browser and accessibility checks remain required.


## Latest continuation point — ten-stage input/movement batch
Ten stages complete: analog clamp/deadzone helpers reject invalid values; gamepad sticks use radial deadzones; PlayerController sanitizes axes, look values, sensitivity and dt; movement uses exponential response; 30/60 Hz consistency is tested; InputManager resets on blur/hidden page; page-hidden UI resets touch state; joystick, look, sprint and crouch clean up pointer capture loss/cancel. Final commit `f999f11b4eda77009f6f3af653bea499a6edca41`; Render deployment `dep-dc92csu7bikc738gritg` LIVE; 235 tests passed, zero failed; TypeScript/Vite passed. Manual device tests remain required.


## Latest continuation point — ten-stage player collision fidelity batch
Player collision was refined in src/game/PlayerController.ts: the horizontal body now uses circular clearance against rectangle obstacles; vertical overlap respects standing/crouch body height; inactive or malformed colliders are ignored safely; exact tangent contact has a small tolerance; swept movement uses 0.04 m substeps; and the full player radius is kept inside hull bounds. Regression tests cover safe vs blocked corners, wall sliding and clearing a wall endpoint, low-machinery crouch passage, invalid bounds, diagonal speed and frame spikes. The first wall-slide test expected the player to remain blocked after passing the wall end; that test was corrected to verify both the blocked and clear phases. Latest commit a6ccfcb36c30a566a6fd80d82bde43c721aa55c7; Render deployment dep-dc92fd6c6qcc73dl1elg LIVE; 249 tests passed, zero failed; TypeScript/Vite build passed. Manual desktop/iPad visual acceptance remains required. Full game remains incomplete.


## Latest continuation point — ten-stage input reliability batch
`src/game/InputManager.ts` now ignores keyboard gameplay input from editable controls and IME composition; prevents browser defaults only for currently assigned bindings; sanitizes touch axes/actions and pointer-look deltas; safely polls gamepads when the API is absent or throws; treats malformed axes/buttons as neutral; accepts analog button thresholds with one-shot edges; and recovers from stale/disconnected controller slots. Rebinding and restoring defaults clear stale held/edge state. `tests/input-manager.test.mjs` adds 12 focused regression tests. An initial test run found that Node ESM needed the explicit `./bindings.ts` import; this was corrected. Latest commit `0712b3936942e59070a6965970bfddaf964ff308`; Render deployment `dep-dc92h93rjlhs73fgam20` LIVE; 261/261 tests pass, TypeScript and Vite production build pass. Physical controller, iPad and accessibility testing remains outstanding; full game remains incomplete.


## Latest continuation point — ten-stage interaction visibility batch
`src/game/InteractionVisibility.ts` exports the pure `interactionVisible(targetDistance, blockerDistances, epsilon=.08)` policy. `src/main.ts` now raycasts opaque world meshes after finding a reticle target, excludes the target object itself, and only exposes the target as nearby when no nearer world mesh blocks it. Tests cover clear/blocked paths, blockers behind the target, multiple blockers, coincident surfaces, tolerance edges, malformed blocker distances and invalid target/tolerance values. Render verification: 271/271 tests passed, TypeScript and Vite production build passed. Gameplay commit `18ebcfac819ea4fc6895ddd5f2bfb1e766c460ea`; deployment `dep-dc92iia1rhus73dajd6g` LIVE. Manual desktop/iPad interaction testing remains outstanding; game is not complete.


## Latest continuation point — interaction hitbox hardening
`src/game/InteractionTargets.ts` validates finite hitbox coordinates and positive finite dimensions, sets stable name/userData metadata, uses invisible/no-depth-write material settings while preserving double-sided raycasting, computes geometry bounds and disables frustum culling. `disposeInteractionHitbox(mesh)` detaches and disposes the mesh's geometry/material. `tests/interaction-targets.test.mjs` now includes 12 targeted cases. Final Render verification: 281/281 tests pass, TypeScript and Vite production build pass. Gameplay commit `f0a4be5a4c633e2f9b27b60bf8f374f6e7d0bfdb`; deployment `dep-dc92kbgm7kps73fee8gg` LIVE. Manual desktop/iPad interaction testing remains outstanding; the game is not complete.


## Latest continuation point — pressure-door transition integrity
`src/game/DoorInteraction.ts` exports `doorIsOpen` and `resolveDoorToggle`. The planner validates finite current rotation and a usable signed open angle, distinguishes open/closed transitions, refuses to close on an occupied threshold, and returns the collider activation state. `main.ts` applies a provisional close transform to calculate the door volume, checks it against the player and hostile body bounds, then either restores the original rotation unchanged or commits the plan and collider bounds/state. `tests/door-interaction.test.mjs` covers the pure planner. Final Render verification: 292/292 tests pass; TypeScript and Vite build pass. Gameplay integration commit `6fcbbe044ab26b00441c4d11bbb66e6e9fb91fa9`; deployment `dep-dc9c1eu9d1ac73e2q7og` LIVE. Manual in-browser pressure-door and enemy-crossing tests remain outstanding; the game is not complete.

## Latest continuation point — character voice and audio batch
`src/game/VoiceSystem.ts` defines six original crew voice profiles and parses recovered recorder transcripts into spoken speaker/text lines while ignoring bracketed sound/recorder cues and adaptation disclaimers. `AudioManager.ts` provides queued Web Speech playback, per-speaker voice settings, stop/cancel behavior and procedural effects. `main.ts` starts spoken playback when a recording is opened, supports replay/stop controls, speaks recovered archive dialogue and newly triggered radio lines, and triggers movement-synced footstep, vent crawl, pickup, repair, injury, hostile vocal and coolant leak sounds. `tests/voice-system.test.mjs` adds eight tests for distinct profiles, speaker mapping, stage-cue filtering and all four current recordings. Final Render verification: 300/300 tests pass, TypeScript and Vite production build pass. Commit `d8fed5dc344cb1f84ba92c3d41b4aa1e30a20e01`; deployment `dep-dc9c8vgm7kps73fql320` LIVE. Important limitation: voice synthesis uses installed browser/device voices and pitch/rate variation, not professional fixed voice performances. Real character voice assets, full Foley, enemy footfall/attack layers, room-specific ambience and manual desktop/mobile audio QA are still outstanding. Do not call audio complete.


## Latest continuation point — hostile movement and attack audio follow-up
`src/game/EnemyAudioSystem.ts` schedules hostile cues from actual collision-resolved movement, AI mode, attack windup/recovery and player distance. `AudioManager.enemyCue` synthesizes separate footfalls, vent scrapes, search calls, pursuit breathing/growl, slash/lunge windups and impacts. Cue cadence prevents per-frame repeats; distance attenuates them, and opaque sight blockers lower gain and low-pass the sound as a provisional occlusion proxy. Nine focused tests were added. Final Render verification: 309/309 tests pass, TypeScript and Vite production build pass. Latest main commit `6b4c695eb95ef3e7f99144921459526a95260ab1`; deployment `dep-dc9cg760tbcc73dg33og` LIVE. The effects remain procedural prototypes, not recorded Foley; room/door acoustic propagation, final audio assets and manual desktop/mobile/headphone QA remain open. The game is not complete.


## Latest continuation point — room-specific ambient audio batch
Added RoomAudioSystem.ts with nine room profiles and world-position mapping; AudioManager synthesizes a continuous tone and filtered-noise bed and crossfades parameters smoothly. main.ts selects the room from the player's current location, uses a dedicated vent profile during duct traversal, and raises intensity during coolant danger/hostile pursuit. Added ten tests in room-audio-system.test.mjs. Source and documentation changes are committed; final Render build verification is pending. Procedural room beds are prototypes, not final recorded ambience. Manually verify mix, audio-toggle lifecycle, dialogue intelligibility and desktop/mobile playback before calling this batch released.


## Latest continuation point — room-specific ambient audio batch (verified)
RoomAudioSystem.ts defines nine ambience profiles and maps the player's position to the transit spine, six side compartments, command deck or maintenance vent. AudioManager generates one continuous oscillator layer and one filtered-noise layer, with smoothed room/danger transitions; main.ts selects the profile and raises ambience intensity for coolant danger/hostile pursuit. Ten tests in room-audio-system.test.mjs cover all mappings, distinct profiles, vent override, invalid positions and danger normalization. Render deployment dep-dc9ciunrj1gc73bkgv9g is LIVE; 319/319 tests passed, TypeScript and Vite production build passed. The Three.js chunk-size advisory remains non-fatal. This is procedural prototype ambience, not final recorded room tone. Manual desktop/mobile/headphone listening, audio-toggle lifecycle and dialogue-mix checks remain required; game remains in development.


## Latest continuation point — dialogue intelligibility mix
AudioMixSystem.ts provides a pure normalized gain policy. AudioManager ducks the current room's tonal/noise layers while voice lines play and restores the active room/danger target after speech ends or is stopped. A quiet ambience bed remains beneath dialogue; danger reserves additional headroom. Transcript whitespace normalization was corrected. Ten tests are in audio-mix-system.test.mjs. Render verification pending; manually check voice/ambience balance on desktop, mobile Safari and headphones. Browser speech remains a prototype, not final cast recordings.


## Dialogue-aware mix — final verification
The dialogue-aware mix batch is verified and LIVE in Render deployment dep-dc9ckq3rjlhs73ft4qpg (commit 635c043a896bf077b8d41e8e9d16c8a36607fbe1). Render reports 329/329 tests passing, TypeScript passing and Vite production build passing. The initial incorrect gain expectation in a test fixture was corrected without changing the implementation. Continue by addressing further core gameplay systems and audio propagation; manual audio listening and final voice performances remain outstanding.


## Latest continuation point — mission progression
MissionProgressionSystem.ts defines the mandatory progression: diagnostics, sealed maintenance case, fuse, auxiliary bus, coolant bypass, life-support regulator, communications relay and recovery of all four available crew transmissions. main.ts now derives HUD objectives from terminal/evidence/engineering/recording state and refreshes the objective when evidence or recordings are collected. Eleven tests in mission-progression-system.test.mjs cover stage order, gates and completion. Render verification pending. Continue by checking build logs, correcting any failures, then add more gameplay content; manual full-session playthrough and save/load checks remain necessary.


## Mission progression — final verification
The mission progression batch is LIVE in Render deployment dep-dc9cml68bjmc738pfoag (commit eb0dd2582f3ce19ce98b1fa98cc10f9ee5aba229). Render confirms 340/340 tests passing, TypeScript compilation and Vite production build passing. Two stale engineeringObjective references were caught by the first TypeScript build and corrected. Mandatory progression: diagnostics → maintenance case → fuse → auxiliary bus → coolant bypass → life-support regulator → communications relay → all four crew transmissions. Continue by implementing a complete debrief/post-game investigation and manually verifying a fresh save through completion and reload.


## Latest continuation point — post-incident investigation board
InvestigationBoardSystem.ts catalogs five files (maintenance case plus four crew transmissions) and three competing, non-canonical hypotheses. The board is accessible from the menu and field inventory; it displays locked/recovered evidence, assessment counts, transcript shortcuts, persists selected theory and unlocks chronology after all five files are found. eleven tests cover evidence and theory logic. Build verification pending. Next: resolve build issues, verify deployment, then develop a richer final debrief and post-game exploration state. Manual fresh-session and browser-storage testing remain required.


## Investigation board — production verification
The investigation board is LIVE in Render deployment dep-dc9col6g51as73aq7n30 (code commit 66069af23a2027bb3c434a0a41903749e3dcbe7f). Render confirms 351/351 tests pass, TypeScript compilation and Vite build pass. The first TypeScript issue on the chronology button was corrected. Manual browser checks for localStorage persistence, transcript links and full archive unlock remain outstanding. Next priority: richer final debrief and post-game exploration state.


## Latest continuation point — final incident debrief
DebriefSystem.ts implements evidence → chronology → assessment → closing. It is gated behind all five recovered evidence records, produces theory-specific findings/counter-indicators with unresolved conclusions, and persists review progress separately from the gameplay save. eleven tests cover the state machine and report logic. Production verification pending. Next: verify deployment, then build a distinct post-game exploration state. Manual save/reload and desktop/touch walkthroughs remain required.


## Final debrief — production verification
The four-part incident debrief is LIVE in Render deployment dep-dc9cql6g51as73aq95b0 (commit e04c4f0154e540f6d8058882c95b2c606fa75fe9). Render confirms 362/362 tests pass, TypeScript compilation and Vite production build pass. It is gated behind all five evidence files and supports ordered evidence, chronology, theory assessment and closing review. Progress persists in a separate localStorage record. It is a text-based dossier debrief, not a final cinematic. Manual desktop/touch and save/reload QA remain outstanding. Next: build a distinct post-game exploration state with new explorable content and interactions.


## Latest continuation point — post-incident exploration gallery
Initial archive implementation used three fragments; the current archive has four: window-log, flight-recorder, crew-memorial and signal-echo. The fourth requires observation-array power. The archive is debrief-gated and persists fragments independently. Part 31 adds a seventh cinematic after all four are preserved. Current Part 31 production verification: 1,148/1,148 tests, TypeScript and Vite PASS; Render deployment dep-dcbd0kk9v7es738sgd80 LIVE. Manual traversal, ending playback, touch and save/reload QA remain outstanding.


## Post-incident exploration gallery — production verification
The gated forward observation gallery is LIVE in Render deployment `dep-dc9cu5rrjlhs73ftkh0g` (source commit `5e1cbb4db47ec6e6252ccda31ce39e4c322179b9`). Render confirms 372/372 tests pass, TypeScript compilation passes and Vite production build passes. The gallery has a sealed pressure bulkhead, physically solid observation window and three optional archive discoveries with independent persistence. Ten postgame tests are included. Manual traversal, touch, door occupancy and save/reload QA remain outstanding. Next: expand optional environmental storytelling and conduct hands-on traversal testing.


## Latest continuation point — observation-array restoration puzzle
GalleryPowerSystem.ts adds the ordered isolate → route → stabilize procedure, reset handling, defensive localStorage restoration and progress calculation. The forward gallery has a physical console and animated switch levers; successful restoration changes the gallery lighting and unlocks a fourth archive fragment, the cached return pulse. Postgame progress now tracks four fragments. Nine puzzle tests plus archive tests were added. Production verification pending. Manual full-gallery console, lighting, cache-unlock and reload QA remain outstanding. Next: verify deployment, then improve postgame environmental storytelling and perform a complete walkthrough.


## Observation-array restoration — production verification
The three-stage observation-array puzzle and fourth power-gated return-pulse discovery are LIVE in Render deployment `dep-dc9d0ru8hq8s73dfl17g` (commit `b3a120ad2feae5b50e6c580d91a1e6e4715b3bed`). Render confirms 382/382 tests pass, TypeScript compilation passes and Vite production build passes. The physical switch levers reflect saved progress; successful restoration changes gallery lighting and unlocks the return trace. Power and fragment progress persist separately. Manual console, lighting, unlock and reload QA remain outstanding. Next: improve the gallery's environmental storytelling and complete a hands-on postgame walkthrough.


## Latest continuation — postgame integrity correction
The gallery power state now restores from `jupiter2011-gallery-power-v1` at startup and physical switch visuals are synchronized immediately. Archive preservation validates against the complete catalog, fixing the fourth return-pulse fragment. A shared availability rule and the domain recovery function both enforce that the return pulse requires completed array power, while all fragments require a sealed debrief. New Recovery clears debrief/archive/array progress; Continue Recording preserves it. Render deployment `dep-dc9d5qrv73ms73824r10` is LIVE for commit `c763cae849959530b6fbd731f5b082d09e349f01`, with 389/389 tests, TypeScript and Vite passing. Manual browser reload, switch-state visuals and full gallery walkthrough remain outstanding.


## Current work — environmental exploration survey
The latest source changes add src/game/ExplorationSystem.ts and tests/exploration-system.test.mjs. Nine zones have individual environmental notes. Entering a zone unlocks its note in the new inventory survey archive and increments the HUD counter. Survey state uses jupiter2011-exploration-v1, resets on New Recovery and persists through Continue Recording. Fifteen automated tests were added. Source commit 9055101d49d4d4ae8f188bc07458d1cc21ca25c3 is LIVE on Render as dep-dc9dcfmmhmes738caae0; 404/404 tests passed, TypeScript and Vite build passed. Hands-on browser traversal, reload and New Recovery acceptance remain NOT RUN.


## Current work — in-world crew memory stations
Latest source adds src/game/CrewMemorySystem.ts and tests/crew-memory-system.test.mjs. Six physical stations are placed in crew quarters, navigation, medical, engineering, storage and signal lab. Each reveals an original character-specific personal record and can play it using that character's browser voice profile. Progress is saved separately in jupiter2011-crew-memory-v1, cleared by New Recovery and restored by Continue Recording. Fifteen tests were added. Source commit d51ca1794eb1d9d3b48a06e7161d9dd0acb182e0 is LIVE on Render as dep-dc9dfru0tbcc73dhqs60; 419/419 tests passed, 0 failed, TypeScript and Vite build passed. Manual station/audio/save acceptance remains NOT RUN.


## Current work — crew presence echoes
Latest source adds src/game/CrewPresenceSystem.ts and tests/crew-presence-system.test.mjs. Six non-colliding translucent crew silhouettes appear in crew quarters, navigation, medical, engineering, storage and signal lab. Proximity triggers each original character's spoken line, radio static and one-time encounter persistence. The six-echo progress readout appears in the crew memory panel. State uses jupiter2011-crew-presence-v1; New Recovery resets it, Continue Recording restores it. Commit f382c876aba4a76061fe16766b11b834a926a0fa is LIVE as dep-dc9dhpa1rhus73dhtjh0; 434/434 tests passed, TypeScript and Vite build passed. Manual visual/voice placement and persistence acceptance remains NOT RUN.


## Latest verified change — 2026-12-04
- Crew echoes now use articulated procedural torso/head/arm/leg rigs and a deterministic behavior system with player-facing orientation, bounded approach, six character-specific gestures, breathing, gait settling and timed fade.
- `CrewBehaviorSystem.ts` has 17 regression tests. Render commit `7fd20cad3e5536cdcc2f05b8ee8031987a8569ae` is LIVE as `dep-dc9dk095efls73apur80`; 452/452 tests pass, TypeScript and Vite production build pass.
- Manual visual review, prop clipping, voice/gesture timing, desktop/iPad and performance tests remain NOT RUN. Procedural apparitions are not final character assets.

- Continuity safeguard: Nicholas Stewart is ground-based CAPCOM and remains radio-only; only the five onboard crew are represented by physical apparition rigs. A dedicated automated test protects this rule.


## Latest verified milestone — crew routines
- Crew echoes now run a 10.8-second reveal/walk/work/react/fade sequence. Five onboard profiles perform distinct task motions and turn toward the player; Nicholas remains radio-only.
- Procedural rigs now include separate forearm joints; legs animate a gait and crew movement produces bounded procedural footsteps.
- New files: `src/game/CrewRoutineSystem.ts`, `src/game/CrewFootstepSystem.ts`, `tests/crew-routine-system.test.mjs`, `tests/crew-footstep-system.test.mjs`.
- Verified: 479/479 tests, 0 failures; TypeScript/Vite pass. Code commit `f2ff68c73e60dda754f7e2ec03a67a75b5f6be1c`, Render `dep-dc9do53sb24c73e49m70` LIVE.
- Manual browser/device, route clearance, voice/gesture timing and spatial-audio acceptance are not yet performed. Do not describe these prototypes as finished living NPCs or final assets.


## Latest verified milestone — context-aware crew reactions
- Added `src/game/CrewReactionSystem.ts` and `src/game/CrewReactionCueSystem.ts`.
- Crew echoes react to approach distance, crouching, flashlight, sprinting, injury and hostile proximity. Distinct original character warning lines are one-shot, with one possible escalation to distress.
- Integrated defensive pose/opacity and voice cues into `main.ts`.
- Verified: 506/506 tests passed, 0 failed; TypeScript and Vite passed. Code commit `5aac5073d8d4b4f706fda47d525b86e0f2ad91e1`; Render `dep-dc9dr33rjlhs73fv9g00` LIVE.
- Manual browser and audio acceptance remain NOT RUN.


## Latest implementation — crew emergency evasion
- `src/game/CrewEvasionSystem.ts` adds bounded, smoothed retreat away from an active hostile; dormant enemy spawn is not treated as a threat. Crew faces away, moves with defensive gait/footsteps, and recovers to its station after danger recedes.
- Crew warning/distress voice cue levels persist across Continue Recording and are cleared on New Recovery.
- Added 22 evasion tests and 2 cue persistence tests. Await Render final build logs for confirmed total before claiming deployment verification.
- Manual browser enemy encounter and audio QA remain outstanding.


### Verification closeout
- Latest verified code commit: `ac5926d9d25c4914623442a9b573a7a83754b8e0`.
- Render deployment `dep-dc9dtv95efls73aqfgpg` is LIVE.
- Production checks: 530/530 tests passed, TypeScript passed, Vite build passed.
- Manual hostile-encounter and audio QA remain NOT RUN.


## Latest implementation — role-specific crew alarm response (verification pending)
- Added `src/game/CrewAlarmSystem.ts` and 26 tests.
- Coolant leak causes warning posture; active hostile pursuit escalates to distress. Each onboard echo has distinct body language and original warning/distress dialogue.
- Integrated smooth arm/torso/head/leg pose blending and encounter-gated voice playback using the existing persistent cue system. New Recovery clears transient alarm blend state.
- Render verification is pending; expected suite total is 556. Do not report deployment as verified until Render confirms tests, TypeScript, Vite and LIVE status.
- Manual browser and audio acceptance remain outstanding.


### Crew alarm response verification closeout
- Render deployment `dep-dc9e01f3fafs73bp5hbg` is LIVE.
- Production checks: **556/556 tests passed**, TypeScript passed, Vite build passed (`1.51s`).
- Deployment commit: `379b88b00c0eb169594ea0812f2747a68dfe09cf`.
- Manual coolant-alarm/pursuit encounter, animation and audio QA remain NOT RUN.


## Latest implementation — crew cross-talk (verification pending)
- Added `src/game/CrewCoordinationSystem.ts` and 25 regression tests.
- Four paired archival exchanges unlock when both relevant crew echoes have been encountered. Includes remote Nicholas/CAPCOM dialogue.
- Multiple eligible exchanges serialize through one speech queue. Delivered exchange IDs persist in `jupiter2011-crew-exchanges-v1`; New Recovery clears them.
- Exchanges are non-canonical reconstructions and should not be presented as newly verified incident events.
- Previous verified baseline was 556 tests; expected current total 581. Verify Render tests, TypeScript, Vite and LIVE status before claiming deployment complete.
- Manual browser speech playback and persistence QA remain outstanding.


### Verification closeout — 2026-12-04
- Production suite: **582/582 tests passed, 0 failed**.
- TypeScript compilation passed; Vite production build passed (`built in 1.39s`).
- Render deployment `dep-dc9e30umhmes738cqsb0` completed its test/build pipeline and emitted `Your site is live`; deployment status confirmation is pending.
- Manual browser test of paired speech ordering, echo encounter gates and reload persistence remains NOT RUN.


## Latest implementation — crew task acknowledgements (verification pending)
- Added `src/game/CrewTaskResponseSystem.ts` and 24 regression tests.
- Six gameplay milestones can unlock character-specific acknowledgements. Responses require discovery of the speaker's echo; earlier completed tasks are held pending until that discovery.
- Responses join existing voice sequences rather than interrupting them. Completed events and delivered responses persist separately and reset on New Recovery.
- Previous verified baseline: 582 tests; 606. Verify Render tests, TypeScript, Vite and LIVE status before claiming deployment complete.
- Manual browser testing of all event triggers, delayed playback and persistence remains outstanding.


### Production verification — 2026-12-04
- Render test run: **606 tests, 606 passed, 0 failed**.
- TypeScript compilation passed with no reported errors.
- Vite production build passed (`built in 1.33s`).
- Render deployment `dep-dc9e5kdg1s2s73ak7sjg` is **LIVE**; build log confirms `Your site is live`.
- Browser/manual QA remains NOT RUN: verify each of the six gameplay event triggers, pending responses after delayed echo discovery, voice sequencing, Continue Recording restoration and New Recovery clearing.


## Latest continuation point — adaptive crew behavior (verification pending)
New `src/game/CrewAdaptiveBehaviorSystem.ts` and `tests/crew-adaptive-behavior-system.test.mjs` add 20 tests. `main.ts` now derives crew echo task choices from coolant/auxiliary/life-support/relay mission facts and maps them into the existing procedural animation. Emergency interruptions are role-specific; later-discovered echoes change to monitoring/audit tasks after system restoration. Nicholas remains radio-only. Focused suite: 20/20 passed locally. Previous full-suite baseline: 606; expected total: 626. Full suite, TypeScript, Vite and Render deployment are pending. Manual browser/device QA remains not run. Already-faded one-shot echoes are not respawned; new task choices apply when an echo is first encountered using current mission facts.


### Production verification — adaptive crew behavior
- Render deployment `dep-dc9e8pu9d1ac73e4bvh0` is LIVE at commit `631e5b2875d36f5f1dc24d2a8c36a04842fad976`.
- **626/626 automated tests passed**, 0 failed; TypeScript compilation and Vite production build passed (`1.50s`). Render confirms `Your site is live`.
- Existing Three.js chunk-size advisory is non-fatal.
- Manual browser/device QA remains NOT RUN. Next work should manually inspect role-specific emergency and restored-system animations, verify one-shot echo behavior, and test Continue Recording/New Recovery on desktop and touch devices.


## Latest continuation point — persistent crew echo continuity (verification pending)
Added `src/game/CrewEchoReplaySystem.ts` and `tests/crew-echo-replay-system.test.mjs` (20 tests). First encounter records the current task baseline. Active echoes adapt in place when mission facts change; a faded echo can reappear once for each previously unseen task, with static and a task label. Per-character task history is bounded and persisted at `jupiter2011-crew-echo-replay-v1`; New Recovery clears it, Continue Recording restores it. Nicholas remains radio-only. Previous full-suite baseline 626; expected total 646. Full suite, TypeScript, Vite and Render verification pending. Manual browser/device QA remains not run.


### Production verification — persistent crew echo continuity
- Render deployment `dep-dc9ebabv73ms7382vh5g` is LIVE at commit `c9804d2674a61b3b929f8bc5e877120e766e91cc`.
- **646/646 tests passed**, 0 failed; TypeScript compilation and Vite production build passed (`1.76s`). Render confirms `Your site is live`.
- Existing Three.js chunk-size warning is non-fatal.
- Manual browser/device acceptance remains NOT RUN. Next, inspect a faded crew echo reappearing after each relevant restoration, verify it adapts in place if restoration occurs mid-appearance, and check persistence across Continue Recording and reset on New Recovery.


## Latest continuation — mission-aware paired crew scenes
- New `src/game/CrewSceneSystem.ts` and `tests/crew-scene-system.test.mjs` add six milestone-gated paired archival scenes.
- Scenes require both participants to be discovered and their linked event to have occurred. Pending scenes release when the second echo is found. Repair chronology drives contextual variants for auxiliary/coolant and life-support/relay.
- Paired lines join the existing character voice queue. State is persisted in `jupiter2011-crew-scenes-v1`; Continue Recording restores it and New Recovery clears it. Nicholas remains radio-only.
- Final production verification: Render `dep-dc9eo1uc6qcc73fdtorg` LIVE, 670/670 tests pass, TypeScript passes, Vite build passes (1.48s). First test run's two progress-fixture errors were corrected.
- Manual browser/device acceptance is still required for voice order, scene trigger timing, contextual variants and save/reset.
- Next priority: strengthen scene staging with visible paired character blocking/prop interaction, then verify animation/audio in an actual browser session.


## Latest continuation — adaptive performance guardrails
- New src/game/PerformanceSystem.ts and tests/performance-system.test.mjs add hardware-aware low/balanced/high presets and a hysteretic frame-time governor. Low/balanced profiles cap pixel ratio and disable shadows/antialiasing; sustained slow frames reduce quality, while recovery requires a long stable window.
- main.ts reuses interaction raycast arrays and target lookups. Enemy door references are cached; dynamic collider and collision output buffers are reused.
- EnemyCollision.ts no longer allocates a filtered valid-obstacle list on every collision query. Added two buffer regression tests.
- Production: Render dep-dc9etlj70vvc73bbj6u0 LIVE, 691/691 tests pass, TypeScript passes, Vite build 1.77s.
- Do not claim lag-free performance from automated tests alone. Still required: desktop/iPad frame-time and GPU profiling, draw-call review, thermal checks and long-session leak test.
- Next: continue reducing render cost (instancing repeated geometry, visibility culling and bundle splitting) before adding heavier scene animation; then perform actual browser/device profiling.


## Latest continuation — door-aware render chunk streaming
- Added `src/game/WorldChunkSystem.ts` and split `WorldBuilder.ts` into eight interior groups (six side rooms, command deck, observation gallery) plus seven 12-metre corridor groups.
- Closed rooms stay hidden until entered or their matching door opens. They prewarm when the player approaches the closed door (5.5 metres for side rooms; 6 metres for command/gallery), allowing GPU buffers to initialize while the opaque door still hides the interior.
- Hidden room meshes are excluded from active interaction raycasts and enemy line-of-sight occluders. Collision data remains active and independent of rendering.
- Main refreshes chunk state every 0.12 seconds and rebuilds raycast/occlusion arrays only when chunk visibility changes.
- Production: Render `dep-dc9f47j70vvc73bbo5i0` LIVE, 703/703 tests pass, TypeScript passes, Vite build 1.42s.
- This is render-visibility streaming, not asynchronous asset downloads: procedural mesh objects are still created at world setup. Actual desktop/iPad FPS, GPU memory, doorway clipping and first-open hitch need manual verification.
- Next: run browser visual acceptance for every door and corridor transition; then instance repeated corridor geometry and reduce the Three.js vendor chunk.


## Latest continuation — static geometry instancing
- Added `src/game/StaticInstancing.ts`; `WorldBuilder.ts` caches repeated `BoxGeometry` dimensions, tracks static boxes, protects the gallery switches, and instances compatible opaque static boxes after render chunk assignment.
- Instancing is scoped by exact parent, geometry and material, so batches never cross room/corridor chunk boundaries. Parent-local instance matrices preserve transforms; bounds and shadow flags are preserved.
- Transparent meshes, unsupported geometry, detached objects and singletons stay individual. Collision boxes and interactive hitboxes are separate from render meshes.
- Ten new regression tests. Latest verified deploy `dep-dc9fa89srm7s73b594o0` LIVE, commit `03a183a994dcba0cf43bc736e69fcbf3f54c5902`, 713/713 tests, TypeScript pass, Vite build 1.40s.
- Current output: app 159.56 kB (54.96 kB gzip), Three.js 506.50 kB (128.30 kB gzip). Actual draw-call reduction, FPS/GPU profiling and manual desktop/iPad visual QA are still outstanding.
- Next: instrument actual renderer draw calls and frame-time percentiles in an opt-in diagnostic mode, profile real gameplay, then address the Three.js chunk warning and remaining repeated cylinder/light geometry.


## Latest handoff — 2026-12-04
Performance diagnostics are available with F3 during gameplay. The overlay is hidden by default and reports a rolling 240-frame sample window, p50/p95/p99/max frame times, estimated FPS, Three.js draw calls/triangles, geometry/texture counts, visible chunks and door-aware chunk transition timings. Diagnostics only sample while enabled. New module: `src/game/PerformanceDiagnostics.ts`; tests: `tests/performance-diagnostics.test.mjs` (10 tests). Latest verified deployment: `dep-dc9fdblf04nc73bs84h0` LIVE, commit `c819a07fe89674ccb2f115b224946cea8205e5e3`; 723/723 tests, TypeScript and Vite pass. Manual browser/iPad measurements are still required before tuning based on actual device performance.


## Latest handoff — 2026-12-04
The corridor now budgets 33 point lights (19 ceiling, 14 alarm) using `src/game/LightingBudgetSystem.ts`: activate within 24 m, disable beyond 27 m, update on the 0.12 s world refresh. F3 diagnostics reports active corridor lights. Tests: `tests/lighting-budget.test.mjs` (14 tests) plus 4 additional diagnostics checks. Latest verified Render deployment: `dep-dc9fn2mpb8vc739mp6h0` LIVE, commit `825eab36b1ebfef59223ed8c387dc65baf6ad2e3`, 741/741 tests, TypeScript and Vite pass. Visual lighting and physical-device performance profiling are still required.

## Latest continuation — distance-tiered rig animation budget
The repository now includes `src/game/AnimationBudgetSystem.ts` and `tests/animation-budget-system.test.mjs`. Near rigs update every frame, mid-range rigs target 30 Hz, far rigs target 15 Hz, and distant rigs are culled with hysteresis and immediate refresh on re-entry. Crew encounter ages continue while visuals are skipped. The creature's AI, pathing, collision, attacks/damage and audio remain full-rate; only visual rig work is throttled. Twelve scheduler tests were added. Verify the latest Render build and manually inspect desktop/iPad pose continuity and F3 performance before claiming an actual frame-rate improvement.

### Distance-tiered animation — verification closeout
- Code commit: `a12c8668a97b744f9592e369c55b09a7950d11aa`.
- Render: `dep-dc9ftjsipgvc739ni5ug` LIVE.
- Production: 753/753 tests passed, TypeScript passed, Vite built in 1.65s.
- Manual browser/device acceptance remains outstanding; use F3 during gameplay to compare frame-time and inspect crew/creature reactivation, attack poses, vent crawl and fades.

## Latest continuation — shared spacecraft material cache
- Added `src/game/MaterialCacheSystem.ts` and `tests/material-cache-system.test.mjs`.
- WorldBuilder now reuses exact standard-material descriptors and repeated ceiling, medical glass, lab vial, crew-memory screen and recorder-display materials. Crew apparition materials stay isolated for per-character opacity animation.
- F3 now includes world material count/cache hits and static instancing batch/source-mesh totals.
- Room chunk preloading uses squared-distance checks with unchanged circular boundary semantics.
- New tests: 10 material cache, four diagnostics, three preload and two instancing diagnostics. Verify production results and manually inspect materials for unintended shared-state changes. Measure F3 draw calls/frame times on desktop/iPad before claiming performance gains.

### Shared material cache — verification closeout
- Code commit: `9f88d425b6ca20afc6d6db6a4e6876ac1882087d`.
- Render: `dep-dc9g180clc5c73ej5nug` LIVE.
- Production: 772/772 tests passed, TypeScript passed, Vite built in 1.38s.
- F3 includes world material count/cache hits and static instancing batches/source mesh totals. Manual desktop/iPad inspection and actual GPU/FPS measurements remain outstanding.


## Latest performance work — static shadow-caster budget (verification pending)
- Added `StaticShadowBudgetSystem.ts` to retain shadow casting on substantial static box geometry while excluding thin/decorative boxes.
- F3 diagnostics report static shadow casters, total box meshes and excluded boxes.
- Added 15 regression tests across classifier and diagnostics modules. Production build/deploy verification pending; visual shadow QA remains outstanding.


## Latest audio work — room-specific harmonic ambience (verification pending)
- `RoomAudioSystem.ts` now includes distinct harmonic pitch/gain values for all nine room profiles.
- `AudioManager.ts` maintains one triangle oscillator/filter, smoothly retunes it on room changes, applies danger response and dialogue ducking, and clears it on disposal.
- Added 10 profile/room-resolution tests. Production build and Render verification pending; listening QA remains outstanding.


## Latest audio work — radio-linked voice delivery (verification pending)
- Joseph and Nicholas use radio delivery metadata: brief static pre-roll, lower SpeechSynthesis gain and longer pauses. Other crew remain direct/onboard voices.
- Speech queue timers are cancelled on stop/dispose and guarded against stale callbacks; empty recordings no longer enable ducking.
- Five new regression tests; Render confirms **802/802 tests passed, 0 failed**, TypeScript passed and Vite built in **1.44s**. Gameplay/test deployment `dep-dc9gaf4cpn9c73beld40` is LIVE at commit `67a0e81ea884e31b5d8edbbcb3295556946087db`. Manual listening QA remains NOT RUN. SpeechSynthesis is not actually EQ-filtered, and voice quality varies by browser/device.


## Latest audio work — directional hostile audio (verification pending)
- Hostile cues now pan according to player-relative bearing and camera yaw, including the tonal and transient layers. Browsers without StereoPannerNode use mono fallback.
- Six regression tests cover left/right, front/back, camera rotation, malformed input and coincident positions. Expected suite total 808; Render verification pending. Manual headphone/speaker QA remains NOT RUN.


### Latest verified change — directional hostile audio
- `src/game/EnemyAudioPanSystem.mjs` computes view-relative stereo pan; `src/game/AudioManager.ts` routes hostile oscillator and transient layers through the same panner with mono fallback; `src/main.ts` supplies player/hostile positions and camera yaw.
- Tests: `tests/enemy-audio-pan.test.mjs`; verified Render suite 808/808, TypeScript build and Vite production build passed.
- Live deploy: `dep-dc9gudjrjlhs73e5nnmg`; gameplay commit `1f1fc02e5ab120f0714d99acfa48d0688502c111`.
- Manual stereo listening QA is still required.

### Latest audio lifecycle change
- `src/game/AudioNodeCleanupSystem.ts` manages idempotent cleanup of one-shot audio graphs. `AudioManager.enemyCue` releases oscillator/filter/gain/panner and optional transient noise graph after all sources end.
- Tests: `tests/audio-node-cleanup.test.mjs` (six tests). Render verified 814/814 tests, TypeScript and Vite production build passed.
- Latest verified live deploy: `dep-dc9gvnu5uj3c739kigsg` (commit `9ed0f287f11da568b3aee1ab817616ebb16dd37e`). Manual audio QA remains pending.

### Character voice playback resilience — latest verified implementation
- `VoiceSystem.ts` now normalizes speaker aliases, sanitizes text, chunks long lines, selects preferred English voices with fallbacks and calculates bounded watchdog durations.
- `AudioManager.speakLines` uses guarded queue advancement and cancels stalled utterances. Ten new tests were added.
- Render verified **824/824 tests passing**, TypeScript passed, Vite built in 1.50s. Latest verified live deployment: `dep-dc9h4qihfp6c73fkdleg` (commit `d514e5885ddfe4075459e17ae59ce3eb79ba8f77`).
- Manual voice listening, radio playback and cross-browser/device QA remain outstanding.

## Latest voice playback work
- Speaker labels normalize punctuation/spacing before alias matching; spoken text removes bracketed cues and control characters.
- Per-character preferred English system voices are selected when present, with safe fallback for incomplete voice metadata.
- Long speech is split into bounded utterances while retaining each character's voice profile.
- A bounded watchdog prevents a missing SpeechSynthesis completion/error event from leaving the queue stuck; cancellation still invalidates pending timers.
- Browser/device listening QA remains outstanding; current voices are generated by system SpeechSynthesis and are not final recorded performances.


## 2026-12-04 — Emergency flashlight battery supply
- Added a dedicated, defensive battery-cell recovery system: one cell restores 50 charge points, clamps at 100%, and rejects repeat recovery.
- Placed one interactable emergency cell in the storage compartment with a compact emissive indicator and low-intensity locator light.
- Added the `battery-cell` pickup target type and interaction handling; successful collection plays the existing pickup cue and displays a clear confirmation.
- Persisted `batteryCellFound` in save schema v10; old saves without the field safely treat the cell as uncollected. New Recovery resets the flag.
- Added three regression tests covering bounded restoration, duplicate recovery, malformed charge fallback, and input immutability.
- Render verification: 828/828 tests PASS; TypeScript compilation PASS; Vite production build PASS; deployment dep-dc9hcmmc6qcc73fiq7s0 LIVE at commit 96c353d7e21a20843e5b448591f9c8d2af2e7b08.
- Manual in-browser pickup, save/reload and device QA remain outstanding.

## Latest gameplay additions — environmental warnings
- Coolant leak proximity feedback is implemented in `src/game/HazardWarningSystem.ts` and integrated in `src/main.ts`.
- Flashlight battery thresholds are implemented in `src/game/BatteryWarningSystem.ts` and integrated in `src/main.ts`.
- Their dedicated tests are `tests/hazard-warning-system.test.mjs` and `tests/battery-warning-system.test.mjs`.
- Both systems are transient; persistent hazard repair and battery pickup state remain in existing save systems.
- Final Render build status and commit should be checked before treating this batch as deployed. Manual gameplay/device QA is still required.


## Latest implementation handoff — 2026-12-05
- New system: `src/game/VentAirSystem.ts`; tests: `tests/vent-air-system.test.mjs`.
- `src/main.ts` advances air from the existing frame loop, applies respiratory damage, plays warning alarm pulses, and updates the vent-only HUD indicator in `index.html`.
- Latest verified gameplay commit: `e86e0b81c910e2ca533db8818897b72283a81a66`.
- Render status at handoff: LIVE; 858/858 automated tests pass; TypeScript and Vite production build pass.
- Manual vent-route timing, accessibility, device controls, and warning audio checks are still required.


## Latest implementation handoff — 2026-12-05
- New system: `src/game/CircuitCalibrationSystem.ts`; tests: `tests/circuit-calibration-system.test.mjs`.
- `src/main.ts` now routes auxiliary, life-support, and relay activation through a five-step signal-memory challenge. `index.html` contains the A/B/C controls and `src/style.css` styles the responsive panel.
- Existing engineering prerequisites still gate activation after successful calibration.
- Latest gameplay commit before documentation: `baf0ed4c1fda518949bcc7c4583b4d3b65e56aac`.
- Verified build: 868/868 tests, TypeScript compilation, and Vite production build passed. Manual gameplay and device testing remain outstanding.

## Latest gameplay increment — corridor decompression breach
- `src/game/PressureBreachSystem.ts` implements staged pressure warnings, grace timing, rate-limited health damage, safe restoration, and a seal operation.
- `src/game/WorldBuilder.ts` adds a physical corridor pressure-seal control; `src/main.ts` integrates repair interaction, save version 11, Continue restoration, New Recovery reset, audio and damage feedback.
- `tests/pressure-breach-system.test.mjs` adds 11 state-machine regression tests.
- Latest gameplay code commit: `9822732f01a383b65015a1d41fe8bb645204f8f4`. Render verified 879/879 tests, TypeScript compilation, and Vite production build (`✓ built in 1.39s`); deployment `dep-dcabev73idrs738ermhg` LIVE.
- Manual gameplay/device testing remains outstanding.

## Latest gameplay increment — six environmental forensic records
- `src/game/ForensicEvidenceSystem.ts` defines six room-specific records, defensive persistence restoration, deduplicated recovery, and progress.
- `src/game/WorldBuilder.ts` places one small static station and hitbox in each of the six side rooms; existing chunk grouping keeps stations hidden behind closed doors.
- `src/main.ts` adds separate local persistence, New Recovery reset, survey archive rendering, archive pause behavior, and save schema version 12.
- `tests/forensic-evidence-system.test.mjs` adds 11 automated tests.
- Latest verified gameplay commit: `882b32d751041063694ae92d799c7285fe30e139`; Render `dep-dcabif40916s73dg9otg` LIVE; 890/890 tests, TypeScript, and Vite passed.
- Manual traversal, station interaction, save/reset, audio, and device QA remain outstanding.

## Latest audio/accessibility increment — live dialogue subtitles
- `src/game/DialogueSubtitleSystem.ts` sanitizes caption text using the same spoken-text rules as voice playback and formats character labels.
- `src/game/AudioManager.ts` emits token-safe active-line/clear callbacks. `src/main.ts`, `index.html`, and `src/style.css` render a responsive `aria-live` subtitle surface with a persistent setting enabled by default.
- `tests/dialogue-subtitle-system.test.mjs` adds seven tests.
- Latest verified gameplay commit: `1775d5e46a205ecea0efb7b44729889f63c192dc`; Render `dep-dcabjkn3idrs738eudd0` LIVE; 897/897 tests, TypeScript, and Vite passed.
- Manual voice playback, caption timing, mobile readability, and screen-reader QA remain outstanding.

## Latest performance increment — hidden-room effect gating
- `src/game/WorldChunkSystem.ts` exports `shouldUpdateChunkEffect`; `src/main.ts` uses it to skip the engineering coolant-steam 24-particle vertex update while the parent engineering chunk is hidden.
- `tests/world-chunk-system.test.mjs` adds two visibility-gate regression tests.
- Latest verified gameplay commit: `74b7a83387e887985474a130fc935ec314172bcc`; Render `dep-dcabkb8ic9ks73ff7710` LIVE; 899/899 tests, TypeScript, and Vite passed.
- No measured FPS gain is claimed; real desktop/iPad profiling and re-entry visual QA remain outstanding.

## Latest environment increment — power-state compartment lighting
- `src/game/RoomLightingSystem.ts` resolves emergency, auxiliary-only, and stable profiles. `src/game/WorldBuilder.ts` exposes six existing compartment lights with preserved base colors; `src/main.ts` applies the profile after load/reset and circuit activation.
- `tests/room-lighting-system.test.mjs` adds eight tests.
- Latest verified gameplay commit: `8d67cf5bbc37987774c17b6e56777c4da7a68bc8`; Render `dep-dcablb48srqc73bqrr20` LIVE; 907/907 tests, TypeScript, and Vite passed.
- Manual visual lighting review and device profiling remain outstanding.

## Latest engineering increment — live fault telemetry
- `src/game/EngineeringDiagnosticsSystem.ts` derives five fault cards and prerequisite-aware next actions from `EngineeringState` and `FaultState`.
- `src/main.ts`, `index.html`, and `src/style.css` render the cards in the engineering panel and refresh them on state changes only.
- `tests/engineering-diagnostics-system.test.mjs` adds 10 tests.
- Latest verified gameplay commit: `a2519d672faf1421cfaa05048c2c7e5fc12ec701`; Render `dep-dcabmjk63mjs73acirag` LIVE; 917/917 tests, TypeScript, and Vite passed.
- Manual engineering walkthrough and device QA remain outstanding.

## Latest story increment — final archive epilogue
- `src/game/PostgameSystem.ts` exports `getArchiveEpilogue`, gated on all four postgame fragments being recovered.
- `src/main.ts` opens the ending report, handles Escape and return-to-title, and preserves the Continue save. `index.html` and `src/style.css` add the final-report panel.
- `tests/postgame-system.test.mjs` adds four epilogue tests.
- Latest verified gameplay commit: `b3065eb592119db0a633da8068eae2f13f952f10`; Render `dep-dcabnp48srqc73bqtbg0` LIVE; 921/921 tests, TypeScript, and Vite passed.
- Manual full-game completion, ending flow, and save/reload QA remain outstanding.

## Latest reliability increment — local save backup
- `src/game/SaveBackupSystem.ts` validates a versioned JSON format, game-key namespace, 64-entry cap, and 2 MiB UTF-8 limit.
- `src/main.ts` adds Settings export/import actions with confirmation, previous-save snapshot, best-effort rollback, and reload after successful import. `index.html` and `src/style.css` add the controls.
- `tests/save-backup-system.test.mjs` adds 11 tests.
- Latest verified gameplay commit: `17b4d4adea189963c914725a0a15e9ce9d684f18`; Render `dep-dcabp54ec2ms73a9jjf0` LIVE; 932/932 tests, TypeScript, and Vite passed.
- Manual file download/import, cross-device restore, and quota rollback QA remain outstanding.

## Latest accessibility increment — environmental sound captions
- `src/game/SoundCaptionSystem.ts` maps nonverbal events to accessible captions and adds left/right hostile footstep direction from stereo pan.
- `src/game/AudioManager.ts` emits event-driven caption callbacks with timeout/disable/dispose cleanup. `src/main.ts`, `index.html`, and `src/style.css` add a separate persistent sound-caption toggle and `aria-live` display.
- `tests/sound-caption-system.test.mjs` adds eight tests.
- Latest verified gameplay commit: `f92347e3c13eaec5ed9eb7ea16f97d5fc8d11395`; Render `dep-dcabqf95gl4c73bddtbg` LIVE; 940/940 tests, TypeScript, and Vite passed.
- Manual listening, screen-reader, and device QA remain outstanding.

## Latest world expansion — aft service wing
- `src/game/WorldBuilder.ts` adds six aft compartments and an auxiliary-power-gated bulkhead. The corridor uses six local chunks; rooms remain independently door-hidden.
- `src/game/RoomAudioSystem.ts` adds six room profiles; `src/game/ExplorationSystem.ts` adds six survey records; `src/game/EnemyNavigation.ts` extends the navigable hull.
- `tests/world-chunk-system.test.mjs`, `tests/room-audio-system.test.mjs`, `tests/exploration-system.test.mjs`, and `tests/enemy-navigation.test.mjs` cover the expansion.
- This is an aft service wing on the current deck; vertical deck/lift traversal is still outstanding.

## Latest inventory increment
- `src/game/InventorySystem.ts` summarizes an eight-slot loadout, slot costs, safe quantities, over-capacity state, and protected mission items.
- `src/main.ts`, `index.html`, and `src/style.css` display the maintenance key, medical kits, recovered transmissions, forensic records, and crew memories. Evidence/records are weightless and protected.
- Weapon/ammunition categories are supported by the inventory model, but weapon pickups and firing/reload behavior remain to be implemented after source-consistent weapon handling is established.
- Latest verified gameplay commit before the final inventory UI updates: `a1215ef02673dc14faa380df7f41f59ba5ca7949`; 959/959 tests and Vite passed; final display commits are pending Render verification.

## Latest aft service increment — physical forensic archive
- `src/game/ForensicEvidenceSystem.ts` now contains 12 records. `src/game/WorldBuilder.ts` places six new physical forensic stations in the aft service wing and connects the gallery landing to the wing.
- `src/game/PlayerController.ts` extends the collision hull to the aft end wall; the aft corridor remains six local chunks and each room remains door-hidden.
- The epilogue now explicitly states the single selected ending: Case D. Baker escapes in the pod; the remaining crew statuses follow the selected dossier without alternate endings.
- Latest verified gameplay commit: `09f3a3d343d294816f36c56db8bd9b62f42583c3`; Render `dep-dcac1l95gl4c73bdi6ng` LIVE; 963/963 tests, TypeScript, and Vite passed.
- Manual full traversal and forensic interaction testing remain outstanding.


## Latest story campaign increment — Part 3
- `CampaignDirectorSystem.ts` now defines all five chapters with location, narrative purpose, objective, interactions, discoveries, story trigger, conclusion, transition and source basis.
- The story HUD briefing now exposes the chapter location and narrative purpose.
- `CinematicDirectorSystem.ts` now contains five scenes: recovery opening, maintenance-case review, life-support stable, relay return and archive reconstruction.
- `CinematicHistorySystem.ts` validates, deduplicates and persists the seen-scene IDs in save schema v13. New Recovery clears this history; repeated interactions and Continue do not replay seen scenes.
- New scene triggers: first maintenance-case recovery and successful life-support restoration. Existing relay and final-recorder triggers remain.
- Verified source commit: `a898e4eb324d8b5c96450eee2fa9ff7630cfa00c`; Render deploy `dep-dcacprc0916s73dhdbqg` LIVE; 985/985 tests, TypeScript and Vite build PASS.
- Manual browser/camera/voice/skip/reload and full-campaign acceptance: NOT RUN.
- Current save schema: v13; previous save data is loaded through the existing defensive partial-save restoration path.


## Latest story increment — Part 4: interactive chronology
- `IncidentReconstructionSystem.ts` tracks reviewed IDs for the 11 entries in `MissionTimelineSystem.ts`.
- The timeline now presents per-entry review controls. Controls are locked until the maintenance case and all four crew recordings have been recovered.
- Review progress is saved under `jupiter2011-incident-reconstruction-v1`, restored with ID validation/deduplication, and cleared on New Recovery.
- The chronology debrief stage requires all 11 records to be reviewed before it can advance.
- Existing source order and uncertainty are preserved; no missing incident timestamps or disputed crew outcomes are filled in.
- Gameplay commit: `c55bd9155c24fbe2f834176a051f518dff179bb5`; Node test import correction: `369bf8d75e69d433d1a4f607ec7ae0191200ba9e`.
- Render deploy `dep-dcad2o49v7es73fmitvg` LIVE; **993/993 tests**, TypeScript and Vite production build PASS.
- Manual browser validation and full-campaign playthrough remain NOT RUN.


## Part 5 — crew personal-log expansion (verified)
- Crew memory catalog expanded from six to twelve original adaptation records, two for each crew member, in `src/game/CrewMemorySystem.ts`.
- Six additional physical stations are placed beside the existing stations in the same compartments in `src/game/WorldBuilder.ts`; no additional room chunks or asset downloads.
- Memory archive counter reports 12. Persisted IDs remain compatible with old six-entry saves; previous recovered records are retained and represent 50% of the expanded catalog.
- New entries distinguish observation from interpretation and do not resolve disputed crew outcomes. All dialogue is original adaptation writing, not source quotations.
- Verified gameplay commit: `d6c20b8e8cb275a899ed2750f8f1836dec50b980`.
- Render deployment: `dep-dcad5as63mjs73adg82g` LIVE; **996/996 tests**, TypeScript and Vite production build PASS.
- Manual browser station reachability, collision, voice playback and save/reload acceptance remain NOT RUN.


## Part 6 — dynamic crew relationships (verified)
- Added `src/game/CrewRelationshipSystem.ts`, a deterministic event-driven relationship progression module. It does not run in the render/update loop.
- Shared crew exchanges, scene unlocks and task responses advance relationship signals for Case–Darren, Forrest–Joseph, Mateo–Case and Nicholas–Forrest.
- Three pairs receive recognition and trust milestones; Nicholas–Forrest receive a remote-channel recognition milestone. Every beat is original, pair-specific and one-time.
- Relationship history persists under `jupiter2011-crew-relationships-v1`, is sanitized on restore, and is cleared on New Recovery.
- `src/main.ts` routes new milestone lines through existing voice/subtitle playback; no new meshes, chunks, always-on AI or per-frame work were introduced.
- Feature implementation commit: `e005ec7b8a4a046e64e120bf968c3c159dbc4267`; test correction commit: `878de9ecd3b494ed29f2b1a7730dd13659b538c4`.
- Render deployment: `dep-dcad7bcipgvc73a9aomg` LIVE; **1,013/1,013 tests**, TypeScript and Vite production build PASS.
- Manual browser voice/subtitle order, persistence and New Recovery acceptance remain NOT RUN.


## Part 7 — Key AI additions
- `src/game/EnemyArchetypeSystem.ts` defines Stalker, Swarm, Mimic, Ceiling, Hunter, Giant and Dormant tactical profiles. These are distinct tuning profiles; only the existing Stalker encounter is currently instantiated. Do not describe the other variants as fully spawned enemies yet.
- Enemy state carries its archetype across simulation ticks and the existing save/load flow. Legacy saves default safely to Stalker; invalid IDs are rejected.
- Archetype-specific tuning changes sight/hearing range, alert gain, pursuit/search speed, attack damage and hiding-place inspection time. Giant inspection timers can exceed the Stalker baseline and restore safely.
- Direct player-noise detection now respects pressure-door acoustic transmission. Closed bulkheads reduce hearing range; open doors allow stronger sound transmission.
- Existing path refresh remains at 5 Hz; no new 3D assets or continuous background processes were added.
- Automated verification: **1,025/1,025 tests passed**, TypeScript and Vite production build passed. Deployment `dep-dcadanojp5vs73a66s0g` is LIVE.
- Remaining: true Swarm coordination, Mimic voice deception, Ceiling traversal, Giant encounter implementation, and manual browser/performance acceptance.


## Part 8 — Endurance pacing notes
- `src/game/SurvivalSystem.ts` owns stamina recovery timing and sprint eligibility.
- Sprint drain remains 22 stamina points/second. A 0.9-second delay begins after sprint stops; it does not interrupt a continuously held sprint.
- After the delay, stamina restores at 7.5/s while moving and 18/s while stationary. Sprint is unavailable at zero stamina.
- Save schema v14 persists `staminaRecoveryDelay`; old saves restore the field as zero.
- `src/game/BatterySupplySystem.ts` restores battery without dropping other survival-state fields.
- Automated verification: 1,032/1,032 tests PASS; TypeScript and Vite production build PASS. Manual browser/controller balance QA remains NOT RUN.


## Part 9 — Cabin atmosphere / life support
- `src/game/CabinAtmosphereSystem.ts` owns the shipwide backup-air reserve. It is separate from `VentAirSystem.ts`, which continues to manage short-term breathing reserve while inside the maintenance vent.
- Cabin reserve drains at 0.08 percentage points per second while the life-support regulator is offline. Restored life support replenishes it at 1.6 points per second.
- Warning thresholds are LOW at 35%, CRITICAL at 15%, and EMPTY at 0%. Recovery hysteresis prevents repeated warning flicker.
- At zero reserve, the operator takes four health points of respiratory damage every five seconds. The damage accumulator clears as soon as life support returns.
- Save schema v15 stores `atmosphere.reserve`, `atmosphere.level` and `atmosphere.damageAccumulator`. Legacy saves without the field default to a full reserve. New recovery resets the cabin reserve.
- HUD and inventory show CABIN AIR; the engineering panel reports SHIP ATMOSPHERE. The main HUD status reflects backup, low, critical, depleted and stable conditions.
- Render verification: 1,044/1,044 tests PASS; TypeScript and Vite production build PASS; deployment `dep-dcadip29lscs73agk52g` LIVE at source commit `79d9f6e947bcabc7fdf0b0ac8cd55e8aa3841003`.
- Manual browser, save/reload and target-device acceptance remain NOT RUN.


## Part 10 — Source-qualified incident reconstruction
- Added `incident-reconstruction` to `CinematicDirectorSystem.ts`: a 12-second camera-led archive playback with four original Nicholas Stewart cues.
- The cues cover First Contact (Darren outside the Camera Room), Ambush (Joseph and seven Keis; communications loss), Survival (Case near the armory and the selected escape-pod ending), then the dossier's unresolved statuses.
- Each cue preserves provenance and uncertainty. Exact times are not invented, the fan-created branch is not presented as official canon, and the sequence does not depict an unsupported action-by-action reenactment.
- Playback starts once when the player advances from the chronology section after all 11 timeline entries are reviewed. Existing validated cutscene history persists the new ID.
- Render deployment `dep-dcadlcoae00c73du3su0` is LIVE for gameplay commit `7d644b1661e237400f87f909aa990ef05220941c`; 1,046/1,046 tests passed, TypeScript and Vite passed.
- Manual browser camera/narration/subtitle/skip/save acceptance remains NOT RUN.


## Part 29 — Debrief progression save integrity (implemented and production-verified)
- Audited the debrief restore path and found that saved step values were accepted independently of the completed visited milestones. A malformed save could jump directly to closing or restore a closed state without the prerequisite investigation steps.
- restoreDebrief now rejects non-object and array roots, filters unknown step IDs, retains only the contiguous completed prefix in canonical order, derives the next active step from that prefix, and considers the debrief closed only when all four steps are present.
- Legitimately completed debriefs remain complete after reload; skipped, unknown, or incomplete milestone claims cannot skip the evidence → chronology → assessment → closing sequence.
- Added five regression tests for skipped chronology, unearned closing, valid completed-state round trip, malformed array roots, and stale completion flags.
- The first integrated build exposed a stale test expectation that still expected the old active step after restoring one completed milestone. The assertion was updated to expect the next unvisited step; the final production gate passed.
- Final Render deployment: dep-dcbcqp463mjs73b0tftg LIVE for commit 9c963858f9906a28af4f5cc9ac00af903fe76f78. Automated suite: 1,136/1,136 passed, 0 failed; TypeScript project build passed; Vite production build passed in 1.98s. The existing Three.js chunk-size advisory remains non-fatal.
- Manual browser save/reload, debrief UI traversal, and cross-device acceptance remain NOT RUN.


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


## Part 37 handoff — vertical lower deck and elevator
- The aft service deck is physically separated below the upper deck at Y = -8. The six aft rooms, lower corridor and their collision volumes use the lower-deck transform.
- The elevator includes a shaft, moving cabin, upper/lower gates, two landing call panels, a cabin selector, smooth 4.5-second travel and empty-cabin calling.
- Elevator controls are locked until auxiliary distribution is restored. A synthesized motor loop and moving cabin light provide travel feedback.
- Save version 18 stores the player checkpoint deck and elevatorDeck independently. Save versions 15–17 remain supported; a legacy save without elevatorDeck defaults the cabin to the saved player deck.
- createInteractionHitbox now accepts T.Object3D, allowing hitboxes to remain parented to moving cabin or streamed deck groups.
- Verified: 1,214/1,214 automated tests, TypeScript project build and Vite production build. Render deployment dep-dcbdkss9v7es738tnfn0 is LIVE at https://jupiter-2011-last-transmission.onrender.com.
- Not yet accepted manually: elevator traversal/alignment, shaft fall prevention, empty-cabin calls, auxiliary-power lockout, separate player/elevator save restoration, audio/light in-browser, controller/touch and responsive visual layout.


## Part 38 — Elevator cabin/deck surface alignment (implemented and production-verified)
- A focused source audit found that the cabin's rendered floor was positioned at the old vertical origin (-1.65), while the player platform test, player deck offsets and lower-deck root use the actual deck elevations (0 and -8). This left the cabin floor visually below the intended landing plane.
- Added the shared `ELEVATOR_CABIN_BASE_Y = -0.14` constant. Because the cabin floor box is 0.28 m thick, its upper surface now aligns with Y=0 on the upper deck and Y=-8 on the lower deck.
- Applied the same shared origin to world construction, elevator movement, initial setup, new-game reset and save restoration. The cabin and player now use one consistent vertical reference throughout the lifecycle.
- Added a focused unit test for upper/lower floor-surface alignment and updated the two integration tests that assert the runtime wiring.
- The first integrated run exposed two stale source-string assertions that still expected the old literal origin. They were corrected; the final production gate passed **1,215/1,215 tests, 0 failed**, TypeScript project build and Vite production build (2.02s). The existing Three.js >500 kB advisory remains non-fatal.
- Verified source commits: `754446e3dc2e0ebadd49e98e5ba507395978bf87`, `f1b99ff99c0ffbf6db7be051a595fbb72283cc7e`, `5994ba0e96cead377208c54141bc32c5bdddf0b6`, `3502562aea51128367693178f0ca90065f61b6da`, `52dec144174588262182355f64cf865385c0034c`, and `2b82038f3dc091dd554cfd3ce4db5c5bfa0e0903`.
- Production deployment `dep-dcbdp0niu5ks738aqcj0` is LIVE at https://jupiter-2011-last-transmission.onrender.com.
- Manual browser acceptance remains NOT RUN: elevator boarding/exit, both directions, landing-gate clearance, shaft collision, empty-cabin calls, power lockout, separate player/elevator save restoration, cabin sound/light, controller/touch and visual layout.


## Part 39 handoff — mandatory lower-deck Escape Pod Bay campaign record
- The main campaign previously moved directly from four recovered crew transmissions to Chapter 5 final investigation. The six lower-deck inspection stations existed, but all were optional environmental survey entries.
- Added a mandatory pod-record mission stage after all four transmissions and before final investigation. It requires the existing escape-pod-checklist inspection record in the lower-deck Escape Pod Bay.
- The objective directs the player to use the elevator, travel along the aft service corridor and preserve the clipped launch-checklist fragment.
- Added physical waypoint guidance at X=-12.25, Z=-172.65. This matches the Escape Pod Bay's existing inspection hitbox placement under the lower-deck root at Y=-8.
- Kept the objective inside Chapter 4 / CREW RECORDS; Chapter 5 / INCIDENT RECONSTRUCTION remains unchanged. The campaign now has 11 playable stages across the same five chapters.
- The checklist wording preserves the selected Fanon dossier outcome: it is a preparation observation, not a second launch record, does not add a new incident beat and does not change Case D. Baker's single-survivor outcome or the disputed statuses of other crew.
- Runtime objective and guidance read the existing persisted jupiter2011-room-inspections-v1 record. Existing players who already inspected the Escape Pod Bay checklist satisfy the new gate without losing progress; the other five room inspections remain optional.
- After recording the checklist, the runtime immediately refreshes the objective and waypoint HUD.
- Added regression coverage for strict progression gating, malformed inspection values, guidance coordinates, physical room/station correspondence and Chapter 4 coverage.
- Final production gate on commit 9091ac23210115727b50df8e64b5fbfec4d93e4c: **1,219/1,219 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.63s. Existing Three.js >500 kB advisory remains non-fatal.
- Render deployment dep-dcbdrtfja79c73ap09c0 is LIVE at https://jupiter-2011-last-transmission.onrender.com.
- Manual browser acceptance remains NOT RUN: fresh-save campaign traversal to the elevator, both elevator directions, lower-deck corridor access, Escape Pod Bay door/inspection interaction, HUD progression after inspection, save/reload and controller/touch behavior.


## Part 40 handoff — archive cinematic waits for mandatory lower-deck record
- The archive-reconstruction cinematic was previously eligible immediately after the fourth crew transmission, even though the campaign now requires a lower-deck Escape Pod Bay checklist inspection.
- Updated the pending-cutscene facts with `podRecordRecovered`; archive-reconstruction now requires both all four transmissions and the existing persisted `escape-pod-checklist` inspection.
- Removed the direct `startCutscene('archive-reconstruction')` path so the resolver is the only source of cinematic eligibility.
- The final transmission and checklist interactions open their existing journal panels. Playback now waits until the recording or inspection journal is dismissed, by its close button or Escape key, preventing overlay overlap.
- Existing saves with a prior checklist discovery remain credited. If the cinematic is still unseen, saved-session startup can resolve it normally.
- Chapter 4 story-trigger and conclusion wording now match the required order.
- Added tests for the two-part eligibility gate, no premature incident reconstruction, journal dismissal handoff and Chapter 4 narrative ordering.
- Production gate on commit `16c9e8da99d415740aa99f951e3fea5a8b716f10`: **1,221/1,221 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.76s.
- Render deployment `dep-dcbduhhikr3c738b0ojg` is LIVE at https://jupiter-2011-last-transmission.onrender.com.
- Manual browser verification remains outstanding: fresh-save sequence, journal close/escape, cutscene timing and skip, saved-session recovery, existing checklist credit and controller/touch.

## Part 41 handoff — spoken cinematic cues no longer cut each other off
- The prior runtime advanced camera time on every frame and started each cue at its authored timestamp, regardless of whether the previous speech synthesis utterance had finished. Long lines could be interrupted by the next cue.
- Added src/game/CinematicPlaybackSystem.ts with a bounded elapsed-time clock. While a spoken cue is pending, elapsed time is held at its current value; when the cue completes, camera interpolation resumes.
- Main runtime now tracks speechPending per active cinematic and passes an AudioManager completion callback for each cue. The callback releases only its own active cinematic instance.
- If speech is disabled or the browser has no speech synthesis, AudioManager returns false and the cinematic continues without waiting.
- Skip still finishes the scene, stops the active speech and records the scene once; the existing pending-cutscene resolver remains responsible for story order.
- Added four clock tests and a runtime wiring regression test.
- Final production gate on commit e51700acce7e6088131c4f48e7749112f8d26db1: **1,226/1,226 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.66s.
- Render deployment dep-dcbe19eq1p3s73ff8ia0 is LIVE at https://jupiter-2011-last-transmission.onrender.com.
- Manual browser acceptance remains outstanding: verify actual voice duration, subtitles, camera pause/resume, disabled-audio fallback, skip during speech and controller/touch.

## Part 42 handoff — cinematic dialogue now identifies the speaking crew member
- Added `cutsceneSpeakerLabel` to `src/game/CinematicDirectorSystem.ts`, with explicit canonical mappings for Case D. Baker, Forrest Waldron, Joseph J. Bartolozzi and Nicholas Stewart.
- The cinematic runtime updates `#cinematic-speaker` at the same time as each cue's title and text. A neutral source-identification placeholder is shown before the first cue.
- Added a dedicated speaker line between the cinematic title and the existing dialogue text. The speaker and dialogue elements are polite live regions; the existing general subtitle preferences are not changed.
- Added styling that uses the existing muted amber archive accent and monospace treatment.
- Added four automated regression tests for the canonical names, all cue speakers, runtime update wiring, live-region markup and styling.
- Production gate: **1,230/1,230 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.71s.
- Render deployment `dep-dcbe2vd9pp7s73fveesg` is LIVE for commit `27f23fc0de403b5da2d44db50205892f8edba645`.
- Manual browser acceptance remains outstanding: verify all seven scenes, the identity-to-voice mapping, subtitles on/off, responsive small-screen layout and screen-reader announcements.

## Part 43 handoff — full crew names in dialogue subtitles
- The ordinary dialogue subtitle system previously showed internal voice IDs such as CASE and NICHOLAS, while cinematic captions showed full names.
- `voiceSpeakerLabel` now obtains the display name from `CrewSystem.getCrewRecord`, keeping one canonical roster as the source of truth.
- `resolveDialogueSubtitle` uses that full name for known crew voice IDs. Unknown identifiers keep the existing uppercase/normalized fallback, and spoken text sanitization remains unchanged.
- Regression tests cover all six crew identities and compare every voice label against the canonical roster.
- Final production build and deployment verification pending.

## Part 44 handoff — fail-closed final debrief chronology progression
- `advanceDebrief(state, archiveComplete, chronologyComplete)` now defaults `chronologyComplete` to `false`. A caller must explicitly provide proof that the 11-entry chronology review is complete before the chronology section can advance.
- The runtime already passes `incidentReconstructionComplete(incidentReconstruction)` and keeps its explicit toast/guard; this patch makes the underlying progression function safe by default as well.
- Updated existing successful-path tests to pass `true` explicitly and added a regression proving an omitted third argument cannot bypass the chronology gate.
- Save formats and campaign data are unchanged.
- Production gate: **1,233/1,233 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.58s.
- Render deployment `dep-dcbe75fb9u1s73fndvhg` is LIVE for commit `c329c49bfa217923507dc584547cd7ee909136b7`.


## Part 45 handoff — recovered anomaly reports in chronology context
- Added `src/game/MissionEvidenceContextSystem.ts` to derive a temporal context panel from the canonical `RecordingSystem` catalog and the existing `incident-recording` dossier event.
- The resolver includes only recordings with valid timestamps earlier than the dossier's 2011-08-29 07:30 entry and sorts them by their own timestamps.
- The timeline panel shows each record's timestamp, title, speaker and location. It explicitly calls them earlier anomaly reports, not proof of the incident or a shared cause.
- The resolver intentionally returns no evidence context for First Contact, Ambush or other chronology entries because the available source material does not establish those direct links.
- Added eight tests covering all four current records, timestamp boundaries, invalid values, ordering, no-result behavior, scope and catalog immutability.
- Production gate: **1,241/1,241 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.16s. Render deployment `dep-dcbedi7n46os73eukj10` is LIVE for commit `19521c052bb6acf6730ccec2a75c3b945230136b`. Manual browser acceptance remains outstanding for timeline panel layout, record readability, tablet responsiveness and keyboard navigation.


## Part 46 handoff — chronology context follows player discoveries
- Part 45 exposed the entire static recording catalog in the timeline context, even when the player's `foundRecordings` set did not yet contain those recordings. That undermined evidence discovery order.
- `renderTimeline()` now filters `recordings` by `foundRecordings.has(record.id)` before calling `resolvePreIncidentEvidenceContext`. The panel therefore displays only the crew reports the player has actually recovered.
- Context copy reports the number of supplied records, uses singular wording for one record, and no panel appears when none are recovered. Original timestamps and attribution are retained.
- The temporal-only caveat remains explicit: earlier timestamps do not prove cause or incident sequence. No unsupported links were added to other dossier entries.
- Added three tests for partial discovery, singular wording and empty discovery. Final production gate: **1,244/1,244 tests passed, 0 failed**; TypeScript and Vite builds passed (Vite 1.82s). Render `dep-dcbegg9ikr3c738bett0` LIVE for commit `ba17ea57265206e0d6a7533d31f7781e055f9161`.
- Manual browser acceptance remains outstanding for discovery order, partial/full panel layout, reload persistence and tablet responsiveness.


## Part 47 handoff — chronology details remain sealed until evidence recovery
- `MissionTimelineSystem.ts` now exports `timelineEventsForArchive(archiveComplete)`; it returns an empty list until the complete five-file evidence archive is recovered.
- `renderTimeline()` displays a sealed-archive instruction instead of event dates/details while evidence is incomplete. After the gate, all existing 11 entries are shown unchanged and can be reviewed normally.
- This closes an information leak: disabling review controls alone did not prevent the chronology itself from spoiling later story information.
- Added three tests for pre-recovery hiding, full archive reveal and non-mutation of the canonical event list.
- Code commit `d65521b8411a6961669966d713ffaf802a5fc486` passed **1,247/1,247 tests**, TypeScript project build and Vite production build (2.01s). The non-fatal Three.js chunk-size advisory remains.
- Browser acceptance is still required for fresh/partial/full evidence states, reload persistence, keyboard focus and tablet responsiveness.


## Part 48 handoff — location-only context between crew memories and forensic records
- New module: `src/game/CrewMemoryForensicContextSystem.ts`.
- `resolveCrewMemoryForensicContext(memoryId, recoveredMemories, recoveredForensics)` returns context only when the selected memory is recovered and a forensic record from the exact same compartment is also recovered.
- This maps the 12 personal memories across six compartments to the corresponding physical forensic record without creating a new story event or save state.
- The crew-memory panel adds a compact accessible context section. It names the separately recovered record and explicitly states that shared location does not establish shared time, author, action or cause.
- Eight regression tests cover locked states, all six location mappings, both memories per location, mismatched compartments, invalid identifiers, uncertainty language and non-mutation.
- Production gate: **1,255/1,255 tests passed, 0 failed**; TypeScript and Vite production builds passed. Render deployment `dep-dcbeoqae8djc739jbcjg` LIVE for `4c84ac1b689a157e4f8c08b593d1894da2bd3840`.
- Manual browser verification remains outstanding: inspect all six links, ensure unrecovered evidence remains hidden, test playback, reload, keyboard focus, assistive technology and tablet layout.


## Part 49 — latest verified continuation state
- Latest source commit: `df4f5fb76b6a21199f340d0a8c34d1dbbd1b80d8` on `main`.
- Part 49: bidirectional, discovery-gated links between crew memories and physical forensic records in the same authored compartment. The reverse lookup is rendered in the Vessel Survey's forensic cards.
- Regression/build gate: **1,263/1,263 tests passed**, TypeScript passed, Vite production build passed in 1.70s.
- Render deployment: `dep-dcbfapsipgvc73aknhdg`, status **LIVE**.
- The first Part 49 test run exposed an over-broad test expectation for lower-deck forensic records; it was corrected. The successful rerun confirms 1,263 passing tests and zero failures.
- No browser playthrough, screen-reader, physical iPad/controller or measured performance acceptance is claimed.
- Next continuation must begin with Part 50 after the user explicitly says `CONTINUE`.


## Part 50 handoff — actionable forensic-to-memory navigation
- Forensic archive cards now expose an `OPEN RECOVERED MEMORY` action beside each eligible personal-memory reference.
- The action revalidates both recovery states and exact compartment match before opening the existing crew-memory viewer. It does not recover records or alter save/progression state.
- Added `canOpenForensicCrewMemory` and two regression tests. Automated production results and Render status are recorded in the Part 50 completion note once verified.
- Manual browser, keyboard/screen-reader, tablet and save/reload acceptance remain required.


## Part 50 — latest verified handoff
- Source commit: `7dbabed6b5715ce386bd4450cf02ad2473beabd0` on `main`.
- Forensic archive cards now provide guarded `OPEN RECOVERED MEMORY` links for independently recovered records in the same authored compartment.
- The click handler revalidates the forensic and memory discovery sets before opening the existing memory viewer. It does not change discovery, save schema, mission progression, chronology or ending.
- Production verification: **1,265/1,265 tests passed**, TypeScript passed, Vite build passed in 2.05s (92 modules transformed).
- Render deployment `dep-dcbfho0ae00c73favh8g` is LIVE for the source commit.
- Manual browser, screen-reader, keyboard, tablet/controller and save/reload acceptance remain NOT RUN.


## Part 51 — chronological prelaunch prologue
- New ordered archival scenes cover the selected dossier's mission-planning entry (2009-02-04), crew announcement (2010-11-29), launch (2011-03-23) and Jupiter orbit (2011-03-26).
- Fresh sessions play these scenes before the existing 2016 recovery opening. Existing saves that already completed that opening skip the new prologue. The existing save schema is unchanged.
- All new spoken lines are original game adaptation dialogue, not recovered source audio. The dates are attributed to the selected fan-created dossier and are not presented as official real-world events.
- Final production verification: 1,269/1,269 tests, TypeScript and Vite build PASS; deployment `dep-dcbfvjoae00c73fbro00` LIVE.
- Manual playback, browser/device, accessibility and save-resume acceptance remain outstanding. The game still lacks the complete playable 2011 incident sequence.


## Part 52 — expanded incident-review cinematics
- Added three separate archive-reconstruction scenes for First Contact, Ambush and Survival, replacing the active use of the former combined incident-review scene.
- Each scene is attributed to the selected fan-created dossier and explicitly preserves missing incident times, undocumented actions and disputed crew outcomes as unknown/version-dependent rather than inventing certainty.
- The active pending-cinematic chain now contains 12 scenes. The old combined `incident-reconstruction` definition remains in the catalog only for legacy history recognition.
- Legacy saves that recorded `incident-reconstruction` are migrated in memory to mark all three expanded beats as seen. No save-schema change was introduced.
- Source/test commit: `f0666f90cfc88ad4f33c11ddbcf64cb4a982415d` on `main`.
- Production gate: **1,272/1,272 tests passed**, TypeScript passed, Vite production build passed in 2.27s.
- Render deployment: `dep-dcbgmirbc2fs73ab1nng`, status **LIVE**.
- Manual browser playback, audio/subtitle timing, skip/resume, keyboard/screen-reader, tablet/controller and save/reload acceptance remain NOT RUN.
- Important boundary: Part 52 improves the post-evidence archival reconstruction. It does not complete the playable 2011 incident campaign or the full narrative.
- Next authorized development part: Part 53. Continue from the latest verified `main` revision and prioritize converting the remaining incident narrative into connected, actually playable mission progression rather than adding unrelated archive-only polish.


## Part 53 — physical incident archive mission gate
- Physical station: `Incident reconstruction terminal` in the forward observation gallery, inside the existing `observation-gallery` chunk.
- Mission stage: `incident-archive`, after the lower-deck escape-pod checklist and before final investigation. HUD guidance targets the station at x=0, z=-104.
- Activation gate: maintenance case plus all four primary crew transmissions. The station then opens the existing 11-entry source-qualified chronology. The title/menu timeline remains available as a reference shortcut but does not set the mission gate.
- State module: `src/game/IncidentArchiveStationSystem.ts`; independent local-storage key `jupiter2011-incident-archive-station-v1`; strict boolean restore and fresh-session reset. No save-envelope schema change.
- Source commit: `2d5a3ce3c5e43500a702a12ab0d9c1cb0bf19294`; test corrections: `4d44d1208a1b7120b366e4716ef050a47b318372` and `31686a68c7b16b2f5cc3e57cf0ab800fb4297d61` on `main`.
- Final production gate: **1,278/1,278 tests passed**, TypeScript passed, Vite production build passed in 1.70s (93 modules transformed).
- Render deployment: `dep-dcbgqn60tbcc73d2308g`, status **LIVE**.
- Manual browser, collision/raycast, timeline, save/reload, keyboard/screen-reader, tablet and controller acceptance remain NOT RUN.
- Important boundary: this adds an in-world archive mission objective; it does not yet provide a playable reenactment of the 2011 incident or complete the campaign.
- Next part should continue from the latest verified `main` revision and prioritize connected playable incident-era story progression without inventing details that the selected dossier leaves unknown.


## Part 54 — ordered incident reconstruction route
- Source implementation commit: `1fccc98df8264c0df29948135df2189bee077371`.
- Chapter routing / cinematic progression correction commit: `3b186dd44573671d089c3cfa62d651f23433a1c6` on `main`.
- New state module: `src/game/IncidentBeatMissionSystem.ts`; local-storage key `jupiter2011-incident-beats-v1`; no save-envelope/schema migration.
- Physical stations: First Contact in the Forward Observation Gallery at x=3.15, z=-101.2; Ambush / signal interruption in the Signal Lab at x=11.2, z=-54; Survival in the lower-deck Armory at x=-11.2, z=-123.
- Each station plays its existing matching source-qualified reconstruction cinematic. The mission records completion after playback or deliberate skip; stations are ordered and later stations remain locked.
- These are physical 2016 investigator archive objectives, not a playable reenactment of unsupported 2011 actions. The selected dossier's unknown timestamps and disputed outcomes remain unresolved.
- Production gate: **1,286/1,286 tests passed**, TypeScript passed, Vite production build passed in 1.63s (94 modules transformed).
- Render deployment: `dep-dcbgu4ek1f9s73dsgbk0`, status **LIVE** for commit `3b186dd44573671d089c3cfa62d651f23433a1c6`.
- Manual browser, station raycast/collision, cutscene playback/skip, save/reload, keyboard/screen-reader, tablet and controller acceptance remain NOT RUN.
- Next part should extend this connected investigation route toward playable crew-era missions only where the selected dossier supplies enough reliable detail; do not invent exact incident actions or times.


## Part 55 — playable pre-launch/departure route
- New mission module: `src/game/CrewEraMissionSystem.ts`.
- Separate progress key: `jupiter2011-crew-era-v1`; no save-envelope/schema migration.
- Physical checkpoints: Navigation planning record at (13.15, -14.6); Crew Quarters announcement at (-13.15, -14.6); Command Deck launch/orbit record at (0, -75.2).
- Each station opens a source-qualified dossier panel and requires explicit PRESERVE. Objectives are strictly ordered.
- Recovery-opening cinematic is gated until all three checkpoints are complete. Legacy saves already containing `recovery-opening` are migrated as complete.
- Source boundary: stations present only the selected dossier's 2009 planning date, 2010 roster and 2011 launch/orbit dates. No unsupported planning decisions, transit actions or dialogue are asserted.
- Final production gate: 1,294/1,294 tests passed; TypeScript passed; Vite build passed in 1.75s (95 modules transformed).
- Gameplay deployment `dep-dcbh5jgae00c73fe4f70` is LIVE.
- Manual browser/device acceptance remains NOT RUN. Next, continue toward a playable First Contact sequence without inventing undocumented actions.

- Final Part 55 source revision: `0ba754f825cf5aeb9771dd456dc7bdf0e1798c91`.
- Final Render deployment: `dep-dcbh7bkipgvc73aodr30`, status LIVE.
- Final production verification: 1,295/1,295 tests passed; TypeScript passed; Vite built in 1.55s (95 modules transformed).


## Part 56 — current handoff
- GitHub `main`: `779b2670a542d413a646863465c19e594f85623e`.
- Render: `dep-dcbhed60tbcc73935vq0` — LIVE.
- First Contact analysis route: visit the three physical gallery consoles in order (location anchor → subject reference → time/sequence uncertainty), preserve each pass, then proceed to the existing First Contact archive station.
- The route is an investigator workflow in the 2016 recovery frame; it does not invent a 2011 event sequence.
- QA: 1,300/1,300 tests, TypeScript and Vite passed. Manual browser/device acceptance remains NOT RUN.

- After preserving all three passes, the waypoint changes from the analysis bench to the separate First Contact archive station.

## Part 57 — latest verified handoff
- Main revision: `c1ec117e98d7f51816f2904bcfab18fc804326e4`.
- Render deployment: `dep-dcbhik3bc2fs739iith0` — LIVE.
- Campaign progression fails closed when incident-beat or final-review proof is missing.
- Incident beats and First Contact fieldwork require contiguous ordered progress; out-of-order saved IDs cannot skip mandatory steps.
- Automated verification: 1,305/1,305 tests passed; TypeScript and Vite production build passed (1.69s).
- Manual browser, save/reload, controller/touch and screen-reader acceptance remain NOT RUN.
- Next part: Part 58 — continue the connected incident investigation route, auditing Ambush and Survival gates and the handoff into the final evidence review without inventing undocumented incident actions.

## Part 58 handoff
- Latest code revision: `5c793de050f57aec5abef8101fce438617b79d16`.
- Render deployment `dep-dcbhk7mc6qcc73c5fv8g` is LIVE.
- First Contact station activation now independently requires the three ordered physical analysis passes, archive access and the correct beat order.
- Ambush and Survival retain strict previous-beat ordering and archive-access requirements.
- Production gate: 1,308/1,308 tests passed; TypeScript and Vite production build passed.
- Manual browser/device and accessibility acceptance remain outstanding.
- Next part: Part 59 — audit and improve the chronology-to-final-debrief handoff, including persistence and the post-game unlock boundary without weakening evidence gates.


## Latest handoff update — Part 59
The post-game archive now requires literal boolean debrief proof to restore or unlock. Return-pulse fragment recovery additionally requires literal boolean gallery-power proof. Invalidating the debrief prerequisite revokes stale archive access and its recovered-fragment state; the final epilogue remains unavailable after revocation. Latest verified main commit: 045569589f65608efea55ce9dacccfd2654708e9. Render deployment dep-dcbhm473l46c738b5ef0 is LIVE. Production verification: 1,311 tests, zero failures, TypeScript and Vite build passed. Manual browser playthrough and accessibility/device acceptance remain outstanding.


## Latest handoff update — Part 60
The final epilogue helper now independently requires literal-true debrief completion proof as well as all four post-game fragments. Both in-game retrieval paths pass the live debrief-completion check. The ending text and selected campaign outcome were not changed. Latest verified code/test commit: 2aee1f780620aba9af709cb721f84ad25c7c4c4b. Render deployment dep-dcbmc5t9lljc73doul5g is LIVE. Production verification: 1,313 tests, zero failures, TypeScript and Vite build passed. Manual browser playthrough and accessibility/device acceptance remain outstanding.


## Latest handoff update — Part 61
The pending campaign cinematic resolver now enforces predecessor order across the recovery opening, maintenance review, life-support stabilization, relay return, archive reconstruction and final ending. A partially completed save can no longer jump to a later cinematic merely because later system flags were already true. Legacy combined incident reconstruction save history migration remains supported. Latest verified source/test commit: bc6cfd2b9070d5543712685aa8fc163921de98c0. Render deployment dep-dcbmdrbj11ns73dlsctg is LIVE. Verification: 1,316 tests passed, zero failures, TypeScript and Vite build passed. Manual browser playthrough and device/accessibility acceptance remain outstanding.


## Latest handoff update — Part 62
Checkpoint capture is suspended during elevator travel so autosave cannot pair a midpoint player deck classification with the elevator's still-confirmed departure landing. Version-18 saves with contradictory checkpoint and elevator deck fields are rejected; matching upper/lower pairs are accepted and legacy compatibility remains. Manual browser validation remains outstanding. Final automated verification/deployment status is recorded in the Part 62 development and test notes once the Render run completes.


### Part 62 production verification
- Render deployment `dep-dcbmfbd9lljc73dp0j8g` is LIVE for source/test commit `027b5e62d1d22884f02c40739bfeece11318c316`.
- Automated suite: 1,319/1,319 passed, zero failures.
- TypeScript project build passed; Vite production build passed (96 modules transformed; 2.04s).
- Manual browser elevator-travel save/reload, cinematic interruption/resume, controller/touch and accessibility acceptance remain NOT RUN.


## Latest handoff update — Part 63
Interrupted cinematic playback now survives save/load. Current saves contain a validated scene ID, elapsed timestamp, camera origin and yaw; the snapshot is written at scene start and dialogue cue boundaries. Reload resumes the same scene at the last checkpoint and restarts the current voice cue. Skip/normal completion clears the in-progress snapshot and records completion. Older saves without this optional field remain compatible. Automated verification: 1,322 tests passed, zero failures; TypeScript and Vite production builds passed. Render dep-dcbmh9askpls73foq44g is LIVE. Manual browser reload/audio interruption and device/accessibility checks remain outstanding.


## Latest handoff update — Part 64
Mission guidance is now explicitly recomputed after loading saved facts and completing the legacy crew-era migration. A saved cinematic resumes only when its ID matches the earliest eligible unseen scene under restored progression; stale or out-of-order snapshots are discarded. Resume starts after playback functions initialize. Automated gate: 1,326 tests passed, zero failures; TypeScript and Vite builds passed. Render dep-dcbmjc1ksfps73calfh0 is LIVE. Manual browser reload and device/accessibility acceptance remain outstanding.


## Part 65 handoff — Mission progression integrity

The mission director now fails closed for the fixed four crew transmissions when loading legacy or malformed campaign requirement data. Missing, null, string and NaN `recordingsRequired` values default to four; explicit values 0–3 are raised to four. The mandatory lower-deck checklist remains next after all four recordings when it has not already been recovered.

Latest verified source commit: `29f740fa81387112d07155bf87b3aced3435c94c`.
Latest verified Render deployment: `dep-dcbmnajtqb8s73fjcg20` (LIVE).
Build: 1,329/1,329 tests passed; TypeScript passed; Vite production build passed (96 modules, 1.53s).

Outstanding acceptance work: manually traverse campaign objectives and waypoints, revisit completed areas, import/reload older saves, and test controller, touch and accessibility behavior. Do not treat automated tests as a substitute for those checks.


## Part 66 handoff — Objective and waypoint synchronization

When a new crew transmission is physically recovered, the runtime now saves the updated recording set, refreshes the objective text and immediately recalculates story guidance. This keeps the next recorder destination, direction and waypoint synchronized with the same mission state.

Latest verified gameplay commit: `fad8a541344ea80ec9b38a53640a6cc0a54b390d`.
Latest verified Render deployment: `dep-dcc1ct95efls73a4otfg` (LIVE).
Build: 1,330/1,330 tests passed; TypeScript passed; Vite production build passed (96 modules, 3.56s).

Outstanding acceptance work: manually collect each recorder, revisit earlier rooms, import/reload historical saves, and test controller, touch and accessibility behavior. Automated integration assertions do not replace these checks.


## Part 67 handoff — Campaign transition guidance synchronization

The main mission-changing interaction handlers now refresh the story guidance resolver immediately after mutating campaign state. This covers communications diagnostics, maintenance-case evidence, auxiliary fuse and coolant repairs, auxiliary/life-support/relay circuit activation, and the incident archive terminal. The objective and destination/waypoint now recalculate from the same updated mission state at each of these transition points.

Latest verified gameplay commit: `a4b9dc9407a94a005f5ed52348888703e99bbf7e`.
Latest verified Render deployment: `dep-dcc1et3tqb8s73822oq0` (LIVE).
Build: 1,331/1,331 tests passed; TypeScript passed; Vite production build passed (96 modules, 1.63s).

Outstanding acceptance work: manually test all progression transitions, revisit earlier areas, import/reload historical saves, and validate controller, touch and accessibility behavior. Automated source-integration tests are not a substitute for this acceptance pass.


## Part 68 handoff — Final investigation guidance synchronization

The final investigation UI now recalculates objective and navigation guidance immediately after chronology entries are reviewed, debrief steps advance, the post-incident archive unlocks, observation-array controls change state, and archive fragments are preserved. The final fragment still triggers the existing pending-ending cinematic resolver.

Gameplay/test commit: `93c1cd328c32e5f101e8d9a4760a21a523c0a6ad`.
Render deployment: `dep-dcc1miu7bikc738uier0` (LIVE).
Build: 1,334/1,334 tests passed; TypeScript passed; Vite production build passed (96 modules).

Outstanding acceptance work: manually traverse the complete chronology/debrief/array/archive sequence, recover every fragment, verify final cinematic playback and save/reload, and test controller, touch and accessibility behavior. Automated integration assertions are not a substitute for this acceptance pass.


## Part 69 handoff — Current save checkpoint integrity

Version-18 save validation now rejects incomplete or malformed player checkpoint data before campaign state is applied. It requires finite x/z/yaw, an explicit upper/lower checkpoint deck, a valid elevator landing, and matching deck values. Legacy version-15/16/17 saves retain their prior migration behavior.

Gameplay/test commit: `bd14e5141124f7b6bb8a30d71e5565908ee02899`.
Render deployment: `dep-dcc1o0lg1s2s73ej7afg` (LIVE).
Build: 1,336/1,336 tests passed; TypeScript passed; Vite production build passed (96 modules; 1.65s).

Outstanding acceptance: manually import malformed current saves and test upper/lower deck checkpoint restoration in-browser.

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


## Part 77 handoff — upper spine streaming correction
- Current main revision: `31a03ca6b4b7faed629a1ac304eb04611555c9c2`; Render deployment `dep-dcc3q09srm7s73e0qlag` is LIVE.
- Upper spine floor, ceiling, paired side rails and overhead service cylinders now split into seven contiguous sections aligned to the corridor chunks. Floor collision coverage is preserved.
- Verification: 1,360 tests passed; TypeScript and Vite production build passed (96 modules, 1.74 s).
- Remaining acceptance: inspect corridor visuals and door transitions in a browser, confirm no visible geometry pop, profile frame times/draw calls/GPU memory on desktop and iPad, and continue lower-deck streaming review. The Three.js chunk warning remains 506.50 kB minified / 128.30 kB gzip. No FPS gain is claimed.


## Part 78 handoff — lower-deck wall chunk alignment
- Current source revision: `b276e4f4f30fc02f4b40d140023409976dd56f9a`; Render deployment `dep-dcc3rl9srm7s73e0ucc0` is LIVE.
- Lower-deck side-wall visuals are split on the corridor grid at Z=-182 through -110, with every piece contained in one 12 m chunk. Original door openings remain; each wall run retains one continuous collider.
- Verification: 1,363 tests passed; TypeScript and Vite production build passed (96 modules, 1.70 s).
- Outstanding acceptance: visually inspect all six lower corridor chunks and door transitions, ride elevator between both landings, verify no visible pop-in, profile frame times/draw calls/GPU memory on desktop and iPad. Three.js warning remains 506.50 kB minified / 128.30 kB gzip. No FPS gain is claimed.


## Part 79 handoff — consistent corridor chunk boundaries
- Gameplay/test source revision: `5dff3a5bae06aebbb79b1729360cb50bd2856a37`; Render deployment `dep-dcc3sts9v7es73e48k5g` is LIVE.
- Both upper and lower corridor geometry now use `worldChunkIndexAt` with half-open intervals. Shared boundaries belong to the next chunk, while the final endpoint is assigned to the final chunk. Invalid/gapped/out-of-range coordinates fail closed.
- Verification: 1,367 tests passed, TypeScript passed, Vite 96 modules / 1.71 s.
- Outstanding: visually inspect lower-deck chunk boundaries and doors, ride the elevator both directions, verify no pop-in, and profile frame times/draw calls/GPU memory on desktop and iPad. Three.js warning remains 506.50 kB minified / 128.30 kB gzip. No FPS gain claimed.


## Part 80 handoff — engineering hidden effect
- Coolant steam was a scene-root Points object with world-space vertices; its parent visibility guard could not detect that the engineering room was hidden. It now has a valve-local origin, local animated particle offsets and explicit ENGINEERING room-chunk parenting.
- Production verification: 1,368 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.87 s. Render deployment `dep-dcc3uo0ae00c7387qd90` LIVE for `ee17f487f3f05600e7ea7d7f6185ff2affe32732`. Manual browser visual inspection and device performance profiling remain outstanding.


## Part 81 handoff — crew apparition room culling
- Six visual crew apparition groups are now explicitly parented to their matching door-aware room chunks. Their update loop skips hidden-room animation, adaptive reactions, footsteps and voice cues; an already-started routine's age continues and stale animation-budget accumulation is cleared for a clean re-entry.
- Added integration regression coverage for ownership and the hidden-parent guard.
- Production verification: 1,369 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.73 s. Render deployment `dep-dcc40kmc6qcc73a2h1s0` LIVE for gameplay commit `70cb125c47073e547cafc8de21a4bac99160ac39`. Manual door-transition visual inspection and desktop/iPad/controller profiling remain outstanding.


## Part 82 handoff — hidden-room light updates
- Observation-gallery main/emergency lighting and engineering coolant alarm lighting no longer rewrite intensity values each frame while their owning room chunks are hidden. Existing power/alarm formulas are preserved and applied when the room becomes visible again.
- Added integration regression coverage. Production verification: 1,370 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.66 s. Render deployment `dep-dcc42a6tlv9c73ev21ag` LIVE for gameplay commit `eced6ee31f751be5b8bfc7b8c7dc304911ecad5b`. Manual lighting re-entry inspection and desktop/iPad/controller profiling remain outstanding.


## Part 83 handoff
- Latest gameplay revision: `ddc3fd7d78b117a4d6ec3116afce3217637b0692` on `main`.
- Render deployment: `dep-dcc4968u01pc73asqj70` — LIVE.
- Door-aware streaming no longer treats an open pressure door as a reason to keep its room/deck chunk active at arbitrary distance. Existing prewarm radii and player occupancy continue to reveal the chunk before/while entering.
- Verified automated gate: 1,371 tests, TypeScript and Vite production build passed.
- Still required: manually inspect open-door departures/re-entry, ensure no visible doorway pop, profile first-open hitch and frame-time/draw-call/memory on desktop and iPad, and test controller navigation. No manual acceptance or performance improvement is claimed.


## Part 84 handoff
- Latest gameplay revision: `51bbc41f54c3499b6f617c42a0ef3ddef213581a` on `main`.
- Render deployment: `dep-dcc4c410rdis73dpeah0` — LIVE.
- Renderer pixel ratio is now bounded by the active tier's max drawing-buffer pixels at startup, adaptive tier changes and window resize. Existing budgets remain low 1.8M, balanced 2.8M and high 4.8M.
- Verified production gate: 1,377 tests passed, TypeScript and Vite build passed.
- Outstanding: manually inspect resize and quality transitions, and measure actual desktop/iPad frame time, GPU usage and memory. No measured FPS improvement is claimed.


## Latest handoff — Part 85 (2026-12-08)
- Latest verified main revision: `3aff89c042a6efdb05a9c78316b8bc11dd1ede1a`.
- Static box instancing now batches only meshes with matching cast/receive shadow settings, camera layer mask and frustum-culling policy. Regression tests cover mismatched settings.
- Render deployment `dep-dcc4qp17lnhs73flcog0` is LIVE. Production build passed 1,381 tests, TypeScript and Vite.
- This fix preserves render correctness; no numerical FPS/GPU gain is claimed. Manual browser visual checks and desktop/iPad profiling are still open.


## Latest handoff — Part 86 (2026-12-08)
- Latest verified main revision: `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`.
- Static instancing preserves meshes that use custom depth/distance shadow materials or custom per-object before/after render callbacks. Three focused regression tests were added.
- Render deployment `dep-dcc55597lnhs73flvuq0` is LIVE. Production build passed 1,384 tests, TypeScript and Vite.
- No numerical FPS/GPU gain is claimed. Manual browser visual checks and desktop/iPad profiling remain open.

## Latest handoff — Part 87 (2026-12-08)
- Static box instancing now preserves source meshes with custom `onBeforeShadow` and `onAfterShadow` callbacks. Two regression tests cover the independent hooks.
- GitHub Actions run `48144488362` passed: 1,386 tests, TypeScript and Vite production build (96 modules; 2.16 s).
- GitHub main revision at verification: `978e8b1c66622ef4b86977c8cab6b61e5fbb651f`; a GitHub Actions workflow was added for repeatable verification.
- Render auto-deploy is enabled but blocked by exhausted pipeline minutes. Part 87 is **not confirmed live**; last verified LIVE version is Part 86 (`dep-dcc55k2vf9sc738ldfk0`).
- Next: restore Render build capacity, deploy and verify the final docs-updated main revision, then perform manual browser shadow inspection and desktop/iPad/controller QA. No measured FPS/GPU gain is claimed.
