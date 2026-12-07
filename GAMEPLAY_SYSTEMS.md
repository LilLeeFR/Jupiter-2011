# Gameplay Systems

## Current playable foundations
- Three.js renderer and scene lifecycle.
- First-person yaw/pitch camera.
- Keyboard movement with acceleration/deceleration and axis-separated, subdivided collision sweeps.
- Crouch camera height eases between standing and crouched positions.
- Touch movement joystick and right-side look region.
- Gamepad API polling, standard left/right stick mapping, common action buttons and analog deadzone.
- Keyboard remapping with duplicate-binding rejection and default reset.
- Look sensitivity and vertical inversion settings persist locally.
- Flashlight spot light.
- Raycast-based interactions, doors, terminal, auxiliary power and evidence pickup.
- Engineering fault isolation: replace a failed auxiliary fuse, restore the auxiliary bus, open the coolant bypass, stabilize life support and energize the communications relay.
- Save schema v6 preserves engineering circuit and fault-repair progress with migration from older engineering saves.
- Survival schema v7 stores bounded health, stamina, flashlight battery and medical-kit inventory.
- Save schema v8 persists sanitized hostile AI state, including position, mode, alert/search timers, attack cooldown and attack windup; save schema v9 adds validated dialogue-seen IDs. Older saves without these fields restore safe defaults.
- Sprint stamina drains while moving and regenerates while resting; flashlight battery drains while illuminated and the light shuts off at depletion.
- Emergency medical kit pickup in the medical bay; inventory use restores up to 45 health and consumes one kit.
- LocalStorage save flags for progress and open doors.
- Unrepaired engineering coolant bypass causes a localized exposure hazard: 12 damage every 1.5 seconds within a 2.15 m radius; restoring coolant disables it. Fatal exposure opens an operator-loss screen and allows a safe-point restart.
- Hostile pursuit prototype activates after relay restoration, uses flashlight-sensitive detection and geometry-raycast line of sight (including closed door panels), searches the last known position when sight is blocked, and applies 18 contact damage on a 1.4-second cooldown only while the player remains visible.
- Hostile search uses distance-scaled time, door-aware waypoint routing and small-prop corner detours:  it aligns with pressure doors, waits at closed doors, crosses open doors, exits its current room before routing to another room, and pursues directly within the same room.
- Crouching reduces enemy visual detection range; sprinting can be heard within 12 m unless the player is crouched. Geometry line-of-sight raycasts are throttled to 10 Hz.
- Hostile limbs animate with a basic alternating gait during search/pursuit; eye glow changes with dormant, search and pursuit state. Contact attacks alternate a quick slash (0.35-second telegraph, 18 damage, 1.4-second cooldown) and a heavy lunge (0.6-second telegraph, 24 damage, 2.2-second cooldown); leaving contact range cancels the windup.
- Crew-quarters and storage locker hiding: entering freezes movement, forces the flashlight off, displays a dark concealment overlay and makes the player invisible/inaudible to hostile perception; exiting returns to the entry position. A persistent exit prompt remains visible, and the hostile investigates the last position it saw rather than the hidden locker location.
- Six original text-only crew dialogue beats are triggered by reading diagnostics, restoring engineering systems and recovering the signal-lab transmission. Seen IDs persist in save schema v9; the lines are explicitly adaptation dialogue and can be reviewed per character as RECOVERED/LOCKED in the crew dossier.
- Hostile state transitions trigger radio static and a state-specific warning toast.
- Enemy perception/navigation is covered by automated state and waypoint tests; the latest verified suite is 75/75. Obstacle navigation adds a corner waypoint around a small collider intersecting the route; the obstacle list is cached at scene initialization in the latest unverified source revision. Manual browser encounter testing remains outstanding.

## Not yet implemented
- Full gamepad remapping and comprehensive per-controller layouts.
- Full rigid-body physics and zero gravity.
- Character simulation and dialogue system.
- Full navmesh/pathfinding, robust enemy collision against room props, expanded vent network and dynamic hostile vent search, additional attack variety and saved hide-state persistence.
- Weapons, ammunition and full item management.
- Further machinery-specific engineering tasks and richer fault-diagnostic presentation.
- Chapter/narrative state machine.
- Investigation mode.
- Mission chronology panel: a source-qualified timeline from 2009 planning through 2016 recorder recovery. Version-dependent incident details are labeled; unresolved crew outcomes remain unresolved.


## Maintenance vent traversal (production build verified)
- `VentSystem` tracks active route, selected hatch and normalized crawl progress. Entry is allowed at either endpoint; forward/reverse input advances along the fixed route; exit is rejected in the middle and permitted at either hatch.
- While inside, player position follows the duct centerline, look controls remain active and the hostile treats the player as concealed while searching the last known position.
- Hostile pathfinding into/through vents, saved vent state, additional duct branches and browser/device validation remain outstanding.
- Six automated tests pass in the 92/92 Render suite. Source deployment `dep-dc8spg4tif2c73cfvt70` is LIVE. Hostile vent entry, save persistence, additional branches and browser/device validation remain outstanding.


## Hostile vent routing — production verified
- The hostile uses the nearest real hatch, follows the existing pressure-door route from side rooms, and can travel along the connected duct to the last heard crawl position. This is a single-duct implementation, not a general vent network or live player tracking.
- Deployment `dep-dc8sqcc84ncc73altuq0` LIVE; 96/96 tests PASS, TypeScript and Vite build PASS. Browser traversal/encounter testing NOT RUN.


## Hostile vent animation — implementation pending verification
- `EnemyAnimation.ts` calculates horizontal crawl, alternating limb motion, idle vent posture, upright movement and attack pose. Main scene applies the pose only when the hostile is inside the connected duct.
- Hostile hidden-player route target now retains both last-known coordinates. Five tests added; Render verification and manual browser visual acceptance pending.


## Hostile vent animation — production verified
- Hostile crawl pose, limb alternation, idle vent posture and upright attack pose are covered by five tests. Full Render suite is **101/101 PASS**; TypeScript and Vite production build pass.
- Commit `cc5363fc73820db8cc6b9852cf97d76addd212c6` is LIVE as `dep-dc8ss1jdrqsc73dbrcug`. Browser visual acceptance, dynamic vent encounters and more elaborate anatomy remain outstanding.


## Hostile rig and pose channels
- The Three.js hostile is now a pivot-based articulated procedural model rather than a single blob-like body. `EnemyAnimation.ts` drives body pitch/bob/lean, limb swing, elbow bend, shoulder roll and head pitch/yaw for vent crawling, ordinary movement, search and attacks.
- Three additional tests cover elbow flex, attack telegraph and search scanning. Render verification is pending; visual browser testing and vent clearance acceptance are not complete.

## Hostile attack recovery — 2026-12-03
Attack execution now has three distinct phases: windup, impact, and follow-through. Slash and lunge use different recovery lengths. The follow-through keeps the creature in its committed pose without reapplying damage; moving out of range cancels the sequence. State is included in the existing enemy save object and restored with bounds.

## Hostile perception update — 2026-12-03
The player now emits a graded noise signal based on movement: normal walking is detectable nearby, sprinting carries farther, and crouching suppresses footstep noise. Sound-only detection feeds the existing last-known-position and search behavior without granting visual detection through walls. Hidden and vent states emit no player noise to this AI channel.

## Hostile search update — 2026-12-03
Search now begins with a 1.2-second inspection of the last-known position, then performs a measured eight-point perimeter sweep, expanding more gradually. The behavior continues to use only the last-known position and does not reveal hidden player coordinates to the hostile.

## Hiding and hostile behavior update — 2026-12-03
Hiding spaces now expose their physical location to the AI only as a place to inspect when the hostile independently reaches nearby during a search. It pauses briefly, then continues. The occupant is not automatically detected, and the AI does not gain live coordinates for the hidden player.

## Hostile search variation — 2026-12-03
The creature's eight-point search sweep is now rotated into one of four deterministic orientations based on the location where it last detected the player. Different encounters therefore produce different search approach angles, while repeated searches from the same location remain predictable and reproducible.


