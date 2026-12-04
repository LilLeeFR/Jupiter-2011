# Enemy Database

## Research status
The Keys/Keis/Kies are a recurring motif in the Jupiter 2011 meme, but the creature's exact biology and behavior are not governed by one official canon.

## Reported baseline
- The entities are commonly described or depicted as key-shaped, sometimes with faces and multiple legs.
- Spellings include **Keys**, **Keis** and **Kies**.
- Some fan retellings describe imitation/copying of crew members; some explain that apparent crew members may be copies.
- More elaborate biology and subtypes (including LOKS in later fan material) are version-specific and must not be silently merged.

## Not yet verified
- Exact origin, intelligence, reproduction, movement, speed, hearing, vision, infection method, suit/hull penetration, damage model, weaknesses and canonical death rules.
- Whether gunfire destroys, delays, exposes or has no effect on a given form.
- Whether every version uses the same entity type.

## Implementation rule
Enemy AI must remain a clearly labelled prototype until a source continuity is selected. Build modular perception/state systems, but do not label invented mechanics as canonical. Source every accepted visual or biological claim in the final enemy record.


## Hostile contact prototype — 2026-12-03
- Status: first playable AI prototype, not canon-verified final Keys behavior.
- Activation: remains dormant until the communications relay is restored.
- Perception: sees players in the open transit spine within 22 m; range extends to 31 m while the flashlight is on. Alert builds for 1.6 seconds before pursuit.
- Pursuit: moves toward the player at 1.65 m/s while visible and stores the last known position when sight is lost.
- Search: moves toward the last known position and searches for up to five seconds.
- Attack: contact range 1.35 m; 18 health damage with a 1.4-second attack cooldown.
- Current limitation: the prototype moves on the open transit spine only and does not navigate side-room doors, use vents, hide, animate a full attack sequence or persist its AI state across reloads.

- Line of sight: a Three.js ray is cast from the hostile actor toward the player's camera through opaque spacecraft meshes. Occluded players are not detected; an active pursuer transitions to a five-second search of its last known position. The enemy's own model and invisible interaction proxies are excluded from occlusion checks.
- Regression coverage: blocked sight prevents detection/contact damage, and clearing the obstruction allows reacquisition. Both regression tests passed in the 43-test Render production build on commit 907dbb2bfbcbb94ee91a1dd1aaeef9d5621f6adf; deployment dep-dc8rpgjisias73eh46kg is LIVE.
- Remaining constraints: raycast occlusion is not full pathfinding. The actor still moves along a simple open-spine vector and cannot route through room doors or around arbitrary obstacles.

- Door navigation: search movement now uses room-door waypoints. It aligns with the relevant doorway from the transit spine, stops on the correct side of a closed door, crosses an open door, and exits its current room before routing to a different room. When the hostile and player are in the same room, it pursues directly.
- Search duration scales with the distance to its current route waypoint (bounded at 65 seconds), avoiding the earlier fixed five-second timeout for long routes.
- Regression status: the full 53-test suite passed on Render, including seven navigation tests and nine enemy-state tests. TypeScript and Vite production build passed; deployment dep-dc8rs9l11dhc73et88eg is LIVE.
- Remaining limitations: movement is waypoint-guided, not a full navmesh or obstacle-avoidance solver. Enemy collision against room props, vents, hiding behavior, attack animation and persistence remain unimplemented.

- Stealth perception: crouching reduces visual detection range (12 m without flashlight, 20 m with flashlight); sprinting can create a sound cue within 12 m, unless the player is crouched. Visual detection still requires an unobstructed ray.
- Performance safeguard: geometry sightline checks are throttled to 10 Hz while the relay is active and the hostile is within the 31 m maximum detection envelope.
- Latest regression/build status: 55/55 tests passed, TypeScript and Vite production build passed; deployment dep-dc8rtas5qc1s739eev0g is LIVE.

- Visual behavior: the prototype now animates a basic alternating limb gait while searching/pursuing and changes eye glow by state (dim dormant, red search, bright red pursuit). This is an original placeholder animation, not a source-verified canonical creature design.
- Animation source revision 92c3c5bcf5a0b232176bbb5fe71ef3b4211ec130 passed the full 55-test suite, TypeScript and Vite build; deployment dep-dc8ru9vavr4c73flim2g is LIVE. The automated tests validate gameplay state, not visual animation.

