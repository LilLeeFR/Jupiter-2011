# Changelog

## Part 64 — Campaign restoration
- Recompute chapter, objective and navigation immediately after campaign save restoration.
- Gate cinematic resume against the earliest eligible unseen campaign scene.
- Discard stale or out-of-order cinematic snapshots.


## Part 63 — Cinematic playback recovery
- Persist interrupted cutscene identity, timestamp and camera transform.
- Resume at the last saved dialogue cue boundary after loading.
- Validate restored playback state and preserve compatibility with older saves.


## Part 62 — Save checkpoint integrity
- Keep the last safe checkpoint during elevator travel.
- Reject contradictory current-save player/elevator deck state.
- Add save validation and runtime integration regressions.


## Part 61 — Campaign cinematic chronology
- Prevent later recovery and ending cinematics from overtaking required earlier story scenes on fresh or resumed saves.
- Preserve legacy incident cutscene history migration.
- Add sequence and save-resume regression coverage.


## Part 60 — Final epilogue authorization
- Require explicit debrief-completion proof at final epilogue retrieval.
- Pass current debrief state from both UI retrieval paths.
- Add regression tests for false, malformed and omitted proof; preserve existing ending content.


## Part 59 — Post-game progression integrity
- Require explicit debrief proof for post-game restore/unlock and explicit gallery-power proof for the return-pulse fragment.
- Revoke stale post-game access if its debrief prerequisite is invalidated.
- Add regression coverage for stale state, malformed prerequisite values and final epilogue access.


## 0.2.1 — Controls and spacecraft detail pass
- Improved input reset on focus loss, gamepad polling/deadzone and duplicate key binding protection.
- Improved movement acceleration, crouch transition and swept collision.
- Added persisted look sensitivity and vertical-look inversion.
- Added controller status in settings.
- Added corridor ribs, service trays, safety markings, alarms, lockers, cable runs and room-specific environmental props.

## 0.1.0 — Foundation
- Added Vite, TypeScript and Three.js.
- Added procedural first-person corridor, lighting, flashlight, interaction, terminal and evidence pickup.
- Added desktop and touch input foundations, local save flags and analog-horror UI.
## 0.3.0 — Hostile systems, hiding and crew dialogue
- Added geometry-aware hostile perception, multi-room door waypoints, crouch/sprint stealth, locker hiding, telegraphed attacks and AI persistence.
- Added six original text-only crew dialogue beats with save schema v9 seen-state.
- Added a source-qualified mission chronology panel from planning through recorder recovery, with disputed details explicitly labeled.
- Split First Contact, Ambush and Survival into separate entries while leaving unsupported timestamps unknown.
- Production build passes 66 automated tests.


## 2026-12-03 — Environmental sound investigation
- Added short-lived, intensity- and distance-limited environmental noise events for door cycles, terminal use, engineering repairs/circuit activation and evidence/transmission recovery.
- Hostile AI can investigate sound sources without receiving the player's live position; active visual pursuit remains higher priority.
- Added automated coverage for event lifecycle and AI investigation behavior.
- Render deployment is LIVE; 129 automated tests pass.


## 2026-12-03 — Coolant machinery warning
- Added immediate and recurring acoustic pulses from the unrepaired coolant bypass, repeating every 4.5 seconds.
- Added a two-tone warning sound and pulsing red beacon at the faulty valve.
- Repairing coolant flow stops the alarm and extinguishes the beacon.
- Added automated alarm cadence, shutdown and audio fallback tests.


- Added a subtle animated coolant vapor plume that disappears when the bypass is repaired.


## 2026-12-03
- Added source-specific acoustic propagation: machinery alarms carry farther than door, repair, terminal and evidence sounds.
- Updated hostile investigation to respect the selected event's effective hearing radius.
- Added regression tests for event-specific range selection and hostile hearing boundaries.


## 2026-12-03
- Slowed hostile search perimeter changes to 6.5 seconds per waypoint so the creature can reach and inspect each location; radius expands every four legs.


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


## 2026-12-03 — Hostile navigation refinement
- Pursuit now follows safe navigation waypoints rather than cutting directly toward the player.
- Obstacle detour candidates and path-graph nodes are constrained to spacecraft hull bounds near both ends of the playable map.
- Added regression tests for routed pursuit and forward/aft hull-edge detours.
- Verified on Render: 164 tests passed, 0 failed; TypeScript and production build succeeded. Manual gameplay validation remains outstanding.

## 2026-12-03 — Additional hostile navigation fixes
- Hostile selects the nearest qualifying pressure doorway when multiple doors are nearby.
- Obstacle-contained target projection rejects detour corners outside the spacecraft hull.
- Added regression tests for competing doors and embedded goals near both hull ends.
- Render verified: 167 tests passed, 0 failed; TypeScript and Vite production build succeeded. Manual gameplay validation remains outstanding.

## 2026-12-03 — Vent traversal hardening
- Vent movement now scales to actual duct length.
- Vent exits are calculated relative to route endpoints rather than hard-coded world coordinates.
- Invalid routes, entry sides, mismatched route IDs and corrupted exit progress are guarded.
- Verified LIVE on Render: 171 tests passed, 0 failed; TypeScript and production build passed.

## 2026-12-03 — Hostile movement collision
- Added ground-plane collision against static obstacle rectangles with a 0.38 m hostile radius.
- Incremental substeps prevent tunnelling; axis-separated resolution allows wall sliding.
- Hostile movement is clamped to spacecraft hull bounds and malformed obstacles are ignored.
- Verified LIVE on Render: 176 tests passed, 0 failed; TypeScript and Vite production build passed. Manual gameplay testing remains outstanding.

## 2026-12-03 — Dynamic pressure-door collision
- Hostile collision and route planning now use live pressure-door collider state.
- Closed doors block the creature; open doors permit traversal.
- Doors cannot close while the player or creature occupies the threshold.
- Verified LIVE on Render: 179 tests passed, 0 failed; TypeScript and Vite build passed. Manual gameplay testing remains outstanding.

## 2026-12-03 — Hostile doorway clearance
- Tightened hostile doorway alignment tolerance from 1 m to 0.35 m before crossing.
- Applied the alignment gate to both room-to-corridor and corridor-to-room movement.
- Added tests for both approaches and closed-door threshold waiting.
- Verified LIVE on Render: 182 tests passed, 0 failed; TypeScript and Vite production build passed. Manual gameplay traversal remains outstanding.

## 2026-12-03 — Doorway geometry test extension
- Added mirrored left-side alignment and crossing coverage.
- Added a path-planner fixture for the authored bulkhead gap and open pressure-door leaf.
- Verified LIVE on Render: 184 tests passed, 0 failed; TypeScript and Vite production build passed. Manual gameplay traversal remains outstanding.

