# Master Roadmap

Stages follow the user's approved 14-stage specification. Completion requires implementation and test evidence.

1. **Repository foundation:** structure, tooling, docs, build, deployment wiring.
2. **Core 3D engine:** renderer, camera, scene, lighting, environment, collision foundation, asset lifecycle.
3. **Player controls:** polished desktop, touch, controller, interaction, accessibility and rebinding.
4. **Spacecraft construction:** source-informed deck plan, rooms, doors, props, environmental systems.
5. **Character systems:** lore-verified records, models, animation, dialogue and crew simulation.
6. **Enemy systems:** lore-verified Key taxonomy, perception, navigation, search and encounter tuning.
7. **Survival gameplay:** justified equipment, ammunition, medical resources, health/stamina/battery resources and inventory.
8. **Engineering gameplay:** interactive power, life support, communications and machinery tasks.
9. **Narrative and lore (in progress):** source audit, five detailed chapter records, 12 active triggered cinematic sequences, four encounter-gated early-campaign crew scenes, source-qualified chronology, 11-entry interactive incident review, evidence review, selected single ending and post-game archive are integrated. Part 55 adds a first-person pre-launch/departure segment with ordered physical 2009 planning, 2010 crew-announcement and 2011 launch/orbit dossier checkpoints between the prologue cinematics and the 2016 recovery frame. The playable First Contact/Ambush/Survival crew-era sequence, remaining story events and full-campaign acceptance testing remain open.
10. **Audio and visual polish:** original/licensed audio, lighting, VHS effects, accessibility.
11. **Save and investigation:** versioned persistence, evidence archive, post-game investigation.
12. **Testing and optimization:** automated tests, complete playthroughs, desktop/mobile profiling and fixes.
13. **Production deployment:** verified build, Render deployment and live smoke test.
14. **Final handoff:** docs, known-issues report, commit/deploy verification and player instructions.

## Stage gate policy
A stage remains in progress until acceptance criteria are tested. Record exact commands, results, commit SHA and deployment state in TEST_RESULTS.md and DEVELOPMENT_LOG.md.

## Stage 5 — Crew records and transmissions (in progress)
- [x] Six-person source-attributed crew dossier.
- [x] Typed, persistent crew transmission catalog foundation (four original adaptation transcripts).
- [x] Six original text-only adaptation dialogue beats for all roster members, gated by campaign progression and saved as seen in schema v9.
- [x] Add a per-character radio log in the crew dossier showing dialogue as RECOVERED or LOCKED.
- [x] Add a source-qualified mission chronology panel spanning planning, crew announcement, launch, Jupiter orbit, First Contact, Ambush, Survival, final image, rescue attempt and recorder recovery; incident beat times remain explicitly unknown.
- [ ] Verify recorder discovery, transcript UI and timeline panel in browser.
- [x] Implement full crew behavior, relationship-driven scenes, animation and dialogue performance. (Implementation complete; browser/device validation and final recorded performances remain open.)
- [x] Cross-check the event chronology against the selected fan dossier and document unresolved contradictions in the lore bible.




## Part 30 — Chapter 5 completion gate
- [x] Keep Chapter 5 in an explicit final-investigation state after all four transmissions are recovered.
- [x] Require all five primary evidence files, all 11 chronology entries, the sealed four-step debrief, restored observation-array power and all four post-game fragments before the campaign can report complete.
- [x] Keep dynamic evidence/chronology/debrief/gallery/archive guidance active during final review.
- [x] Add mission progression, chapter mapping, guidance and runtime-wiring regression coverage.
- [x] Production gate: 1,143/1,143 tests, TypeScript and Vite PASS; Render deployment dep-dcbcsv15gl4c73c1jgvg LIVE for 29a47d75220a71a8e428f78ec2bcffa829c495c6.
- [ ] Complete manual browser playthrough and verify cinematic transitions, save/reload, controller and touch progression.

## Part 31 — Final archive ending and campaign narrative acceptance
- [x] Add a dedicated final-ending cinematic after all four post-game archive fragments are preserved.
- [x] Keep the final cinematic behind the complete archive gate and route it through ordered pending-scene playback.
- [x] Preserve the selected single ending, disputed crew statuses and unresolved return-pulse origin.
- [x] Verify five campaign chapters, 11 chronology entries and seven cinematic beats in automated acceptance tests.
- [x] Production gate: 1,148/1,148 tests, TypeScript and Vite PASS; Render deployment dep-dcbd0kk9v7es738sgd80 LIVE for 2f1dfc14f0fba93c98039c9c4f96144fef040365.
- [ ] Complete manual full-campaign and ending playthrough, including save/reload and device acceptance.

## Stage 10 — Audio and visual polish (in progress)
- [x] Procedural low-frequency spacecraft ambience and filtered ventilation noise.
- [x] Short radio-static bursts, pressure-door motor tones and interface confirmation sounds.
- [x] Persistent ambient-audio accessibility toggle.
- [ ] Original/licensed voice performances and full environmental audio layers.
- [ ] Device playback, volume balance, spatialization, subtitles/transcripts and accessibility acceptance.
- [ ] Lighting/VHS polish and target-device performance profile.

 
## Stage 7 — Survival gameplay (in progress)
- [x] Add one persistent emergency flashlight battery-cell pickup in storage; restores 50 charge points once, with bounded charge and safe legacy-save handling (828/828 tests, TypeScript and Vite build verified on Render).
- [x] Bounded, versioned health/stamina/flashlight-battery/medical-kit state.
- [x] Sprint stamina drain and recovery; flashlight battery depletion.
- [x] Medical-kit pickup in the medical bay and one-use healing action in inventory.
- [x] Integrate a localized unrepaired coolant-leak hazard with rate-limited damage and fatal exposure handling.
- [x] Integrate Keys prototype damage into player health and death/restart handling.
- [x] Implement additional environmental hazards, including vent-air depletion and repairable pressure decompression. (Manual health/medkit/death/restart acceptance remains open.)
- [ ] Add further supplies, capacity rules and ammunition where supported by source continuity.

## Stage 8 — Engineering gameplay (in progress)
- [x] Communications terminal read gate.
- [x] Three ordered circuit steps: auxiliary bus, life support and communications relay.
- [x] Circuit dependency/interlock validation and objective updates.
- [x] Interactive auxiliary-fuse replacement and coolant-bypass restoration tasks.
- [x] Coolant bypass is interlocked behind restored auxiliary distribution.
- [x] Versioned local save schema v6 with migration of older engineering progress.
- [x] Add machinery-specific repair steps, circuit calibration, and prerequisite-aware engineering fault telemetry.
- [x] Add persistent cabin backup-air reserve that drains while life support is offline and replenishes after regulator restoration.
- [x] Add low/critical/depleted oxygen warnings, hysteresis, and rate-limited respiratory damage after reserve depletion.
- [x] Show cabin-air reserve in the HUD, inventory and engineering diagnostics; pause simulation while modal panels are open.
- [x] Persist atmosphere reserve and damage timing in save schema v15; legacy saves default to a full reserve.
- [x] Render verification: **1,044/1,044 tests passed**, TypeScript and Vite production build PASS; deployment `dep-dcadip29lscs73agk52g` LIVE.
- [ ] Verify complete engineering puzzle, atmosphere pacing and save migration in browser/controller/touch playthrough.

## Stage 6 — Enemy systems (in progress)
- [x] Dormant activation gated behind communications relay restoration.
- [x] Flashlight-sensitive perception envelope and alert buildup.
- [x] Pursuit, last-known-position tracking and timed search state.
- [x] Contact damage integrated with player health and recovery/death handling.
- [x] Geometry raycast occlusion: opaque spacecraft meshes and closed pressure-door panels break enemy sight; enemy's own meshes and invisible interaction proxies are excluded.
- [x] Search duration scales to the distance of a reachable waypoint.
- [x] Door-aware route waypoints align the hostile with a room's pressure door, cross only open doors, and exit its current room before pursuing into another room.
- [x] Added automated coverage for corridor/room perception, open/closed door routing, multi-room transitions and same-room pursuit.
- [x] Crouching reduces visual detection range; sprinting creates a short-range sound cue, suppressed while crouched.
- [x] Sightline raycasts are throttled to 10 Hz to reduce per-frame geometry-query cost.
- [x] Added procedural hostile leg/arm gait and eye-glow changes for dormant, searching and pursuit states.
- [x] Implement a 0.35-second telegraphed contact-attack windup, cancel it when the player escapes range, and trigger an impact pose with damage.
- [x] Persist sanitized hostile state in save schema v8 with defensive migration from older saves.
- [x] Add alternating slash and heavy-lunge attack patterns with distinct telegraph duration, damage and cooldown; persist the attack pattern index.
- [ ] Validate the two attack patterns visually in a browser.
- [ ] Verify sightline behavior around bulkheads and room doors in a live browser session.
- [x] Add crew-quarters and storage locker hiding spots that break hostile sight/hearing and restore the player's prior position on exit.
- [x] Add simple corner-waypoint avoidance for small active prop colliders; add regression coverage for blocked/clear paths.
- [x] Add an expanding eight-point search sweep around the last known position, with a gradually increasing radius and persisted/sanitized elapsed search time.
- [x] Add a local visibility-graph path planner that routes around multiple rectangular obstacles in sequence; refresh route waypoints at 5 Hz to limit per-frame pathfinding cost (83/83 tests and production build verified on Render).
- [x] Add basic hostile vent routing: approach the nearest real hatch, then follow the connected duct to the last heard position (96/96 tests and production build verified).\n- [x] Improve dynamic search behavior: arrival-based waypoint dwell, hull-bounded perimeter, obstacle-safe investigation targets, sound-source hysteresis and compartment-aware sweep (155/155 tests; manual validation pending).\n- [ ] Validate hostile/player vent encounters in-browser.
- [ ] Verify a selected source continuity before finalizing Keys visual design, abilities or canonical rules.


## Maintenance vent milestone
- [x] Create a connected service-duct route with two explicit access hatches and bounded player traversal.
- [x] Add endpoint-only exit behavior, reverse crawling, look controls and concealment while inside.
- [x] Basic hostile vent routing is implemented: approach the nearest real hatch, then follow the connected duct to the last heard position.
- [ ] Validate hostile/player vent encounters in-browser and improve dynamic search behavior.
- [ ] Validate hatch visibility, collision clearance and full traversal in a browser.
- [x] Add a connected player maintenance-duct route with two endpoint hatches, bounded traversal and endpoint-only exits (92/92 tests; Render production build verified).


## Hostile animation milestone
- [x] Add a separate low-profile crawl pose with alternating limb movement while the hostile is inside the service duct.
- [x] Restore upright posture and attack telegraphs outside the duct; keep concealed-player search target anchored to the last known vent position.
- [x] Implement the anatomically detailed procedural articulated creature rig and attack/vent/search animation states. (Final art and browser validation remain open.)


- [x] Implement and production-verify the first hostile duct crawl pose: 101/101 tests, TypeScript and Vite build pass; manual browser animation review remains open.


## Creature visual and animation upgrade
- [x] Replace the simple blob-like enemy silhouette with a multi-part articulated procedural creature rig.
- [x] Add separate shoulder, elbow, knee, claw and talon geometry; add search head-scanning and attack body telegraphs.
- [ ] Validate creature scale, limb clipping, crawl clearance and animation readability in a real browser; refine materials, skin detail and personality after visual review.


## Hostile search/navigation refinement — five implementation stages (2026-12-03)
1. **Arrival-based search sweep:** the hostile's eight-point search phase now advances only after it reaches the current navigation waypoint, preventing the sweep clock from skipping locations while it is still travelling. The overall search-duration budget remains distance-scaled.
2. **Hull-bounded search:** both the initial last-known-position inspection and perimeter points are clamped inside the playable spacecraft bounds.
3. **Obstacle-safe investigation target:** if a generated search waypoint falls inside a rectangular obstacle, the path planner projects the goal to a reachable padded corner before constructing the visibility route.
4. **Sound-source hysteresis:** during search, the current investigation source is preferred while it remains audible and retains at least 72% of the strongest competing sound's score; a substantially stronger new sound can still retarget the hostile.
5. **Compartment-aware sweep:** pressure-door topology constrains search points to the hostile's current room or the transit spine, so a perimeter leg does not jump across a bulkhead into a neighboring compartment.

Regression coverage added for waypoint dwell, hull limits, obstacle-contained targets, sound-source stability and compartment bounds. Render deployment for source commit `34e23dd36013fe6a9b562c69968ab1af69ad8456` is LIVE; build logs confirm 155 tests passed, 0 failed, TypeScript compilation passed, and Vite production build completed. Earlier intermediate builds exposed two regression-test expectation/bounds issues; both were corrected before this successful deployment. No manual browser, touch, controller or vent encounter validation has been performed. These are navigation/AI prototype improvements, not proof of final Keys behavior or canon accuracy.


## Survival polish — ten implementation stages (2026-12-03)
- [x] Validate survival simulation delta and normalize saved/runtime survival state.
- [x] Harden damage and medical inventory operations against malformed values.
- [x] Prevent medical kits from reviving fatal states.
- [x] Add bounded stable/injured/critical health bands.
- [x] Validate coolant hazard coordinates, frame timing and cooldown state.
- [x] Route coolant damage through the central survival damage function.
- [x] Make damage vignette decay frame-rate independent.
- [x] Add persisted reduced-flashing accessibility preference.
- [x] Add accessible low-health HUD warnings and change-only live-region updates.
- [x] Verify final automated suite and production deployment: 228/228 tests, TypeScript/Vite build PASS, Render LIVE.
- [ ] Perform manual browser, screen-reader, and accessibility acceptance.