## Environmental noise
`NoiseSystem` stores at most ten transient events and expires them after 3.2 seconds. Door cycles, terminal access, successful engineering repairs/circuit activation and evidence/transmission recovery emit sound at the player's current position. The hostile evaluates the strongest audible event using intensity, age and distance, then searches its recorded source location. Environmental noise does not expose the live player position and cannot override active visual pursuit.


## Machinery fault alarms
The unrepaired coolant bypass emits a short acoustic warning from the valve location immediately on activation and repeats every 4.5 seconds. The hostile can investigate these pulses using the same range/intensity-limited environmental hearing model. A synthesized two-tone warning plays for the player and a red point-light beacon pulses at the valve. Restoring coolant flow ends the repeating alarm and turns off the beacon. The alarm event is transient and is not saved as player inventory/state.


The unrepaired coolant bypass also displays a subtle 24-particle vapor plume rising from the valve. It animates locally while the fault is active and is hidden as soon as the bypass is repaired.


## Environmental sound propagation — 2026-12-03
Noise events have source-kind propagation profiles: machinery receives the longest base radius and gain, followed by doors and repair activity, while terminals and evidence handling remain more localized. The resolver scores candidate events by intensity, age and distance, then returns the effective radius with the selected source. Enemy AI uses that radius for environmental investigation; player movement perception remains a separate crouch/walk/sprint path. Automated verification: 136/136 tests PASS; live build deployed.


## Hostile search pacing — 2026-12-03
The search planner now uses a 6.5-second dwell per perimeter waypoint and expands its radius after four legs (26 seconds). This replaces the previous 2.4-second waypoint changes that could redirect the hostile before it had time to reach a farther offset. The first 1.2 seconds still inspect the exact last-known position. Render verification pending.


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


## Hostile pursuit navigation — verified 2026-12-03
Pursuit movement consumes the current safe navigation waypoint from the route planner, preserving doorway, vent-hatch and obstacle detours instead of moving directly toward the player through geometry. The obstacle visibility graph and fallback corner selection now constrain candidate waypoints to the spacecraft navigation bounds (x -13.7..13.7; z -80.8..8.9), preventing hull-edge obstacles from pushing the hostile outside the playable space. Render deployment `dep-dc8ueoau06gc73ch2fcg` is LIVE; 164 automated tests passed, TypeScript compilation and Vite production build succeeded. Runtime behavior still requires manual playtesting.

## Doorway target selection and embedded-goal safety — verified 2026-12-03
Hostile room routing now selects the closest valid door rather than the first door in the array. Obstacle-contained destination projection rejects escape corners outside the spacecraft hull, including at the forward and aft limits. Render deployment `dep-dc8ufieba5cc739g26lg` is LIVE; 167 automated tests pass, TypeScript and Vite build pass. Door transitions still require manual gameplay validation.

## Vent-route validation and geometry-aware traversal — verified 2026-12-03
Vent entry now rejects invalid sides and zero-length/malformed routes. Crawl progress uses the selected route's actual length rather than a fixed 49.6 m constant, and the main loop passes the active spine vent geometry into the movement system. Vent exit coordinates are derived from the selected route endpoint and its outward direction. Position lookup safely clamps non-finite progress for display, while exit rejects corrupted progress and mismatched route IDs. Render deployment `dep-dc8ugj67696c739fng80` is LIVE; 171 tests passed, 0 failed; TypeScript and Vite production build passed.

## Hostile ground collision — verified 2026-12-03
Added `src/game/EnemyCollision.ts` and applied its resolved position to each hostile simulation tick. Movement is subdivided into incremental axis-separated steps, using a circular body radius of 0.38 m against expanded obstacle rectangles; the solver permits sliding along walls and clamps movement to the playable hull. The incremental-step correction prevents the solver from jumping over an obstacle after an earlier substep was blocked. Render deployment `dep-dc8uifp5efls73ce5tk0` is LIVE for commit `f0b062e04ac154f1fde0dab2423ef1f8c4861a4a`; 176 tests passed, 0 failed; TypeScript and Vite production build passed. This covers static ground-plane obstacle collision only; dynamic door leaf collision and manual in-game verification remain open.

## Live pressure-door collision — verified 2026-12-03
Hostile collision now combines static scenery with the current active pressure-door collider state every simulation tick. Closed door leaves block hostile movement; opening a door deactivates its collider and permits passage. The path planner receives the current obstacle set on route refresh, so it no longer retains a permanently closed snapshot. Door closure is also rejected when either the player or hostile occupies the door volume. Render deployment `dep-dc8ujdsfe5mc73fabplg` is LIVE for commit `98901080fb7d758055d58b4e3663b9ee539c41f9`; 179 tests passed, 0 failed. Manual in-game traversal remains unverified.

## Hostile doorway clearance — verified 2026-12-03
Door routing now requires the hostile to align within 0.35 m of a doorway center before crossing the threshold. This is tighter than the former 1 m tolerance and reduces hinge-side scraping against the open leaf and frame. Both room-to-spine and spine-to-room approaches retain a staging waypoint; closed doors remain blocking barriers. Render deployment `dep-dc8ulukh2j6c73atts2g` is LIVE for commit `4cb01b64256c7de2702b33424b30f8fee87c8d9e`; 182 tests passed, 0 failed; TypeScript and Vite production build passed. Manual in-game traversal remains unverified.

## Doorway geometry regression extension — verified 2026-12-03
Extended the doorway suite with mirrored left-side traversal checks and a path-planner fixture using the actual authored bulkhead gap and open-leaf bounds. The route remains direct through the clear centerline. Latest Render gameplay deployment `dep-dc8umnppa3es73fad320` is LIVE for commit `de28b7a9e1a37da07ea2fd898ed487f17af00d65`; **184 tests passed, 0 failed**, TypeScript and Vite production build passed. Manual in-game traversal remains unverified.

## Doorway geometry regression extension — verified 2026-12-03
Extended the doorway suite with mirrored left-side traversal checks and a path-planner fixture using the actual authored bulkhead gap and open-leaf bounds. The route remains direct through the clear centerline. Latest Render gameplay deployment `dep-dc8umnppa3es73fad320` is LIVE for commit `de28b7a9e1a37da07ea2fd898ed487f17af00d65`; **184 tests passed, 0 failed**, TypeScript and Vite production build passed. Manual in-game traversal remains unverified.

## Hostile movement-facing and smooth turning — verified 2026-12-03
The creature now faces its actual resolved movement vector while navigating around obstacles instead of staring directly at the player while moving sideways. When stationary it faces its intended target. Yaw rotates gradually along the shortest angular path, including across the ±π wrap boundary. Render deployment `dep-dc8unqvpmjuc73a47vb0` is LIVE for commit `5bf22f98ba087a3ccbdea88c40c47d5f3bce790c`; **189 tests passed, 0 failed**; TypeScript and Vite production build passed. Actual visual turning still needs manual in-game review.

## Creature gait driven by resolved movement — verified 2026-12-03
Creature animation now derives its movement flag and normalized gait speed from actual collision-resolved displacement each simulation tick. A creature held against an active obstacle or closed pressure door no longer continues a walking cycle solely because its AI is in pursuit/search. Land gait amplitude and cadence scale with measured speed; vent crawl limb motion scales the same way. Added tests for blocked-idle gait, speed-scaled gait, invalid timing and speed clamping. Latest Render deployment `dep-dc8uqb6q1p3s73b6d1ug` is LIVE for commit `4cf9a77f1a32006eefe9ae79dad4b072a3503d05`; **192 tests passed, 0 failed**; TypeScript and Vite production build passed. Manual in-game animation review remains outstanding.

## Articulated lower-limb gait and bracing — verified 2026-12-03
The hostile's previously single-piece leg movement is now articulated at the knee and ankle. Separate lower-leg and foot pivots follow the upper-leg swing, with alternating knee flex and ankle pitch during walking, a lower horizontal crawl pattern in vents, and a braced lower-body pose during lunge/slash attacks. Added three tests for land gait articulation, vent limb flexion/idle settling, and attack bracing. Latest Render deployment `dep-dc8ur69pa3es73fafuvg` is LIVE for commit `1f7ce9de6da452b613b7c74bf006c6fe1f77d4a2`; **195 tests passed, 0 failed**; TypeScript and Vite production build passed. Manual in-game visual review remains outstanding.