## 2026-12-03 — Hostile movement-facing
- Creature faces its actual resolved movement direction during navigation and pursuit.
- Added gradual shortest-arc yaw turning and stationary target-facing fallback.
- Added regression tests for direction, turn smoothing, angle wraparound and invalid inputs.
- Verified LIVE on Render: 189 tests passed, 0 failed; TypeScript and Vite production build passed. Manual animation review remains outstanding.

## 2026-12-03 — Movement-aware creature gait
- Creature walking/crawling animation now follows collision-resolved displacement, not AI intent.
- Stops foot-cycle motion when blocked; gait amplitude and cadence scale with actual speed.
- Added regression coverage for blocked idle, speed scaling and invalid motion timing.
- Corrected an initial unused-variable TypeScript failure before the successful deployment.
- Verified LIVE on Render: 192 tests passed, 0 failed; TypeScript and Vite production build passed. Manual visual validation remains outstanding.

## 2026-12-03 — Articulated creature lower limbs
- Added separate knee and ankle/foot pivots to the hostile rig.
- Added alternating knee flex and ankle pitch for walking, vent crawling and attack bracing.
- Added three lower-limb animation regression tests.
- Corrected missing upright-pose fields found during the first integration build.
- Verified LIVE on Render: 195 tests passed, 0 failed; TypeScript and Vite production build passed. Manual visual validation remains outstanding.

## 2026-12-03 — Hostile chest breathing
- Added subtle visible chest expansion and relaxation to idle and vent poses.
- Raised chest tension during attack windup to distinguish calm breathing from pre-strike effort.
- Added three breathing/tension regression tests and adjusted the idle envelope after the first test run.
- Verified LIVE on Render: 198 tests passed, 0 failed; TypeScript and Vite production build passed. Manual visual validation remains outstanding.

## 2026-12-03 — Hostile neck follow-through
- Added secondary neck yaw/pitch following the head's scan and pitch.
- Bounded the neck response and guarded invalid pose inputs.
- Added two regression tests for follow-through and pose bounds.
- Verified LIVE on Render: 200 tests passed, 0 failed; TypeScript and Vite production build passed. Manual visual validation remains outstanding.


## 2026-12-03
- Added frame-time-aware smoothing between hostile animation poses to reduce abrupt transitions across locomotion, searching, attacks and vent crawling.
- Added regression tests for transition interpolation, convergence and invalid inputs.


## 2026-12-03
- Added subtle gait-driven body-weight transfer and torso counter-rotation for upright creature movement, with a restrained separate profile for vent crawling.
- Added two locomotion animation regression tests.


## Fixed — hostile attacks can repeat (2026-12-03)
- Fixed the hostile attack cooldown never decreasing after a successful hit.
- Restored the intended alternating slash/lunge cadence after cooldown expiry.
- Added two regression tests; deployed with 207/207 automated tests passing.


## 2026-12-03
- Added damped hostile neck follow-through so the neck trails head turns and settles smoothly instead of moving as a rigid head/neck unit.
- Added regression tests for neck lag, convergence, and invalid timing.


## 2026-12-03
- Refined hostile obstacle collision to use rounded circular clearance around prop corners, allowing safe diagonal movement without weakening collision protection.


## 2026-12-03
- Added alternating hostile swing-foot lift and ankle counter-rotation to improve apparent floor clearance and reduce foot rotation during the gait.


## 2026-12-03
- Added attack impact counter-recoil and timed recovery follow-through, with a heavier response for the lunge than the slash.


## 2026-12-03
- Added a fading red damage vignette for hostile hits and coolant exposure, with bounded intensity and automated tests.


## 2026-12-03 — Survival polish
- Hardened survival and coolant hazard state against invalid timing and corrupted values.
- Medical kits no longer revive fatal states; added clear injured/critical health bands.
- Added frame-rate-independent damage feedback, a saved reduced-flashing option and an accessible low-health HUD warning.


## 2026-12-03 — Input and movement reliability
- Added circular deadzones and finite-safe analog input handling.
- Smoothed movement with frame-rate-consistent exponential acceleration/deceleration.
- Added focus/visibility resets and pointer-capture cleanup for touch movement, look, sprint and crouch.


## 2026-12-03 — Player collision fidelity
- Replaced square-footprint collision with circular obstacle clearance and vertical body-overlap checks.
- Improved swept wall approach precision, hull-edge clearance, crouch passage and wall sliding.
- Added regression coverage for invalid colliders, diagonal corners, wall endpoints and movement stability.
- Verified on Render with 249 passing tests and a successful TypeScript/Vite production build.


## 2026-12-04 — Input reliability
- Prevented gameplay key capture while typing or composing IME text; only active bindings suppress browser defaults.
- Hardened touch axes/actions and pointer-look accumulation against invalid values and stale state.
- Made gamepad polling resilient to missing APIs, malformed input, analog button values and controller disconnect/reconnect.
- Added 12 InputManager regression tests; Render build passes with 261 tests.


## 2026-12-04 — Interaction visibility
- Interactions now require a clear line of sight; opaque world geometry blocks reticle activation through walls and closed bulkheads.
- Added a surface tolerance and safe handling for malformed ray distances.
- Added eleven regression tests; Render build verified 271 passing tests and successful TypeScript/Vite compilation.


## 2026-12-04 — Interaction hitbox integrity
- Added validation for hitbox positions and dimensions, explicit invisible material flags, debugging metadata, precomputed bounds and safe disposal.
- Added 12 interaction hitbox regression tests. Final verification: 281 passed, 0 failed; TypeScript/Vite build passed.


## 2026-12-04 — Pressure-door interaction reliability
- Centralized pressure-door transition validation and integrated occupancy-aware close rollback for both player and hostile bodies.
- Preserved signed door opening directions and synchronized collider activation with committed door state.
- Added 11 tests; final verification 292 passed, 0 failed, TypeScript/Vite build passed.

## 2026-12-04 — Character voices and expanded audio
- Added six original crew voice profiles and a parser that separates spoken dialogue from recorder cues.
- Recovered crew logs and unlocked radio dialogue can now be spoken, replayed and stopped; transcripts remain visible.
- Added contextual footsteps, vent crawl, pickup, repair, injury, hostile vocal and coolant-leak ambience effects.
- Verified 300 automated tests, TypeScript and Vite production build; Render deployment LIVE.
- Browser speech depends on installed system voices; recorded character performances and complete sound asset coverage remain outstanding.


## 2026-12-04 — Hostile movement and attack audio
- Added stateful, cadence-limited hostile footfalls and distinct maintenance-vent scrape sounds.
- Added slash/lunge anticipation and impact cues, search vocal calls and pursuit breathing/growl.
- Added distance-based attenuation and provisional wall/obstacle muffling using low-pass filtering.
- Added nine scheduler regression tests; Render verified 309 passing tests, TypeScript and Vite production build.
- Procedural effects are prototypes; manual mix QA and final recorded creature Foley remain outstanding.