## Input/movement reliability — ten implementation stages (2026-12-03)
- [x] Make axis clamp/deadzone helpers finite-safe.
- [x] Add radial deadzones for both gamepad sticks.
- [x] Sanitize PlayerController input, look deltas, sensitivity and frame timing.
- [x] Replace linear movement blending with exponential response.
- [x] Verify movement consistency at 30/60 Hz and retain collision safety.
- [x] Reset all held input and edge latches on blur/hidden page.
- [x] Reset touch joystick/look state when page becomes hidden.
- [x] Clean up joystick and look pointer cancellation/lost capture.
- [x] Make sprint/crouch pointer capture robust.
- [x] Verify final automated suite and production deployment: 235/235 tests, TypeScript/Vite PASS, Render LIVE.
- [ ] Manually validate physical gamepad and touchscreen controls.


## Player collision fidelity — ten-stage batch (2026-12-03)
- [x] Replace square-footprint player collision with closest-point circular clearance against rectangular obstacles.
- [x] Check vertical body overlap so overhead machinery and crouch-height clearances are respected.
- [x] Ignore inactive colliders and safely reject malformed, non-finite or reversed collider bounds.
- [x] Preserve a small numerical tangent tolerance so exact grazing contact does not create a false block.
- [x] Refine swept movement to 0.04 m substeps, improving approach precision near walls.
- [x] Keep the full player radius inside the authored spacecraft hull bounds.
- [x] Verify diagonal corner clearance and genuine corner overlap separately.
- [x] Verify axis-separated wall sliding and allow the player to pass once clear of a wall endpoint.
- [x] Verify crouch passage under low machinery while standing remains blocked.
- [x] Verify diagonal speed normalization, frame-spike limiting, wall approach and collision stability; Render: 249/249 tests, TypeScript and Vite build PASS.
- [ ] Manually review doorway traversal, tight corners and crouch clearance in desktop and iPad browsers.


## Input reliability — ten-stage batch (2026-12-03/04)
- [x] Ignore gameplay keyboard input while the user is typing in editable fields or composing IME text.
- [x] Suppress browser defaults only for keys currently assigned to gameplay actions.
- [x] Sanitize non-finite touch joystick axes and keep them within normalized bounds.
- [x] Normalize touch sprint/crouch action state and ensure reset releases held touch actions.
- [x] Reject non-finite pointer-look deltas and cap accumulated deltas before consumption.
- [x] Guard gamepad polling against missing APIs and browser polling exceptions.
- [x] Treat malformed gamepad axes and button values as neutral input.
- [x] Support analog gamepad button thresholds while preserving one-shot action edges.
- [x] Recover when a selected gamepad slot disappears or reports disconnected, falling back to another connected pad.
- [x] Clear stale held/edge input on rebinding and restoring defaults; add dedicated regression suite. Render: 261/261 tests, TypeScript and Vite build PASS.
- [ ] Manually validate keyboard capture, IME/editable fields, Xbox controller reconnects and iPad touch behavior in real browsers.


## Interaction line-of-sight — ten-stage batch (2026-12-04)
- [x] Add a pure, testable interaction visibility policy based on target and blocker distances.
- [x] Keep clear, unobstructed targets interactable.
- [x] Block interactions when an opaque world mesh is closer than the target.
- [x] Allow blockers behind the target without hiding it.
- [x] Evaluate the nearest of multiple world blockers.
- [x] Exclude the target mesh itself from its own occlusion check.
- [x] Add a small configurable tolerance for coincident target/blocker surface distances.
- [x] Verify blockers just inside and outside the tolerance boundary.
- [x] Ignore invalid blocker-distance samples safely.
- [x] Fail closed for invalid target distances or tolerance values; integrate into the live reticle interaction ray. Render: 271/271 tests, TypeScript and Vite build PASS.
- [ ] Manually verify door, terminal, evidence, recorder, vent and locker interactions from desktop and touch viewpoints.


## Interaction hitbox hardening — ten-point implementation batch (2026-12-04)
- [x] Reject non-finite authored hitbox positions.
- [x] Reject non-finite dimensions.
- [x] Reject zero-sized dimensions.
- [x] Reject negative dimensions instead of silently creating flipped volumes.
- [x] Mark hitbox meshes with a stable name and `userData.interactionHitbox` tag.
- [x] Make invisibility explicit with zero opacity and `colorWrite=false`.
- [x] Prevent invisible hitboxes from writing depth while retaining double-sided geometry.
- [x] Preserve raycast availability and disable frustum culling for gameplay targets.
- [x] Precompute geometry bounds for predictable raycast/tooling behavior.
- [x] Add deterministic cleanup that detaches and disposes geometry/material resources. Automated verification: 281/281 tests pass; TypeScript and Vite build pass. Manual desktop/iPad checks remain outstanding.


## Pressure-door transition integrity — ten-point batch (2026-12-04)
- [x] Centralize pressure-door state transitions in `DoorInteraction.ts` rather than duplicating toggle logic in the renderer.
- [x] Treat non-finite current rotations as invalid and fail closed.
- [x] Validate authored open angles before mutating the door transform.
- [x] Require an open angle large enough to cross the interaction system's open/closed threshold.
- [x] Detect closed-to-open transitions from the current rotation.
- [x] Preserve signed open angles so port/starboard doors open in their authored directions.
- [x] Block closing when the player occupies the threshold.
- [x] Block closing when the hostile occupies the threshold.
- [x] Keep the door collider active only while sealed and inactive while open.
- [x] Preserve the original transform and collider state when a close is blocked or the actuator state is invalid. Verification: 292/292 tests pass; TypeScript and Vite production build pass. Manual in-browser door/hostile traversal checks remain outstanding.

## Character voice and gameplay audio — ten-stage batch (2026-12-04)
- [x] Define six distinct original character voice profiles without copying real-person voices.
- [x] Parse speaker-attributed voice log lines.
- [x] Exclude bracketed recorder/room cues from spoken text.
- [x] Queue speech segments in transcript order and switch profile by speaker.
- [x] Connect all four current recovered recordings to their crew speakers.
- [x] Add recording replay and stop controls while retaining readable transcripts.
- [x] Speak unlocked personnel-archive radio dialogue and newly triggered crew lines.
- [x] Stop/cancel speech on explicit stop, relevant panel close and audio disable; preserve text fallback.
- [x] Add contextual player footsteps, vent crawl, pickup, repair, injury and hostile vocal effects.
- [x] Add fault-state coolant hiss and shut it down after repair/audio disable. Render: 300/300 tests, TypeScript and Vite production build PASS.
- [ ] Manually validate voice playback and mix on desktop Chrome/Safari, iPad/iPhone Safari, headphones and supported gamepads.
- [ ] Replace prototype system voices with original recorded/produced character performances.
- [ ] Complete Foley, hostile footfalls/attack layers, room-specific ambience, radio filtering and spatial audio.


## Hostile movement and attack audio — ten-stage follow-up (2026-12-04)
- [x] Create a stateful hostile cue scheduler separate from the renderer.
- [x] Trigger footfalls from actual collision-resolved movement and apply cadence control.
- [x] Give vent crawling a distinct scrape/crawl sound and independent cadence.
- [x] Trigger a one-shot anticipatory cue for slash windup.
- [x] Trigger a distinct heavier anticipatory cue for lunge windup.
- [x] Trigger separate slash and lunge impact cues when windup completes.
- [x] Add cadence-limited search vocal calls and pursuit breathing/growl.
- [x] Attenuate hostile cues by player distance.
- [x] Muffle cues behind opaque blockers with lower gain and low-pass filtering (provisional sight-ray proxy).
- [x] Add nine cue scheduler regression tests. Render: 309/309 tests; TypeScript and Vite production build PASS.
- [ ] Replace synthesized hostile cues with original recorded/produced creature Foley.
- [x] Implement compartment-aware acoustic transmission, occlusion, distance attenuation, and camera-relative hostile stereo positioning. (Listening/device validation remains open.)
- [ ] Manually validate mix and playback on desktop browsers, iPad/iPhone Safari and headphones.


## Room-specific ambience — ten-stage batch (2026-12-04)
- [x] Define a distinct transit-spine ambience profile.
- [x] Define crew-quarters and navigation profiles.
- [x] Define medical-bay and engineering profiles.
- [x] Define storage and signal-lab profiles.
- [x] Define command-deck and maintenance-vent profiles.
- [x] Select the active ambience from the player's current deck compartment.
- [x] Override room selection while the player is inside the maintenance vent.
- [x] Smoothly crossfade tonal and filtered-noise layers when the room changes.
- [x] Intensify the engineering soundscape during the coolant emergency and modestly raise tension during pursuit.
- [x] Add eleven regression tests for room mapping, distinct profiles, invalid coordinates and bounded danger response. Final Render verification pending.
- [ ] Manually tune ambience levels and verify transitions on desktop, mobile Safari and headphones.


## Dialogue intelligibility and audio mix
- [x] Add a deterministic dialogue-aware audio mix policy.
- [x] Duck both room ambience layers during character voice playback.
- [x] Preserve a quiet ambience bed rather than muting the room entirely.
- [x] Restore the active room mix after the final spoken line.
- [x] Restore the room mix when speech is stopped or cancelled.
- [x] Keep danger ambience within safe mix headroom.
- [x] Clamp invalid and out-of-range room gain inputs.
- [x] Clamp voice channel gain values.
- [x] Add regression coverage for ducking, restoration and invalid values.
- [x] Correct voice transcript whitespace normalization.
- [ ] Manually verify dialogue intelligibility against every room ambience on desktop and mobile.


## Mission progression and incident investigation
- [x] Formalize diagnostics as the first required stage.
- [x] Make recovery of the sealed maintenance case an explicit investigation beat.
- [x] Gate fuse replacement before auxiliary distribution.
- [x] Gate coolant bypass behind auxiliary distribution.
- [x] Gate life-support regulator behind coolant restoration.
- [x] Gate outbound communications relay behind life-support stabilization.
- [x] Make crew transmission recovery the final investigation objective.
- [x] Derive HUD objectives from persistent mission facts.
- [x] Update objective progress when new transmissions are recovered.
- [x] Add regression tests for progression order, gates, completion and bounded progress.
- [x] Implement the four-stage end-of-incident debrief, branching evidence interpretation, investigation board, and post-game investigation mode.


## Post-incident investigation board
- [x] Catalog the maintenance case and four crew transmissions as evidence files.
- [x] Keep unavailable evidence sealed until recovered in play.
- [x] Add competing instrumentation-failure, compartment-breach and anomalous-signal hypotheses.
- [x] Calculate recovered supporting, counter and missing evidence per hypothesis.
- [x] Avoid declaring any interpretation the definitive canon answer.
- [x] Build a dynamic evidence board with locked and recovered file states.
- [x] Link recovered audio evidence to its full transcript and voice playback.
- [x] Persist the investigator's selected hypothesis locally.
- [x] Unlock the full incident chronology link after all five files are recovered.
- [x] Make the board accessible from the main menu and in-session inventory.
- [x] Add the final recovery-archive epilogue and evidence-gated post-game exploration state.


## Post-incident debrief and closure
- [x] Gate the final debrief behind complete recovery of the maintenance case and four transmissions.
- [x] Add evidence-preservation review.
- [x] Add a cautious reconstruction of the anomaly chronology.
- [x] Generate a theory-specific investigator assessment.
- [x] Include explicit counter-indicators for every theory.
- [x] Add a closing statement that preserves unresolved status.
- [x] Require all four review sections before sealing the report.
- [x] Persist debrief progress independently from the gameplay save.
- [x] Add responsive in-game debrief interface and progress indicator.
- [x] Add ten automated debrief state and report tests.
- [x] Build the distinct post-game observation gallery with interactive power restoration and four narrative fragments.


## Post-incident exploration
- [x] Build a physically connected forward observation gallery beyond the command deck.
- [x] Add a sealed pressure bulkhead that requires a fully completed debrief.
- [x] Add a visible observation window and exterior starfield detail.
- [x] Add three distinct optional discoveries: observation journal, flight-recorder buffer and unsent crew memorial.
- [x] Add a postgame state machine with validated fragment IDs and unlock gating.
- [x] Persist postgame unlock and recovered fragment state separately from the main save.
- [x] Add an in-world fragment-reading and preservation interface.
- [x] Add archive progress and completion feedback.
- [x] Add ten automated state and recovery tests.
- [ ] Manually verify bulkhead collision, gallery traversal, all three interactions and reload persistence on desktop/touch devices.


## Observation array and hidden signal trace
- [x] Add a three-stage isolate / route / stabilize power restoration sequence.
- [x] Reject out-of-order operations and safely reset partial progress after an incorrect step.
- [x] Add an in-world observation-array console with a dedicated control panel.
- [x] Animate the physical switch levers to reflect completed stages.
- [x] Change gallery emergency lighting when the array is stabilized.
- [x] Persist array restoration independently and validate restored state.
- [x] Gate a fourth optional return-pulse fragment behind restored array power.
- [x] Expand optional archive progress and completion to four discoveries.
- [x] Add automated tests for sequence, reset, persistence normalization and completion.
- [ ] Manually test console interaction, switch visuals, lighting transition and signal-cache unlock in a full postgame playthrough.


## Postgame persistence and archive integrity
- [x] Restore saved observation-array power from its dedicated storage key at startup.
- [x] Synchronize physical switch levers with restored progress immediately on initialization.
- [x] Replace the postgame preserve-button hard-coded allowlist with catalog-backed identifier validation.
- [x] Allow all four known archive discoveries to use the same preserve path.
- [x] Enforce debrief gating in a shared fragment-availability rule.
- [x] Enforce the additional array-power gate for the return-pulse fragment in domain logic, not only the UI.
- [x] Keep archive progress display tied to the catalog's actual fragment count.
- [x] Reset debrief, archive and array progress for a new recovery while preserving them for Continue Recording.
- [x] Add regression tests for identifier validation, power gating and recovery bypass prevention.
- [ ] Manually verify reload persistence, new-session reset and the full four-fragment gallery route.