- Attack telegraph: contact attacks now have a 0.35-second windup; leaving contact range cancels the windup. The impact pulse applies 18 damage and starts a 1.4-second cooldown. The procedural arms/body pose signals the windup and impact. This is prototype tuning, not canon-established behavior.
- Latest build: commit 29493388e8f9265e9f009aa642b3b9960b959f94 passed 56/56 tests, TypeScript and Vite build; deployment dep-dc8rv6k5qc1s739eg9n0 is LIVE.

- Persistence: save schema v8 stores hostile position, state mode, alert, last-known location, search time, attack cooldown and attack windup. Restoration validates enum values, bounds coordinates/timers and falls back to a dormant state for legacy saves without hostile data.
- Latest production verification: commit ce8f40f940108f818b188767cbdb77862f390467 passed 59/59 tests, TypeScript and Vite build; deployment dep-dc8s0121o9ms7393qeog is LIVE.

- Hiding: crew-quarters and storage lockers are interactable hide spots. While hidden, the player cannot move, the flashlight is forced off, and the hostile cannot visually detect or hear the player. Exiting returns the player to the position from which they entered. This is an original gameplay abstraction, not a source-verified canonical hiding mechanic.
- Latest production verification: commit ee0bf8ad6c8ddff8fa03605c90762cc6a036e8d0 passed 63/63 tests, TypeScript and Vite build; deployment dep-dc8s1pk9v7es73cgbc10 is LIVE.

- Hide investigation: when a player enters the locker, the hostile does not learn the hidden position; it searches the last position where it saw the player. This avoids the AI pathing directly to the hiding spot. Commit f0e79255eeda95dbbc8049759c442120079a2f25 passed 63/63 tests and production build; deployment dep-dc8s2elrh4dc73bqt1p0 is LIVE.

- Audio feedback: entering a non-dormant hostile state triggers a radio-static burst and a short state-specific warning toast. This is an original game cue, not source audio.


## Obstacle navigation and attack variation — 2026-12-03
- Door-aware route waypoints are now supplemented by a small-prop avoidance pass. When an active collider with dimensions inside the configured small-prop bounds intersects the hostile's route segment, the planner selects a corner waypoint with a clearance margin.
- The obstacle helper has regression coverage for blocked, unobstructed and empty-obstacle routes. This is a lightweight local detour, not a global navmesh; stacked obstacles, narrow passages and complex geometry can still defeat it.
- The hostile attack loop alternates a quick slash (0.35-second windup, 18 damage, 1.4-second cooldown) and a heavy lunge (0.6-second windup, 24 damage, 2.2-second cooldown). These are original prototype mechanics, not canon-verified Keys abilities.
- Production verification for the obstacle waypoint feature: 75/75 tests, TypeScript and Vite build passed; deployment dep-dc8sc1036c3s738f0sgg LIVE. A subsequent optimization caches the obstacle list once during scene setup; deployment verification pending.
- Manual browser validation and full enemy collision/pathfinding remain outstanding.


## Expanding search sweep — 2026-12-03 (verification pending)
- Search behavior now generates a deterministic eight-point perimeter around the last known player position. It cycles every 1.8 seconds and expands its radius from 1.8 m in 1.4 m increments up to 6 m as search elapsed time increases.
- A dedicated elapsed timer is reset on entering search and is independent of the remaining search countdown. It is included in hostile save restoration and clamped to a safe range.
- Search targets still pass through pressure-door routing and the small-prop corner waypoint helper. This remains lightweight waypoint logic, not a navmesh, vent route or global obstacle solver.
- Five new automated tests were added. Render verification is pending; visual encounter and reacquisition behavior have not been tested in a browser.


- Production verification update: final commit bb4fdbd24f49fdb7ecdf8a091b608eed27c885b3 passed **80/80 Node tests**, TypeScript compilation and Vite production build; Render deployment dep-dc8sf3fg7sqs73f97ib0 is LIVE. The five search-sweep tests cover radius progression, deterministic perimeter cycling, invalid elapsed input, elapsed-time tracking and save sanitization. Browser visual acceptance remains NOT RUN.