## 2026-12-04 — Room-specific ambient soundscapes
- Added nine original procedural ambience profiles for individual spacecraft compartments and maintenance vents.
- Added smoothed tone/noise transitions, room-aware selection and danger-reactive intensity.
- Added eleven regression tests; final production build and deployment verification pending.


## 2026-12-04 — Dialogue intelligibility mix
- Added dialogue-aware room ambience ducking and smooth restoration after speech stops or finishes.
- Added bounded audio mix gain policy and eleven regression tests.
- Corrected whitespace normalization in the browser speech playback path.


## 2026-12-04 — Mission progression
- Added an explicit eight-stage recovery/investigation objective flow.
- Made the maintenance case a required evidence beat and crew transmissions the final investigation objective.
- Connected HUD objective updates to persistent mission facts and recording collection.
- Added eleven mission progression regression tests.


## 2026-12-04 — Incident investigation board
- Added a post-incident evidence board covering the maintenance case and four crew transmissions.
- Added three competing investigator interpretations with supporting and counter-evidence indicators.
- Added persistent theory selection, recovered transcript links and a complete-archive chronology unlock.
- Added ten investigation-system regression tests.


## 2026-12-04 — Final incident debrief
- Added a four-part post-incident debrief unlocked after complete evidence recovery.
- Added hypothesis-specific findings, counter-indicators and unresolved closing statements.
- Added independently persisted debrief progress and a responsive review interface.
- Added ten debrief regression tests.


## 2026-12-04 — Post-incident exploration
- Added a debrief-gated observation gallery beyond the command deck.
- Added an exterior window and three optional archive discoveries.
- Added persistent postgame archive progression and fragment preservation.
- Added ten automated postgame state tests.


## 2026-12-04 — Observation-array restoration
- Added a three-stage observation-array restoration puzzle with persistent state.
- Added physical switch feedback and a gallery lighting transition.
- Added a power-gated fourth archive discovery containing the cached return pulse.
- Expanded archive progress to four optional fragments and added regression tests.


## 2026-12-04 — Postgame progression reliability
- Fixed observation-array saved-state restoration and initial switch synchronization.
- Fixed preservation of the fourth return-pulse archive fragment.
- Centralized archive discovery availability checks and enforced array-power gating in the recovery domain.
- Made new recovery reset postgame progress while continuing a session preserves it.
- Added archive-integrity regression coverage.


## 2026-12-04 — Spacecraft exploration survey
- Added persistent discovery for nine playable spacecraft zones.
- Added original room-specific environmental observations, unlocked by physically entering each zone.
- Added a live HUD survey counter and a responsive archive accessible from inventory.
- New Recovery resets survey progress; Continue Recording preserves it.
- Added 15 automated exploration-system tests; Render verified 404/404 total tests, TypeScript and Vite build, deployment LIVE.


## 2026-12-04 — In-world crew memory discoveries
- Added six physical crew memory stations across six ship compartments.
- Added six optional original personal records with distinct character identities and voice playback.
- Added independent save/reset behavior, progress tracking and a dedicated memory playback panel.
- Added 15 automated crew-memory regression tests; Render verified 419/419 total tests, zero failures, TypeScript and Vite build, deployment LIVE.


## 2026-12-04 — Crew presence echoes
- Added six original proximity-triggered crew apparitions with individual voice lines.
- Added deterministic hologram silhouettes, distance fade, subtle motion and non-blocking collision behavior.
- Added one-time encounter persistence, New Recovery reset, and archive progress.
- Added 15 regression tests; Render verified 434/434 total tests, zero failures, TypeScript and Vite build, deployment LIVE.


## 2026-12-04 — Crew apparition behavior
- Replaced static crew echo silhouettes with articulated procedural rigs and six distinct character gestures.
- Added bounded approach, player-facing orientation, head tracking, subtle breathing/gait and timed fade.
- Added 17 behavior tests; production suite 452/452 passed. TypeScript/Vite build passed. Render deployment `dep-dc9dk095efls73apur80` LIVE.

- Continuity correction: Nicholas Stewart now appears only as a remote radio presence, consistent with the selected working roster; physical apparition rigs are limited to the five onboard crew.


## 2026-12-04 — Crew routines
- Crew memory echoes now walk a short route to a workstation, perform distinct task motions, turn toward the player and fade over a longer authored sequence.
- Added forearm articulation and procedural crew footsteps with bounded timing.
- Added 26 tests across routine and footstep systems; full suite 479/479 passed. TypeScript/Vite passed. Render `dep-dc9do53sb24c73e49m70` LIVE.


## 2026-12-04 — Reactive crew awareness
- Crew echoes now respond to player proximity, crouching, flashlight use, sprinting, injury and nearby hostile threat.
- Added defensive body/arm reactions, flashlight look-away, unique character warning dialogue and one-time distress escalation.
- Added reaction and voice-cue tests; full suite 506/506 passed. TypeScript/Vite passed. Render `dep-dc9dr33rjlhs73fv9g00` LIVE.


## 2026-12-04 — Crew emergency reactions
- Active hostile threats now make crew echoes retreat smoothly, face away from danger and produce matching movement/footsteps.
- Dormant enemy spawn position no longer triggers false crew fear.
- Crew warning/distress cue state persists across reloads and resets on New Recovery.
- Added evasion and persistence regression tests.


## 2026-12-04 — Crew emergency teamwork
- Crew echoes now respond to coolant alarms with role-specific warning poses and to active hostile pursuit with stronger distress poses.
- Added unique character emergency warnings and distress lines, gated to encountered echoes and saved cue history.
- Emergency movement blends smoothly into and out of the crew's existing workstation gestures.


## 2026-12-04 — Crew communications
- Added four unlockable two-person archival exchanges, including a remote CAPCOM/pilot channel.
- Exchanges play only after both participating echoes have been discovered, and completed exchanges are saved to prevent replay.
- Multiple newly eligible exchanges are serialized in a single character-voice playback sequence.


## 2026-12-04 — Crew task acknowledgements
- Added six discovery-gated crew responses to completed shipboard tasks.
- Task events completed before a crew echo is discovered are held and acknowledged when that echo is later encountered.
- Crew responses join existing dialogue playback without starting competing speech queues.


## 2026-12-04 — Adaptive crew routines
- Added role-specific emergency task interruptions for all five onboard memory echoes.
- Added persistent mission-fact-driven post-restoration tasks for maintenance, coolant, life support and communications monitoring.
- Integrated adaptive task states with existing procedural body posture, arm motion, offsets and footstep cadence.
- Added 20 automated regression tests. Full build/deployment verification pending.


### Adaptive crew behavior — release verification
- Production deployment `dep-dc9e8pu9d1ac73e4bvh0` is LIVE.
- 626/626 tests passed; TypeScript and Vite production build passed.
- Manual visual and device QA remains outstanding.