## Visible chest breathing and attack tension — verified 2026-12-03
Added subtle chest expansion/relaxation to the articulated torso during idle and vent concealment. The breathing envelope is deliberately restrained at rest and rises above the idle range during an attack windup to communicate physical tension. Three tests cover inhale/exhale, vent breathing, and attack tension. Latest Render deployment `dep-dc8us949v7es73b97kq0` is LIVE for commit `ed3c2ea949cb1612785eb506d150d77399ea1d2c`; **198 tests passed, 0 failed**; TypeScript and Vite production build passed. Manual in-game visual validation remains outstanding.

## Neck follow-through and secondary head motion — verified 2026-12-03
The hostile's neck now follows the head's scan and pitch with a smaller secondary movement, avoiding a single rigid head pivot. The neck response is bounded for extreme or non-finite pose inputs. Added tests for scaled head-to-neck follow-through and safe bounds. Latest Render deployment `dep-dc8uspb1r82c73etf77g` is LIVE for commit `776a79f314cec96fdab4ceccb8fcd962de1f5792`; **200 tests passed, 0 failed**; TypeScript and Vite production build passed. Manual in-game visual review remains outstanding.


## Smooth hostile animation transitions — verified 2026-12-03
`EnemyAnimation.ts` now blends all creature pose channels toward the current locomotion, search, attack or vent pose with frame-time-aware exponential smoothing. This softens posture changes instead of snapping abruptly when the creature changes state. The main loop resets the blend on a fresh session and applies the smoothed pose to the articulated rig. Three regression tests cover intermediate transitions, convergence and invalid timing/response. Render deployment `dep-dc8uu88m7kps73f3gfrg` is LIVE for commit `335f61c8481b1728f1eb67dd64fbce6e027b8769`; 203/203 tests passed, TypeScript compilation and Vite production build passed. Automated tests do not replace visual review; in-browser animation acceptance remains outstanding.


## Secondary hostile locomotion motion — verified 2026-12-03
Upright gait now adds restrained lateral body-weight shifts and counter-rotation through the torso, driven by the same gait phase as the alternating limbs. Vent crawling uses a smaller, separately tuned torso counter-motion and does not inherit the upright gait lean. These secondary channels are included in the existing smoothed pose pipeline. Two regression tests cover phase-dependent upright movement and bounded vent-crawl motion. Render deployment `dep-dc8uuv6i1gcs73fefqtg` is LIVE for commit `a252bfbf18c9d7d63e9c4c15f67781790222a0f6`; 205/205 tests passed, TypeScript compilation and Vite production build passed. Browser visual acceptance remains outstanding.


## Hostile combat timing correction — 2026-12-03
The hostile attack cooldown now decreases using the clamped simulation delta each active AI tick. Previously the cooldown was assigned after a hit but never decremented, which could permanently suppress subsequent attacks. Alternating slash/lunge attack cadence can now resume after the cooldown expires. Regression coverage verifies per-tick countdown and a second, distinct lunge hit after the initial slash. Render source/test deployment `dep-dc8v42d69vvs73c6lck0` is LIVE; 207/207 automated tests passed, TypeScript compilation and Vite production build passed. This verifies timing logic, not in-game combat balance or visual acceptance.


## 2026-12-03 — Damped hostile neck follow-through
The hostile neck now uses a damped secondary pose rather than directly mirroring the head's scan rotation. `blendEnemyNeckPose` derives a bounded target from head yaw/pitch and exponentially approaches it using frame delta time, with a capped step and safe handling for invalid timing/response. The neck therefore trails abrupt head movement and settles toward the head's target without an instantaneous pivot. The main render loop retains the smoothed neck state between frames. This is procedural animation logic; in-game visual tuning still requires manual playtesting.


## 2026-12-03 — Rounded hostile obstacle clearance
Hostile movement collision now uses the exact closest-point distance from the actor center to each axis-aligned obstacle rectangle. The previous expanded-square test treated the rectangle's corners as square expansions, unnecessarily blocking diagonal paths that were outside the true circular clearance radius. The revised test preserves the hostile's circular radius around flat faces and rounded corners, while keeping the existing swept, axis-separated substeps and hull bounds. Regression tests cover both safe diagonal corner clearance and a diagonal path that must still collide.


## 2026-12-03 — Alternating hostile foot placement
Added per-foot swing clearance and ankle counter-rotation. `enemyFootPlacements` computes alternating lift from the gait phase and speed, and offsets each ankle by the combined leg-swing/knee rotation so the foot stays more level as the leg articulates. The main rig applies each foot's independent lift and counter-rotation; lift is suppressed during vent crawling and attack bracing. Regression tests cover alternating swing feet, counter-rotation, and invalid input. This is a procedural approximation of foot planting; visual contact with the floor still needs manual review.


## 2026-12-03 — Attack impact and recovery recoil
The hostile's attack pose now reads the remaining recovery timer. A successful slash or lunge produces a distinct counter-recoil through the torso and head, unwinds the torso twist, and gradually relaxes the striking arm and wrist during recovery. Heavy lunges use a stronger recoil envelope than quick slashes. The neutral pose is normalized to exact zero to avoid signed-zero regressions. Three new tests cover recoil decay, heavier lunge response, and invalid recovery timing.


## 2026-12-03 — Damage feedback vignette
Added a separate screen-space damage vignette for hostile hits and coolant exposure. The feedback uses a bounded intensity state: each impact raises the current intensity without weakening a stronger active flash, and the overlay fades smoothly over time. Hostile hit severity is scaled by damage amount; coolant exposure has its own pulse strength. The overlay is non-interactive and sits below the HUD. Three tests cover fade behavior, repeated hit accumulation, and invalid timing/severity. Visual comfort and color-accessibility review remain outstanding.


## Survival polish — ten-stage implementation batch (2026-12-03)
1. Survival simulation now ignores non-finite and negative frame deltas.
2. Survival state is normalized before each simulation update.
3. Damage application and medical inventory operations sanitize malformed health, stamina, battery and kit counts.
4. Medical kits cannot revive an operator whose health has reached zero; restart remains the explicit recovery path.
5. Added stable/injured/critical health bands at >50, 26–50 and 0–25 health.
6. Coolant hazard timing and player coordinates are validated; invalid positions cannot activate the leak.
7. Hazard cooldowns are normalized and coolant damage now shares the central damage-clamping path.
8. Damage vignette decay uses exponential time-based fading to remain consistent across frame rates.
9. Added a saved Reduce Flashing Effects preference that lowers vignette intensity to 25%.
10. Added an accessible HUD health status with injured/critical styling and change-only live-region updates.

All changes include regression coverage. The preference is stored with existing local settings; save schema was not changed.


## Input and movement reliability — ten-stage batch (2026-12-03)
1. Analog clamp/deadzone helpers now neutralize non-finite values and constrain deadzone thresholds.
2. Added a circular radial deadzone for both gamepad sticks to prevent diagonal drift and preserve stick direction.
3. Player movement and camera rotation sanitize analog axes, mouse/touch deltas, sensitivity and frame timing before simulation.
4. Movement acceleration/deceleration now uses exponential response, avoiding the old linear `dt * rate` blend.
5. Added a 30 Hz vs 60 Hz movement-consistency regression check.
6. InputManager exposes reset() and clears held keys, touch axes/actions, pending look deltas and edge latches on window blur or hidden-page transitions.
7. The game also resets joystick presentation and touch-look tracking when the document becomes hidden.
8. Joystick movement resets on pointer up, cancel and lost pointer capture.
9. Touch camera look ends on pointer up, cancel and lost pointer capture.
10. Sprint/crouch touch buttons capture one pointer and release their held state on up, cancel or lost capture.

Automated coverage verifies finite input, collision-safe smoothed movement and frame-rate consistency. Physical controller and touchscreen feel still require manual playtesting.