## Environmental exploration survey
- [x] Define a catalog for all nine currently playable ship zones.
- [x] Author distinct environmental observations that avoid unsupported canon claims.
- [x] Record discoveries when the player physically enters a zone.
- [x] Persist survey discoveries independently from the primary save.
- [x] Display live survey completion in the HUD.
- [x] Add a responsive survey archive to the inventory flow.
- [x] Show locked/unvisited entries without leaking their observation text.
- [x] Reset survey data for New Recovery while retaining it for Continue Recording.
- [x] Add automated tests for catalog integrity, idempotence, progress and malformed saves.
- [x] Render production build: 404/404 automated tests pass; TypeScript and Vite build pass; deployment LIVE.
- [ ] Manually traverse all zones and verify save/reload and fresh-session behavior.


## In-world crew memory stations
- [x] Author six optional character-specific memory records.
- [x] Place a physical interaction station in six different ship compartments.
- [x] Gate each record behind physical interaction with its station.
- [x] Add safe, independent persistence and New Recovery reset behavior.
- [x] Add progress tracking and catalog-backed record validation.
- [x] Add a dedicated diegetic record panel and speaker-specific voice playback controls.
- [x] Add audio stop/close lifecycle handling.
- [x] Add 15 automated tests for catalog, recovery, persistence, progress and voice routing.
- [x] Render production gate: 419/419 automated tests pass, TypeScript and Vite production build pass, deployment LIVE.
- [ ] Verify all six stations, voice playback and save/reload manually in desktop and touch browsers.


## Crew presence echoes
- [x] Add six crew-specific proximity encounter definitions and original spoken lines.
- [x] Create six translucent, non-colliding silhouettes in six compartments.
- [x] Add bounded proximity detection and one-time encounter logic.
- [x] Trigger matching character voice playback and radio static cue.
- [x] Add separate sanitized persistence and New Recovery reset behavior.
- [x] Add apparition fade, subtle drift and flicker; keep them separate from hostile AI/collision.
- [x] Add archive progress UI and 15 regression tests.
- [x] Render production gate: 434/434 tests pass, TypeScript and Vite build pass, deployment LIVE.
- [ ] Manually verify sightlines, trigger placement, apparition readability, voice timing and touch/desktop behavior.


## 2026-12-04 — Crew behavior milestone
- [x] Add a deterministic crew apparition behavior model with bounded time and coordinate inputs.
- [x] Add player-facing head/body orientation and short bounded approach motion.
- [x] Add six character-specific gestures and settle/release phases.
- [x] Replace static silhouettes with articulated torso, head, arm and leg pivots.
- [x] Integrate reveal, breathing/bob and fade timing into the live frame loop.
- [x] Add 18 automated behavior regression tests.
- [ ] Validate all six poses, facing direction, approach clearance and timing in a real browser.
- [ ] Replace procedural silhouettes with final character art/animation assets after lore and visual reference review.
- [ ] Synchronize gestures with final recorded voice performances and spatial audio.

- [x] Preserve the working roster distinction: Nicholas is represented remotely by radio rather than a physical shipboard apparition.


## 2026-12-04 — Crew routine milestone
- [x] Give onboard crew echoes a multi-phase routine instead of a single static pose.
- [x] Add short bounded paths toward the interior of each assigned room.
- [x] Add eased walk-in and settle transitions.
- [x] Assign five distinct workstation tasks to the five onboard crew.
- [x] Animate torso, head, upper arms, forearms and legs independently.
- [x] Make the crew turn attention toward the player after their task.
- [x] Add timed procedural footsteps with bounded cadence and no burst catch-up.
- [x] Add automated tests for routines, task assignment, invalid timing and footstep cadence.
- [ ] Manually validate route clearance, object contact, animation silhouettes and spatial audio in browser.
- [ ] Replace prototype silhouettes and procedural sounds with final character art, recorded performances and spatialized Foley.


## 2026-12-04 — Crew reaction milestone
- [x] Add player-proximity attention and head tracking response.
- [x] Add crouch-aware attention intensity.
- [x] Add flashlight avoidance/look-away behavior.
- [x] Add sprint-nearby startle response.
- [x] Add hostile proximity fear and defensive pose.
- [x] Add injury-sensitive fear and defensive movement.
- [x] Author distinct warning/distress dialogue for each onboard crew member.
- [x] Gate warning voice cues to one-shot playback with a single distress escalation.
- [x] Integrate pose, opacity and voice response into the live animation loop.
- [x] Add automated tests for reactions, malformed inputs, dialogue uniqueness and cue state restoration.
- [ ] Manually test all reactions in browser with hostile AI, flashlight, sprint and injury scenarios.
- [ ] Validate spatial dialogue mixing and replace system voices with final recorded performances.


## 2026-12-04 — Crew emergency behavior
- [x] Threaten echoes only when hostile AI is active (search/pursuit), not while dormant.
- [x] Calculate bounded retreat direction away from an active hostile.
- [x] Smooth retreat acceleration and recovery to avoid positional snapping.
- [x] Turn threatened echoes away from the hostile.
- [x] Synchronize defensive arm/forearm movement, gait and procedural footsteps with retreat.
- [x] Return echoes gradually to their authored position after threat passes.
- [x] Persist warning/distress cue levels across Continue Recording sessions.
- [x] Clear evasion and response state when starting a New Recovery.
- [x] Add hostile proximity, invalid-input, spatial-bound and frame-delta tests.
- [x] Add saved cue continuity and escalation tests.
- [ ] Manually verify hostile search/pursuit behavior, room clearances, and audio mix.


## 2026-12-04 — Crew emergency teamwork
- [x] Add a shared coolant-emergency warning state.
- [x] Escalate crew response during active hostile pursuit.
- [x] Give each onboard role a distinct bracing/attention pose.
- [x] Smooth emergency response onset and recovery to avoid snapping.
- [x] Author separate warning and distress lines for each onboard character.
- [x] Gate voice playback until the corresponding echo is encountered.
- [x] Reuse persistent one-shot cue state to prevent repeated alarm dialogue after reload.
- [x] Reset transient emergency blend state on New Recovery.
- [x] Add tests for severity, role differences, dialogue uniqueness, interpolation, malformed values and neutral state.
- [ ] Manually validate crew alarm responses and dialogue mix in browser.


## 2026-12-04 — Crew-to-crew communications
- [x] Create a catalog-backed crew exchange system.
- [x] Gate each exchange until both participating echoes have been encountered.
- [x] Add commander/engineering check-back.
- [x] Add pilot/science raw-signal exchange.
- [x] Add medical/commander evidence-preservation exchange.
- [x] Add remote CAPCOM/pilot channel exchange.
- [x] Persist completed exchange IDs and sanitize restored state.
- [x] Ensure one discovery can unlock multiple overlapping exchanges without losing either.
- [x] Queue discovery dialogue and all newly unlocked exchanges in a single sequential voice playback call.
- [x] Add regression coverage for unlock order, duplicate delivery, invalid saves and multi-pair unlocks.
- [ ] Manually validate speech queue behavior and save/reload in browser.


## 2026-12-04 — Crew task acknowledgements
- [x] Add a catalog of six player-action response events.
- [x] Add an engineering fuse acknowledgement.
- [x] Add a coolant restoration acknowledgement.
- [x] Add an auxiliary bus acknowledgement.
- [x] Add a life-support acknowledgement.
- [x] Add an outbound relay acknowledgement.
- [x] Add a signal-recording acknowledgement.
- [x] Gate each response on discovery of its speaker's crew echo.
- [x] Preserve task events until the appropriate echo is discovered.
- [x] Persist completed task and delivered-response histories; add regression tests and integrate voice playback.
- [ ] Manually test each response in the browser, including delayed discovery and reload.


## Adaptive crew behavior batch — implementation checklist
- [x] Add deterministic, role-specific adaptive behavior profiles for the five onboard echoes.
- [x] Interrupt workstation tasks during the coolant emergency with character-specific emergency work.
- [x] Change later-discovered crew routines after auxiliary, life-support and relay restoration.
- [x] Keep Nicholas Stewart radio-only; do not add him to onboard behavior profiles.
- [x] Blend adaptive offsets, posture, work intensity, footsteps and role-specific arm motion into the procedural echo rigs.
- [x] Treat hostile pursuit as a separate urgency input rather than fabricating a coolant fault.
- [x] Add regression tests for task transitions, malformed state, deterministic output and bounded values.
- [x] Verify full suite, TypeScript, Vite and Render deployment: 626/626 tests passed; TypeScript and Vite passed; deployment LIVE.
- [ ] Manually verify emergency and post-restoration behavior in browser on desktop and touch devices.


## Persistent crew echo continuity batch
- [x] Track each onboard echo's last adaptive workstation task.
- [x] Establish a non-replaying baseline on first discovery.
- [x] Let active apparitions adapt in place when mission facts change.
- [x] Replay a faded apparition once when it acquires a previously unseen task.
- [x] Persist task/replay history across Continue Recording and clear it on New Recovery.
- [x] Keep Nicholas Stewart radio-only and exclude him from physical replay logic.
- [x] Add malformed-save, deduplication, per-character isolation and one-shot replay tests.
- [x] Verify full test suite, TypeScript, Vite and Render deployment: 646/646 tests passed; TypeScript and Vite passed; deployment LIVE.
- [ ] Manually verify replay timing, audio/static transition, task poses and save/reset behavior in browser.


### Mission-aware paired crew scenes
- [x] Author six two-person scenes for the existing onboard echo pairs.
- [x] Gate each scene on its matching repair/recording event and both participants' discovery.
- [x] Preserve mission-event order and author contextual coolant/auxiliary and life-support/relay variants.
- [x] Release previously pending scenes when the second echo is discovered.
- [x] Join paired lines to the existing per-character speech queue.
- [x] Persist event order and delivered scene IDs across Continue Recording; clear on New Recovery.
- [x] Keep Nicholas Stewart remote/radio-only.
- [x] Add 24 regression tests covering gates, branches, malformed state, one-shot delivery and persistence.
- [x] Verify production: 670/670 tests passed; TypeScript and Vite passed; Render deployment LIVE.
- [ ] Manually verify voice timing, scene triggers, order variants and save/reset in browser and on touch devices.


### Performance guardrails
- [x] Add low/balanced/high profiles selected from available device capability hints.
- [x] Cap render pixel ratio by tier and disable shadow maps/antialiasing on conservative tiers.
- [x] Add a frame-time governor that degrades after sustained slow frames and recovers only after a long stable window.
- [x] Reuse raycast result buffers and precomputed interaction lookup structures.
- [x] Cache enemy door targets and reuse dynamic collision/output buffers.
- [x] Remove repeated obstacle-array filtering in enemy collision checks.
- [x] Add automated tests for profile selection, governor hysteresis, invalid telemetry and reusable ray/collision buffers.
- [x] Production verification: 691/691 tests passed; TypeScript and Vite passed; Render LIVE.
- [ ] Measure real FPS/frame-time on desktop and iPad; inspect GPU memory, draw calls, thermal throttling and long-session stability.


### Door-aware world streaming
- [x] Split six side rooms, command deck and forward gallery into eight independent render chunks.
- [x] Split the transit spine into seven 12-metre corridor sections with near-field activation.
- [x] Keep room chunks hidden behind closed pressure doors; reveal on room entry or matching door opening.
- [x] Prewarm room geometry from the corridor side before the door opens, while the closed opaque door occludes it.
- [x] Exclude hidden chunk interaction hitboxes from raycasts and hidden meshes from hostile line-of-sight occluders.
- [x] Preserve collision and mission state independently from render visibility.
- [x] Rebuild active raycast sets only when a chunk changes visibility.
- [x] Add tests for room gates, corridor distance, preload radius, invalid coordinates and visibility-change hysteresis.
- [x] Production verification: 703/703 tests passed; TypeScript and Vite passed; Render LIVE.
- [ ] Measure real desktop/iPad FPS, GPU memory and doorway-prewarm transition frame times.


### Static geometry optimization
- [x] Cache repeated box geometries by dimensions in the world builder.
- [x] Instance compatible opaque static boxes by exact render parent, geometry and material.
- [x] Keep instance batches inside their own room/corridor render chunk.
- [x] Preserve world transforms, shadow flags and instanced bounds.
- [x] Keep interactive switches, transparent geometry, unsupported shapes and singleton meshes separate.
- [x] Keep collision and interaction state independent from instanced render meshes.
- [x] Add 10 regression tests for grouping, transforms, parent isolation, protected meshes, transparency, geometry separation and shadows.
- [x] Production build: 713/713 tests pass; TypeScript/Vite pass; Render LIVE.
- [ ] Profile actual draw-call reduction, GPU time, FPS and memory on desktop/iPad; inspect all room/chunk transitions.


## Performance diagnostics milestone — 2026-12-04
- [x] Add bounded frame-time telemetry and percentile summaries.
- [x] Expose draw calls, triangles, geometry/texture counts and chunk visibility/transition timings in an opt-in F3 overlay.
- [x] Keep diagnostics disabled by default and throttle overlay DOM updates.
- [x] Add regression coverage and verify the production build.
- [ ] Collect real desktop and iPad frame-time/GPU-memory measurements; compare doorway transitions and hostile encounters.
- [ ] Use measured bottlenecks to prioritize further mesh batching, asset streaming and vendor chunk splitting.


## Corridor lighting optimization — 2026-12-04
- [x] Track the 19 transit-spine ceiling lights and 14 corridor alarm lights as one budgeted set.
- [x] Enable lights only within 24 m of the player, with 3 m hysteresis before disabling to avoid popping at the boundary.
- [x] Update light visibility alongside the existing 0.12 s chunk refresh, without adding per-frame traversal.
- [x] Expose active corridor-light count in the F3 diagnostics overlay.
- [x] Add regression tests and verify production deployment.
- [ ] Compare lighting appearance and frame-time distributions on desktop and physical iPad; adjust the radius only from observed results.