## 2026-12-04 — Persistent crew echo continuity
- Added one-shot visual reappearances for previously encountered onboard crew echoes when a new adaptive workstation task becomes available after their prior apparition fades.
- Active echoes adapt their task in place; distinct tasks are replayed at most once per character.
- Persisted replay history and added New Recovery reset handling.
- Added 20 automated regression tests. Full production verification pending.


## 2026-12-04 — Mission-aware paired crew scenes
- Added six original paired crew memory scenes linked to repair and signal milestones.
- Added scene unlock gates requiring both crew echoes to have been discovered.
- Preserved repair-event chronology and added contextual dialogue variants for auxiliary/coolant and life-support/relay order.
- Integrated paired dialogue into the existing per-character voice queue and persisted scene history.
- Added 24 automated tests; final production verification: 670/670 passed, TypeScript and Vite passed, Render LIVE.


## 2026-12-04 — Adaptive performance guardrails
- Added device-aware low/balanced/high render presets and bounded pixel-ratio settings.
- Added sustained-frame-time quality reduction and conservative recovery hysteresis.
- Reused interaction raycast arrays and cached target lookups.
- Cached enemy door targets and reused collision obstacle buffers to reduce per-frame garbage.
- Added 19 performance-system tests and 2 collision-buffer regression tests. Production verification: 691/691 tests passed; TypeScript and Vite passed; Render LIVE.


## 2026-12-04 — Door-aware world chunk streaming
- Added eight independently gated interior chunks (six side rooms, command deck and observation gallery) plus seven near-field corridor chunks.
- Rooms prewarm behind closed doors as the player approaches, then remain hidden until the matching door opens or the player enters.
- Hidden room meshes are excluded from interaction raycasts and hostile sight blockers; collision remains intact.
- Active raycast lists rebuild only when chunk visibility changes.
- Added world-chunk regression tests. Production verification: 703/703 tests passed; TypeScript/Vite passed; Render LIVE.


## 2026-12-04 — Static box GPU instancing
- Reused identical box geometries by dimension.
- Batched compatible opaque static box meshes into `InstancedMesh` objects per render chunk, preserving transforms and shadows.
- Kept interactive controls, transparent objects, unsupported shapes and singletons unbatched; collision and interaction data remain independent.
- Added 10 regression tests. Production verification: 713/713 tests passed; TypeScript/Vite passed; Render LIVE.


## 2026-12-04 — Performance diagnostics
- Added F3-only developer telemetry for frame-time distribution, estimated FPS, renderer draw calls/triangles, geometry/texture counts and world-chunk transitions.
- Diagnostics are opt-in and bounded; no persistent HUD or continuous diagnostics sampling in ordinary play.


## 2026-12-04 — Corridor lighting budget
- Added distance-based visibility budgeting for the 33 authored corridor point lights, with a 3 m hysteresis margin.
- Added active corridor-light count to the F3 performance overlay and regression coverage for the budget.

## Performance — distance-tiered rig animation
- Reduced unnecessary distant crew and creature visual updates using near/mid/far/culled tiers, 30/15 Hz distance intervals and reactivation hysteresis.
- Kept enemy gameplay simulation and audio independent from render/pose culling; crew encounter clocks continue while distant rigs are skipped.

## Performance — shared world materials and preload checks
- Added descriptor-keyed material reuse for repeated spacecraft environment and prop materials.
- Extended F3 with world material/cache and static instancing totals.
- Removed unnecessary square-root work from room chunk preloading using equivalent squared-distance bounds.


## 2026-12-04 — Static shadow-map budget
- Substantial static spacecraft structure retains shadow casting while thin floor plates, trim, cable strips and small indicators are excluded.
- Added F3 reporting for eligible and excluded static box casters.


## Audio — room-specific mechanical signatures
- Added a quiet, room-specific harmonic layer across all nine ambient profiles, smoothly retuned on transitions.
- Applied danger response and dialogue ducking to the additional layer; it shares the persistent ambience lifecycle.


## Audio — radio-linked character delivery
- Joseph and Nicholas now use radio-style static lead-ins, lower voice gain and longer pauses between transcript lines; direct crew voices retain their onboard delivery timing.
- Speech stop/dispose cancels pending delayed lines, and empty transcripts no longer leave dialogue ducking enabled.


## Audio — directional hostile cues
- Hostile footsteps, vent scrapes, search/pursuit cues, breathing, attack windups and impacts are now panned relative to player view direction when StereoPannerNode is supported. Both tonal and transient noise components use the same pan; unsupported browsers fall back to mono.


### Added — 2026-12-04
- Directional hostile audio: player-relative left/right stereo positioning follows camera yaw. Tonal and impact/footstep/vent transient layers share the same panner; mono fallback retained.
- Added six regression tests for direction, orientation, invalid inputs, extreme values, and coincident positions.

### Improved — 2026-12-04
- One-shot hostile audio graphs now disconnect their oscillators, filters, gains, transient source, and shared panner after playback ends, preventing completed nodes from lingering in the audio graph.

### Improved — 2026-12-04
- Character voice playback now sanitizes transcript text, resolves speaker aliases more robustly, chunks long utterances, selects preferred English system voices with fallbacks, and recovers from stalled SpeechSynthesis utterances through a guarded watchdog. Automated verification: **824/824 tests passed**, TypeScript passed, Vite production build passed in 1.50s; Render deploy `dep-dc9h4qihfp6c73fkdleg` LIVE.

## 0.4.2 — Voice playback resilience
- Hardened speaker alias normalization and transcript sanitization.
- Added character-preferred English system voice selection with safe fallback.
- Long dialogue now plays in bounded utterances with speaker identity preserved.
- Added watchdog recovery for missing browser speech completion/error events.


## 2026-12-04 — Emergency flashlight battery supply
- Added a dedicated, defensive battery-cell recovery system: one cell restores 50 charge points, clamps at 100%, and rejects repeat recovery.
- Placed one interactable emergency cell in the storage compartment with a compact emissive indicator and low-intensity locator light.
- Added the `battery-cell` pickup target type and interaction handling; successful collection plays the existing pickup cue and displays a clear confirmation.
- Persisted `batteryCellFound` in save schema v10; old saves without the field safely treat the cell as uncollected. New Recovery resets the flag.
- Added three regression tests covering bounded restoration, duplicate recovery, malformed charge fallback, and input immutability.
- Render verification: 828/828 tests PASS; TypeScript compilation PASS; Vite production build PASS; deployment dep-dc9hcmmc6qcc73fiq7s0 LIVE at commit 96c353d7e21a20843e5b448591f9c8d2af2e7b08.
- Manual in-browser pickup, save/reload and device QA remain outstanding.

## Unreleased — Environmental warning feedback
- Added staged proximity warnings for the engineering coolant leak, including escalation, boundary hysteresis and clear-on-repair/exit behavior.
- Added tiered flashlight battery warnings with recharge hysteresis and transition-only messaging.