## Multi-obstacle navigation update — 2026-12-03 (verification pending)
- Replaced the active single-corner detour with a local visibility graph over padded corners of static rectangular obstacles. A shortest-path search selects the next waypoint and can navigate around multiple colliders in sequence.
- The planner is recalculated every 0.2 seconds rather than every render frame to bound its runtime cost. Door routing remains upstream of obstacle routing, so pressure-door thresholds remain the intended transition points.
- Three automated tests cover sequential obstacles, clear routes and empty obstacle input. Render verification and manual movement/performance acceptance are pending.
- This is still local static-collider pathfinding, not a full deck navmesh, dynamic obstacle planner or vent traversal system.


- Production verification: final source commit dc948d06e661e9050914ce49b89370371c81673e deployed LIVE as dep-dc8slgo9kt9s73fba290. Render verified **83/83 Node tests**, TypeScript compilation and Vite production build. Three new pathfinding tests cover multi-obstacle sequences, clear routes and empty obstacle input. Browser visual and runtime performance acceptance remain NOT RUN.
\n\n## Basic service-vent route behavior — 2026-12-03 (production verified)
- When the player enters a vent, the hostile records the hatch and a short position inside the duct as its last heard location. `enemyVentWaypoint` selects the nearest connected hatch when the hostile is outside the duct, respects pressure-door routing from side rooms, and then permits direct travel along the connected duct to the last heard point.
- This is not live player tracking while hidden, nor a full vent graph. Only the single starboard duct is supported. Browser path traversal, animation clearance and encounter balance remain NOT RUN.
- Render deployment `dep-dc8sqcc84ncc73altuq0` is LIVE with 96/96 tests passing and production build gates passing.\n- The local path planner now discards invalid rectangles (non-finite, inverted bounds) and obstacles outside the direct-route bounding envelope expanded by 3 m. Nearby obstacles remain candidates so a modest detour is still planned around them.\n- Non-finite enemy coordinates now produce a finite fallback waypoint. Three regression tests cover malformed bounds, distant scenery and invalid coordinates.\n- Render deployment dep-dc8sn3g9kt9s73fbbcbg is LIVE with 86/86 tests passing and the Vite production build passing. This is a local optimization only; no navmesh, vent traversal, dynamic obstacle updates or measured frame-time result is implied.\n

## Current vent behavior — 2026-12-03
- The hostile can route to the nearest of the two service hatches and proceed along the connected duct to the last heard crawl position. The route function respects existing room-door routing before the hatch. The player is not tracked live while hidden.
- Render verification: `dep-dc8sqcc84ncc73altuq0` LIVE; 96/96 tests and production build gates PASS. Visual/browser encounter acceptance NOT RUN.


## Crawl animation — implementation pending verification
- The procedural hostile switches to a horizontal low-profile pose when within the starboard service duct and animates opposing arm/leg movement. It returns upright outside the duct and retains distinct attack telegraph poses.
- Pose logic is isolated in `src/game/EnemyAnimation.ts` with five regression tests. Anatomical detail remains primitive; browser visual acceptance is pending.


## Crawl animation — production build verified
- Horizontal duct posture and alternating crawl limbs are implemented; upright locomotion and attack telegraphs remain outside the duct. Five animation tests are included in the 101/101 passing Render suite.
- Deployment `dep-dc8ss1jdrqsc73dbrcug` is LIVE; TypeScript and Vite production gates pass. Browser visual acceptance and full anatomical refinement remain outstanding.


## Procedural anatomy and personality pass
- The hostile now has a distinct skeletal silhouette with head/jaw, neck, segmented torso details, pelvis, shoulder joints, articulated upper/lower arms, hands/claws, thighs, knees, shins, feet and talons.
- Search mode adds head scanning; attacks add shoulder/elbow/torso telegraphs; vent mode uses a horizontal crawl with flexed elbows. This is procedural geometry and animation, not final creature art. Browser review and collision clearance tests remain open.

## Hostile animation — 2026-12-03
The procedural rig now supports distinct slash and lunge attack signatures. Slash winds the upper body and twists through the torso with a lateral arm sweep; lunge compresses then drives the torso forward with a different shoulder/elbow and wrist profile. The jaw opens during attack effort, and idle/vent states have subtle breathing motion. This is still procedural prototype geometry and needs visual review and eventual replacement/augmentation with production-quality creature art.