## Player collision fidelity — ten-stage batch (2026-12-03)
1. Player horizontal clearance now uses a circular footprint against rectangular colliders, avoiding the overly conservative square-corner behavior.
2. Collision checks include vertical overlap, allowing crouched clearance under low machinery while standing clearance remains blocked.
3. Inactive colliders are ignored; non-finite and reversed bounds are rejected safely.
4. Exact tangent contact uses a small numerical tolerance to avoid false-positive corner snags.
5. Swept movement now uses up to 0.04 m substeps, improving how closely the player can approach a wall without tunneling.
6. The player's full horizontal radius is kept within the spacecraft hull bounds.
7. Regression tests distinguish a safe diagonal corner graze from a genuine circular overlap.
8. Regression tests verify axis-separated sliding along a wall and continued traversal after reaching its endpoint.
9. Regression tests verify crouch-only passage beneath low machinery.
10. Regression tests cover diagonal speed normalization, capped frame spikes, close wall approach, invalid colliders and stable collision response.

The ten-stage batch is automated-test verified. Manual browser/device review of real doorways, room corners and low-clearance geometry remains outstanding.


## Input reliability — ten-stage batch (2026-12-03/04)
1. Keyboard gameplay input no longer captures keystrokes while the user is typing in an input, textarea, select, contenteditable region or textbox role.
2. IME composition keystrokes are ignored by gameplay controls.
3. Browser default behavior is prevented only for currently bound gameplay keys, so Tab is not globally suppressed after its inventory binding changes.
4. Touch movement axes pass through finite-safe normalization and clamp to the expected range.
5. Touch sprint/crouch state is explicitly boolean and is cleared by the shared reset path.
6. Pointer-look deltas reject NaN/infinity, cap accumulated values, and are consumed once per frame.
7. Gamepad polling safely falls back to keyboard/touch when the browser API is unavailable or throws.
8. Missing, non-finite gamepad axes and malformed button values are treated as neutral.
9. Gamepad action buttons accept pressed state or an analog value threshold while retaining one-shot press edges.
10. Stale/disconnected selected controller slots are discarded, another connected controller can be selected, and rebinding/default restoration clears stale key/edge state.

A dedicated InputManager regression suite covers these paths. Render verification: 261 tests passed, zero failed; TypeScript and Vite production build passed. Physical controller, touch-screen and browser accessibility acceptance remains outstanding.


## Interaction visibility — ten-stage batch (2026-12-04)
1. Added `InteractionVisibility.ts`, a pure policy that decides visibility from target distance and world-blocker distances.
2. Clear sightlines continue to permit interactions.
3. Opaque world meshes in front of a target block interaction, preventing use through walls and bulkheads.
4. Geometry behind the target does not incorrectly block it.
5. Multiple blockers are evaluated so the nearest relevant obstruction determines visibility.
6. The target mesh is excluded from its own blocker set in the main reticle raycast.
7. A configurable 0.08 m tolerance handles coincident surfaces and floating-point raycast differences.
8. Tests cover the tolerance boundary on both sides.
9. Invalid blocker distances are ignored as malformed ray results.
10. Invalid target distances or invalid tolerance values fail closed. The policy is integrated into the per-frame reticle interaction check.

Automated verification: 271 tests passed, zero failed; TypeScript and Vite production build passed. Manual interaction checks through real doorways and from iPad touch view remain outstanding.


## Interaction hitbox integrity
The hitbox factory now rejects non-finite positions and dimensions, as well as zero or negative dimensions. Generated hitboxes carry a stable mesh name and `userData.interactionHitbox` marker for debugging. Their material uses zero opacity, disabled color writes and disabled depth writes so the hitboxes remain invisible without interfering with the scene depth buffer; double-sided raycasting remains enabled. Geometry bounds are precomputed, frustum culling is disabled for these gameplay targets, and `disposeInteractionHitbox` detaches the mesh and disposes its geometry and material. The factory's regression suite covers valid placement, geometry sizing, metadata, invisibility, raycastability, bounds, frustum behavior, invalid input and disposal.


## Pressure-door interaction state
`DoorInteraction.ts` owns the pure pressure-door transition plan. It validates current rotation and authored open angle, preserves signed angles for doors on either side of the corridor, distinguishes opening from closing, blocks closing when the threshold is occupied, and reports the collider state that should accompany the planned transform. The live `door()` interaction uses a provisional transform to measure the closing volume against both player and hostile body bounds; if either occupies the threshold, it restores the original rotation and leaves the collider unchanged. On success, the live door mesh, collider bounds/active flag, audio, noise and save are updated together. Unit tests cover invalid values, signed directions, occupancy and collider-state planning. Physical door traversal and enemy doorway behavior still require manual gameplay QA.

## Audio and character voice playback — ten-stage batch (2026-12-04)
1. Added `VoiceSystem.ts` with six original character voice profiles; profiles vary pitch, speaking rate and preferred English system-voice name hints without imitating the real people who inspired the fictional cast.
2. Added transcript parsing that separates spoken character lines from bracketed recorder/room cues and non-spoken adaptation notes.
3. Added a queued Web Speech playback path that reads lines in order and changes profile when the speaker changes.
4. Mapped the four current recovered recorder transcripts to Forrest, Mateo, Joseph and Darren.
5. Recovered voice logs now begin spoken playback when opened; the transcript remains visible as captions/reference.
6. Added explicit replay and stop controls for each recovered recording.
7. Added playback for recovered crew radio dialogue in the personnel archive; newly triggered crew dialogue is also spoken.
8. Speech can be stopped from the archive/recording panels or by disabling game audio; unsupported browser speech leaves the transcript available.
9. Added contextual procedural sounds for player footsteps (based on actual movement), vent crawling, pickups, repairs, injuries and hostile vocal cues.
10. Added a continuous coolant-leak hiss that follows the engineering fault state and shuts down when repaired or audio is disabled.

Automated verification: 300 tests passed, zero failed; TypeScript compilation and Vite production build passed. Render deployment `dep-dc9c8vgm7kps73fql320` is LIVE. Browser/system speech voices are device-dependent and are not bespoke recorded performances. Manual playback, mixing, headphones, mobile Safari and Xbox/browser audio acceptance remain outstanding. Professional recorded character performances, full Foley/prop libraries, enemy movement/attack layers and room-specific ambience remain planned audio-production work.


## Hostile movement and attack audio — ten-stage follow-up (2026-12-04)
1. Added `EnemyAudioSystem.ts` as a stateful cue scheduler, separate from rendering and the hostile AI state machine.
2. Hostile footfalls are triggered only by collision-resolved movement, with speed-sensitive volume and a cadence timer to prevent rapid repeats.
3. Vent traversal uses a distinct scrape/crawl cue and independent cadence instead of upright footfalls.
4. Slash and lunge windups trigger one anticipatory cue when the attack timer begins.
5. Completed attack windups trigger a separate impact cue, with distinct slash and heavier lunge synthesis.
6. Search mode produces a restrained call on entry and a spaced follow-up cadence, not a repeated sound every frame.
7. Pursuit mode adds a low breathing/growl layer on a long cooldown.
8. Hostile cues are attenuated by player-to-hostile distance.
9. Opaque sight blockers reduce cue level and low-pass the sound to suggest bulkhead/room occlusion; this uses the existing hostile sight-block result as a first-pass acoustic proxy, not full room/door acoustic propagation.
10. Added nine focused scheduler tests for transitions, cadence, attack timing, distance attenuation, occlusion and finite-safe gains; layered procedural Web Audio is routed through `AudioManager.enemyCue`.

Render verification: **309 passed, 0 failed**; TypeScript and Vite production build passed. Deployment `dep-dc9cg760tbcc73dg33og` is LIVE. The effects are original procedural prototypes, not recorded creature Foley. Manual in-game mix, directional positioning, headphones and device playback checks remain outstanding.