## Unreleased — Maintenance-vent survival
- Added a finite air reserve while crawling through maintenance ducts, with gradual recharge outside.
- Added escalating low/critical/depleted warnings, hysteresis, audible warning pulses, an in-vent HUD indicator, and respiratory damage if the player remains in a depleted duct.


## Unreleased — Engineering calibration challenge
- Engineering circuit restoration now includes a five-pulse memory sequence unique to each circuit.
- Added observation and input phases, mistake tracking, three-error lockout, and a retry control.
- Added responsive A/B/C controls and audio feedback; existing circuit dependency gates remain authoritative.

## Unreleased — Corridor decompression hazard
- Added a repairable pressure breach in the transit corridor with staged warnings and a short grace period before suit damage.
- Added a physical pressure-seal control that permanently isolates the breach for the current recovery; state is saved and restored.
- Added bounded state restoration and automated tests; deployment verification pending.

## Unreleased — Environmental forensic records
- Added six physical evidence stations, one in each side compartment, with distinct recoverable environmental records.
- Added persistent one-time recovery and a forensic archive section in the spacecraft survey panel.
- Kept records explicitly uncertain and non-canonical; the archive distinguishes observations from proof.
- Added automated regression tests and verified the gameplay build; manual playtesting remains outstanding.

## Unreleased — Live dialogue subtitles
- Added optional on-screen subtitles for all character voice lines, including speaker labels.
- Subtitles follow the actual speech queue and clear on stop/cancel/end; the setting is saved and enabled by default.
- Added responsive layout and accessible live-region semantics; browser voice and device testing remains outstanding.

## Unreleased — Hidden-room effect optimization
- Skip procedural coolant-steam vertex updates while the engineering render chunk is hidden.
- Added strict visibility guard and regression coverage; no additional render loops or assets introduced.

## Unreleased — Power-state compartment lighting
- Compartment lights now reflect ship power restoration: dim red emergency output, intermediate auxiliary output, and normal stable output.
- Reuses existing room lights and base colors; transitions happen only on mission-state changes, not every frame.

## Unreleased — Engineering fault telemetry
- Added five live engineering diagnostic cards with severity, fault explanation, and prerequisite-aware next actions.
- Telemetry updates with engineering state changes and does not add per-frame work or scene geometry.

## Unreleased — Final recovery archive ending
- Added an epilogue report unlocked only after all four optional postgame fragments are recovered.
- Added a dedicated final-report screen and return-to-title action; the ending deliberately preserves uncertainty rather than asserting a definitive incident cause.

## Unreleased — Save backup controls
- Added versioned JSON save export/import in Settings, covering all `jupiter2011-` progress and settings keys.
- Import validates the backup, confirms replacement, snapshots existing progress, and attempts rollback on storage failure.

## Unreleased — Environmental sound captions
- Added optional live captions for important nonverbal audio, including doors, alarms, radio static, repairs, pickups, vent scraping, and hostile cues.
- Hostile footstep captions include left/right direction when available; sound captions have their own saved setting, independent of dialogue subtitles.

## Unreleased — Aft service wing
- Added six new compartments beyond the observation gallery, behind an auxiliary-power-gated access bulkhead.
- Split the aft corridor into six door-aware render chunks and added room-specific ambience and survey entries.

## Unreleased — Inventory loadout
- Added an eight-slot carry-capacity display and itemized inventory for the maintenance key, medical kits, voice recordings, forensic records, and crew memories.
- Protected mission records are weightless and cannot be discarded. Weapon/ammunition slot categories are supported but not yet populated by pickups.

## Unreleased — Aft service forensic archive
- Added six physical forensic records across the armory, cargo bay, security station, airlock, escape-pod bay, and auxiliary-power room, bringing the archive to 12 discoveries.
- The escape-pod register reinforces the one selected campaign ending and does not create alternate outcomes.


## 2026-12-06 — Story campaign progression
- Expanded all five campaign chapters with playable objectives, interactions, discoveries, conclusions, transitions and source provenance.
- Added maintenance-case review and life-support stabilization cinematics triggered by actual campaign events.
- Added validated, persistent one-time cinematic history to save schema v13.
- Verified 985 automated tests, TypeScript and Vite production build on Render deployment `dep-dcacprc0916s73dhdbqg`.
- Manual gameplay and full-campaign acceptance remain outstanding.


## 2026-12-06 — Playable incident chronology
- Added an interactive review action to each of the 11 source-qualified incident timeline entries.
- Gated entry review until all five primary evidence files are recovered.
- Persisted validated review progress across reloads and reset it on New Recovery.
- Required all 11 chronology entries to be reviewed before advancing the chronology stage of the final debrief.
- Verified 993 automated tests, TypeScript and Vite production build on Render deployment `dep-dcad2o49v7es73fmitvg`.
- Manual browser and full-campaign acceptance remain outstanding.


## 0.3.1 — Hostile animation stability
- Hardened articulated enemy attack animation against malformed/non-finite windup timers.
- Invalid timers now restart at a safe windup pose; finite timers are clamped to the attack duration.
- Added regression tests for malformed timers and animation blending.


## 0.3.2 — Story guidance reliability
- Fixed fixed-waypoint mission distance calculations to use sanitized player coordinates.
- Added regression tests for malformed player positions across all seven fixed story objectives.


## 0.3.3 — Campaign progression integrity
- Mandatory mission gates now require explicit boolean completion values.
- Malformed mission state fails closed without skipping objectives.
- Recording progress is clamped against the normalized required count.

## 0.3.4 — Contextual crew-scene dialogue
- Repair-order scene variants now change the actual spoken dialogue, not just scene metadata.
- Added contextual dialogue for coolant-first repair, relay-before-life-support, and life-support-before-relay sequences.
- Added three regression tests for variant-specific dialogue selection.

## 0.3.5 — Reliable crew-scene delivery
- Crew scenes are requeued when browser speech playback is unavailable or disabled instead of being permanently marked as heard.
- Mission event history and previously delivered scenes are preserved during requeue.
- Added regression tests for scene delivery recovery.

## 0.3.6 — Actual speech delivery confirmation
- Crew scenes are now considered delivered only after browser speech utterances complete, not merely when queued.
- Speech errors, watchdog timeouts and explicit cancellation requeue undelivered scenes without erasing mission event history.
- Added AudioManager regression coverage for completion, error and interruption.

## 0.3.7 — Cinematic history completion semantics
- Cinematics are now marked seen after natural completion or deliberate skip, not when playback begins. Interrupted playback can be retried on the next session.
- Added regression coverage for interruption and completion history.

## 0.3.8 — Resume pending campaign cinematics
- Added save-aware pending cinematic recovery. If playback is interrupted and the player continues a saved session, the earliest eligible unseen story cinematic is replayed from restored campaign facts.
- Campaign story order and eligibility are preserved; completed/skipped history behavior remains unchanged.
- Added four regression tests for replay, ordering and gating.