## Attack recovery state — 2026-12-03
The enemy state now stores `attackRecovery`. A successful slash holds a 0.32-second follow-through; a lunge holds 0.55 seconds. The tick reports `attacking=true` throughout recovery while damage remains zero after the initial impact. Leaving contact range or leaving pursuit cancels the recovery. Older saves without the field restore safely to zero.

## Movement sound perception
`advanceEnemy` accepts an optional normalized `noiseLevel` in addition to sprint/crouch state. Ordinary movement sends 0.45, sprinting sends 1.0, and crouching/stationary/hidden movement sends 0. The hearing radius scales from 6 to 16 metres with sound intensity; sprinting has a loud-footstep radius of 14 metres. Hearing requires unobstructed awareness state but can investigate sound without visual line of sight. Crouch suppresses the noise channel. These are gameplay tuning values, not final audio-mix measurements.

## Search behavior update
When visual contact is lost, the hostile now inspects the exact last-known position for 1.2 seconds before starting its perimeter sweep. It then advances through eight search points at 2.4-second intervals; the radius expands in 1.4m increments every 9.6 seconds up to the existing 6m cap. This creates a readable investigation pause without giving the AI knowledge of the player's hidden location.

## Hiding-place inspection
HideState now carries `spotX` and `spotZ` separately from `returnX` and `returnZ`. `advanceEnemy` accepts an optional `hiddenSpot`; while in search mode, if the hostile reaches within 1.65m of that point, it pauses for 1.5 seconds, then marks that spot check complete and resumes the sweep. The check does not reveal or damage the occupant. The hostile still navigates using the search waypoint and last-known player position, not the live hidden player position. `hideCheckElapsed` and `hideCheckDone` are sanitized and persisted in EnemyState saves.

## Search behavior variation
The eight-point expanding perimeter remains consistent in size and cadence, but now uses one of four deterministic orientations derived from the last-known position. This changes the creature's sweep direction/approach angles between encounter locations without making its navigation random or omniscient.


## Environmental sound investigation
The hostile can investigate recent spacecraft disturbances independently of player footsteps. Door cycles, terminal use, engineering repair/circuit actions and recovered evidence/transmissions emit finite, short-lived noise events. The AI receives only the selected audible event position and intensity, not live player coordinates; distance and event loudness constrain hearing. Environmental events can draw a dormant creature into a search and can redirect an existing search when the source changes, but do not divert an active visual pursuit. No omniscient tracking is added.


## Machinery alarm response
An active coolant bypass fault emits a recurring warning from the engineering valve every 4.5 seconds. The hostile can hear and investigate the fixed source position; it does not infer the player's location from the alarm. Repairing the bypass stops new pulses. Alarm response shares the normal environmental sound hearing limits and cannot divert an active visual pursuit.


## Acoustic investigation ranges — 2026-12-03
The hostile now uses the hearing radius carried by the strongest audible environmental event instead of a single universal environmental-sound radius. This makes high-energy machinery alarms travel farther than quieter evidence handling and other localized interactions. Hearing remains bounded by the event's intensity, age and distance; active visual pursuit is not diverted by environmental sounds. Automated tests are live (136/136); in-game balance remains unverified.


## Search waypoint dwell — 2026-12-03
During a lost-target search, the hostile first inspects the last-known position for 1.2 seconds. It then holds each perimeter waypoint for 6.5 seconds, giving it time to walk toward and inspect the clue location before moving to the next leg. The radius expands after four legs (26 seconds), up to the existing 6 m cap. Automated verification pending; actual in-game timing and pathing still require manual playtesting.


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


## Pursuit routing and hull-safe detours — verified 2026-12-03
During pursuit, the hostile now follows the navigation waypoint supplied by the door/vent/obstacle route planner rather than steering directly toward the player's coordinates. This prevents the movement model from ignoring safe waypoints and attempting to cut through intervening geometry. The visibility-graph planner and obstacle-corner fallback now reject detour nodes outside the playable hull bounds (x -13.7..13.7, z -80.8..8.9). Tests cover routed pursuit, direct fallback when no waypoint is supplied, and obstacle detours near both forward and aft hull limits. Render deployment `dep-dc8ueoau06gc73ch2fcg` is LIVE for test commit `d4638a99d02587833a080eec827d5e1ecd54b641`; build logs confirm 164 tests passed, 0 failed, TypeScript passed and Vite production build succeeded. Manual in-game pursuit/doorway/vent testing remains outstanding.