## Room-specific ambient audio — ten-stage batch (2026-12-04)
1. Added a pure room-audio profile system for deterministic, testable ambience selection.
2. Authored a distinct low-frequency transit-spine soundscape.
3. Added a subdued crew-quarters profile.
4. Added a brighter, equipment-focused navigation profile.
5. Added a clean, filtered medical-bay profile.
6. Added a heavier mechanical engineering profile and a quieter storage profile.
7. Added a higher-frequency signal-lab profile and a restrained command-deck profile.
8. Added a close, metallic maintenance-vent profile that overrides room selection while crawling.
9. Integrated a continuously generated tone/noise bed with smoothed transitions and increased intensity for coolant danger/hostile pursuit.
10. Added ten automated tests covering room mapping, profile distinction, vent override, invalid coordinates and danger-level clamping.

Final build, Render test count and deployment state pending. These remain procedural ambience prototypes; they are not final recorded location soundscapes. Manual mix and device listening remain outstanding.


## Dialogue intelligibility audio mix
Character voice playback now reduces the current room's tonal and filtered-noise ambience layers without muting them entirely. On speech completion, cancellation or stop, the room mix returns smoothly to its current danger-adjusted target. The pure AudioMixSystem clamps all gain inputs and reserves headroom as danger rises. Transcript whitespace is normalized before speech synthesis. This is a browser-generated voice/mix system, not a substitute for final recorded voice performances.


## Mission progression and incident investigation
MissionProgressionSystem derives the current objective from terminal diagnostics, maintenance evidence, engineering faults/circuits and recovered recordings. The mandatory sequence is diagnostics → maintenance case → fuse → auxiliary bus → coolant bypass → life-support regulator → communications relay → recover all available crew transmissions. Objective updates are driven by the same persistent facts saved by the session. The final stage directs players to review the crew archive and incident timeline. A branching debrief/post-game investigation mode is still outstanding.


## Post-incident investigation board
InvestigationBoardSystem derives recovered evidence from the saved maintenance-case flag and recovered recording IDs. The board displays five records, keeps unrecovered files sealed, and offers three non-exclusive interpretations: cascading instrumentation failure, physical compartment breach and anomalous return signal. Each interpretation reports supporting files, counter-indicators and missing supporting files; no theory is declared proven. The selected theory persists in a separate localStorage key. Full chronology review unlocks when all five evidence files are recovered. The board is reachable from the main menu and field inventory.


## Four-part post-incident debrief
DebriefSystem defines the evidence → chronology → assessment → closing sequence. The UI remains locked until the maintenance case and all four crew transmissions are recovered. The selected investigator hypothesis determines the assessment and closing report, but every version explicitly records counter-indicators and an unresolved case status. Each section must be visited in order before the report can be sealed. Debrief progress is stored separately from the main gameplay save under a dedicated localStorage key. This is a fan-created interpretation, not a canonical ending or verified account of crew fates.


## Post-incident exploration archive
PostgameSystem controls access to the forward observation gallery and its three optional fragments. The gallery bulkhead is a normal door target with an additional gate condition: debriefIsComplete must be true. The state module repeats this condition during restoration and fragment recovery, so stale local storage cannot independently unlock the gallery. Fragments are preserved in a separate localStorage record and progress is tracked independently of the campaign save. The three texts are original adaptation content, not authenticated source records or canonical crew outcomes.


## Observation-array restoration
GalleryPowerSystem requires isolate → route → stabilize in order. Incorrect input after partial progress resets the sequence, while a completed state cannot be changed. Restored state is normalized and an impossible final step without a completion flag is rejected. The in-world console displays progress, disables unavailable controls and animates the corresponding physical levers. Completion changes gallery lighting and unlocks the return-pulse cache; this gate is enforced in the interaction handler. Power state is persisted separately from the main campaign and postgame archive.


## Postgame archive integrity and persistence
Observation-array progress is restored from `jupiter2011-gallery-power-v1` at startup, and physical switch visuals are synchronized from that restored state. Archive fragment IDs are validated against the fragment catalog. `isPostgameFragmentAvailable` requires a completed debrief for all discoveries and additionally requires restored array power for `signal-echo`. `recoverPostgameFragment` applies this rule itself, so bypassing the UI does not bypass the puzzle gate. The UI progress denominator is derived from the catalog. New Recovery clears debrief, archive and array state; Continue Recording retains these independent progress records.


## Environmental exploration survey
src/game/ExplorationSystem.ts defines nine discoverable ship zones and their original environmental observations. The live update records the zone the player occupies, with the maintenance duct mapped to the transit-spine survey. Discovery is idempotent and stored independently in jupiter2011-exploration-v1. The HUD shows the number of surveyed zones; the inventory opens an archive that conceals each note until its zone has been entered. New Recovery resets the survey, while Continue Recording preserves it. Notes describe the playable environment and explicitly avoid treating observations as proof of a disputed cause.

Production verification: commit 9055101d49d4d4ae8f188bc07458d1cc21ca25c3 is LIVE as dep-dc9dcfmmhmes738caae0; 404 automated tests passed, TypeScript and Vite production build passed. Manual gameplay acceptance is still outstanding.


## In-world crew memory system
src/game/CrewMemorySystem.ts catalogs six optional personal records, each linked to one of the six dossier crew identities. WorldBuilder places a physical interaction station in crew quarters, navigation, medical, engineering, storage and signal lab. Interacting with a station recovers its record, updates independent progress and opens a dedicated transcript panel. The user can play the record using the corresponding browser speech profile or stop playback. State is stored in jupiter2011-crew-memory-v1; New Recovery clears it and Continue Recording restores it. Dialogue is original adaptation material; speech is browser-generated and is not a professional recorded performance or an imitation of a real person.

Production verification: commit d51ca1794eb1d9d3b48a06e7161d9dd0acb182e0 is LIVE as dep-dc9dfru0tbcc73dhqs60. Render confirms 419/419 tests passed, TypeScript and Vite production build passed. Manual room traversal and device audio acceptance remain outstanding.


## Crew presence echo system
src/game/CrewPresenceSystem.ts catalogs six optional crew encounters. WorldBuilder constructs translucent non-colliding silhouettes in six compartments. The main update loop reveals each echo as the player approaches, then triggers its original speaker-specific line and radio-static cue inside a bounded radius. Each encounter is recorded once in a separately sanitized persistence key, jupiter2011-crew-presence-v1. New Recovery clears this archive; Continue Recording restores it. A short apparition fade-out follows the encounter. These are deliberately framed as unexplained sensory echoes, not confirmed literal survivors or canonical events. Production verification: 434/434 tests passed, TypeScript and Vite build passed, Render deployment dep-dc9dhpa1rhus73dhtjh0 LIVE. Manual in-game visual/audio acceptance remains outstanding.


## Crew apparition behavior
- Crew echoes are represented by procedural articulated rigs with torso, head, separate arm pivots and separate leg pivots.
- `CrewBehaviorSystem.ts` supplies deterministic per-frame pose values. Each character has a distinct gesture: Case acknowledgement, Forrest pointing, Mateo inspection, Darren bracing, Nicholas radio gesture and Joseph signal.
- Encounters turn toward the player, move a short bounded distance toward them, settle their gait, breathe subtly and fade on a bounded 6.4-second timeline.
- The existing encounter state remains one-time and persistent; this animation does not imply that a crew member survived or establish a canonical explanation.
- Current rigs are visual prototypes; browser visual acceptance and final character assets remain outstanding.

- Continuity rule: Nicholas Stewart is ground-based CAPCOM in the selected working dossier and is represented through radio, not a physical shipboard echo. Five onboard crew receive visual apparition rigs.


## Crew workstation routines
- Visual crew echoes run a deterministic 10.8-second sequence: reveal, bounded in-room walk, workstation task, player reaction and fade.
- Five onboard profiles: Case/manifest, Forrest/navigation, Mateo/medical, Darren/engineering and Joseph/signal. Nicholas remains a radio-only ground-based CAPCOM presence.
- Rigs include torso, head, upper arms, forearms and legs. Task phase drives distinct arm/forearm gestures; walk phase drives alternating gait; reaction phase turns the head/body toward the player.
- `CrewFootstepSystem.ts` emits a bounded cadence through the existing procedural footstep synthesizer. Long frames cannot create a burst of sounds; stopping resets the clock.
- These are stylized memory echoes, not living NPC simulation or canonical evidence of survival. Manual route, prop-contact, audio and device acceptance remain outstanding.