## 0.3.9 — Chapter-five archive guidance
- The final recovery chapter now guides the player from the completed debrief to observation-array restoration and the four post-incident archive fragments.
- The objective flow reuses the existing gallery interactions and persisted archive state.


## 0.3.10 — Final investigation handoff guidance
- Chapter Five now guides the investigator through evidence preservation, the complete chronology and each debrief step before opening the post-incident archive.
- Guidance reads the existing persisted investigation and debrief state.


## 0.3.11 — Campaign cinematic continuation
- Eligible unseen story cinematics now continue in authored order after a cinematic completes or is skipped, rather than waiting for another session reload.


## 0.3.12 — Cinematic continuation runtime correction
- Fixed the pending-cinematic continuation helper to invoke the story eligibility resolver instead of recursively calling itself.
- Saved-session resume now shares the same resolver path as post-cinematic continuation.
- Added an integration regression to guard against recursive wiring.


## 0.3.13 — Campaign objective and evidence gate integration
- Fixed pending cinematic continuation to use the story eligibility resolver without recursion and share the same path on saved-session resume.
- Enforced recovery of the sealed maintenance case before engineering repairs, circuit activation or opening the engineering panel.
- Added integration regression coverage for story waypoints, physical world interactions, all four recording guidance points and the evidence gate.


## 0.3.14 — Save backup integrity
- Added guarded collection of Jupiter save entries for export.
- Centralized import replacement and rollback, preserving unrelated localStorage keys and restoring the previous Jupiter key set when a write/removal fails where possible.
- Added storage failure-injection and UI integration regression tests.


## 0.3.15 — Safe player checkpoint persistence
- Added version-16 player position and facing checkpoint data with validation and yaw normalization.
- Restores checkpoints only when within hull bounds and clear of active collision geometry; preserves older saves without checkpoints.
- Retains the last safe standing location instead of overwriting it during hiding or vent traversal.
- Added checkpoint and runtime integration regression tests.


## 0.3.16 — Fresh-browser save backup recovery
- Save backups can now be imported into a fresh browser with no existing Jupiter save keys.
- Storage snapshots distinguish an empty game namespace from blocked reads; failed imports still avoid mutation and partial writes are rolled back where storage permits.
- Added regression coverage for fresh-profile restore, partial-write rollback and blocked-read safety.


## 0.3.17 — Campaign save-envelope integrity
- The primary save loader validates the save version and serialized field shapes before applying campaign state.
- Retains version-15 legacy-save compatibility while rejecting unsupported/future versions.
- Malformed flags, state containers, progression collections and open-door collections now fail closed rather than partially restoring the campaign.
- Added 12 regression tests for validation and loader integration.


## 0.3.18 — Post-game archive dependency integrity
- Post-game restoration now respects the observation-gallery power prerequisite for the return-pulse fragment.
- Startup restores gallery power before dependent post-game archive state.
- Malformed post-game roots fail closed; unknown and duplicate fragment IDs are normalized.
- Added six regression tests for restore dependencies and normalization.


## 0.3.19 — Crew relationship save integrity
- Restored crew relationship milestones are now checked against their pair-specific shared-signal thresholds.
- A trusted milestone requires two distinct valid signals from its own crew pair; unrelated, unknown or duplicate signals cannot qualify.
- Added five regression tests and corrected the full-progress fixture to represent a legitimately earned state.


## 0.3.20 — Debrief progression save integrity
- Debrief restoration now retains only sequentially earned steps and derives the next active step from the valid completed prefix.
- Malformed roots, skipped milestones and unearned closing claims can no longer create a falsely sealed or soft-locked debrief.
- Legitimately completed debrief progress remains preserved across save restoration.
- Added five regression tests; production gate passed 1,136/1,136 tests, TypeScript and Vite.


## 0.3.21 — Full campaign completion gate
- Added a distinct Chapter 5 final-investigation mission state after crew transmissions are recovered.
- Campaign completion now requires the five primary evidence files, 11 chronology entries, sealed debrief, observation-array power and all four post-game fragments.
- Added Chapter 5 mapping, dynamic archive guidance and runtime mission-state wiring.
- Production gate: 1,143/1,143 tests, TypeScript and Vite passed.


## 0.3.22 — Final archive-ending cinematic
- Added a seventh 10-second ending cinematic, triggered only after all four post-game archive fragments are preserved.
- Final ending reiterates the selected single adaptation outcome, preserves disputed crew statuses and leaves the return-pulse origin unresolved.
- Added full narrative acceptance coverage for five chapters, 11 chronology entries and seven ordered cinematic beats.
- Production gate: 1,148/1,148 tests, TypeScript and Vite passed.


## 0.3.23 — Early-campaign crew storytelling
- Added Case/Darren maintenance-packet dialogue and a paired archival scene.
- Added Forrest/Mateo first-transmission dialogue and a paired evidence-comparison scene.
- Added encounter-gated, save-persistent scene delivery, one-time crew task responses and relationship signals.
- Added automated dialogue, scene, task, relationship and runtime integration tests.
- Production gate: 1,154/1,154 tests, TypeScript and Vite passed.


## 0.3.24 — Chapter 1 and Chapter 2 narrative expansion
- Added a persistent Chapter 1 diagnostics-read event, Case/Nicholas CAPCOM scene and queued Case task acknowledgement.
- Added an additional Chapter 2 Darren/Mateo engineering handoff on life-support stabilization.
- Added Case/Nicholas and Darren/Mateo relationship progression.
- Added regression tests for runtime wiring, queued scene delivery, task responses and relationship arcs.
- Production gate: 1,159/1,159 tests, TypeScript and Vite passed.


## 0.3.25 — Environmental exploration and evidence cross-referencing
- Added six unlockable forensic cross-reference analyses with explicit player review and separate persistence.
- Added cautious analyst prompts that compare recovered records without asserting unsupported incident facts.
- Fixed lower-deck exploration mapping so all six aft compartments increment their own survey records instead of being counted as the generic command deck.
- Corrected the Vessel Survey panel's initial count to 15 zones and updated its investigation instructions.
- Production gate: 1,171/1,171 tests, TypeScript and Vite passed.


## 0.3.26 — Interactive lower-deck environmental inspections
- Added six interactable room inspection stations in Armory, Cargo Bay, Security, Airlock, Escape Pod Bay and Auxiliary Power.
- Added separate persistent journal notes for room-specific physical observations.
- Added safe inspection-state restoration, duplicate prevention, invalid-ID filtering and completion tracking.
- Kept environmental observations separate from forensic evidence and the campaign chronology.
- Production gate: 1,179/1,179 tests, TypeScript and Vite passed.