### Distance-tiered character rig updates
- [x] Add deterministic near/mid/far/culled animation tiers with hysteresis and bounded accumulated delta.
- [x] Reduce mid/far rig pose updates to 30 Hz and 15 Hz respectively; immediately refresh on re-entry.
- [x] Hide distant crew apparitions and creature visuals without pausing enemy AI, pathing, collision, attacks, damage or audio.
- [x] Preserve crew encounter age progression while visual updates are skipped.
- [x] Add 12 scheduler regression tests.
- [ ] Manually verify animation continuity, fade timing, creature pursuit/attack visuals and F3 frame-time on desktop/iPad.

### Shared spacecraft material cache and preload math
- [x] Add a lazy exact-key material cache with stable object identity and safe factory failure behavior.
- [x] Reuse repeated structural and prop materials, including the ceiling panels, medical glass, lab vials, memory stations and recorder displays.
- [x] Keep animated crew apparition materials independent to preserve per-character opacity changes.
- [x] Report world material/cache totals and static instancing batches/source meshes in F3.
- [x] Replace room-preload square-root distance checks with equivalent squared-distance comparisons.
- [x] Add 10 cache tests, four diagnostics tests, three preload tests and two instancing diagnostic tests.
- [ ] Measure actual material count, draw calls, GPU time and frame-time on desktop/iPad; verify no material-state bleed between props.


## Stage 12 — Static shadow-map budget
- [x] Add conservative shadow eligibility classification for static box meshes.
- [x] Retain large structural geometry and pressure doors as casters; exclude thin/decorative geometry.
- [x] Add finite-safe regression coverage and F3 caster/exclusion counters.
- [ ] Inspect actual shadow appearance and performance on desktop/iPad with shadow maps enabled.


## Stage 13 — Distinct room acoustic signatures
- [x] Add a second harmonic layer to all nine ambient room profiles.
- [x] Give engineering, medical, navigation, storage, signal lab, command, corridor, quarters and vent spaces distinct harmonic pitches/levels.
- [x] Smoothly retune the persistent oscillator during room transitions rather than creating a new sound source per transition.
- [x] Apply danger response and dialogue ducking to the new layer.
- [x] Add profile and room-resolution regression tests.
- [ ] Listen-test room transitions, headphone mix and speech intelligibility on desktop/iPad; replace procedural tones with final recorded/processed assets.


## Stage 14 — Radio-linked voice delivery
- [x] Distinguish radio-linked Joseph and Nicholas voice profiles from direct onboard crew speech.
- [x] Add short static lead-ins, restrained voice gain and longer pauses for radio-linked lines.
- [x] Preserve per-character voice selection and keep direct crew dialogue free of radio pre-roll.
- [x] Make speech queue advancement token-safe and cancel pending interline/pre-roll timers when playback stops.
- [x] Guard empty recordings before enabling dialogue ducking.
- [x] Add regression coverage for radio/direct delivery timing, gain bounds and profile stability.
- [ ] Test actual browser voice selection, static timing, speech intelligibility and stop/restart behavior on desktop/iPad; native SpeechSynthesis remains unfiltered and varies by device.


## Stage 15 — Directional hostile audio
- [x] Resolve hostile cue direction relative to the player's view yaw with finite-safe, clamped stereo pan.
- [x] Route hostile oscillator and transient noise through a shared StereoPannerNode when supported, with a mono-compatible fallback.
- [x] Connect live player/camera and hostile positions to the audio cue path.
- [x] Cover left/right/front/back, player rotation, coincident positions and malformed coordinates with regression tests.
- [ ] Listen-test stereo positioning and obstruction behavior on speakers/headphones and mono devices.


### Completed engineering increment — directional hostile audio
- [x] Calculate hostile left/right position relative to player view yaw.
- [x] Apply shared stereo panning to hostile tonal and transient layers, retaining mono fallback.
- [x] Cover left/right, front/rear, yaw changes, malformed/extreme values, and coincident positions with six tests.
- [ ] Manually verify headphones, speakers, and supported browsers; this is not covered by automated tests.

### Completed increment — one-shot audio lifecycle
- [x] Disconnect one-shot hostile audio nodes after playback ends.
- [x] Wait for both oscillator and transient source when they share a graph.
- [x] Make cleanup idempotent and safe when individual disconnect calls throw.
- [x] Add six cleanup lifecycle regression tests; Render verified 814/814 tests and production build.

### Completed implementation increment — character voice playback resilience (verification pending)
- [x] Normalize crew speaker labels before alias lookup.
- [x] Remove control characters and recorder/stage cues from spoken text.
- [x] Bound utterance lengths and split oversized words safely.
- [x] Preserve speaker identity across generated chunks.
- [x] Prefer character-specific English voices and provide language/system fallbacks.
- [x] Guard speech queue advancement against duplicate end/error callbacks.
- [x] Add a duration-scaled watchdog that cancels a stalled utterance before advancing.
- [x] Verify ten new regression tests, TypeScript, Vite, and Render deployment: **824/824 tests passed**, TypeScript passed, Vite built in 1.50s; deploy `dep-dc9h4qihfp6c73fkdleg` LIVE.

## 2026-12-04 voice playback refinement
- Harden speaker label parsing and spoken-text sanitization.
- Prefer per-character English system voices where available, safely fall back where not.
- Bound long speech into manageable chunks and guard stalled utterances with a timeout; preserve speaker identity across chunks.
- Keep human listening QA and recorded character performances as later production work.


## 2026-12-04 — Emergency flashlight battery supply
- Added a dedicated, defensive battery-cell recovery system: one cell restores 50 charge points, clamps at 100%, and rejects repeat recovery.
- Placed one interactable emergency cell in the storage compartment with a compact emissive indicator and low-intensity locator light.
- Added the `battery-cell` pickup target type and interaction handling; successful collection plays the existing pickup cue and displays a clear confirmation.
- Persisted `batteryCellFound` in save schema v10; old saves without the field safely treat the cell as uncollected. New Recovery resets the flag.
- Added three regression tests covering bounded restoration, duplicate recovery, malformed charge fallback, and input immutability.
- Render verification: 828/828 tests PASS; TypeScript compilation PASS; Vite production build PASS; deployment dep-dc9hcmmc6qcc73fiq7s0 LIVE at commit 96c353d7e21a20843e5b448591f9c8d2af2e7b08.
- Manual in-browser pickup, save/reload and device QA remain outstanding.

## Environmental feedback follow-up
- [x] Add approach/caution/danger/exposure messaging for the engineering coolant leak.
- [x] Add hysteresis and transition-only alerts to avoid boundary flicker and repeated toast spam.
- [x] Escalate warnings as the player moves closer; clear warnings after leaving the area or repairing the leak.
- [x] Add low/critical/empty flashlight charge warnings and recharge hysteresis.
- [ ] Tune warning distances, copy and readability through a manual gameplay pass on desktop and iPad.


## Progress update — Maintenance-vent survival
- [x] Add air reserve state and bounded save-state normalization.
- [x] Drain air during vent traversal and recharge after exiting.
- [x] Add low, critical, and depleted warnings with hysteresis.
- [x] Apply periodic respiratory damage only while trapped in a depleted vent.
- [x] Add vent-only HUD readout and audible warning pulses.
- [ ] Playtest vent traversal timing and difficulty on desktop, iPad, and gamepad.


## Progress update — Engineering signal calibration
- [x] Define unique calibration sequences for each restored circuit.
- [x] Add observation and repeat-input phases with hidden-answer feedback.
- [x] Add mistake recovery, three-error lockout, and reset.
- [x] Integrate successful calibration with existing circuit dependency gates.
- [x] Add responsive controls and automated state-machine coverage.
- [ ] Playtest puzzle difficulty, timing, accessibility, and touch input.

## Corridor decompression hazard increment
- [x] Add a localized, bounded pressure-breach state machine with warning escalation and grace period.
- [x] Apply rate-limited suit damage only while the player remains in the breach zone.
- [x] Add a physical pressure-seal control and persist repaired state in save version 11.
- [x] Reset pressure-seal progress on New Recovery and restore it on Continue.
- [x] Add 11 automated state-machine regression tests.
- [ ] Verify Render build and deployment; manually playtest traversal, repair, persistence, and device controls.

## Environmental forensic discoveries
- [x] Author six distinct, uncertainty-preserving environmental records for the six side compartments.
- [x] Place a physical recoverable evidence station in each matching room chunk.
- [x] Add deduplicated collection, persistence, Continue restoration, and New Recovery reset.
- [x] Add a survey archive section with recovered notes and location labels.
- [x] Pause gameplay while the survey/crew-memory archives are open.
- [x] Add 11 regression tests; Render verified 890/890 tests, TypeScript, and Vite; gameplay deployment LIVE.
- [ ] Manually verify room visibility, station reachability, archive behavior, save/reset, and device controls.

## Live dialogue subtitles
- [x] Expose token-safe active speech-line and clear callbacks from the existing audio queue.
- [x] Render speaker-labelled, sanitized dialogue subtitles in the HUD.
- [x] Add responsive styling, accessible live-region semantics, and a persistent enabled-by-default toggle.
- [x] Add seven automated regression tests; Render verified 897/897 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Manually verify dialogue timing, readability, mobile layout, and screen-reader announcements.

## Hidden-room procedural effect budget
- [x] Add a strict helper for deciding whether a chunk-owned visual effect should update.
- [x] Skip engineering coolant-steam particle position/buffer work while its render chunk is hidden.
- [x] Resume effect updates when the chunk becomes visible without adding a new loop or timer.
- [x] Add two regression tests; Render verified 899/899 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Profile actual CPU/GPU/FPS savings and verify visual re-entry on desktop and iPad.

## Power-state compartment lighting
- [x] Define emergency, auxiliary-only, and stable room-light profiles from mission engineering state.
- [x] Reuse the six existing room point lights and preserve authored room colors.
- [x] Apply profiles after save restoration, New Recovery, and circuit activation without per-frame work.
- [x] Add eight regression tests; Render verified 907/907 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Manually review visual readability, transitions, save restoration, and device performance.

## Engineering fault telemetry
- [x] Add five read-only diagnostics for fuse, coolant, auxiliary bus, life support, and relay.
- [x] Derive severity, reading, explanation, and prerequisite-aware next action from live engineering/fault state.
- [x] Render diagnostics in the engineering panel and refresh only on state changes.
- [x] Add 10 regression tests; Render verified 917/917 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Manually walk the full repair sequence and verify panel readability on desktop and touch devices.

## Final recovery archive ending
- [x] Gate final report behind recovery of all four postgame fragments and restored gallery-array power.
- [x] Add uncertainty-preserving final report and ending screen.
- [x] Add Escape and return-to-title flow while preserving the Continue save.
- [x] Add four regression tests; Render verified 921/921 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Manually complete the full story, verify the final report, and test return/reload flow.

## Save backup reliability
- [x] Add a versioned JSON backup format for all `jupiter2011-` local progress/settings keys.
- [x] Validate namespace, entry count, version, malformed JSON, and 2 MiB UTF-8 limit before import.
- [x] Add export/import controls, explicit replacement confirmation, previous-state snapshot, best-effort rollback, and reload.
- [x] Add 11 regression tests; Render verified 932/932 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Manually test download, file picker, cross-device restore, and storage quota rollback in desktop and mobile browsers.

## Environmental sound captions
- [x] Caption important nonverbal audio events, including doors, repair, pickup, injury, alarms, radio, vent, and hostile cues.
- [x] Add camera-relative left/right labels for hostile footsteps when direction is clear.
- [x] Add separate persistent sound-caption setting, accessible live region, timeout, and audio-disable cleanup.
- [x] Add eight regression tests; Render verified 940/940 tests, TypeScript, and Vite; deployment LIVE.
- [ ] Manually test listening, caption timing, screen-reader announcements, and mobile readability.

## Aft service wing expansion
- [x] Add armory, cargo bay, security, airlock, escape-pod, and auxiliary-power compartments.
- [x] Gate access behind auxiliary power and stream the aft corridor in six 12 m chunks with independent room-door chunks.
- [x] Add six exploration records, six distinct ambience profiles, and extended hostile navigation bounds.
- [ ] Manually verify all rooms, interactions, audio, hostile traversal, and device performance.
- [ ] Add a true vertically separate deck and lift/elevator transition; current wing is on the existing floor.

## Inventory capacity
- [x] Add eight-slot capacity accounting and weapon/ammunition/tool/medical/evidence/document/mission categories.
- [x] Display carried medical kits and protected mission/archive records; prevent evidence/document/mission items from being discarded.
- [ ] Add source-consistent weapon and ammunition pickups, firing/reload, and verified enemy interactions; weapon effects on Keys remain unconfirmed.
- [ ] Manually verify inventory use, persistence, capacity, and device UI.

## Aft forensic archive and single ending
- [x] Add six physical forensic stations across the aft service wing, bringing the total archive to twelve records.
- [x] Preserve uncertainty in armory/security/airlock evidence without inventing weapon use, operator identity, or extra escape outcomes.
- [x] Align the final report with the one selected ending: Case D. Baker escapes in the pod.
- [x] Extend player hull and connect gallery landing to the aft service bulkhead; verify 963/963 tests, TypeScript, and Vite on LIVE Render deployment.
- [ ] Manually traverse all aft rooms and verify the twelve physical evidence interactions and persistence.


## Part 3 — Story chapter and cinematic progression (implemented; acceptance pending)
- [x] Expand all five existing chapters with location, narrative purpose, objective, interactions, discoveries, trigger, conclusion, transition and source provenance.
- [x] Show chapter location and narrative purpose in the live story briefing without replacing the current mission objective or navigation guidance.
- [x] Add a maintenance-case review cinematic triggered by first recovery of the maintenance case.
- [x] Add a life-support-stable cinematic triggered by successful life-support restoration.
- [x] Persist validated one-time cinematic history in save schema v13; clear it on New Recovery.
- [x] Prevent repeat playback of already-seen cinematics, including repeated interaction after Continue.
- [x] Add focused campaign narrative and cinematic-history tests; Render verified 985/985 tests, TypeScript and Vite production build.
- [ ] Manually test each cinematic trigger, camera path, skip action, spoken line, save/reload behavior and New Recovery reset.
- [ ] Complete and manually verify the entire campaign from a fresh save through the selected single ending.