## Context-aware crew reactions
- `CrewReactionSystem.ts` derives a continuous response from investigator distance/speed, crouch, flashlight, health and hostile distance. Outputs attention, startle/fear, look-away, defensive arm lift, torso recoil and opacity modulation.
- Echoes turn their attention toward the investigator, look away from a close flashlight, and startle when the investigator rushes them. Nearby hostile threat or critical injury produces a stronger defensive response.
- Each onboard character has an original warning line. `CrewReactionCueSystem.ts` gates one warning and allows one escalation to distress without repeated voice playback or downgrade.
- Reactions are tied to existing echo encounters; no crew survival state is implied. Browser visual and voice timing QA remains outstanding.


## Crew emergency evasion and voice continuity
- `CrewEvasionSystem.ts` computes a bounded retreat vector away from a nearby active hostile. The main loop explicitly treats dormant enemy state as no threat, avoiding false fear from the hostile's initial spawn coordinates.
- `advanceCrewEvasion` smooths movement at a bounded rate and eases the echo back to its authored position when threat recedes. Maximum displacement is 0.72m.
- Retreat contributes to head/body orientation, gait, forearm movement and procedural footsteps. It does not grant the echoes independent navigation or physical collision with the hostile.
- Crew warning/distress cue state is stored in `jupiter2011-crew-cues-v1`; reload preserves delivered cues, while New Recovery clears the key.


## Crew alarm response
- `CrewAlarmSystem.ts` converts coolant-leak and active-hostile conditions into a shared warning/distress level. A coolant leak triggers warning; hostile pursuit takes priority and escalates to distress.
- Each onboard echo receives role-specific pose offsets for head, torso, arms and legs. The commander signals, pilot checks the route, mission specialist braces, engineer uses a stronger brace, and science officer attends to the signal station.
- Emergency intensity is interpolated with bounded onset/recovery. Five unique warning and five unique distress lines use the existing character voice profiles.
- Main loop gates speech until the echo has been encountered and reuses the persisted crew cue state. Hidden echoes remain silent; delivered warning/distress cues do not replay on Continue Recording.
- These are reconstructed echo reactions, not evidence that the crew survived or physically coordinated during the incident.


## Crew coordination and archival cross-talk
- `CrewCoordinationSystem.ts` contains four authored two-person exchanges: commander/engineering, pilot/science, medical/commander, and remote CAPCOM/pilot.
- A pair becomes available only after both associated crew echoes have been encountered. The newly encountered echo must be one of the pair members. The resolver returns every newly eligible pair, in stable catalog order, so overlapping pairs are not silently skipped.
- Discovery dialogue and all unlocked exchanges are passed to a single sequential `AudioManager.speakLines` call; separate calls would cancel earlier speech.
- Delivered pair IDs persist under `jupiter2011-crew-exchanges-v1`, are catalog-sanitized on restore, and reset on New Recovery.
- These are non-canonical reconstructed echo conversations for atmosphere and gameplay feedback. They do not establish new incident chronology, survival outcomes, or canonical character relationships.


## Crew task acknowledgements
- `CrewTaskResponseSystem.ts` maps six completed gameplay actions to crew-specific archival acknowledgements: fuse replacement, coolant restoration, auxiliary power, life support, outbound relay and signal recording.
- A response is gated by discovery of its speaker's crew echo. The completed task event remains pending if the echo has not yet been encountered; the response is delivered when that echo is subsequently discovered.
- Multiple pending responses unlock in stable catalog order. Played response IDs are saved independently from completed task event IDs.
- Main gameplay integration joins these lines to existing character dialogue or echo-discovery lines in a single speech queue to prevent AudioManager cancellation from interrupting the first sequence.
- State keys: `jupiter2011-crew-task-events-v1` and `jupiter2011-crew-task-responses-v1`. New Recovery clears them; Continue Recording restores them.
- The dialogue is reconstructed archival material and does not imply the crew are physically present or communicating live.


## Adaptive crew behavior
- `CrewAdaptiveBehaviorSystem.ts` derives each onboard echo's workstation task from current mission facts: coolant stability, auxiliary bus, life-support regulator, communications relay and hostile pursuit.
- During coolant instability, five characters interrupt their baseline tasks with role-specific actions: Case secures records, Forrest verifies the route, Mateo checks life-support readings, Darren contains the coolant fault, and Joseph preserves the raw signal.
- After restoration, later-discovered echoes adopt changed monitoring/audit tasks: Case audits maintenance and Darren monitors coolant load after auxiliary restoration; Mateo monitors life support after regulator restoration; Forrest monitors the return trace and Joseph monitors the relay after communications restoration.
- Main-loop integration adjusts apparition offsets, work intensity, posture, task-specific arm motion and footsteps. Hostile pursuit increases urgency independently of coolant state.
- Adaptive choices are derived from persistent mission facts, so Continue Recording naturally retains the correct task; New Recovery resets the underlying mission state. The system does not respawn already-faded one-shot echoes.


## Persistent crew echo continuity
- `CrewEchoReplaySystem.ts` stores the last adaptive task and distinct seen tasks for each of the five onboard visual memory echoes.
- First discovery sets a baseline. Mission-driven task changes during an active appearance update its current routine without restarting it. A new task encountered after the previous apparition has faded triggers one new visual memory recurrence.
- Each character can replay a distinct task at most once. State is defensively restored and stored in `jupiter2011-crew-echo-replay-v1`; Continue Recording preserves it and New Recovery clears it.
- Replay cues are brief static plus a task label, not newly authored canon dialogue. Nicholas Stewart remains remote/radio-only and cannot be replayed as an onboard apparition.


## Mission-aware paired crew memory scenes
- `CrewSceneSystem.ts` defines six original two-person archival scenes across Case/Darren, Mateo/Case and Forrest/Joseph.
- Each scene requires its corresponding gameplay event and both crew echoes to have been encountered. Events completed before the second echo is discovered remain pending and release on discovery.
- Scene chronology is preserved. Coolant dialogue distinguishes auxiliary-first from coolant-first; life-support and relay scenes likewise reflect which system event was observed first.
- Scene lines join the existing character-voice queue with task acknowledgements. State is stored in `jupiter2011-crew-scenes-v1`, restored on Continue Recording and cleared on New Recovery.
- These are archival reconstructions, not evidence of new canonical events or living crew. Nicholas Stewart remains remote/radio-only.


## Runtime performance safeguards
- PerformanceSystem.ts selects conservative graphics tiers from available device hints (CPU cores, optional device-memory estimate, coarse pointer and viewport area). Pixel ratio is capped at 1.0/1.25/1.5 for low/balanced/high; low and balanced tiers disable shadow mapping and antialiasing at context creation.
- Frame-time governor degrades after sustained slow frames and recovers only after a prolonged stable window to avoid quality oscillation. A tier change updates pixel ratio and shadow-map use.
- Interaction raycasts reuse target/hit arrays and a precomputed mesh lookup; line-of-sight checks inspect reusable hit results without allocating mapped blocker-distance arrays.
- Enemy door targets are cached; dynamic door collider records and the combined collision obstacle output are reused. Enemy movement no longer filters a fresh valid-obstacle array per collision query.
- These safeguards reduce avoidable work but do not substitute for device profiling. No measured FPS guarantee is claimed.


## Door-aware world render chunks
- `WorldBuilder.ts` groups the six side compartments, command deck and forward observation gallery into eight independent render groups. The 80-metre transit spine is divided into seven 12-metre corridor chunks.
- `WorldChunkSystem.ts` activates a room if the player occupies its bounds, its matching pressure door is open, or the player is approaching that door within its prewarm radius. The prewarm radius lets Three.js upload the room's geometry while an opaque closed door still blocks the player's view.
- Corridor chunks activate within 12 metres of their segment. Large continuous floor, ceiling, duct and pipe runs remain shared rather than being cut into visibly discontinuous pieces.
- Hidden chunks are excluded from active interaction hitboxes and enemy sight blockers. Physical colliders, door blockers, mission state and save state are deliberately separate from render visibility.
- Main-loop visibility checks run every 0.12 seconds. Raycast arrays are rebuilt only when a chunk actually changes visibility, avoiding repeated allocations/scans on steady frames.
- Streaming does not yet imply asynchronous asset download or geometry construction: procedural meshes are created during world setup, but hidden groups are skipped by rendering until prewarmed/activated. Desktop/iPad performance still needs real profiling.