## Door selection and hull-safe embedded targets — verified 2026-12-03
Room navigation now chooses the nearest pressure door on the hostile's current side when multiple doors fall within its doorway search radius, avoiding dependence on the order of the door array. When a generated destination lies inside an obstacle, candidate escape corners are also filtered against the playable hull bounds before selection. Regression tests cover competing nearby doors and embedded targets near the forward/aft hull. Render deployment `dep-dc8ufieba5cc739g26lg` is LIVE for commit `8fb08dc2bc5a0cd67b3c03efd9476c831710202e`; **167 tests passed, 0 failed**; TypeScript and Vite production build passed. Manual in-game doorway traversal remains outstanding.

## Vent navigation integration note — 2026-12-03
The hostile's duct-navigation behavior continues to use the spine vent route, while player vent traversal now uses route-relative movement and exits. This keeps the route geometry contract consistent if additional ducts are added. Current route is still the single `SPINE_VENT`; no new vent branches or manual enemy-in-vent gameplay validation are claimed. Latest verified Render deployment `dep-dc8ugj67696c739fng80` includes 171 passing tests and successful TypeScript/Vite builds.

## Ground-plane collision and wall sliding — verified 2026-12-03
The hostile's proposed movement is now resolved through `resolveEnemyPosition` before updating its state. The solver uses a 0.38 m body radius, incremental substeps, axis-separated movement, wall sliding, malformed-obstacle filtering and hull bounds. A first test run exposed tunnelling when the solver sampled absolute desired positions; the solver was corrected to advance from its last accepted position by a small incremental delta. Render deployment `dep-dc8uifp5efls73ce5tk0` is LIVE; 176 tests passed, 0 failed, TypeScript and Vite build passed. Static obstacle collision is implemented; manual gameplay and moving-door collision validation are still outstanding.

## Pressure-door collision — verified 2026-12-03
Static room dressing remains in the hostile obstacle set, while pressure-door leaf rectangles are collected dynamically from each door's active collider. Closed leaves block crossing; open leaves are omitted. A door cannot close while the player or hostile intersects its threshold volume. Automated tests cover closed-versus-open traversal, live collider state refresh, and malformed door bounds. Render deployment `dep-dc8ujdsfe5mc73fabplg` is LIVE; 179 tests passed, 0 failed. Manual gameplay validation remains outstanding.

## Doorway alignment and threshold clearance — verified 2026-12-03
The hostile now aligns to within 0.35 m of a pressure-door center before crossing. The same tolerance is applied from the room side and the corridor side; closed doors still hold the creature on its current side. Three new tests cover both approach directions and closed-door waiting. Render deployment `dep-dc8ulukh2j6c73atts2g` is LIVE; 182 tests passed, 0 failed; TypeScript and Vite production build passed. Actual in-game doorframe traversal still requires manual validation.

## Mirrored doorway and physical-gap coverage — verified 2026-12-03
Added left-side mirror tests and a path-planning test using the actual bulkhead segment and open pressure-door leaf bounds. Latest Render deployment `dep-dc8umnppa3es73fad320` is LIVE; **184 tests passed, 0 failed**; TypeScript and Vite build passed. Manual doorway traversal still requires a real gameplay check.

## Movement-facing and turn smoothing — verified 2026-12-03
During movement the creature now faces its collision-resolved direction, which prevents sideways pursuit animation while routing around obstacles. It eases toward the desired yaw and takes the shortest turn across the angle wrap. Stationary fallback facing remains target-based. Render deployment `dep-dc8unqvpmjuc73a47vb0` is LIVE; 189 tests passed, 0 failed; TypeScript and Vite build passed. Manual animation review remains outstanding.

## Movement-aware locomotion — verified 2026-12-03
The creature's locomotion animation is now driven by its collision-resolved displacement rather than its AI mode. If blocked by a wall or closed door, gait stops instead of foot-sliding in place. Gait amplitude and cadence scale with measured movement speed, including vent crawling. Render deployment `dep-dc8uqb6q1p3s73b6d1ug` is LIVE; 192 tests passed, 0 failed; TypeScript and Vite build passed. Visual validation in a running browser remains outstanding.