## Part 4 — Playable incident chronology (implemented; acceptance pending)
- [x] Add a dedicated incident-reconstruction state module referencing the existing source-qualified dossier timeline.
- [x] Add per-entry review actions for all 11 chronology records.
- [x] Gate review actions until all five primary investigation files are recovered.
- [x] Persist reviewed entry IDs, sanitize unknown/duplicate values and preserve canonical dossier ordering.
- [x] Reset chronology review progress on New Recovery.
- [x] Require all 11 chronology entries to be reviewed before advancing the chronology debrief section.
- [x] Add regression tests for evidence gates, invalid IDs, idempotence, persistence sanitation, progress and completion.
- [x] Render deployment verified: 993/993 tests, TypeScript and Vite production build passed.
- [ ] Manually test all 11 review actions, save/reload persistence, New Recovery reset and debrief progression in browser.
- [ ] Complete a full campaign playthrough and verify the selected ending.


## Stage 5 — Part 5 crew personal logs (implemented; manual acceptance pending)
- [x] Expand from one to two personal-memory records for each of the six crew members.
- [x] Add six corresponding physical recovery stations in existing crew compartments.
- [x] Update archive progress to twelve and preserve compatibility with existing six-record saves.
- [x] Add tests for per-character coverage, substantive writing, cautious evidence language and old-save compatibility.
- [x] Render verification: 996/996 tests, TypeScript and Vite production build PASS; deploy `dep-dcad5as63mjs73adg82g` LIVE.
- [ ] Manually inspect all twelve stations, room clearance, voice playback and save/reload behavior.


## Stage 6 — Part 6 dynamic crew relationships (implemented; manual acceptance pending)
- [x] Add deterministic pair-specific relationship progression based on already-authored crew encounters, shared scenes and repair responses.
- [x] Add recognition and trust dialogue milestones for three onboard pairs and remote-channel recognition for Nicholas and Forrest.
- [x] Persist validated relationship event history and one-time delivered milestones; preserve state across reload and reset on New Recovery.
- [x] Integrate new lines into the existing crew voice/subtitle queue without adding per-frame relationship processing or scene geometry.
- [x] Render verification: **1,013/1,013 tests passed**, TypeScript and Vite production build PASS; deployment `dep-dcad7bcipgvc73a9aomg` LIVE.
- [ ] Manually verify dialogue ordering, subtitles, voice playback, save/reload and New Recovery in browser.


## Part 7 — The Key AI and psychological horror foundation (implemented; encounter expansion remains open)
- [x] Add validated, distinct tactical profiles for Stalker, Swarm, Mimic, Ceiling, Hunter, Giant and Dormant.
- [x] Persist the active enemy archetype in the existing enemy save object; safely default legacy and invalid values to Stalker.
- [x] Apply archetype-specific perception, alert gain, pursuit/search speed, attack damage and hiding-place inspection tuning, including extended Giant inspection timers and safe save restoration.
- [x] Attenuate direct player-noise hearing through closed pressure doors using the shared acoustic transmission model.
- [x] Keep expensive path calculation throttled to the existing 5 Hz refresh and avoid new geometry or always-running systems.
- [x] Render verification: **1,025/1,025 tests passed**, TypeScript compilation and Vite production build PASS; deployment `dep-dcadanojp5vs73a66s0g` LIVE.
- [ ] Implement/author true multi-entity Swarm coordination, Mimic voice deception, Ceiling traversal and a Giant encounter as distinct gameplay entities/abilities.
- [ ] Manually verify acoustic behavior, stealth, archetype balance, save/reload and browser performance.


## Stage 7 — Survival endurance pacing (implemented; stage remains in progress)
- [x] Preserve existing health, medical kit, flashlight battery, vent air and environmental hazard systems.
- [x] Add a 0.9-second post-sprint recovery delay without interrupting continuous sprint input.
- [x] Recover stamina more slowly while moving (7.5 points/second) than while stationary (18 points/second).
- [x] Display EXHAUSTED and RECOVERING states only after sprinting stops in HUD and inventory.
- [x] Persist stamina recovery timing in save schema v14; legacy saves default safely.
- [x] Ensure battery-cell recovery preserves the entire endurance state.
- [x] Render verification: **1,032/1,032 tests passed**, TypeScript and Vite production build PASS; deployment `dep-dcadf48ae00c73dtu930` LIVE.
- [ ] Manually balance sprint/recovery feel across keyboard, controller and touch; verify save/reload, inventory presentation and target-device performance.
- [ ] Continue expanding authored resource placements and survival encounters where supported by the story.


## Part 9 — Ship atmosphere and life-support consequences (implemented; acceptance pending)
- [x] Model cabin backup-air reserve separately from the vent breathing reserve.
- [x] Drain cabin reserve only during active gameplay while life support is offline; restore reserve when the life-support regulator is online.
- [x] Add low (35%), critical (15%) and depleted (0%) thresholds with recovery hysteresis.
- [x] Apply four respiratory damage points every five seconds only after cabin reserve reaches zero; stop damage immediately when life support returns.
- [x] Persist atmosphere reserve and damage timing in save schema v15 with a full-reserve fallback for legacy saves.
- [x] Add HUD, inventory and engineering status readouts; no new meshes, per-frame raycasts or background timers.
- [x] Render verification: **1,044/1,044 tests passed**, TypeScript and Vite production build PASS; deployment `dep-dcadip29lscs73agk52g` LIVE.
- [ ] Manually validate pressure pacing, warnings, recovery, legacy-save migration, mobile HUD layout and target-device performance.


## Part 10 — Source-qualified incident reconstruction (implemented; manual acceptance pending)
- [x] Add a 12-second incident-review cinematic with four original recovery-record cues.
- [x] Cover First Contact, Ambush and Survival using only the selected Fanon dossier's documented summary details.
- [x] Explicitly preserve missing timestamps, fan-created continuity labels and unresolved crew-status contradictions.
- [x] Trigger playback once after all 11 chronology entries are reviewed and the debrief advances from chronology to assessment.
- [x] Persist the new cinematic ID through the existing validated cutscene history.
- [x] Render verification: **1,046/1,046 tests passed**, TypeScript and Vite production build PASS; deployment `dep-dcadlcoae00c73du3su0` LIVE.
- [ ] Manually verify camera movement, narration/subtitle synchronization, skip behavior, chronology/debrief sequencing and save/reload in browser.


## Part 32 — Early-campaign character storytelling
- [x] Add original Case dialogue and persistent Case/Darren scene when the maintenance case is recovered.
- [x] Add original Forrest dialogue and persistent Forrest/Mateo scene when the first crew transmission is recovered.
- [x] Queue scene events until both participating crew echoes have been encountered; persist and deliver each scene once.
- [x] Connect early story scenes to task responses and relationship progression.
- [x] Production gate: 1,154/1,154 tests, TypeScript and Vite PASS; Render deployment dep-dcbd2a8ic9ks7383lhhg LIVE.
- [ ] Manually verify scene delivery, browser speech/subtitles, save/reload and encounter ordering.


## Part 33 — Chapter 1 and Chapter 2 narrative expansion
- [x] Chapter 1 terminal read records a persistent diagnostics-read event and queues a Case/Nicholas CAPCOM scene until both echoes are encountered.
- [x] Chapter 1 task acknowledgement keeps the original ship diagnostic snapshot separate from the ground-side CAPCOM receipt.
- [x] Chapter 2 life-support restoration can deliver an additional Darren/Mateo engineering handoff focused on pressure-cycle validation and medical sample comparison.
- [x] Add Case/Nicholas and Darren/Mateo relationship arcs.
- [x] Production gate: 1,159/1,159 tests, TypeScript and Vite PASS; Render deployment dep-dcbd4roae00c73f3432g LIVE.
- [ ] Manually verify Chapter 1/2 pacing, scene order, browser speech/subtitles, save/reload and device input.


## Part 34 — Environmental exploration and evidence cross-referencing
- Added six evidence-pair cross-references. Each analysis becomes available only after the player has physically recovered both original records, and the player must explicitly review it in the Vessel Survey journal. Reviewed comparisons persist separately from the original forensic collection.
- Added cautious analyst prompts and conclusions for habitation/storage, navigation/security clocks, medical/engineering, signal/airlock, armory/cargo and escape/auxiliary-power records. The comparisons preserve source limitations and do not invent a culprit, cause, extra escape outcome or alternate ending.
- Fixed an existing exploration-mapping defect: the six lower-deck rooms were present in the 15-zone survey catalog, but runtime zone selection mapped them to the generic command deck. Added a centralized room-name resolver so Armory, Cargo Bay, Security, Airlock, Escape Pod Bay and Auxiliary Power now each record their own survey discovery. Maintenance vents and corridor fallbacks retain their prior behavior.
- Updated the survey panel instructions and corrected its initial zone count from 9 to 15. Added unit and integration tests for cross-reference unlock/review/persistence safety and all six lower-deck room mappings.
- Two intermediate Render builds exposed a mismatched uncertainty assertion and a TypeScript narrowing issue; both were corrected. Final production verification: **1,171/1,171 tests passed, 0 failed**; TypeScript PASS; Vite production build PASS (2.39s). The existing Three.js >500 kB advisory remains non-fatal.
- Verified gameplay source commit `1a0c36001932c06ecd1ec5f669fee9bfca04359f` in LIVE Render deployment `dep-dcbd7fu8bjmc73ac05t0`. Manual browser exploration, cross-reference UI review, save/reload and controller/touch acceptance remain NOT RUN.

- [x] Part 34: six physical evidence pairs unlock explicit journal cross-reference reviews; the six aft compartments now resolve to distinct survey zones.
- [ ] Manually verify evidence pair unlocks, journal review persistence and lower-deck room discovery in a live browser.


## Part 35 — Interactive lower-deck environmental inspections
- Added six physical, interactable environmental inspection stations in Armory, Cargo Bay, Security, Airlock, Escape Pod Bay and Auxiliary Power. These are separate from the forensic pickup stations, so each lower-deck compartment now has a room observation as well as its forensic record.
- Added six original room-specific inspection notes: rack seal audit, cargo restraint rail, security console buffer, inner airlock seal, escape-pod checklist fragment and auxiliary distribution bus. Notes describe what the player can observe and explicitly preserve the limits of what that observation proves.
- Added a dedicated room-inspection state system with duplicate prevention, safe save restoration, invalid-ID filtering and completion tracking. Inspection results persist in their own local save key and appear in the Vessel Survey journal under a separate six-entry section.
- Interaction is wired through the existing proximity/raycast target system, uses the established audio feedback, and returns the player to the updated survey journal. Existing forensic pickups, evidence cross-references, crew memory and campaign progress are not overwritten.
- Production verification: **1,179/1,179 tests passed, 0 failed**; TypeScript compilation passed; Vite production build passed (`✓ built in 1.69s`). The existing Three.js >500 kB chunk advisory remains non-fatal.
- Verified source commit `5c0d31482649c094f2aa22700571d8a428cb170c` in LIVE Render deployment `dep-dcbd98ivrdfs73eev1fg`.
- Manual browser interaction, physical station reachability, journal save/reload, controller/touch and visual-layout acceptance remain NOT RUN.

- [x] Part 35: six lower-deck rooms now have separate interactive environmental inspection stations and persistent journal notes.
- [ ] Manually inspect all six physical stations and verify journal persistence/reload in browser.


## Part 36 — Optional lower-deck survey wayfinding
- Connected the six room inspections added in Part 35 to a distinct optional field-survey objective in the in-game mission HUD. The primary campaign objective, chapter, destination and instructions remain unchanged; the survey appears as a secondary task only after auxiliary distribution is online and the player enters the aft/lower service deck.
- Added a nearest-uninspected-station resolver using the actual six inspection hitbox coordinates. It provides room name, inspection title, relative direction and distance, advances to the next nearest remaining station after each discovery, and reports a completed survey when all six are inspected.
- Added an explicit arrival cue when the player is already at the target, preventing a misleading behind/ahead direction at zero distance. Malformed coordinates/headings are sanitized; saved inspection state remains the single source of completion truth.
- Added a compact HUD readout styled separately from the mandatory campaign objective. This keeps the main narrative route intact while giving the player a clear optional destination during lower-deck exploration.
- Production verification: **1,186/1,186 tests passed, 0 failed**; TypeScript compilation passed; Vite production build passed (`✓ built in 1.52s`). The existing Three.js >500 kB chunk advisory remains non-fatal.
- Gameplay source commit: `6a1ce220092c1b1262dcbcb6d707dfe82ecbd428`; latest test/integration commit: `038c65a5b3bf705999edeb019773e7053807176b`. Verified in LIVE Render deployment `dep-dcbdccviu5ks738agl00`.
- Manual browser acceptance of the six route cues, interaction reachability, save/reload, visual layout and controller/touch remains NOT RUN.

- [x] Part 36: optional lower-deck field survey is connected to live HUD wayfinding without replacing or gating the main campaign objective.
- [ ] Manually verify all six inspection destinations, arrival cues and survey completion in a live browser.