## 0.3.27 — Optional lower-deck survey wayfinding
- Added an optional lower-deck field-survey objective to the HUD, separate from the primary campaign objective.
- Added nearest-uninspected-room navigation with room, station, direction and distance.
- Added an explicit at-location cue and safe handling of invalid coordinates/headings.
- The optional task appears only after auxiliary power is online and the player enters the lower service deck.
- Production gate: 1,186/1,186 tests, TypeScript and Vite passed.


## 0.3.28 — Vertical lower deck and elevator integration
- Completed physical vertical separation of the aft deck at Y = -8, including translated lower-deck collision and deck-aware chunk visibility.
- Integrated the two-landing elevator with a moving cabin, gates, call panels, cabin selector, smooth travel and empty-cabin calling.
- Added auxiliary-distribution interlocks, cabin motor audio and a moving cabin light.
- Extended save version 18 to persist the player deck and elevator landing independently while retaining versions 15–17 compatibility.
- Fixed interaction hitboxes to support moving/chunked Object3D parents.
- Production gate: 1,214/1,214 tests, TypeScript and Vite passed.


## Part 38 — Elevator cabin alignment
- Added a shared cabin base-height constant and aligned the rendered cabin floor surface with the upper and lower deck walking planes.
- Updated construction, movement, reset and save-restore positioning to use the shared origin.
- Added upper/lower floor alignment coverage and refreshed runtime integration assertions.
- Production gate: 1,215/1,215 tests passed; TypeScript and Vite production build passed. Render deployment `dep-dcbdp0niu5ks738aqcj0` LIVE.
- Physical browser acceptance is still outstanding.


## Part 39 — lower-deck campaign integration
- Added a mandatory Escape Pod Bay launch-checklist recovery objective after all four crew transmissions and before final investigation.
- Added elevator/lower-deck waypoint guidance matching the existing physical inspection station.
- Extended Chapter 4 while preserving the five-chapter campaign and the selected continuity's single-survivor outcome.
- Reused existing inspection persistence; prior checklist discoveries remain credited and the other lower-deck inspections remain optional.
- Added progression, guidance, campaign and physical-world regression tests.
- Production gate: 1,219/1,219 tests passed; TypeScript and Vite production builds passed. Render deployment dep-dcbdrtfja79c73ap09c0 LIVE.
- Manual browser acceptance remains outstanding.


## Part 40 — cinematic and mission-transition synchronization
- Gated the Chapter 4 archive-reconstruction cinematic on both all four crew transmissions and the mandatory lower-deck Escape Pod Bay checklist.
- Removed the direct cinematic trigger that bypassed the progression resolver.
- Deferred cinematic playback until the recording or inspection journal is dismissed by close button or Escape.
- Updated Chapter 4 narrative order and added resolver/UI/campaign regression tests.
- Production gate: 1,221/1,221 tests passed; TypeScript and Vite production builds passed. Render deployment dep-dcbduhhikr3c738b0ojg LIVE.
- Manual browser acceptance remains outstanding.

## Part 41 — dialogue-aware cinematic playback
- Cinematic camera time now pauses while each spoken cue is active, preventing later cues from cutting off earlier dialogue.
- Camera interpolation resumes after speech completion; no-speech environments continue without waiting.
- Skip still cancels active speech and preserves one-time progression.
- Added bounded playback-clock and runtime integration tests.
- Production gate: 1,226/1,226 tests passed; TypeScript and Vite production builds passed. Render deployment dep-dcbe19eq1p3s73ff8ia0 LIVE.
- Manual browser acceptance remains outstanding.

## Part 42 — cinematic character identity and presentation
- Cinematic dialogue cues now identify the speaking crew member by canonical full name.
- Added accessible live speaker and dialogue caption elements with matching archive-style presentation.
- Preserved cue text, dialogue timing, voice profiles and existing subtitle preferences.
- Added four regression tests for identity mapping, runtime updates and accessible presentation.
- Production gate: 1,230/1,230 tests passed; TypeScript and Vite production builds passed. Render deployment dep-dcbe2vd9pp7s73fveesg LIVE.
- Manual browser acceptance remains outstanding.

## Part 43 — dialogue subtitle identity
- Dialogue subtitles now show canonical full crew names instead of internal voice IDs.
- Names are resolved from the shared crew roster to prevent identity drift.
- Unknown speaker fallback and spoken-text sanitization are preserved.
- Added six-speaker attribution and roster-consistency regression coverage.
- Production gate: 1,233/1,233 tests passed; TypeScript and Vite production builds passed. Render deployment dep-dcbe75fb9u1s73fndvhg LIVE.

## Part 44 — final debrief progression safety
- The debrief progression API now fails closed if chronology completion is omitted.
- Added regression coverage preventing accidental chronology-gate bypass.
- Runtime progression and save data remain unchanged.
- Production gate: 1,241/1,241 tests passed; TypeScript and Vite production builds passed. Render deployment dep-dcbedi7n46os73eukj10 LIVE for commit 19521c052bb6acf6730ccec2a75c3b945230136b.
- Manual browser acceptance remains outstanding.


## Part 45 — chronology evidence context
- Added a timeline context panel for the four recovered crew anomaly reports timestamped before the dossier's 07:30 incident recording.
- Preserved independent timestamps and attribution; explicitly avoided claims of causal or event-level proof.
- Added eight regression tests for timestamp handling, chronology scope and uncertainty.
- Production verification pending.


## Part 46 — discovery-gated chronology
- Timeline anomaly context now displays only crew records the player has actually recovered.
- Added accurate recovered-record count and singular wording; no panel appears before any qualifying recording is recovered.
- Preserved temporal-only interpretation and original attribution; no save schema or story facts changed.
- Production: 1,244/1,244 tests passed; TypeScript and Vite builds passed; Render LIVE at `dep-dcbegg9ikr3c738bett0`.


## Part 47 — evidence-gated chronology visibility
- Sealed the Mission Chronology event details until the player recovers the maintenance case and all four crew transmissions.
- Added a clear locked-archive message before recovery; the original 11 entries appear unchanged after completion.
- Added regression tests for locked visibility, full reveal and timeline immutability.
- Code commit `d65521b8411a6961669966d713ffaf802a5fc486`: 1,247/1,247 tests passed; TypeScript and Vite builds passed (2.01s). Three.js chunk-size warning remains non-fatal.
- Manual browser acceptance remains outstanding.


## Part 48 — Investigation archive
- Added discovery-gated, same-compartment context between personal crew memories and physical forensic records.
- The context appears only after both records have been recovered, preserves independent source histories, and explicitly avoids implying shared time, authorship, action or cause.
- Added eight automated tests; final production gate passed 1,255/1,255 tests, TypeScript and Vite builds. Render LIVE at `dep-dcbeoqae8djc739jbcjg`.