## Static geometry instancing
- `WorldBuilder.ts` caches identical `BoxGeometry` dimensions and exposes static box candidates after it has assigned scene objects to render chunks.
- `StaticInstancing.ts` groups only opaque static `BoxGeometry` meshes sharing the exact parent, geometry and material. Each compatible group becomes one `InstancedMesh` inside that same room/corridor/deck/gallery chunk.
- Source world transforms are converted to parent-local instance matrices. Instance bounds and shadow flags are preserved.
- Interactive observation switches are explicitly protected. Transparent geometry, unsupported shapes, detached meshes and singleton meshes remain ordinary objects. Collision boxes and interaction hitboxes are separate from these render meshes.
- This reduces potential draw-call count for repeated compatible props; the actual reduction and GPU performance impact have not yet been measured in a running browser.


## Developer performance diagnostics
Press F3 to show/hide the developer-only performance overlay. It reports sampled frame time (average and p50/p95/p99/max), estimated FPS, Three.js draw calls and triangles, geometry/texture counts, visible world chunks and chunk transition count/last transition duration. The overlay is hidden by default and telemetry is sampled only while enabled. The feature is diagnostic, not a guarantee of performance; frame-time results depend on the browser and hardware.


## Corridor point-light budget
The transit spine's 19 ceiling lights and 14 warning/alarm lights are tracked together. Lights activate within 24 m of the player; an active light remains enabled until it is more than 27 m away, preventing rapid toggling at the boundary. The budget updates with the existing 0.12-second world chunk refresh. The F3 diagnostics overlay shows the active corridor-light count. This changes light visibility, not light positions or authored intensity/range.

## Distance-tiered visual rig updates
`AnimationBudgetSystem.ts` schedules character rig work by player distance: near rigs update every frame, mid-range rigs target 30 Hz, far rigs target 15 Hz, and rigs beyond the culling boundary stop receiving pose updates. Tier hysteresis avoids flicker, and a rig returning from culling receives an immediate update using bounded accumulated elapsed time. Crew apparition clocks continue to advance while their distant visuals are skipped. The creature's AI, route planning, collision, attacks, damage and audio are deliberately not gated by this visual scheduler.

## Shared world material reuse
`WorldBuilder.ts` uses a descriptor-keyed `MaterialCacheSystem` for immutable environment materials. Repeated standard-material parameters and repeated ceiling-panel, medical glass, lab vial, crew-memory screen and recorder-display materials share instances. Animated crew apparition materials remain per-character because their opacity is updated independently. F3 exposes unique world material count, cache reuse count, static instancing batches and source meshes. These counters describe implementation state; they do not themselves prove GPU-time or frame-rate gains.


## Room-specific harmonic ambience
`RoomAudioSystem.ts` now provides a distinct quiet harmonic frequency/level for each of the nine room profiles. `AudioManager.ts` maintains one triangle oscillator through room changes and smoothly retunes its pitch/filter/gain instead of allocating a new oscillator per transition. Danger slightly modulates the layer; dialogue ducking attenuates it alongside the room bed. This is procedural ambience, not final recorded machinery Foley. Listening and device QA remain outstanding.


## Radio-linked voice delivery
VoiceSystem.ts marks Joseph and Nicholas as radio-linked profiles. AudioManager.ts adds a brief static pre-roll, reduced SpeechSynthesis volume and longer interline pauses for those lines; direct onboard crew voices use no pre-roll. Pending pre-roll/interline timers are cancelled on stop/dispose and guarded by the speech token. Browser SpeechSynthesis itself is not routed through an audio filter, so the spoken voice is not truly band-limited radio audio; voice choice and playback quality vary by browser/device. Manual listening QA remains outstanding.


## Directional hostile audio
`resolveEnemyAudioPan` computes the hostile's bearing relative to the Three.js camera yaw and clamps the result to stereo pan [-1, 1]. The main loop passes player and hostile world positions to `AudioManager.enemyCue`. Oscillator and associated noise transients share one StereoPannerNode where supported; otherwise both remain centered/mono. No per-frame panner is created: panners are created only for emitted one-shot cues. Manual listening QA remains outstanding.


### Hostile spatial audio
- `EnemyAudioPanSystem.mjs` calculates bounded stereo pan from player X/Z, hostile X/Z, and camera yaw. It returns center for invalid or coincident coordinates.
- `AudioManager.enemyCue` applies the pan to a shared panner connected to master output; oscillator and transient noise layers both route through it. Unsupported browsers fall back to mono.
- Existing distance attenuation and obstruction low-pass/gain behavior remain in place.

### One-shot hostile audio cleanup
- `AudioNodeCleanupSystem.ts` returns an idempotent end callback that disconnects every node in a one-shot graph after the configured number of scheduled sources finish.
- `AudioManager.enemyCue` attaches the callback to the oscillator and, when present, transient noise source. Shared panner and filter/gain nodes remain connected until both sources finish.

### Character voice playback resilience
- `VoiceSystem.ts` normalizes speaker labels before alias lookup, sanitizes control characters and recorder cues, and splits long dialogue into bounded utterances.
- `expandVoiceLines` retains the originating crew speaker for every generated chunk.
- `selectSpeechVoice` chooses a preferred matching English voice, then another English voice, then lets the browser use its default when none is available.
- `speechWatchdogMs` estimates a bounded timeout from text length and speech rate.
- `AudioManager.speakLines` uses the helpers, guards duplicate end/error callbacks, cancels a stalled utterance at the watchdog, and advances only the current playback token. Automated suite: 824/824 passing; TypeScript and Vite passed; deploy `dep-dc9h4qihfp6c73fkdleg` LIVE. Browser/device behavior still needs manual verification.

## Voice playback reliability
- Crew speaker aliases are normalized before matching, reducing transcript formatting sensitivity.
- Spoken text removes bracketed production cues, whitespace noise and unsafe control characters.
- Character profiles select a preferred English browser voice where available and fall back safely when voice metadata is incomplete.
- Long lines are split into bounded utterances; every segment retains its original character profile.
- A bounded watchdog advances a queue if the browser omits an utterance completion/error callback. This remains system SpeechSynthesis, not recorded actor dialogue.


## 2026-12-04 — Emergency flashlight battery supply
- Added a dedicated, defensive battery-cell recovery system: one cell restores 50 charge points, clamps at 100%, and rejects repeat recovery.
- Placed one interactable emergency cell in the storage compartment with a compact emissive indicator and low-intensity locator light.
- Added the `battery-cell` pickup target type and interaction handling; successful collection plays the existing pickup cue and displays a clear confirmation.
- Persisted `batteryCellFound` in save schema v10; old saves without the field safely treat the cell as uncollected. New Recovery resets the flag.
- Added three regression tests covering bounded restoration, duplicate recovery, malformed charge fallback, and input immutability.
- Render verification: 828/828 tests PASS; TypeScript compilation PASS; Vite production build PASS; deployment dep-dc9hcmmc6qcc73fiq7s0 LIVE at commit 96c353d7e21a20843e5b448591f9c8d2af2e7b08.
- Manual in-browser pickup, save/reload and device QA remain outstanding.

## Environmental warning feedback
- The engineering coolant leak now has approach, danger and immediate-exposure warning tiers. Thresholds include exit hysteresis; warnings escalate only when severity rises and clear on leaving the area or repairing the bypass.
- Flashlight charge now produces low and critical warnings before the existing zero-charge shutdown. Alerts do not repeat every frame; recharge thresholds avoid rapid toggling.
- Warning state is transient and intentionally not persisted; the underlying engineering repair, battery charge and pickup states remain governed by their existing save systems.