## Part 37 — True vertical lower deck and functional elevator
- [x] Move the aft deck and its six compartments to a distinct vertical level below the upper deck.
- [x] Translate lower-deck collision volumes with the lower-deck geometry.
- [x] Keep lower-deck chunks hidden while the player occupies the upper deck, and restore upper-deck chunks on return.
- [x] Add a physical elevator shaft, moving cabin, upper/lower landing gates, landing call panels and cabin controls.
- [x] Animate the cabin between the two deck elevations and carry the player only when riding inside.
- [x] Support empty-cabin calls without transporting the player.
- [x] Require auxiliary distribution before any elevator panel can operate.
- [x] Add cabin travel audio and a moving cabin light; preserve door/confirmation feedback.
- [x] Persist the player's checkpoint deck and the elevator's current landing independently; accept legacy save versions 15–17.
- [x] Keep hostile navigation/perception and hostile audio/animation processing separated by deck.
- [x] Add integration coverage for power interlocks, motor audio/light, checkpoint restoration and independent elevator landing persistence.
- [ ] Manually verify both travel directions, empty-cabin calls, interlock behavior, shaft collision, and save/reload with player/elevator on different decks.
- [ ] Manually verify lower-deck route accessibility, chunk transitions, controller/touch interaction and visual/audio presentation.


## Part 38 — Elevator cabin/deck surface alignment
- [x] Audit the current elevator geometry, runtime origin, player platform test, save restoration and integration assertions.
- [x] Establish one shared cabin base-height constant.
- [x] Align the cabin floor top with upper-deck Y=0.
- [x] Preserve the same floor alignment at lower-deck Y=-8.
- [x] Use the shared origin during initial scene construction.
- [x] Use the shared origin during elevator travel and player carry.
- [x] Use the shared origin during fresh-game reset and save restoration.
- [x] Add a regression test for both deck floor elevations.
- [x] Update integration assertions and correct two stale expectations found by the first full build.
- [x] Verify the complete production build and live Render deployment: 1,215/1,215 tests passed, TypeScript passed, Vite passed.
- [ ] Manually verify cabin boarding/exit, floor/gate alignment, both travel directions, shaft collision, empty-cabin calls, power lockout, save/reload and device controls in a browser.


## Part 39 — mandatory lower-deck campaign integration
- [x] Audit the current five-chapter campaign, six lower-deck inspection stations, elevator and inspection persistence.
- [x] Add a mandatory Escape Pod Bay record stage after all four crew transmissions and before final investigation.
- [x] Keep the stage inside Chapter 4 / CREW RECORDS without changing the five-chapter structure or Chapter 5 reconstruction.
- [x] Route the objective through the elevator and aft service corridor to the existing checklist inspection station.
- [x] Match guidance coordinates to the physical room/station placement at X=-12.25, Z=-172.65.
- [x] Reuse existing inspection persistence so previous players retain credit and no save migration is required.
- [x] Refresh objective and waypoint HUD immediately after checklist inspection.
- [x] Preserve dossier uncertainty and the single selected escape-pod outcome; do not invent a second launch record.
- [x] Add strict progression, malformed-state, story-guidance, campaign-director and physical-world integration tests.
- [x] Production verification: 1,219/1,219 tests passed; TypeScript and Vite production builds passed; Render deployment LIVE.
- [ ] Manually verify the full mission route in a browser, including elevator operation, lower-deck traversal, physical checklist interaction, HUD advancement, save/reload and controller/touch.


## Part 40 — Cinematic and mission-transition synchronization
- [x] Audit cutscene history, pending-cutscene resolver, Chapter 4 narrative, recording interactions and lower-deck inspection flow.
- [x] Require both all four crew transmissions and the mandatory Escape Pod Bay checklist before archive-reconstruction becomes eligible.
- [x] Remove the direct archive-cinematic trigger that bypassed progression facts.
- [x] Defer playback until the recording or inspection journal is dismissed, avoiding overlapping cinematic and journal overlays.
- [x] Resume eligible cutscenes after either the close button or Escape key dismisses the journal.
- [x] Preserve saved-session recovery: already-inspected checklist records satisfy the gate; an unseen pending cinematic can resume when the session starts.
- [x] Update Chapter 4 story-trigger and conclusion text to match the new order.
- [x] Add resolver, UI handoff and chapter narrative regression coverage.
- [x] Production verification: 1,221/1,221 tests passed; TypeScript and Vite production build passed; Render deployment LIVE.
- [ ] Manually verify on a fresh save: fourth transmission → lower-deck objective → checklist inspection → journal dismissal → cinematic; also test skip, save/reload, prior checklist credit and controller/touch.

## Part 41 — dialogue-aware cinematic playback
- [x] Audit the seven cinematic cue timelines against spoken line lengths and voice delivery behavior.
- [x] Add a bounded cinematic playback clock that holds the current timestamp while speech is active.
- [x] Connect each cue's AudioManager completion callback to only its owning active cinematic.
- [x] Resume camera interpolation after speech completes; if speech is disabled or unavailable, continue without a hold.
- [x] Preserve skip behavior: finish the active cinematic, stop pending speech, record completion once and resolve the next eligible story beat.
- [x] Add unit tests for pause/resume, elapsed-time bounds, invalid deltas and runtime integration.
- [x] Production verification: 1,226/1,226 tests passed; TypeScript and Vite production builds passed; Render deployment LIVE.
- [ ] Manually verify actual browser voices, speech-disabled mode, skip during speech, and controller/touch.

## Part 42 — cinematic character identity and presentation
- [x] Add canonical full-name attribution for all four speakers used in authored cinematic cues: Case D. Baker, Forrest Waldron, Joseph J. Bartolozzi and Nicholas Stewart.
- [x] Update the speaker attribution in sync with each newly selected cinematic cue.
- [x] Add a clear source-identification placeholder before the first dialogue cue.
- [x] Add a dedicated speaker line between the cinematic title and dialogue caption without changing existing story text or cue timing.
- [x] Mark the speaker and dialogue caption as polite live regions for assistive technology.
- [x] Style the speaker attribution within the existing restrained analog archive visual language.
- [x] Add tests for all canonical mappings, every authored cue, runtime updates, accessibility markup and styling.
- [x] Production verification: 1,230/1,230 tests passed; TypeScript and Vite production build passed; Render deployment LIVE.
- [ ] Manually verify all seven scenes, speaker-to-voice alignment, subtitle settings, small-screen layout and screen-reader announcements in a browser.

## Part 43 — canonical crew names in every dialogue subtitle
- [x] Audit the subtitle path used by crew recordings, radio dialogue and adaptive crew conversations.
- [x] Reuse the canonical crew roster as the single source of truth for subtitle names, avoiding a second independently maintained name table.
- [x] Display full names consistently with the cinematic attribution: Case D. Baker, Forrest Waldron, Mateo O. Algo, Joseph J. Bartolozzi, Darren Watkins Jr. and Nicholas Stewart.
- [x] Preserve the existing readable fallback for non-roster identifiers and preserve subtitle text sanitization.
- [x] Add tests for all six roster identities and verify the voice-label resolver stays synchronized with CrewSystem.
- [ ] Production gate and browser acceptance pending.

## Part 44 — fail-closed chronology gate for the final debrief
- [x] Audit the debrief progression function and all runtime/test call sites.
- [x] Change the chronology-completion default from permissive to fail-closed.
- [x] Preserve the existing runtime's explicit chronology-completion check.
- [x] Update successful chronology-advance tests to pass explicit proof.
- [x] Add a regression test proving omission of chronology proof cannot advance the debrief.
- [x] Production verification: 1,233/1,233 tests passed, 0 failed; TypeScript project build passed; Vite production build passed in 1.58s.
- [x] Render deployment LIVE: dep-dcbe75fb9u1s73fndvhg, commit c329c49bfa217923507dc584547cd7ee909136b7.
- [ ] Manual fresh-save and restored-save acceptance pending.


## Part 45 — recovered evidence and chronology context
- [x] Audit the 11 dossier chronology entries against the four timestamped crew recordings.
- [x] Add a cautious timeline context panel showing the four recovered anomaly reports that predate the dossier's 2011-08-29 07:30 incident recording.
- [x] Preserve each record's own timestamp, speaker and location; sort by the record's timestamp rather than UI input order.
- [x] Explicitly state that temporal precedence does not establish a shared cause, prove the incident sequence or verify the incident events.
- [x] Keep the panel scoped to the incident-recording entry; do not attach unsupported records to First Contact, Ambush or Survival.
- [x] Add regression tests for chronology scope, timestamp ordering, malformed values, empty results and uncertainty wording.
- [ ] Verify timeline panel layout and record readability in a live browser on desktop and tablet.
- [x] Production gate: **1,241/1,241 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.16s. Render deployment `dep-dcbedi7n46os73eukj10` LIVE for commit `19521c052bb6acf6730ccec2a75c3b945230136b`.
- [ ] Verify timeline panel layout and record readability in a live browser on desktop and tablet.


## Part 46 — chronology reveals only player-recovered evidence
- [x] Audit the Mission Chronology panel against the live recovered-recording set.
- [x] Filter temporal-context records through the player's recovered recording IDs before rendering the panel.
- [x] Make the context description accurately count one or multiple recovered records; show no panel when none are recovered.
- [x] Preserve original timestamps, speaker/location attribution, temporal-only framing and the no-causation caveat.
- [x] Add regression tests for partial recovery, singular wording and empty discovery state.
- [x] Production verification: **1,244/1,244 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.82s. Render deployment `dep-dcbegg9ikr3c738bett0` LIVE for commit `ba17ea57265206e0d6a7533d31f7781e055f9161`.
- [ ] Manually verify partial-evidence visibility, final-four-record display, responsive layout and save/reload behavior in a live browser.


## Part 47 — evidence-gated Mission Chronology
- [x] Audit timeline content visibility separately from the disabled review controls.
- [x] Keep all chronology dates and descriptions hidden until the maintenance case and four crew recordings are recovered.
- [x] Display a clear sealed-archive message before the five-file evidence gate is met.
- [x] Reveal the existing 11 entries unchanged once the evidence archive is complete.
- [x] Preserve chronology IDs, source/certainty labels, review state, save schema and campaign progression.
- [x] Add automated coverage for sealed visibility, full reveal and non-mutation.
- [x] Production gate for code commit `d65521b8411a6961669966d713ffaf802a5fc486`: 1,247/1,247 tests passed, TypeScript passed, Vite build passed in 2.01s.
- [ ] Manually verify fresh/partial/full evidence states, reload persistence, keyboard navigation and tablet layout.


## Part 48 — crew memory / forensic location context
- [x] Audit the relationship between 12 personal crew memories and 12 physical forensic records.
- [x] Add a pure resolver that links a recovered memory only to a separately recovered forensic record from the exact same compartment.
- [x] Keep the link unavailable until both source records are recovered; no new save keys or migration required.
- [x] Add explicit location-only caveat: shared compartment does not establish shared time, author, action or cause.
- [x] Render the comparison in the memory panel with accessible live-region semantics and restrained archive styling.
- [x] Add eight automated regression tests for discovery gating, all six compartment mappings, unrelated locations, invalid IDs, uncertainty language and non-mutation.
- [x] Production gate: **1,255/1,255 tests passed, 0 failed**; TypeScript and Vite production builds passed; Render deployment `dep-dcbeoqae8djc739jbcjg` LIVE for code commit `4c84ac1b689a157e4f8c08b593d1894da2bd3840`.
- [ ] Manually verify all six room pairings, memory playback, panel accessibility, save/reload and narrow tablet layout.


## Part 49 — bidirectional crew-memory / forensic archive context
- [x] Audit the Part 48 memory-to-forensic context and the Vessel Survey forensic record cards.
- [x] Add a reverse resolver that exposes only already-recovered personal memories when the selected forensic record and memory share the same authored compartment.
- [x] Preserve independent discovery gates; unrecovered memories and records remain hidden from the reverse context.
- [x] Add a location-only caveat that does not imply shared time, authorship, action, or cause.
- [x] Render the reverse context inside each recovered forensic record card using text-safe DOM nodes and restrained archive styling.
- [x] Add eight regression tests for dual-discovery gating, all six compartments, partial recovery, unrelated locations, invalid IDs, uncertainty wording, and non-mutation.
- [ ] Verify both directions of the archive context in a live browser, including save/reload, keyboard navigation, screen-reader behavior and narrow tablet layout.
- [x] Production gate: **1,263/1,263 tests passed, 0 failed**; TypeScript and Vite production builds passed (1.70s). Render deployment `dep-dcbfapsipgvc73aknhdg` is LIVE for code commit `df4f5fb76b6a21199f340d0a8c34d1dbbd1b80d8`.
- [ ] Manual browser/device verification remains open.


## Part 50 — actionable bidirectional crew-memory archive navigation
- [x] Audit the Part 49 reverse context: it listed recovered memories in forensic cards but did not let the player open those records from that side of the archive.
- [x] Add a pure eligibility check that permits navigation only when the forensic record and the target personal memory are both independently recovered and share the authored compartment.
- [x] Add keyboard-focusable, explicitly labelled `OPEN RECOVERED MEMORY` controls to eligible forensic cards; keep all labels inserted through text-safe DOM APIs.
- [x] Route the action to the existing crew-memory viewer without recovering new evidence, changing mission progression, or creating another save field.
- [x] Add regression coverage for both discovery gates, same-compartment matching, lower-deck records without memory counterparts, invalid IDs and resolver-limited links.
- [ ] Manually verify archive-to-memory navigation, close/return behavior, keyboard focus, screen-reader announcements, narrow tablet layout and save/reload in a browser.
- Production test/build/deployment results are recorded below after Render verification.

- Final Render build for source commit `7dbabed6b5715ce386bd4450cf02ad2473beabd0`: **1,265 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.05s (92 modules transformed). The existing Three.js chunk-size advisory remains non-fatal.
- Render deployment `dep-dcbfho0ae00c73favh8g` verified **LIVE** for source commit `7dbabed6b5715ce386bd4450cf02ad2473beabd0`.
- Browser interaction, keyboard/screen-reader, tablet and save/reload acceptance remain unverified.