## Part 50 — 2026-12-07
- Added accessible, guarded navigation from recovered forensic records to matching recovered crew memories.
- Preserved independent discovery requirements and existing save/progression behavior.
- Verified 1,265 tests, TypeScript and Vite production build; Render deployment is LIVE.


## Part 51 — 2026-12-07
- Added a three-scene chronological archival prologue for mission planning, crew announcement, launch and Jupiter orbit, preceding the existing 2016 recovery opening on fresh sessions.
- Preserved fanon source attribution, adaptation-dialogue labeling, chronology uncertainty and existing save compatibility.
- Verified 1,269 tests, TypeScript and Vite production build; Render deployment `dep-dcbfvjoae00c73fbro00` is LIVE.


## Part 52 — 2026-12-07
- Split the combined incident-review reconstruction into three ordered archival cinematics: First Contact, Ambush and Survival.
- Preserved dossier attribution, unknown incident times, disputed crew statuses and the selected single ending; no undocumented incident actions were invented.
- Added legacy cutscene-history migration so saves that completed the old combined reconstruction do not replay the expanded beats.
- Production verification: 1,272/1,272 tests passed; TypeScript and Vite production builds passed; Render deployment `dep-dcbgmirbc2fs73ab1nng` LIVE.
- Manual browser/device acceptance remains outstanding; the playable incident campaign is not yet complete.


## Part 53 — 2026-12-07
- Added a physical incident reconstruction terminal to the forward observation gallery.
- Added an `incident-archive` campaign stage after the lower-deck escape-pod checklist; the stage directs the player to activate the terminal before the final investigation phase.
- Terminal activation requires all five primary evidence records and opens the existing 11-entry source-qualified chronology. Menu access remains a reference shortcut and cannot bypass mission progression.
- Added strict station-state restore/activation logic and independent persistence; no save-envelope schema change.
- Final production gate: 1,278/1,278 tests passed, TypeScript passed, Vite production build passed in 1.70s; Render deployment LIVE.
- Manual gameplay acceptance remains outstanding. This is not yet a playable reenactment of the 2011 incident.


## Part 54 — 2026-12-07
- Added three mandatory physical incident-reconstruction stations to the Forward Observation Gallery, Signal Lab and lower-deck Armory.
- Added ordered First Contact, Ambush and Survival mission states with wayfinding, explicit station interaction and matching source-qualified cinematic playback.
- Removed these scenes from automatic cutscene playback; player must travel to and activate each station. Skipping a scene deliberately counts as completion, preserving the existing skip behavior.
- Added strict ordered progress persistence without changing the save envelope/schema; legacy scene history remains compatible.
- Production gate: 1,286/1,286 tests passed; TypeScript passed; Vite production build passed in 1.63s (94 modules transformed); Render LIVE.
- Manual gameplay/device acceptance remains outstanding. These are present-day archive reconstruction objectives, not invented playable actions from the 2011 event.


## 2026-12-07 — Part 55
- Added a first-person pre-launch/departure segment between the 2011 prologue cinematics and the 2016 recovery frame.
- Added ordered physical dossier checkpoints for planning (2009-02-04), crew announcement (2010-11-29), and launch/Jupiter orbit (2011-03-23 / 2011-03-26).
- Each checkpoint opens a readable source-qualified panel and requires explicit preservation.
- Recovery-opening cinematic is gated until all three checkpoints are preserved; legacy recovery saves migrate safely.
- Added separate validated progress persistence without changing the existing save envelope.
- Production gate: 1,294/1,294 tests passed; TypeScript passed; Vite build passed in 1.75s (95 modules transformed); Render LIVE.
- Manual gameplay/device acceptance remains outstanding. Adaptation boundaries are documented in `LORE_BIBLE.md`.


## Part 56 — production-verified
- Three ordered First Contact fieldwork consoles now precede the archive cinematic, preserving the source's unknown time and incomplete sequence.
- Final gate: 1,300 tests passed; TypeScript and Vite builds passed; Render LIVE.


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


## Part 65 — Mission progression integrity

- Fixed a legacy-save bypass that could erase the mandatory crew-transmission objective when `recordingsRequired` was absent or malformed.
- Enforced four as the campaign minimum and safe default for required transmissions.
- Added regression coverage for missing/malformed and undersized values and the exact lower-deck checklist transition.
- Verified 1,329 tests passed, TypeScript passed, and Vite production build passed (96 modules; 1.53s). Render deployment `dep-dcbmnajtqb8s73fjcg20` LIVE.


## Part 66 — Objective and waypoint synchronization

- Physical crew-recorder recovery now immediately refreshes mission objective and story navigation guidance from the updated evidence state.
- Added integration coverage for ordering the evidence update before objective/destination refresh.
- Verified 1,330 tests passed, TypeScript passed, and Vite production build passed (96 modules; 3.56s). Render deployment `dep-dcc1ct95efls73a4otfg` LIVE.


## Part 67 — Campaign transition guidance synchronization

- Mission objective and navigation guidance now refresh together after diagnostics, maintenance evidence, engineering repair/circuit and incident archive progression.
- Added integration coverage for immediate guidance refresh at each audited transition.
- Verified 1,331 tests passed, TypeScript passed, and Vite production build passed (96 modules; 1.63s). Render deployment `dep-dcc1et3tqb8s73822oq0` LIVE.


## Part 68 — Final investigation guidance synchronization

- Final chronology, debrief, observation-array, archive-unlock and fragment-recovery interactions now refresh objective/destination guidance immediately.
- Added regression tests for final-review navigation transitions and preserved final cinematic progression.
- Verified 1,334 tests passed, TypeScript passed, and Vite production build passed (96 modules). Render deployment `dep-dcc1miu7bikc738uier0` LIVE.


## Part 69 — Current save checkpoint integrity

- Version-18 save validation now requires complete finite player checkpoint data and matching checkpoint/elevator deck values.
- Preserved legacy save migration compatibility and added malformed-save regression coverage.
- Verified 1,336 tests passed, TypeScript passed, Vite build passed, and Render deployment `dep-dcc1o0lg1s2s73ej7afg` is LIVE.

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


## 2026-12-08 — Part 85
- Fixed static-box instancing compatibility by separating batches with different shadow, camera-layer or frustum-culling state.
- Added regression coverage for mismatched render state; full production build passed 1,381 tests and deployed LIVE.


## 2026-12-08 — Part 86
- Preserved custom per-mesh shadow materials and render callbacks from static-instancing conversion.
- Added regression coverage; full production build passed 1,384 tests and deployed LIVE.

## Part 87 — 2026-12-08
- Static instancing now leaves meshes with custom `onBeforeShadow` or `onAfterShadow` callbacks untouched, preserving per-object shadow behavior.
- Added two regression tests and a GitHub Actions build workflow.
- GitHub Actions production gate passed: 1,386 tests, TypeScript and Vite build. Render deployment remains blocked by exhausted pipeline minutes; Part 87 is not yet confirmed live.