## Maintenance-vent air reserve
`src/game/VentAirSystem.ts` adds an air reserve for duct traversal. The reserve starts at 100%, drains at 1.65 percentage points per second while `ventState.active`, and recharges at 18 points per second outside the duct. Warning levels are low at 35%, critical at 15%, and empty at 0%, with recovery hysteresis to avoid threshold flicker. At zero reserve, respiratory damage is applied at 5 health per second; damage timing resets immediately on exit. The HUD exposes AIR only during vent traversal, and warning transitions trigger the existing short alarm-pulse audio cue. Frame deltas and restored values are bounded. This is a prototype survival mechanic; tuning requires hands-on playtesting.


## Engineering signal calibration
`src/game/CircuitCalibrationSystem.ts` adds a five-pulse memory challenge to auxiliary, life-support, and communications restoration. Each circuit has its own fixed sequence using A/B/C. The panel first reveals the signal, then hides the answer and accepts player input. An incorrect input clears partial progress and returns to observation; three mistakes lock the sequence until the player resets it. Correct completion calls the existing `activateCircuit` gate, so fuse, coolant, auxiliary, life-support, and relay dependencies are still enforced. The challenge is UI/state logic and adds no scene objects or continuous rendering work.

## Corridor pressure breach
The transit spine contains a localized decompression fault centered near the forward service section. Entering its bounded zone produces an approach warning, then a suit-strain warning after a 1.8-second grace period. Continued exposure causes 8 health damage no more often than every 1.25 seconds. Leaving clears accumulated exposure. The nearby physical seal control isolates the breach; the repaired state is part of the main save and resets with New Recovery. This is an original gameplay hazard, not a claim about canonical incident events.

## Environmental forensic records
Six physical evidence stations are placed in the crew quarters, navigation, medical bay, engineering, storage, and signal lab. Each station recovers a separate locally authored observation: assignment strip, navigation buffer, medical inventory seal, engineering work tag, storage transfer receipt, and signal spectrum printout. Recovered records are persisted independently under `jupiter2011-forensic-v1`, deduplicated, and reset by New Recovery. The spacecraft survey archive lists all six and displays full notes only after recovery. Their language intentionally preserves uncertainty; they are original game adaptation material, not authenticated canonical incident evidence.

## Character dialogue subtitles
Character speech now has an optional live subtitle surface with a speaker label. `AudioManager` emits the active `VoiceLine` as its speech queue starts each utterance and clears the caption on end, error, cancellation, stop, or audio disable. Captions use the same spoken-text sanitizer as SpeechSynthesis, render through `textContent`, and expose an `aria-live` status region. The persistent settings toggle is enabled by default. This captions the existing browser-generated voice output; it does not replace the need for recorded performances or manual audio QA.

## Render-chunk procedural effect gating
Procedural room effects can query `shouldUpdateChunkEffect(effectVisible, chunkVisible)` before doing CPU-side animation work. The engineering coolant-steam vertex animation uses this gate, so its 24-particle position buffer is not recalculated while the engineering room chunk is hidden. When the player enters or opens the room and the chunk becomes visible, the same effect resumes using current elapsed time. Gameplay state and hazard logic remain active independently of this visual budget.

## Power-state compartment lighting
The six existing side-compartment point lights reflect the engineering state. With the auxiliary bus offline, rooms use dim red-tinted emergency output. Restoring auxiliary distribution raises them to an intermediate output with only a slight emergency tint. Stabilizing life support restores normal output while preserving each room's authored base color. The profile is applied after Continue/save restoration, on New Recovery, and after circuit activation. Lighting is changed only on mission-state transitions; no extra point lights or per-frame light updates are used.

## Engineering fault telemetry
The engineering panel includes five read-only diagnostics for the auxiliary fuse, coolant loop, auxiliary distribution bus, life-support regulator, and communications relay. Each card presents a status reading, severity, plain-language explanation, and next action. The guidance follows actual repair prerequisites: it will not recommend opening the coolant bypass before auxiliary power is restored, or stabilizing life support before coolant flow is normal. Cards refresh when engineering state changes, not per frame.

## Final recovery archive epilogue
After the four postgame fragments are preserved—and only after gallery-array power enables the final signal trace—the archive panel offers a final report. The report closes the 2016 recovery file while explicitly retaining uncertainty about the return pulse and the selected fan-created continuity's disputed outcomes. The player can close the report and return to the gallery, or return to the title screen; the latter stops the simulation and preserves the Continue save. The epilogue is original adaptation material, not a canonical source statement.

## Local save backup
Settings provides JSON export/import for every localStorage key in the `jupiter2011-` namespace, including mission, archive, crew-memory, exploration, postgame, and preferences. Backups use an explicit format/version, validate namespaced string entries, and are limited to 2 MiB UTF-8 and 64 keys. Import requires user confirmation, snapshots the current namespaced keys, replaces them with the validated backup, and reloads the page; if writes fail, it attempts to restore the previous key set. Manual browser/file-picker and quota-failure testing remains required.

## Environmental sound captions
Important nonverbal sounds can produce short on-screen captions: door actuators, engineering repair, recovered items/evidence, injury impacts, alarms, radio static, vent scraping, and hostile footsteps/search/pursuit/attack/breathing. Hostile footsteps use the same camera-relative stereo pan calculation as audio and show LEFT/RIGHT only when the direction is clear. Captions use a separate persistent Settings toggle from dialogue subtitles, are announced through an `aria-live` region, and clear after a bounded event timer or when audio is disabled.

## Aft service wing
The current deck now extends beyond the observation gallery through an auxiliary-power-gated AFT SERVICE ACCESS bulkhead. The aft wing contains an armory, cargo bay, security station, airlock vestibule, escape-pod bay, and auxiliary-power room. Its corridor is split into six 12 m render chunks; the entrance prewarms near the bulkhead, subsequent segments load by local distance, and each room remains hidden behind its own door. New rooms have individual ambience profiles and survey records. This is an aft extension on the current floor, not yet a vertically separate deck.

## Inventory loadout
The inventory panel summarizes an eight-slot carry capacity. Medical kits occupy one slot each; the maintenance key and recovered voice/forensic/crew records are protected, weightless mission items. The capacity system recognizes weapon, ammunition, tool, medical, evidence, document, and mission categories, but weapon and ammunition pickups/fire/reload are not yet implemented. Weapon effects against Keys remain unspecified rather than guessed.

## Aft service forensic archive
The aft service wing adds six physical forensic stations: an incomplete armory inventory ledger, cargo transfer manifest, security access buffer, airlock cycle recorder, escape-pod launch register, and auxiliary distribution trace. Together with the original six compartment records, the archive contains twelve discoveries. Notes explicitly distinguish surviving evidence from inference; the armory record does not establish weapon use, and the pod register supports only the selected single ending.

## Campaign ending continuity
The selected campaign has one ending: Case D. Baker escapes in the pod. Forrest and Darren are recorded as presumed dead, Mateo as missing, Joseph as disputed, and Nicholas as ground-side, following the selected dossier. The final archive report repeats that ending and does not branch into alternate outcomes; the return-pulse origin remains unresolved.


## Mandatory lower-deck campaign record — Part 39
After all four Chapter 4 crew transmissions are recovered, the campaign requires the player to use the vertical elevator, travel along the aft service corridor and inspect the existing Escape Pod Bay launch-checklist station. This mission stage is named pod-record and is part of Chapter 4 / CREW RECORDS; Chapter 5 / INCIDENT RECONSTRUCTION remains the final review chapter.

The objective reads: “Take the elevator to the lower deck and preserve the escape-pod launch checklist fragment in the Escape Pod Bay.” Story guidance targets X=-12.25, Z=-172.65, matching the physical inspection station's room-relative placement.

The mission gate reads the existing jupiter2011-room-inspections-v1 persisted state. An already-inspected checklist remains credited across sessions, and the other five lower-deck inspections remain optional. The checklist is a recovery-era preparation observation, not a second launch record; it does not add a canonical incident beat or change the selected dossier's survivor and disputed-status labels.