## Part 51 — chronological prelaunch archival prologue
- [x] Add a mission-planning reconstruction dated 2009-02-04, preserving the selected fanon dossier's provenance and limits.
- [x] Add the crew-announcement reconstruction dated 2010-11-29, preserving the five-person onboard roster and ground-side CAPCOM role as that dossier records them.
- [x] Add launch (2011-03-23) and Jupiter-orbit (2011-03-26) chronology cues without inventing missing transit events.
- [x] Place the three scenes before the existing 2016 recovery-opening cinematic in the pending-scene resolver.
- [x] Route fresh-session entry through the ordered resolver and preserve existing saves that already completed the 2016 opening; no save schema change.
- [x] Add tests for scene dates, source limitations, sequence order, legacy-save behavior and runtime entry.
- [x] Production gate: **1,269/1,269 tests passed**, TypeScript passed, Vite production build passed in 1.70s (92 modules transformed). Render deployment `dep-dcbfvjoae00c73fbro00` LIVE for `27d4e892bdf90f1cd68bd59cf5afea3754a09ebd`.
- [ ] Manually verify the three scenes, voice/subtitle timing, skip, interrupted playback and fresh/legacy save behavior in a browser.
- [ ] Continue building the playable 2011 incident sequence; this archival prologue is not a substitute for playable prelaunch and incident missions.


## Part 53 — in-world incident archive mission gate
- [x] Add a physical incident reconstruction terminal inside the forward observation gallery's existing door-aware render chunk.
- [x] Gate terminal activation on preservation of the maintenance case and all four primary crew transmissions; the campaign's lower-deck checklist prerequisite remains earlier in the sequence.
- [x] Add a distinct `incident-archive` mission stage with a physical destination waypoint and Chapter 5 narrative ownership.
- [x] Persist and validate station access independently; reset it for a fresh recovery session without changing the save envelope schema.
- [x] Keep the existing menu timeline as a read-only shortcut; it does not bypass the new physical campaign gate.
- [x] Add mission-stage, guidance, station-state and runtime integration regression tests.
- [x] Production gate: 1,278/1,278 tests, TypeScript and Vite production build passed; Render deployment `dep-dcbgqn60tbcc73d2308g` LIVE.
- [ ] Manually verify reaching and interacting with the station, its collision/raycast target, archive opening, reload persistence and controller/touch accessibility.
- [ ] Continue implementing connected playable incident-era mission sequences. This terminal is an in-world archive interaction, not a playable 2011 incident reenactment.


## Part 54 — ordered incident reconstruction route
- [x] Add three ordered mission states after physical incident archive access: First Contact, Ambush and Survival.
- [x] Add physical stations inside the existing Forward Observation Gallery, Signal Lab and lower-deck Armory render chunks.
- [x] Route each station to its matching source-qualified cinematic; mark progress only when playback completes or is deliberately skipped.
- [x] Block out-of-order station activation and preserve progress independently with strict restoration of the contiguous completed sequence.
- [x] Remove these three cutscenes from the automatic pending queue so they require explicit player interaction.
- [x] Keep legacy completed-scene history compatible; a previously seen beat is credited when the player reaches its station.
- [x] Add tests for ordered state progression, corrupt-state restoration, mission gating, story guidance, world station placement and cinematic queue behavior.
- [x] Production gate: **1,286/1,286 tests passed**, TypeScript passed, Vite build passed in 1.63s (94 modules transformed); Render deployment `dep-dcbgu4ek1f9s73dsgbk0` LIVE.
- [ ] Manually verify the three stations in a browser, including their raycast approach, cutscene playback/skip, HUD transition, save/reload and keyboard/controller/touch access.
- [ ] Continue beyond archive reconstruction toward the actual playable incident-era campaign. This part does not claim undocumented 2011 actions as playable canon.


## Part 55 — playable pre-launch / departure sequence
- [x] Gate the 2016 recovery opening behind three pre-launch physical checkpoints.
- [x] Add Navigation planning, Crew Quarters roster and Command Deck launch/orbit stations in existing world chunks.
- [x] Add readable source-qualified panels and explicit PRESERVE action.
- [x] Add chronological progression, destination guidance, strict restoration and separate local persistence.
- [x] Preserve old saves that already completed the 2016 recovery opening.
- [x] Add automated coverage for stage order, corrupt/out-of-order state, waypoints, panel content, source boundaries and cinematic gating.
- [x] Production gate: 1,294/1,294 tests, TypeScript and Vite passed; Render `dep-dcbh5jgae00c73fe4f70` LIVE.
- [ ] Manually verify prologue transition, room door access, panel reading/preserve, reload/resume and 2016 recovery transition.
- [ ] Continue into playable incident-era scenes only where source facts support them; keep adaptation separate from claimed source events.


## Part 56 production gate
- [x] Three ordered First Contact fieldwork consoles, explicit preservation and gated transition to the existing First Contact archive scene.
- [x] Regression tests updated for the new objective and mission fact contract.
- [x] Production gate: **1,300/1,300 tests passed**, TypeScript project build passed, Vite production build passed in 1.92s; Render deployment `dep-dcbhed60tbcc73935vq0` LIVE for `779b2670a542d413a646863465c19e594f85623e`.
- [ ] Manual browser and device acceptance.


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


## Part 59 — Post-game prerequisite integrity
- Audited the final debrief, evidence archive, post-game fragment catalog, epilogue gate and campaign final-review progression.
- Corrected `src/game/PostgameSystem.ts`: post-game restore/unlock now requires the debrief proof to be literal `true`; return-pulse recovery additionally requires literal `true` gallery-power proof. Attempting to re-unlock with a missing/invalid debrief proof now revokes stale unlock and recovered-fragment state instead of returning a previously unlocked state unchanged.
- Added three regression tests covering stale unlock revocation, strict boolean prerequisite proof and ensuring a revoked archive cannot expose the final epilogue.
- Production gate: 1,311/1,311 tests passed; TypeScript project build passed; Vite production build passed (96 modules transformed; 2.25s). Render deployment `dep-dcbhm473l46c738b5ef0` is LIVE for commit `045569589f65608efea55ce9dacccfd2654708e9`.
- No save-envelope schema change was needed. Existing valid saves retain their recovered fragment state when their debrief and gallery prerequisites remain valid.
- Manual browser progression, debrief UI interaction, save/reload across a real playthrough, final epilogue playback, controller/touch and accessibility acceptance remain NOT RUN.


## Part 60 — Final epilogue authorization
- Audited the ending path from final review through post-game fragment recovery and the epilogue UI.
- Corrected a final authorization gap: `getArchiveEpilogue` previously relied only on the post-game state’s unlocked flag and four recovered fragment IDs. It now requires an explicit debrief-completion proof at the final epilogue retrieval boundary; missing, false, or non-boolean proof fails closed.
- Updated both in-game epilogue retrieval paths to pass `debriefIsComplete(debriefState)`.
- Added two regression tests: all four fragments do not reveal the epilogue without literal `true` debrief proof, and omitted proof remains locked. Existing ending text and canonical selected-dossier outcomes were not changed.
- Production gate: 1,313/1,313 tests passed; zero failures; TypeScript project build passed; Vite production build passed (96 modules transformed; 1.52s). Render deployment `dep-dcbmc5t9lljc73doul5g` is LIVE for commit `2aee1f780620aba9af709cb721f84ad25c7c4c4b`.
- Manual browser epilogue interaction, full playthrough, save/reload and device/accessibility acceptance remain NOT RUN.


## Part 61 — Campaign cinematic chronology and resume integrity
- Audited the five-chapter mission sequence, authored cutscene catalog, physical objective handlers, pending cinematic resolver, save history restoration and player checkpoint integration.
- Fixed a real resumed-save chronology defect in `src/game/CinematicHistorySystem.ts`: later maintenance, life-support, relay, archive-reconstruction and final-ending cinematics can no longer overtake the immediately preceding completed story scene. In particular, a save with completed maintenance/electrical facts but unfinished pre-launch checkpoints cannot jump ahead of the 2016 recovery-opening cinematic.
- The sequence now requires recovery-opening before maintenance-case-review; maintenance-case-review before life-support-stable; life-support-stable before relay-return; relay-return before archive-reconstruction; and archive-reconstruction before final-archive-ending. Existing legacy combined-incident history migration remains intact.
- Added three resolver regressions and updated the runtime integration assertion for the stricter ending sequence.
- Production gate: 1,316/1,316 tests passed; zero failures; TypeScript project build passed; Vite production build passed (96 modules transformed; 1.52s). Render deployment `dep-dcbmdrbj11ns73dlsctg` is LIVE for commit `bc6cfd2b9070d5543712685aa8fc163921de98c0`.
- Manual browser playthrough, save/reload across a real campaign, cutscene skip/resume, controller/touch and accessibility acceptance remain NOT RUN.


## Part 62 — Safe checkpoint integrity during elevator travel
- Audited save-envelope validation, player checkpoint capture/restore, elevator landing persistence, cinematic playback timing and campaign objective restoration.
- Fixed a real mid-ride autosave hazard: the player controller changes its deck classification at the elevator midpoint, but the elevator's confirmed current landing remains the departure deck until arrival. Autosave now retains the last safe checkpoint while the elevator is moving, rather than recording an in-transit player/deck pair.
- Current version-18 save validation now rejects contradictory checkpoint/elevator deck identifiers. Matching upper- and lower-deck saves remain valid; legacy saves without the newer elevator location field continue through the existing compatibility path.
- Added regression coverage for both mismatch directions, matching deck pairs and checkpoint retention throughout elevator travel.
- Production gate pending final Render verification at time of documentation update. Manual browser save/reload during elevator travel, cutscene interruption/resume and controller/touch/accessibility acceptance remain NOT RUN.


### Part 62 production verification
- Render deployment `dep-dcbmfbd9lljc73dp0j8g` is LIVE for source/test commit `027b5e62d1d22884f02c40739bfeece11318c316`.
- Automated suite: 1,319/1,319 passed, zero failures.
- TypeScript project build passed; Vite production build passed (96 modules transformed; 2.04s).
- Manual browser elevator-travel save/reload, cinematic interruption/resume, controller/touch and accessibility acceptance remain NOT RUN.


## Part 63 — Interrupted cinematic playback recovery
- Audited the cinematic timeline, audio-pending pause behavior, skip completion, save envelope, chapter progression and load sequence.
- Fixed interrupted-playback loss: current saves now carry a validated optional cinematic snapshot containing scene ID, elapsed timestamp, camera origin and yaw. The snapshot is written when playback starts and again at each dialogue cue boundary; a resumed session restarts the saved scene at that checkpoint and replays the current cue cleanly.
- Completing or skipping a scene clears the in-progress snapshot and records the scene as completed through the existing progression path, preventing duplicate replay after an intentional skip.
- Invalid scene IDs, timestamps, camera coordinates and yaw values fail closed and do not create a malformed active scene. Older saves without the optional field remain compatible.
- Automated production gate: 1,322/1,322 tests passed, zero failures; TypeScript project build passed; Vite production build passed (96 modules transformed; 1.81s). Render deployment `dep-dcbmh9askpls73foq44g` is LIVE for commit `1ca4e3a3887651f0225c9b3247d45a9889a95c6f`.
- Manual browser reload mid-cinematic, voice-over interruption, skip/resume, full campaign save/reload, controller/touch and accessibility acceptance remain NOT RUN.


## Part 64 — Campaign and mission restoration after load
- Campaign objective and navigation guidance are now explicitly recomputed after save restoration and after the legacy crew-era migration. The displayed chapter, objective, destination and waypoint therefore derive from the restored mission facts instead of relying on a later gameplay-frame refresh.
- Interrupted cinematic recovery is now progression-gated: the saved scene ID must exactly match the earliest currently eligible unseen cinematic in the campaign queue. Unknown, stale, out-of-order or prerequisite-ineligible snapshots are discarded rather than jumping the narrative forward.
- A valid saved cinematic is resumed after playback functions are initialized; it does not begin before the restored campaign and crew-era state are ready.
- Automated production gate: 1,326/1,326 tests passed, zero failures; TypeScript project build passed; Vite production build passed (96 modules transformed; 1.78s). Render deployment `dep-dcbmjc1ksfps73calfh0` is LIVE for commit `38b1c77cbbe2b3640e5609ec090a4990c2f5ca4b`.
- Manual browser acceptance remains NOT RUN: reload at every chapter boundary, verify restored objective/waypoint against physical interactions, reload during each cinematic, and validate controller/touch/accessibility behavior.


## Part 65 — Mission progression integrity (completed)

- [x] Preserve the fixed four-transmission campaign requirement when old or malformed saves omit or corrupt `recordingsRequired`.
- [x] Prevent legacy values below four from reducing the required transmission count.
- [x] Add regression tests for missing, null, string, NaN, undersized and exact-threshold cases.
- [x] Verify full Render build and live deployment.
- [ ] Manually traverse the campaign, revisit earlier rooms, import/reload older saves, and validate controller/touch/accessibility behavior.

Verified build: 1,329/1,329 tests passed; TypeScript passed; Vite production build passed (96 modules, 1.53s). Render deployment `dep-dcbmnajtqb8s73fjcg20` LIVE.


## Part 66 — Objective and waypoint synchronization (completed)

- [x] Refresh mission objective and navigation guidance immediately after a physical crew recorder is recovered.
- [x] Keep the objective, destination label, directional cue and waypoint target based on the same updated recovered-record state.
- [x] Add a world-interaction integration regression test.
- [x] Verify full Render build and live deployment.
- [ ] Manually test each recorder pickup, revisit previously explored rooms, import/reload older saves, and validate controller/touch/accessibility behavior.

Verified build: 1,330/1,330 tests passed; TypeScript passed; Vite production build passed (96 modules, 3.56s). Render deployment `dep-dcc1ct95efls73a4otfg` LIVE.


## Part 67 — Campaign transition guidance synchronization (completed)

- [x] Refresh story objective and destination immediately after diagnostics terminal activation.
- [x] Refresh story objective and destination after maintenance-case evidence recovery.
- [x] Refresh navigation after fuse/coolant repairs and auxiliary/life-support/relay circuit activation.
- [x] Refresh navigation after incident archive activation.
- [x] Add world-integration regression coverage for all audited transitions.
- [x] Verify full Render build and live deployment.
- [ ] Manually traverse each stage, revisit earlier rooms, import/reload older saves, and validate controller/touch/accessibility behavior.