## Articulated knee and ankle motion — verified 2026-12-03
The hostile's lower limbs now have independent knee and ankle pivots rather than moving as one rigid leg segment. Knee flex and foot pitch vary through the gait, settle while stationary, adapt to vent crawling, and brace during attack windups. Render deployment `dep-dc8ur69pa3es73fafuvg` is LIVE; 195 tests passed, 0 failed; TypeScript and Vite build passed. Visual inspection in gameplay is still required.

## Chest breathing and attack tension — verified 2026-12-03
The torso now expands and relaxes subtly during idle and vent concealment. Attack windup raises chest tension above the normal breathing range, reinforcing the hostile's physical effort before a strike. Render deployment `dep-dc8us949v7es73b97kq0` is LIVE; 198 tests passed, 0 failed; TypeScript and Vite build passed. Visual inspection remains outstanding.

## Neck follow-through — verified 2026-12-03
Head scans and pitch now propagate into a smaller neck response, giving the creature's upper body a secondary motion instead of rotating the skull as an isolated rigid piece. The response is clamped and ignores invalid pose values. Render deployment `dep-dc8uspb1r82c73etf77g` is LIVE; 200 tests passed, 0 failed; TypeScript and Vite build passed. Visual review remains outstanding.


## Animation transition smoothing — 2026-12-03
Pose channels now blend toward new animation states using frame-time-aware exponential smoothing. This reduces abrupt transitions between vent crawl, upright movement, search, idle and attack poses. This is a procedural animation improvement; final visual acceptance still requires browser testing.


## Locomotion secondary motion — 2026-12-03
The procedural creature gait now includes subtle torso counter-rotation and lateral weight transfer. The vent crawl uses a reduced motion profile distinct from upright walking. Both are smoothed with the existing animation transition system. Automated checks pass; visual acceptance in a running browser is still required.


## Combat cadence correction — 2026-12-03
Fixed a hostile combat state bug: attack cooldown now counts down in simulation time rather than remaining frozen after the first successful hit. The alternating pattern can progress from slash to lunge after the configured cooldown. Two regression tests cover countdown and repeated attack sequence. Render deployment `dep-dc8v42d69vvs73c6lck0` is LIVE with 207/207 tests passing. Damage values and timings still require hands-on gameplay balance testing.


## Animation update — secondary neck response (2026-12-03)
The hostile's neck now has independent damped follow-through. Head scans and pitch changes lead; the neck follows at a restrained response rate (default 10) and converges smoothly. The helper bounds head-derived targets and preserves its previous pose on invalid frame timing. This improves separation between head and torso motion without changing enemy perception, pathing, attacks, or canonical story behavior. Visual review and final tuning remain outstanding.


## Navigation collision update — rounded corner clearance (2026-12-03)
The hostile's ground-plane collision check now computes closest-point distance to obstacle rectangles, producing a circular clearance around corners instead of an over-conservative square expansion. This should reduce snagging near equipment and doorway-adjacent props while retaining the .38 m collision radius. Automated regression tests cover safe and blocked diagonal approaches. Browser playtesting is still needed to assess actual path smoothness around authored scenery.


## Locomotion update — foot placement (2026-12-03)
The hostile now alternates swing-foot clearance instead of moving both feet at a fixed height. Each foot receives independent lift based on gait phase, while ankle rotation counteracts its parent leg and shin rotation to keep the sole closer to level. Lift is disabled during vent crawl and attack bracing. Automated tests validate the alternating phases and bounded outputs; true world-space foot locking and visual floor-contact review remain future work.


## Attack follow-through update — 2026-12-03
Attack impact now drives a timed recoil rather than holding the strike pose unchanged throughout recovery. The torso and head counter-move, torso twist unwinds, and the striking arm/wrist ease back toward neutral. The lunge recovery is deliberately heavier than the quick slash. Automated pose tests cover the decay envelope and invalid timing; visual tuning remains pending.


## Crew awareness interaction
- Active hostile search/pursuit coordinates can trigger nearby crew echo fear and a bounded retreat response. Dormant hostile coordinates are intentionally excluded so an inactive spawn does not frighten the crew.
- Crew retreat is visual/procedural only; it does not alter hostile AI targeting, attack state, or collision. Browser validation of mixed hostile/crew encounters remains outstanding.