Verified build: 1,331/1,331 tests passed; TypeScript passed; Vite production build passed (96 modules, 1.63s). Render deployment `dep-dcc1et3tqb8s73822oq0` LIVE.


## Part 68 — Final investigation guidance synchronization (completed)

- [x] Refresh objective and destination after every chronology entry review.
- [x] Refresh guidance after each final debrief step and archive unlock.
- [x] Refresh navigation immediately when observation-array power changes.
- [x] Refresh the next archive destination after each recovered post-incident fragment.
- [x] Preserve the existing pending-ending cinematic trigger after the final fragment.
- [x] Add regression coverage for final-review state transitions.
- [x] Verify Render production build and live deployment.
- [ ] Manually complete the debrief, chronology, observation array and all archive fragments in-browser; verify ending playback and save/reload.
- [ ] Complete controller, touch and accessibility acceptance.

Verified build: 1,334/1,334 tests passed; TypeScript passed; Vite production build passed (96 modules). Render deployment `dep-dcc1miu7bikc738uier0` LIVE.


## Part 69 — Current save checkpoint integrity (completed)

- [x] Require a complete checkpoint in version-18 saves.
- [x] Require finite x, z and yaw values.
- [x] Require explicit valid checkpoint and elevator deck identifiers.
- [x] Reject checkpoint/elevator deck disagreement.
- [x] Preserve legacy version-15/16/17 compatibility.
- [x] Add regression coverage for missing and malformed current-version checkpoint fields.
- [x] Verify Render automated tests and production deployment.
- [ ] Manually test corrupted-save handling and checkpoint restoration on both decks.

Verified: 1,336/1,336 tests passed; TypeScript and Vite production build passed; Render deployment `dep-dcc1o0lg1s2s73ej7afg` LIVE.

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


### Part 77 — Performance optimization progress
- Completed one concrete upper-deck streaming correction: long transit-spine floor/ceiling and service runs are segmented into contiguous pieces no longer than 12 m and assigned to the existing local corridor chunks.
- Automated tests/build/deployment are verified (1,360 tests, TypeScript, Vite, Render LIVE). This does not complete performance optimization. Browser visual QA, first-open hitch measurements, frame-time/draw-call/GPU profiling, lower-deck audit and iPad testing remain open; the Three.js vendor chunk warning remains.


### Part 78 — Lower-deck streaming correction
- Completed a lower-deck chunk-ownership correction for long side bulkhead wall meshes: split each wall run on the exact corridor grid, retaining the full continuous collider and existing door gaps.
- Automated verification and Render deployment are complete (1,363 tests; TypeScript/Vite; LIVE). Full lower-deck visual QA, elevator transitions, first-open hitch measurements, GPU/frame-time profiling and iPad acceptance remain open. This does not complete overall performance optimization.


### Part 79 — world streaming consistency
- Completed shared half-open coordinate-to-chunk ownership for upper and lower corridor geometry. Exact shared boundaries can no longer be assigned to the preceding lower-deck chunk by an inclusive-end lookup.
- Automated tests/build and Render deployment verified. Remaining work includes actual visual transition acceptance, lower-deck elevator/door traversal, device profiling and the outstanding Three.js bundle advisory.


### Part 80 — hidden-room procedural effects
- Completed the engineering coolant-steam ownership correction: particle simulation is now attached to its existing room chunk and uses room-local coordinates. Continue auditing other procedural effects for scene-root ownership and hidden-room update leaks.
- Automated build and deployment verified: 1,368 tests passed, TypeScript/Vite passed, Render LIVE. Manual room/door transition acceptance remains outstanding; no measured performance gain claimed.


## Part 81 — streaming and animation audit
- [x] Explicitly associate visual crew apparitions with the room chunks that own their authored positions.
- [x] Skip per-frame apparition animation/reaction/footstep work while the owning room chunk is hidden; preserve routine-age progression and reset stale animation-budget state.
- [x] Add integration regression coverage.
- [x] Production gate passed: 1,369 tests, TypeScript and Vite build; gameplay commit `70cb125c47073e547cafc8de21a4bac99160ac39` deployed LIVE as `dep-dcc40kmc6qcc73a2h1s0`.
- [ ] Manually inspect apparition visibility at room-door transitions and profile supported devices.


## Part 82 — hidden-room lighting update audit
- [x] Gate observation-gallery main/emergency light intensity writes on gallery chunk visibility.
- [x] Gate engineering coolant alarm intensity writes on engineering chunk visibility.
- [x] Preserve existing power/alarm formulas and refresh on visible re-entry.
- [x] Add integration regression coverage.
- [x] Production gate passed: 1,370 tests, TypeScript and Vite build; gameplay commit `eced6ee31f751be5b8bfc7b8c7dc304911ecad5b` deployed LIVE as `dep-dcc42a6tlv9c73ev21ag`.
- [ ] Manually inspect lighting re-entry and profile supported devices.


## Part 83 — bounded open-door chunk retention
- [x] Stop open room/deck pressure doors from pinning distant chunks active after the player leaves.
- [x] Preserve existing doorway prewarm radii and player-occupancy rendering so chunks still activate before entry.
- [x] Cover room, command-deck and aft-service entrance behavior with unit/integration regression tests.
- [x] Production gate passed: 1,371 tests, TypeScript and Vite; gameplay commit `ddc3fd7d78b117a4d6ec3116afce3217637b0692` deployed LIVE as `dep-dcc4968u01pc73asqj70`.
- [ ] Manually inspect doorway visibility and re-entry transitions; profile first-open hitching, frame times, draw calls and memory on desktop/iPad.


## Part 84 — enforce the render pixel budget
- [x] Apply each tier's existing maximum drawing-buffer pixel count when selecting the initial renderer profile.
- [x] Recalculate pixel ratio after adaptive tier changes and viewport resize.
- [x] Add tests for low/balanced/high tiers, 4K viewport constraints, resize recalculation and missing viewport telemetry.
- [x] Production gate passed: 1,377 tests, TypeScript and Vite; commit `51bbc41f54c3499b6f617c42a0ef3ddef213581a` deployed LIVE as `dep-dcc4c410rdis73dpeah0`.
- [ ] Manually inspect resizing and profile transitions; capture real frame-time/GPU/memory measurements on desktop and iPad.


### Part 85 completed — static instance render-state compatibility
- Prevented static box meshes with different shadow flags, camera layer masks or frustum-culling policies from being merged into one shared-state `InstancedMesh`.
- Added four focused regression cases; full production suite passed 1,381/1,381 with TypeScript and Vite build. Render LIVE for `3aff89c042a6efdb05a9c78316b8bc11dd1ede1a`.
- Continue remaining visual/device QA separately; do not claim measured FPS/GPU gains from this correctness fix.


### Part 86 completed — static instance custom-render safeguards
- Preserved ordinary meshes that use custom depth/distance shadow materials or object-specific `onBeforeRender`/`onAfterRender` callbacks, preventing those behaviors from being lost during instancing.
- Added three regression tests; final production build passed 1,384/1,384 tests, TypeScript and Vite. Render LIVE for `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`.
- This is a rendering-correctness safeguard, not a measured FPS/GPU improvement.

### Part 87 — static instancing shadow callback correctness
- [x] Preserve source meshes with custom `onBeforeShadow` callbacks.
- [x] Preserve source meshes with custom `onAfterShadow` callbacks.
- [x] Add independent regression tests for both callbacks.
- [x] GitHub Actions production gate passed: 1,386 tests, TypeScript and Vite build.
- [ ] Obtain Render pipeline minutes and deploy/verify the exact final main revision.
- [ ] Perform manual browser shadow rendering inspection and desktop/iPad/controller acceptance; collect real performance measurements.


### Parts 93–95 — crew dialogue and relationship polish
- [x] Rewrite selected crew exchanges with more distinct, natural character phrasing without changing scene triggers or event order.
- [x] Deepen existing relationship milestone dialogue while preserving signal thresholds, IDs and save compatibility.
- [x] Add regression coverage for dialogue uniqueness and role-specific voice cues.
- [ ] Complete exact-revision CI verification and continue remaining narrative/audio acceptance work.
- [ ] Manual browser/device performance and spoken-voice acceptance remains outstanding; no user testing requested.


### Parts 96–98 — crew apparition model refinement
- [x] Part 96: add flight-suit construction details including closure, seams, harness webbing and pockets.
- [x] Part 97: add subtle facial planes and features to reduce the featureless mannequin appearance.
- [x] Part 98: add compact radio/life-support equipment, articulated fingers and boot soles.
- [x] Add source-level regression coverage for each authored model detail.
- [ ] Verify the exact final revision with the complete test, TypeScript and production build gate.
- [ ] Visual acceptance remains open: these remain translucent stylized apparitions, not photorealistic human character assets; recorded human voice acting is also still outstanding.


### Parts 99–101 — individual crew visual identity
- [x] Part 99: add rank bars, nameplates and role-specific uniform patches for the six established crew identities.
- [x] Part 100: add carried role equipment: commander slate, pilot navigation pad, medical scanner/sample vial, engineer wrench, science sensor case; Nicholas remains a radio-only presence by design.
- [x] Part 101: add subtle per-character silhouette/build profiles while retaining the shared rig, fade material and animation pivots.
- [x] Add regression coverage for role markings, equipment and silhouette profiles.
- [ ] Verify the final revision with GitHub Actions and check the Render deployment quota before reporting a live release.
- [ ] Photorealistic human models and recorded human voice performances remain future asset work.

- [x] Parts 99–101 automated verification: GitHub Actions run `48824131086` passed tests, TypeScript and production build at `37f60ed75732b45922a7ecde8e7e62da647b5d3a`.


### Parts 102–104 — audio readability and dialogue delivery
- [x] Part 102: stack up to three distinct nearby sound captions so rapid events do not overwrite one another; deduplicate repeated cues.
- [x] Part 103: scale caption display time with reading length and clamp the duration to a bounded range.
- [x] Part 104: give each crew voice a distinct conversational interline cadence and allow radio static to lead radio dialogue instead of overlapping it.
- [x] Add regression tests for caption aggregation, duration bounds, crew cadence uniqueness and radio pre-roll timing.
- [x] Verify full Actions suite, TypeScript and production build: Actions run `48824598561` passed 1,408 tests, TypeScript and Vite production build at `7662ea5a42e3aef894f6b46c4b247260637b4495`.
- [ ] Render deployment remains quota-blocked; recorded human voice acting and browser/device audio acceptance remain outstanding.


### Parts 105–107 — crew motion quality
- [x] Part 105: drive apparition micro-motion from encounter age instead of wall-clock time, keeping motion deterministic across animation-budget pauses.
- [x] Part 106: add a subtle, phase-distinct breathing motion to the shared crew torso pivot.
- [x] Part 107: scale breathing gently with fear and alarm so crew echoes communicate stress without exaggerated movement.
- [x] Add regression coverage for bounded breathing, inactive neutral pose and main-loop animation integration.
- [x] Verified revision `6191368cee7aaee50211deba7e9658e84be5545f`: GitHub Actions run `48825700528` passed 1,413 tests, TypeScript and Vite production build.\n- [ ] Render deploy remains subject to pipeline quota.


### Parts 108–110 — elevator ride refinement
- [x] Part 108: ease cabin vertical travel with a smooth acceleration/deceleration curve while retaining the existing travel-progress and landing state contract.
- [x] Part 109: expose a bounded cabin speed profile that starts/stops at rest and peaks through the middle of the shaft.
- [x] Part 110: modulate the elevator motor's pitch and gain from cabin speed, synchronized from the main update loop.
- [x] Add regression coverage for easing boundaries, speed symmetry, rest states and main-loop/audio integration.
- [x] Verify complete automated suite, TypeScript and production build: run `48827654970` passed 1,418 tests, TypeScript and Vite production build at `152db4219f784003eb2bd0c24d6c4eb5591d3424`.
- [ ] Render deployment remains subject to pipeline-minute quota.


## Parts 108–110 verification — 2026-12-11
- Verified cumulative revision `152db4219f784003eb2bd0c24d6c4eb5591d3424`; GitHub Actions run `48827654970` completed the test, TypeScript and production-build workflow successfully.
- Automated suite: **1,418 passed, 0 failed**.
- TypeScript check: passed.
- Vite production build: passed (built in 1.61 s).
- Earlier intermediate runs caught an easing-helper formatting issue and an incorrect velocity test bound; both were corrected before the passing cumulative run.
- Render automatic deployment remains blocked by `pipeline_minutes_exhausted`; this source revision is not claimed live.


## Part 111 — Incident reconstruction objective clarity
- [x] Keep First Contact progress continuous across its three ordered analysis passes and the physical archive-station review: the objective now advances through 0/4, 1/4, 2/4 and 3/4 instead of incorrectly resetting to 0/3 after the analysis bench work.
- [x] Preserve the existing ordered Ambush and Survival review progression (1/3 and 2/3 respectively).
- [ ] Verify the cumulative automated test, TypeScript and production-build gate.


## Part 111 — Incident reconstruction objective clarity (verified)
- [x] Keep First Contact progress continuous across its three ordered analysis passes and the physical archive-station review: 0/4, 1/4, 2/4 and 3/4 before the final station review.
- [x] Preserve the existing ordered Ambush and Survival review progression.
- [x] Regression coverage verifies each First Contact pass and subsequent incident-beat progression.
- [x] Production gate: **1,420/1,420 tests passed**, TypeScript passed, Vite production build passed (2.00 s), GitHub Actions run `48828522148`, source revision `085662947eb196d792ef37ac6ea8729e9724d3b5`.
- [ ] Render deployment and manual in-browser campaign acceptance remain open.
