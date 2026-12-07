# Test Plan

## Build and deployment
- [x] Earlier Render dependency install and TypeScript/Vite production build passed.
- [x] Latest production deploy for commit e45cad29d4b4839eb2091d47cccb8a7adb900f59 is LIVE.
- [ ] Add/verify automated CI build workflow.
- [ ] Resolve or measure Vite large-chunk advisory.

## Stage 3 controls
- [ ] Diagonal keyboard movement does not exceed cardinal speed.
- [ ] Releasing keys or losing browser focus does not leave movement stuck.
- [ ] Sprint and crouch transition smoothly without camera jitter.
- [ ] Player cannot tunnel through doors/walls at sprint speed.
- [x] Rebinding rejects duplicate keys and prevents captured keys leaking into gameplay (source reviewed; runtime test pending).
- [x] Persisted binding data is sanitized; reserved browser/system keys are rejected (source reviewed; runtime test pending).
- [ ] Defaults restore correctly in a live browser.
- [ ] Look sensitivity and invert-Y persist after reload.
- [ ] Gamepad reconnect/disconnect and deadzone work.
- [ ] Gamepad look speed remains stable at varying frame rates.
- [ ] Touch joystick and camera can be used simultaneously without cross-input scaling.

## Stage 4 environment
- [ ] Each room is accessible through its pressure door.
- [ ] Room geometry has no blocking prop in required doorways.
- [ ] Player remains inside floors/walls and can return to the spine.
- [ ] Door opening/closing collision updates correctly.
- [ ] Room-specific props and labels render without missing assets.

## Browser and device
- [ ] Menu loads without console errors.
- [ ] Inventory can be opened and closed with the inventory key/gamepad button while gameplay is active.
- [ ] Begin/continue, terminal, power panel, evidence pickup and inventory work.
- [ ] Reload preserves save flags and opened doors.
- [ ] Physical iPad landscape/portrait touch test.
- [ ] Physical Xbox-compatible controller test.

Do not mark an item passed until its test has actually been performed. Source-reviewed checks are not runtime acceptance tests.


## Hostile repeated-attack regression
- [x] Verify attack cooldown decreases by one simulation step per active tick.
- [x] Verify a second attack becomes available after cooldown expiry.
- [x] Verify attack sequence alternates from slash to lunge and applies the lunge's distinct damage value.
- [ ] Verify the full encounter in a real browser, including player movement, collision, hit feedback and difficulty balance.


## Survival/accessibility batch regression checks
- [x] Invalid/negative survival frame deltas are ignored.
- [x] Corrupt survival state is normalized before updates, damage and inventory changes.
- [x] Medical kits cannot revive zero-health states.
- [x] Health bands are stable/injured/critical at the documented thresholds.
- [x] Non-finite hazard coordinates cannot trigger coolant exposure.
- [x] Invalid hazard timing and cooldown values are normalized.
- [x] Damage feedback decay is consistent across frame rates.
- [x] Reduced-flashing opacity scaling is bounded and tested.
- [ ] Verify reduced-flashing preference persistence and HUD warning visually in browser.
- [ ] Verify screen-reader announcements and visual contrast with assistive technology.
- [ ] Test full death/restart/medkit/coolant encounter loop in a real browser.


## Input/movement reliability regression checks
- [x] Non-finite analog axes become neutral and scalar deadzone thresholds are bounded.
- [x] Radial deadzone suppresses diagonal drift and preserves analog direction.
- [x] Player movement/look reject malformed axes, deltas and invalid frame timing.
- [x] Movement acceleration/deceleration is tested across 30 Hz and 60 Hz updates.
- [x] Collision sweep still prevents body penetration with smoothed approach.
- [x] Input resets on blur and hidden-page transitions.
- [x] Touch joystick/look/sprint/crouch release on cancellation or lost pointer capture.
- [ ] Manually test Xbox-compatible controller reconnect and deadzone feel.
- [ ] Manually test iPad/phone joystick, look, sprint and crouch across orientation changes and app background/foreground.
- [ ] Perform browser playtest for camera comfort and movement tuning.


## Room ambience regression checks
- [x] Confirm all nine room profiles are available and distinct.
- [x] Verify port/starboard compartment mapping for quarters/navigation, medical/engineering and storage/signal lab.
- [x] Verify central transit spine and command deck boundaries.
- [x] Verify maintenance vent overrides room mapping.
- [x] Verify invalid coordinates fall back safely.
- [x] Verify danger intensity increases gains within bounded values.
- [x] Verify extreme/non-finite danger values are normalized.
- [ ] Manually listen to every transition and tune room levels on desktop/iPad/headphones.
- [ ] Verify ambience stops/mutes cleanly when audio is disabled and resumes without clicks.
- [ ] Verify room soundscape does not mask character dialogue or gameplay warning cues.


## Dialogue mix regression checks
- [x] Verify room ambience ducks during voice playback.
- [x] Verify a quiet ambience bed remains audible under dialogue.
- [x] Verify ambience restores after speech completion/cancellation.
- [x] Verify danger mix reserves headroom.
- [x] Verify invalid and out-of-range gains are bounded.
- [ ] Listen to every voice log against each room ambience on desktop, iPad and headphones.


## Mission progression regression checks
- [x] Diagnostics are the first required stage.
- [x] Maintenance evidence is required before engineering repair.
- [x] Fuse, auxiliary bus, coolant, life support and relay prerequisites are ordered.
- [x] All available crew transmissions form the final investigation stage.
- [x] Completion is withheld until every required recording is recovered.
- [x] Recording counts and progress are clamped against malformed values.
- [ ] Verify save/load and HUD objective synchronization in a live browser session.
- [ ] Play the complete objective chain from a fresh save through the final archive review.


## Post-incident investigation board regression checks
- [x] Empty archive shows no recovered evidence.
- [x] Maintenance case and recordings unlock only when collected.
- [x] Evidence is ordered consistently and duplicate IDs do not duplicate cards.
- [x] Hypothesis support, counter-indicators and missing evidence are calculated.
- [x] All five records are required for complete investigation status.
- [x] Evidence progress remains bounded from zero to one.
- [ ] Manually verify browser storage persistence and all five transcript links.
- [ ] Play through a fresh save and verify the final chronology unlock.


## Final debrief regression checks
- [x] Debrief starts with evidence preservation.
- [x] Incomplete archive cannot advance the debrief.
- [x] Review advances through chronology, assessment and closing in order.
- [x] Closing seals only after all four sections are visited.
- [x] A sealed report cannot be advanced again.
- [x] Restored state rejects invalid steps and visited values.
- [x] Progress is bounded across the four review sections.
- [x] Each hypothesis receives a distinct cautious assessment and unresolved conclusion.
- [ ] Manually test save/reload during each debrief step.
- [ ] Complete a fresh-save evidence recovery and final report walkthrough in desktop and touch layouts.


## Postgame gallery regression and acceptance checks
- [x] Gallery starts locked before debrief completion.
- [x] Unlock requires a sealed four-section debrief.
- [x] Fragment recovery requires both unlock and debrief completion.
- [x] Duplicate fragment recovery does not change state.
- [x] Unknown fragment IDs are rejected during restoration.
- [x] Postgame progress remains bounded and completes at all four fragments.
- [ ] Walk the player through the gate and validate collision/door occupancy behavior.
- [ ] Interact with all four archive fragments in-world and reload between discoveries.
- [ ] Validate the observation room location label and touch layout on physical hardware.


## Observation-array puzzle regression and acceptance checks
- [x] Array begins unpowered.
- [x] Out-of-order route action cannot skip isolation.
- [x] Correct three-stage sequence completes power restoration.
- [x] Incorrect action after partial progress resets the procedure.
- [x] Completed sequence cannot be altered.
- [x] Restored state clamps excessive values and rejects invalid completion flags.
- [x] Progress remains bounded between zero and one.
- [x] Return-pulse archive entry is present and distinct.
- [ ] Manually verify in-world switch animation, console button states and emergency-to-stable lighting.
- [ ] Verify return-pulse cache remains locked until power restoration and remains unlocked after reload.


## Postgame archive integrity acceptance
- [x] Every catalogued fragment passes the shared ID validator.
- [x] Unknown, malformed and non-string IDs are rejected.
- [x] All ordinary discoveries become available only after debrief completion.
- [x] Return-pulse remains locked until array restoration is complete.
- [x] Domain recovery rejects attempts to preserve return-pulse without array power.
- [x] Return-pulse can be preserved after array restoration.
- [x] Optional archive completion requires all four valid discoveries.
- [ ] Browser reload restores array state and physical lever appearance.
- [ ] New Recovery resets postgame state; Continue Recording preserves it.


## Environmental exploration survey
- [x] Catalog contains nine unique playable zones.
- [x] Each zone has an authored observation and source label.
- [x] Valid zone IDs are catalog-backed; unknown IDs are rejected.
- [x] Repeated discoveries are idempotent and do not create duplicate records.
- [x] Progress is normalized to the catalog and completion requires all zones.
- [x] Malformed, duplicate and unknown saved IDs are safely sanitized.
- [x] Archive lookup exposes only catalog-backed records.
- [x] Render production gate passes all 404 automated tests, TypeScript compilation and Vite build.
- [ ] Browser traversal unlocks the correct zone for each compartment.
- [ ] Survey progress survives Continue Recording and reload.
- [ ] New Recovery clears survey progress and the HUD counter.


## In-world crew memory stations
- [x] Six unique records map one-to-one to six crew identities.
- [x] Six stations are placed in six distinct compartments.
- [x] Record identifiers are catalog-backed; invalid IDs are rejected.
- [x] Recovery is idempotent and state restoration sanitizes unknown/duplicate IDs.
- [x] Progress is normalized and completion requires all six records.
- [x] Each recovered record routes to its matching character voice profile.
- [x] Render production build: 419/419 automated tests pass, TypeScript and Vite build pass.
- [ ] Manually interact with all six stations and verify the correct room placement.
- [ ] Test playback, stop, close and repeated playback on desktop and touch devices.
- [ ] Verify Continue Recording/reload persistence and New Recovery reset.


## Crew presence echoes
- [x] Six unique crew encounters map to six character identities.
- [x] Proximity detection rejects invalid coordinates and respects the bounded trigger radius.
- [x] Encounter recovery is idempotent and rejects invalid identifiers.
- [x] Save restoration filters invalid and duplicate identifiers.
- [x] Progress reflects unique recovered encounters only.
- [x] Render production gate: 434/434 tests pass, TypeScript and Vite build pass.
- [ ] Manually inspect each silhouette for occlusion, placement, scale and lighting.
- [ ] Listen to all six voice triggers and verify speech does not collide with other dialogue.
- [ ] Verify encounter persistence after reload and New Recovery reset on desktop and touch browsers.


## Crew apparition behavior regression checks
- [x] Behavior lifetime and fade are bounded.
- [x] Approach offset remains within its authored limit.
- [x] Apparitions orient toward finite player coordinates.
- [x] Invalid player coordinates and age fail closed.
- [x] Frame delta validation rejects malformed/negative timing.
- [x] Each of six crew members has a distinct gesture profile.
- [x] Gait settles after the approach phase.
- [x] Gesture releases during the fade phase.
- [x] Identical inputs produce deterministic poses.
- [ ] Inspect all six character rigs in a live browser at near/far distances.
- [ ] Verify gestures do not clip through room props or bulkheads.
- [ ] Verify voice playback, gesture timing and encounter fade remain synchronized.
- [ ] Test on desktop and iPad; profile frame cost with all six rigs present.


- [x] Ensure the ground-based CAPCOM character is not instantiated as a physical shipboard apparition.


## Crew routine and footstep checks
- [x] Routine lifetime and reveal/fade are bounded.
- [x] Short station path is bounded and eases into/out of walking.
- [x] Five onboard crew have distinct workstation task assignments.
- [x] Crew turn attention toward the player after the work phase.
- [x] Invalid position/time inputs fail closed; identical inputs are deterministic.
- [x] Footstep cadence accumulates, emits at most one step per frame, resets on stop and retains remainder.
- [ ] Inspect five paths in browser to ensure they remain clear of props and bulkheads.
- [ ] Verify work gestures align with the nearby console/valve/medical props.
- [ ] Listen to footsteps with game ambience and dialogue; validate distance/spatial behavior.
- [ ] Check desktop/iPad animation smoothness and touch controls during encounters.


## Context-aware crew reaction checks
- [x] Attention increases as the investigator approaches.
- [x] Crouching changes attention response.
- [x] Flashlight causes an echo to look away.
- [x] Sprinting nearby creates a startle response.
- [x] Enemy proximity creates fear and a distress cue.
- [x] Low health increases defensive reaction.
- [x] Each onboard crew warning line is distinct.
- [x] Cue state allows one warning and one distress escalation, but no repeated playback or downgrade.
- [x] Invalid distances and timing fail closed.
- [ ] Browser-test reactions against the actual enemy AI and lighting.
- [ ] Verify voice playback does not overlap key story dialogue or logs.
- [ ] Test audio cue audibility on desktop speakers, headphones and iPad.


## Crew emergency evasion and continuity
- [x] Active threat produces retreat away from hostile.
- [x] Retreat vector remains within 0.72m bound.
- [x] Fear scales retreat and distant threats do not cause evasion.
- [x] Retreat movement is smoothed and frame-delta bounded.
- [x] Evasion recovers to zero after threat passes.
- [x] Invalid coordinates, fear and delta fail closed.
- [x] Persisted distress cue does not replay after reload.
- [x] Persisted warning can escalate once to distress.
- [ ] Browser-test search/pursuit transitions and retreat path against real room geometry.
- [ ] Confirm echo footsteps and warning voices remain balanced with ambient audio.


## Crew alarm response
- [x] Coolant leak produces warning-level response.
- [x] Active hostile pursuit escalates to distress.
- [x] Each onboard crew member has a distinct emergency pose.
- [x] Alarm pose intensity fades in and interpolates without snapping.
- [x] Neutral state returns no emergency pose or voice cue.
- [x] Warning and distress lines are unique per crew member.
- [x] Alarm cue playback is gated until the echo is encountered.
- [x] Persisted cue gate prevents repeated warning/distress lines across reloads.
- [ ] Browser-test coolant leak and hostile pursuit simultaneously with player proximity and injury.
- [ ] Verify emergency dialogue does not mask mission recordings or critical objective audio.


## Crew coordination and cross-talk
- [x] Paired exchange remains locked until both echoes are encountered.
- [x] Exchange unlock works regardless of which participant is encountered second.
- [x] Each exchange uses two distinct character voice profiles.
- [x] Remote Nicholas participation is represented as radio dialogue.
- [x] Completed exchanges do not replay after saved-state restoration.
- [x] Invalid and unknown saved exchange IDs are discarded.
- [x] Multiple eligible exchanges involving one newly encountered crew member are returned in stable order.
- [x] Discovery and exchange dialogue are sent through one sequential speech queue.
- [ ] Browser-test actual speech queue ordering, interruption, disabled audio and reload behavior.


## Crew task response coverage
- [x] Six known task events map to authored crew response lines.
- [x] No response plays before its responsible echo is discovered.
- [x] Completed task events remain pending until the matching echo is discovered.
- [x] Multiple pending events unlock in deterministic order.
- [x] Duplicate task events and delivered responses are idempotent.
- [x] Malformed and unknown saved event IDs are discarded.
- [x] Task response playback is combined with existing dialogue/discovery speech.
- [ ] Browser-test all six gameplay event triggers and reload persistence.


## Adaptive crew behavior
- [x] Verify distinct baseline tasks for all five onboard crew.
- [x] Verify coolant emergency interrupts each role with its own task.
- [x] Verify auxiliary restoration changes Case and Darren tasks.
- [x] Verify life-support restoration changes Mateo's task.
- [x] Verify relay restoration changes Forrest and Joseph tasks.
- [x] Verify hostile pursuit raises urgency without setting coolant instability.
- [x] Verify unknown crew, malformed facts and invalid age fail closed.
- [x] Verify finite, bounded, deterministic outputs.
- [x] Run the complete repository test suite and production build: 626/626 tests pass; TypeScript and Vite pass.
- [ ] Manually inspect task-specific animation transitions and footstep cadence in browser.


## Persistent crew echo continuity
- [x] First encounter establishes task baseline without an immediate replay.
- [x] Active apparition task changes adapt in place.
- [x] Faded apparitions replay once for a new task.
- [x] Repeated/previously seen tasks do not replay again.
- [x] Each onboard echo has independent history; Nicholas remains radio-only.
- [x] Malformed IDs, tasks and save state fail closed; histories are bounded and deduplicated.
- [x] Verify serialization preserves one-shot replay history.
- [x] Run full suite, TypeScript and production build: 646/646 tests passed; TypeScript and Vite passed.
- [ ] Manually inspect replay visuals, timing, static cue, task animation, Continue Recording and New Recovery.


## Mission-aware paired crew scenes
- [x] Each scene requires its matching task event and both exact crew participants.
- [x] A scene completed before both echoes are discovered remains pending and releases on later discovery.
- [x] Scene order is deterministic and one-shot; repeated events do not duplicate delivery.
- [x] Auxiliary/coolant order selects the appropriate contextual variant.
- [x] Life-support/relay order selects the appropriate contextual variant.
- [x] Unknown participants/events and malformed saved state cannot unlock scenes.
- [x] Scene state survives serialization and only catalog IDs restore.
- [x] Nicholas Stewart is excluded from physical pair scenes.
- [x] Full suite, TypeScript and Vite verified: 670/670 tests passed; Vite build passed.
- [ ] Browser acceptance: voice sequencing, milestone triggers, delayed discovery, order variants, Continue Recording and New Recovery.


## Performance guardrails
- [x] Low-core/low-memory hardware selects conservative render quality.
- [x] Coarse-pointer devices avoid the highest-cost defaults.
- [x] High-capability desktop remains within bounded pixel-ratio and pixel-count targets.
- [x] Sustained slow frames lower quality one tier at a time.
- [x] Brief spikes do not cause quality oscillation; stable recovery is deliberately slow.
- [x] Invalid frame samples and incomplete device telemetry fail safely.
- [x] Raycast hit buffers and enemy collision output buffers can be reused without stale entries.
- [x] Final production suite: 691/691 tests passed; TypeScript and Vite passed.
- [ ] Browser/device profiling: measure frame-time distributions, FPS, GPU memory, draw calls, thermal behavior and long-session stability on desktop and iPad.


## Door-aware render streaming
- [x] Closed side-room chunks remain hidden when player is outside and away from their door.
- [x] Opening a door reveals only its matching room chunk.
- [x] Entering a room keeps it rendered even if its door closes behind the player.
- [x] Leaving and closing the door hides the room again.
- [x] Command deck and gallery use their own bulkhead gates and player-occupancy bounds.
- [x] Corridor chunks activate only within their near-field range.
- [x] Room geometry prewarms within the door approach radius while the door remains closed.
- [x] Invalid player coordinates fail closed; visibility updates report changes only when group state changes.
- [x] Production suite: 703/703 tests passed; TypeScript and Vite passed.
- [ ] Manual desktop/iPad checks: inspect every closed doorway for visible clipping, verify first-open hitch, cross all chunk boundaries in both directions, test door close while player inside, and profile GPU memory/FPS.


## Static geometry instancing
- [x] Compatible opaque boxes with shared parent/geometry/material form one instance batch.
- [x] Per-instance transforms preserve source positions under transformed parents.
- [x] Different room/corridor parents are never combined.
- [x] Protected interactive switches remain individually addressable.
- [x] Transparent geometry is excluded to avoid sorting changes.
- [x] Different geometry dimensions remain in separate batches.
- [x] Singletons remain ordinary meshes.
- [x] Cast/receive shadow flags are preserved.
- [x] Detached objects are not attached to the target scene by instancing.
- [x] Production suite: 713/713 tests passed; TypeScript/Vite passed.
- [ ] Browser acceptance: verify visual parity, switch manipulation, room visibility, shadows, collision and door transitions; record renderer.info draw calls and FPS on desktop/iPad.


## Runtime performance diagnostics checks
- Verify F3 toggles the developer overlay and leaves it hidden on startup.
- Verify 240-frame rolling sample capacity and p50/p95/p99/max calculations.
- Verify draw-call, triangle, geometry and texture counters reflect the latest renderer sample.
- Verify chunk transition count, duration and visible chunk count update only on visibility changes.
- Verify disabled diagnostics do not sample frame/render telemetry and the overlay updates no more than twice per second.
- Manually profile desktop and physical iPad; compare corridor traversal, first room reveal and hostile pursuit. Automated tests do not establish device FPS.


## Corridor lighting budget checks
- Verify lights inside 24 m activate and distant lights remain disabled.
- Verify enabled lights remain active until they exceed the 27 m exit radius; inactive lights must not activate before entering 24 m.
- Verify the 19 ceiling and 14 alarm lights are included in the budget.
- Verify the F3 overlay reports the active corridor-light count and remains hidden by default.
- Manually compare doorway, warning-light and corridor illumination at several positions on desktop and iPad; check for visible light popping and frame-time changes.

## Distance-tiered rig animation checks
- Verify near rigs update every frame; mid and far tiers throttle to 30 Hz and 15 Hz.
- Verify hysteresis around each tier boundary and immediate pose refresh after leaving the culled range.
- Verify invalid distance/delta inputs fail closed and accumulated elapsed time is bounded.
- Verify crew echo ages continue while distant rigs are culled; returning to range does not restart or extend an apparition's lifetime.
- Verify enemy AI, pathing, collision, attack damage and audio continue while its visual rig is culled or throttled.
- Manually inspect pose continuity, attack telegraphs, vent crawl, fade timing and desktop/iPad frame-time using F3. Automated tests do not establish a real FPS improvement.

## Shared material cache and preload performance
- Verify identical material descriptors reuse the same object and distinct keys remain isolated.
- Verify cache factories run only on misses and thrown factories can be retried safely.
- Verify material-cache hit and unique counts are stable and appear in F3.
- Verify animated crew apparition materials remain independent and per-character opacity does not bleed.
- Verify static instancing totals are reported accurately and unchanged by diagnostic resets.
- Verify room preload exact-radius, diagonal-boundary and just-outside points match the prior circular behavior.
- Profile actual material count, draw calls, GPU time and frame-time on desktop and physical iPad before claiming measurable gains.


## Static shadow-budget regression
- [x] Keep substantial structural walls, floor slabs, doors and large cabinets eligible for shadow casting.
- [x] Exclude thin floor plates, trim, cable strips and small indicators.
- [x] Reject non-finite and degenerate dimensions safely.
- [x] Report eligible/excluded static box counts in F3 diagnostics.
- [ ] Visually inspect corridor, room and door shadows on desktop and iPad with shadow maps enabled.


## Room harmonic ambience regression
- [x] Validate finite, positive harmonic frequencies and gains for all nine rooms.
- [x] Verify key rooms have distinct harmonic signatures and engineering has a stronger mechanical layer than crew quarters.
- [x] Verify danger modulation and malformed danger input handling.
- [x] Verify room coordinate and vent override mapping.
- [ ] Listen-test for audible room distinction without masking dialogue, enemy cues or footsteps on desktop and iPad.


## Radio-linked voice delivery regression
- [x] Confirm Joseph and Nicholas receive radio delivery metadata while onboard crew do not.
- [x] Verify radio pre-roll and interline pause exceed direct dialogue timing.
- [x] Verify every profile's pre-roll, pause and gain remain within bounds.
- [x] Verify delivery metadata is deterministic and profile-specific.
- [ ] Listen-test static-to-speech transitions, voice selection, speech intelligibility and cancellation/restart on desktop/iPad.


## Directional hostile audio regression
- [x] Left/right hostile positions produce corresponding stereo pan.
- [x] Front/back hostile positions center the pan.
- [x] Pan follows player camera yaw.
- [x] Invalid and extreme coordinates resolve to finite bounded values.
- [x] Coincident listener/source positions center the pan.
- [ ] Verify perceived direction on desktop headphones, speakers and mono fallback devices.


### Directional hostile audio
- Automated: left/right pan, centered front/rear, camera yaw rotation, malformed/extreme coordinates, and coincident positions.
- Integration: verify hostile oscillator and transient noise share a connected panner; verify mono fallback where StereoPannerNode is unavailable.
- Manual pending: headphones and speakers, browser compatibility, perceived localization while moving/turning, and obstruction/distance interaction.

### One-shot audio graph lifecycle
- Verify oscillator-only cues disconnect their graph after `ended`.
- Verify transient cues wait for both oscillator and noise source before disconnecting shared nodes.
- Verify duplicate end callbacks and individual disconnect errors cannot double-clean or interrupt remaining cleanup.

### Character voice playback resilience
- [x] Verify punctuation/spacing variants in crew speaker aliases.
- [x] Verify control characters and bracketed stage cues are removed without merging words.
- [x] Verify long dialogue and oversized tokens are split into bounded utterances.
- [x] Verify speaker identity is preserved for every chunk.
- [x] Verify preferred English voice selection, language fallback and no-English-voice behavior.
- [x] Verify watchdog duration scales with text length and is bounded for malformed rates.
- [ ] Integration: verify end/error/watchdog callbacks advance at most once; stop/replay invalidates pending timers and stale utterance callbacks (source-level implementation; browser runtime QA pending).
- Automated helper tests: **10/10 passed** within the 824-test suite; TypeScript and Vite passed. Manual pending: compare all six voices, radio static, long recordings and cancellation across supported browsers/devices.

## Character voice playback resilience
- [x] Speaker aliases tolerate punctuation and spacing variations.
- [x] Spoken text strips control characters and stage cues.
- [x] Preferred English voice selection and fallback behavior are covered.
- [x] Long dialogue is split into bounded utterances while retaining speaker identity.
- [x] Watchdog duration scales with text length and remains bounded.
- [ ] Verify actual speech output, voice selection and interruption on supported desktop browsers.
- [ ] Verify audio output on iPad and external speakers/headphones.


## Emergency battery-cell regression coverage
- Verify a single recovered cell restores 50 charge points without exceeding 100%.
- Verify repeated recovery is rejected and the pickup flag persists across save/load.
- Verify New Recovery resets the pickup flag.
- Verify malformed charge values normalize safely and the input object is not mutated.
- Manual storage-room pickup and reload acceptance remains required.

## Environmental and resource warning tests
- [x] Coolant approach, danger and exposure thresholds.
- [x] Coolant warning hysteresis, escalation-only messages, exit and repair clearing.
- [x] Invalid coordinate and frame-delta handling for hazard warning state.
- [x] Flashlight low, critical and empty thresholds; transition-only alerts.
- [x] Recharge hysteresis and malformed charge fallback.
- [ ] Manually verify toast readability and timing during live movement through engineering.
- [ ] Verify battery warnings do not overlap the depletion shutdown message during play.


## Maintenance-vent air reserve regression checks
- [ ] Enter a vent and confirm AIR appears in the HUD; exit and confirm it hides.
- [ ] Confirm reserve drains only while inside the duct and recharges outside.
- [ ] Confirm 35%, 15%, and 0% warning transitions each occur once and do not flicker near thresholds.
- [ ] Confirm warning transitions play the alarm cue when game audio is enabled.
- [ ] Confirm depleted air causes periodic health damage only while still in the duct.
- [ ] Confirm exiting immediately stops respiratory damage and clears its partial interval.
- [ ] Repeat on desktop, iPad touch controls, and gamepad; verify no movement or chunk-streaming regressions.


## Engineering circuit calibration checks
- [ ] Confirm auxiliary, life-support, and relay each show a different five-pulse pattern.
- [ ] Confirm the pattern is visible during observation and hidden once input begins.
- [ ] Enter the correct five inputs and confirm only the selected circuit activates.
- [ ] Enter an incorrect input and confirm partial progress resets and the pattern is shown again.
- [ ] Confirm three errors lock the challenge until reset.
- [ ] Confirm reset starts a fresh observation phase for the same circuit.
- [ ] Confirm unavailable circuits remain disabled by the existing engineering interlocks.
- [ ] Test mouse, keyboard-accessible buttons, and iPad touch targets; verify panel scrolling and small-screen layout.

## Corridor decompression breach
- [ ] Approach the breach and confirm the initial pressure warning appears once.
- [ ] Remain in the breach zone and confirm the suit-strain warning follows the grace period.
- [ ] Confirm health damage is periodic rather than applied every frame.
- [ ] Leave the zone and confirm exposure resets and the warning clears.
- [ ] Interact with the pressure-seal control from a safe position and confirm the breach is isolated.
- [ ] Confirm the repaired breach remains safe after Continue Recording and resets on New Recovery.
- [ ] Verify the breach cannot kill the player after the death state is already active; test mouse, keyboard, touch and gamepad interaction.

## Six room-local forensic discoveries
- [ ] Open each side-compartment pressure door and verify its evidence station is visible only with the matching room chunk.
- [ ] Confirm each station is reachable and its prompt names the correct record.
- [ ] Recover each of the six unique records and verify the survey archive displays its exact note and location.
- [ ] Re-interact with a recovered station and verify it cannot duplicate the record or spam recovery audio.
- [ ] Reload/Continue and verify records remain recovered; start New Recovery and verify they reset.
- [ ] Verify opening/closing the survey archive pauses/resumes the simulation and Escape closes it.
- [ ] Test keyboard/mouse, touch, and gamepad interaction on supported devices.

## Live dialogue subtitles
- [ ] Play a single character voice line and confirm the matching speaker label and spoken words appear.
- [ ] Play multi-line dialogue and verify captions follow the actual speech order without overlap.
- [ ] Stop playback, disable audio, or close a voice panel and verify captions clear immediately.
- [ ] Disable and re-enable subtitles; verify the setting persists after reload.
- [ ] Check long dialogue wrapping on desktop and narrow touch screens.
- [ ] Verify `aria-live` announcements with a screen reader and confirm subtitles do not obscure essential controls.

## Hidden-chunk procedural effect budget
- [ ] Observe coolant steam while engineering is visible and confirm the effect animates.
- [ ] Leave engineering with its pressure door closed and confirm the chunk hides without continuing steam-buffer updates (use F3 diagnostics/profiling where available).
- [ ] Re-enter engineering and confirm the steam resumes without a visible reset or hitch.
- [ ] Repair coolant and confirm the steam remains hidden regardless of chunk visibility.
- [ ] Compare desktop/iPad frame-time and GPU behavior before/after on representative hardware.

## Power-state compartment lighting
- [ ] Start a New Recovery and confirm compartments use dim emergency lighting.
- [ ] Restore auxiliary power and confirm the six room lights transition to intermediate output with emergency tint reduced.
- [ ] Stabilize life support and confirm normal compartment output returns.
- [ ] Continue a saved game at each power tier and verify the correct lighting is restored immediately.
- [ ] Start New Recovery from a fully powered save and confirm emergency lighting returns.
- [ ] Check medical-bay color identity and overall horror readability on desktop and iPad; verify no light flicker or transition hitch.

## Engineering fault telemetry
- [ ] Open engineering before repairs and confirm all five fault cards show the expected initial state.
- [ ] Replace the fuse and verify fuse continuity clears while the auxiliary bus remains pending.
- [ ] Restore auxiliary distribution and verify coolant guidance changes to the bypass action.
- [ ] Restore coolant flow and verify the life-support regulator becomes ready for calibration.
- [ ] Stabilize life support and verify the relay card requests calibration.
- [ ] Energize the relay and confirm all five cards show nominal states.
- [ ] Continue from saves at different stages and verify diagnostic cards match restored state.
- [ ] Check narrow-screen readability, keyboard/touch operation, and screen-reader announcements.

## Final archive ending
- [ ] Confirm the final-report button remains locked until all four postgame fragments are recovered.
- [ ] Confirm the fourth fragment is unavailable until gallery-array power is restored.
- [ ] Recover the fourth fragment and verify the final-report action appears.
- [ ] Open the epilogue and verify it preserves unresolved status and does not assert a definitive cause or unsupported crew outcome.
- [ ] Use Escape to close the epilogue and confirm the gallery remains playable.
- [ ] Return to title and verify simulation stops, Continue remains available, and the completed archive persists after reload.

## Save backup export/import
- [ ] Export a save after collecting records and completing partial mission progress; verify a JSON file downloads.
- [ ] Import the exported file in the same browser and verify progress/settings restore after reload.
- [ ] Import a backup into a clean browser profile and verify Continue, crew records, exploration, forensic discoveries, gallery, and settings restore.
- [ ] Reject malformed, unsupported-version, wrong-namespace, and oversized files without changing current progress.
- [ ] Cancel the replacement confirmation and verify current progress remains untouched.
- [ ] Simulate localStorage quota/write failure and verify rollback restores the previous key set where possible.
- [ ] Test Safari desktop and iPad/iPhone file picker/download behavior.

## Environmental sound captions
- [ ] Trigger a door, repair, pickup, injury, alarm, radio static, and vent scrape; verify the corresponding caption.
- [ ] Trigger hostile footsteps to the left and right and confirm camera-relative direction labels.
- [ ] Trigger search, pursuit, attack windup, impact, and breathing cues; verify captions are readable and do not flood the HUD.
- [ ] Disable sound captions and confirm all captions hide; re-enable and verify the setting persists after reload.
- [ ] Disable game audio and confirm active sound captions clear.
- [ ] Verify captions clear after their timeout and after audio disposal/restart.
- [ ] Test `aria-live` announcements, contrast, overlap, and mobile layout with a screen reader.

## Aft service wing
- [ ] Restore auxiliary power and verify the AFT SERVICE ACCESS bulkhead unlocks; confirm it remains locked before auxiliary power.
- [ ] Enter the armory, cargo bay, security station, airlock, escape-pod bay, and auxiliary-power room; verify all doors, interactions, collisions, labels, and room ambience.
- [ ] Close the access bulkhead and verify aft corridor chunks remain hidden from the main deck; approach to verify only the entrance chunk prewarms.
- [ ] Walk the aft corridor and confirm six 12 m chunks load locally; verify side rooms stay hidden behind their own doors.
- [ ] Confirm enemy navigation respects the expanded aft hull and cannot bypass the closed bulkhead.
- [ ] Verify all six new survey records unlock only when their rooms are entered and persist after reload.
- [ ] Inspect actual FPS, memory, first-open hitching, and lighting on desktop and iPad.

## Inventory loadout
- [ ] Open inventory with 0, 1, and 2 medical kits and verify slot counts.
- [ ] Confirm maintenance key, voice recordings, forensic records, and crew memories are protected, weightless archive items.
- [ ] Use a medical kit while inventory is open and verify health, quantity, and slots refresh without closing the panel.
- [ ] Confirm malformed inventory entries are ignored and over-capacity states are reported rather than silently deleting items.
- [ ] Test the eight-slot capacity with future weapon, ammunition, and tool items before enabling those pickups.

## Aft forensic archive
- [ ] Recover each of the six new records from its physical station and verify the archive counter advances from 6 to 12.
- [ ] Confirm armory ledger wording does not infer a weapon identity or combat outcome from incomplete entries.
- [ ] Confirm the escape-pod register states one launch consistent with the selected ending and does not unlock an alternate outcome.
- [ ] Verify all twelve records persist after Continue, export/import backup, and New Recovery reset.
- [ ] Verify each station remains hidden behind its room door and is excluded from raycasts while its room chunk is hidden.


## Final archive-ending cinematic — Part 31
- [x] Final cinematic is registered as the seventh authored scene.
- [x] Pending-scene resolver gates it on all four post-game fragments.
- [x] Final-fragment collection requests ordered pending-scene playback.
- [x] Automated acceptance covers five chapters, 11 chronology entries and seven cinematic beats.
- [ ] Play the final fragment collection in a real browser and verify the 10-second cinematic, subtitles, speech, skip behavior and return to the archive panel.
- [ ] Reload before the fourth fragment, after the fourth fragment, and after ending playback; verify the ending cannot be bypassed or replayed unintentionally.


## Early-campaign crew storytelling — Part 32
- [x] Maintenance-case recovery records a Case/Darren scene event and queues it until both echoes are encountered.
- [x] First unique crew transmission records a Forrest/Mateo scene event and queues it until both echoes are encountered.
- [x] Dialogue, scene uniqueness, pending task responses and relationship signals have automated regression coverage.
- [ ] In browser, recover the maintenance case before and after meeting both echoes; confirm the scene plays once when both are known.
- [ ] In browser, recover the first transmission before and after meeting both echoes; confirm the scene plays once and its lines are delivered with the correct character voices/subtitles.
- [ ] Reload after each story event but before meeting the second echo; verify the pending scene survives save/reload.
- [ ] Verify no crew status, missing reply, or signal hypothesis is upgraded to a confirmed fact by the new dialogue.


## Chapter 1 and Chapter 2 narrative expansion — Part 33
- [x] Terminal interaction records the diagnostics-read event and requests the CAPCOM response.
- [x] Case/Nicholas scene waits for both required crew echoes and is delivered once.
- [x] Life-support restoration can deliver the additional Darren/Mateo scene when both echoes are known.
- [x] New relationship arcs are covered by automated tests.
- [ ] Play Chapter 1 from a clean save; read the terminal before and after discovering Case and Nicholas; verify the pending scene survives reload and plays once.
- [ ] Play Chapter 2 in both available engineering orders; confirm the life-support handoff reflects pressure and sample validation without altering the repair prerequisites.
- [ ] Confirm speech, subtitles, radio filtering, skip behavior and audio queue order in a real browser.
- [ ] Complete Chapter 1 and Chapter 2 with keyboard/mouse, controller and touch inputs.


## Environmental exploration and forensic cross-references — Part 34
- [x] Six evidence pairings unlock only when both physical records have been recovered.
- [x] Player explicitly reviews each unlocked comparison; reviewed state is separately persisted and sanitized.
- [x] Conclusions and analyst prompts preserve uncertainty and the selected single ending.
- [x] Armory, Cargo Bay, Security, Airlock, Escape Pod Bay and Auxiliary Power map to six distinct survey IDs.
- [x] Unit and source-integration tests cover pair unlocking, review guards, restoration, room mapping and runtime wiring.
- [ ] Recover both source records for each pair in browser and verify the corresponding review unlocks.
- [ ] Review cross-references, reload the game and confirm completed analysis remains recorded without duplicating evidence.
- [ ] Visit all six aft rooms and verify each room increments its own survey entry, including after reload.
- [ ] Verify exploration journal layout and review buttons at desktop, iPad/touch and controller input sizes.


## Interactive lower-deck environmental inspections — Part 35
- [x] Six unique inspection entries cover the six aft-deck compartments.
- [x] WorldBuilder places an interactable inspection target in each matching room.
- [x] Main runtime records inspection interaction and opens the updated Vessel Survey journal.
- [x] Inspection state uses its own persistence key and filters malformed/duplicate restored IDs.
- [x] Unit and world-integration tests cover catalog uniqueness, persistence, completion and all six station placements.
- [ ] Physically approach and interact with all six stations in a live browser.
- [ ] Confirm station hitboxes are reachable and do not overlap forensic evidence targets or obstruct room traversal.
- [ ] Reload after inspecting each station and verify the journal retains all six observations without changing forensic or campaign state.
- [ ] Verify journal readability and interaction on desktop, iPad/touch and controller layouts.


## Optional lower-deck inspection guidance — Part 36
- [x] HUD shows a separate optional survey objective only when auxiliary power is online and the player is inside the aft/lower service deck.
- [x] Waypoint resolver selects the nearest uninspected station from the six authored hitbox coordinates.
- [x] Guidance advances when an inspection is recorded and reports completion after all six.
- [x] At-location guidance avoids a false compass direction when within the arrival threshold.
- [x] Unit tests cover visibility gates, nearest station, advancing waypoint, invalid coordinates, completion and empty remaining list.
- [x] Integration test verifies the resolver and optional HUD are wired into the active game.
- [ ] Manually walk the lower deck and compare each displayed direction/distance with the physical station.
- [ ] Verify optional survey appears/disappears correctly on deck entry/exit and does not replace the mandatory campaign objective.
- [ ] Verify HUD layout at desktop, iPad/touch and controller resolutions.


## Part 37 — Vertical lower deck and elevator
- [x] Lower-deck geometry is parented below the upper deck at Y = -8.
- [x] Lower-deck collision volumes use the same vertical offset.
- [x] Chunk visibility is deck-aware at identical horizontal coordinates.
- [x] Elevator state tests cover travel, return travel, empty-cabin calls, busy-state rejection and malformed restore.
- [x] All landing/cabin controls require auxiliary distribution.
- [x] Integration tests cover the auxiliary-power interlock.
- [x] Elevator motor audio starts/stops with travel and the cabin carries its point light.
- [x] Save version 18 stores the elevator landing separately from the player's deck and accepts legacy versions 15–17.
- [x] Integration tests cover checkpoint restore and independent elevator landing persistence.
- [ ] Manually ride from upper to lower deck and back; verify cabin alignment with both floors.
- [ ] Manually call an empty cabin from both landings and verify the player stays on the calling deck.
- [ ] Verify panels remain disabled before auxiliary distribution and become usable after restoration.
- [ ] Verify the shaft cannot be entered/fallen through while the cabin is away or travelling.
- [ ] Save/reload with the player and elevator on different decks; verify both restore to their saved locations.
- [ ] Verify chunk transitions, audio/light, physical hitboxes, controller/touch and responsive HUD in a browser.


## Part 39 — lower-deck campaign acceptance
Automated coverage:
- [x] Four crew transmissions must be recovered before the lower-deck objective becomes active.
- [x] Malformed or truthy non-boolean checklist state cannot bypass the mission gate.
- [x] The checklist gate must complete before final investigation can begin.
- [x] Story guidance points to the existing Escape Pod Bay checklist station.
- [x] World integration verifies the aft-room, checklist ID and inspection-station placement.
- [x] Chapter 4 includes the lower-deck stage while the five-chapter campaign order remains unchanged.

Manual browser acceptance still required:
- [ ] Complete the four crew transmissions in a fresh save and verify the HUD switches to the lower-deck checklist objective.
- [ ] Verify the upper call panel, elevator boarding, travel and lower landing gate.
- [ ] Follow the aft service corridor to the Escape Pod Bay and confirm the checklist station is visible and interactable.
- [ ] Inspect the checklist and confirm the HUD immediately advances to Chapter 5 / final investigation.
- [ ] Reload with the checklist already inspected and confirm the objective does not reappear.
- [ ] Verify controller, touch and responsive HUD behavior during the lower-deck mission.


## Part 40 — cinematic progression acceptance
Automated coverage:
- [x] Archive reconstruction requires all four crew transmissions.
- [x] Archive reconstruction also requires the mandatory Escape Pod Bay checklist.
- [x] Incident reconstruction cannot leap ahead of an unseen archive-reconstruction cinematic when the lower-deck prerequisite is missing.
- [x] Final transmission does not directly start the cinematic over the recording journal.
- [x] Recording and inspection journal dismissal request pending cinematic resolution.
- [x] Escape-key dismissal requests pending cinematic resolution.
- [x] Chapter 4 narrative describes the checklist-before-cinematic order.

Manual browser acceptance still required:
- [ ] On a fresh save, recover the first three transmissions and confirm no archive-reconstruction cinematic plays.
- [ ] Recover the fourth transmission; verify the lower-deck objective appears and the recording journal remains usable.
- [ ] Preserve the Escape Pod Bay checklist; verify the inspection journal stays usable until closed.
- [ ] Close the journal with its close button and separately with Escape; verify the cinematic starts only after dismissal.
- [ ] Verify the cinematic cues/audio, natural completion and skip; confirm the next eligible scene order.
- [ ] Reload with the checklist already recovered and confirm no objective regression or duplicate cinematic.
- [ ] Verify controller/touch and responsive overlay behavior.

## Part 41 — cinematic speech synchronization acceptance
Automated coverage:
- [x] Pending speech holds elapsed camera time at the current value.
- [x] Completing speech allows the clock to resume from the exact held timestamp.
- [x] Frame delta, elapsed time and duration are safely bounded.
- [x] Invalid elapsed/delta values cannot move the clock backwards or outside the scene.
- [x] Runtime passes a completion callback per cue and releases only the matching active cinematic.
- [x] Skip remains wired to finish the active scene and cancel its pending speech.
- [x] Full production build: 1,226/1,226 tests, TypeScript and Vite passed.

Manual browser acceptance still required:
- [ ] Test a long spoken cue and confirm the next cue waits until it finishes.
- [ ] Confirm camera motion pauses during speech and resumes smoothly afterward.
- [ ] Confirm subtitles remain synchronized with the spoken line.
- [ ] Disable audio and confirm scenes continue at normal camera timing.
- [ ] Skip while speech is active and confirm no delayed speech or duplicate scene.
- [ ] Verify controller/touch skip interaction and responsive cinematic overlay.

## Part 42 — cinematic character attribution acceptance
Automated coverage:
- [x] Case D. Baker resolves to the canonical speaker label.
- [x] Forrest Waldron resolves to the canonical speaker label.
- [x] Joseph J. Bartolozzi resolves to the canonical speaker label.
- [x] Nicholas Stewart resolves to the canonical speaker label.
- [x] Every authored cinematic cue uses a known speaker identity.
- [x] Runtime updates speaker attribution with the matching cue.
- [x] Speaker and dialogue captions expose polite live-region semantics.
- [x] Speaker attribution styling exists in the cinematic visual system.
- [x] Full production gate: 1,230/1,230 tests, TypeScript and Vite passed.

Manual browser acceptance still required:
- [ ] Play all seven cinematic scenes and confirm each speaker label matches the audible character.
- [ ] Confirm speaker attribution changes at each cue without stale names between scenes.
- [ ] Toggle general dialogue subtitles off and on; confirm the cinematic attribution and dialogue caption remain readable and not duplicated awkwardly.
- [ ] Check narrow desktop and mobile/tablet layouts for clipping or overlap.
- [ ] Check screen-reader announcements for speaker and dialogue changes without repeated announcement loops.

## Part 43 — dialogue subtitle identity acceptance
Automated coverage:
- [x] Case D. Baker full-name attribution.
- [x] Forrest Waldron full-name attribution.
- [x] Mateo O. Algo full-name attribution.
- [x] Joseph J. Bartolozzi full-name attribution.
- [x] Darren Watkins Jr. full-name attribution.
- [x] Nicholas Stewart full-name attribution.
- [x] Every voice label matches the canonical CrewSystem roster.
- [x] Non-roster speaker fallback remains readable.
- [x] Spoken-text sanitizer remains unchanged.

Manual browser acceptance:
- [ ] Trigger at least one direct crew dialogue and one radio dialogue for each applicable speaker.
- [ ] Confirm the full-name caption matches the audible voice and clears after speech.
- [ ] Toggle subtitles off/on and confirm captions respect the existing preference.
- [ ] Verify mobile layout and assistive-technology announcements.

## Part 44 — final debrief chronology gate
Automated coverage:
- [x] Evidence section can advance to chronology after the five-file archive is complete.
- [x] Chronology section cannot advance when chronology proof is false.
- [x] Chronology section cannot advance when the proof argument is omitted.
- [x] Chronology section advances only when explicit proof is true.
- [x] Assessment and closing sections retain their existing order.
- [x] Restored debrief progress remains canonicalized by the existing restore logic.
- [x] Full production gate: 1,233/1,233 tests passed; TypeScript and Vite production builds passed; Render LIVE at dep-dcbe75fb9u1s73fndvhg.

Manual acceptance:
- [ ] Fresh save: recover five files, review all 11 chronology entries, then complete the four debrief sections.
- [ ] Attempt to continue the chronology debrief before all entries are reviewed; confirm it remains locked.
- [ ] Save/reload partway through chronology review and confirm reviewed entries persist.
- [ ] Save/reload during the debrief and confirm the next valid step is restored.


## Part 45 — chronology evidence context
Automated coverage:
- [x] Four recovered crew records are recognized as preceding the dossier's 07:30 incident recording.
- [x] Record ordering follows each record's timestamp.
- [x] Equal/later and malformed timestamps are excluded.
- [x] Other chronology entries receive no unsupported evidence links.
- [x] Empty inputs produce no panel and the source catalog is not mutated.
- [x] UI copy explicitly avoids causal and sequence claims.
- [x] Production gate: 1,241/1,241 tests passed, 0 failed; TypeScript and Vite production builds passed; Render LIVE at dep-dcbedi7n46os73eukj10.

Manual acceptance:
- [ ] Open the Mission Chronology archive and inspect the added context panel on desktop.
- [ ] Verify all four timestamps, speaker labels and locations are readable without clipping.
- [ ] Verify responsive layout on tablet/small viewport and keyboard navigation through the timeline.
- [ ] Confirm the panel appears only with the incident-recording entry and does not alter review progress.


## Part 46 — discovery-gated chronology
Automated coverage:
- [x] Only the supplied recovered-record set can appear in chronology context.
- [x] Partial discovery preserves original timestamp order and correct record attribution.
- [x] Singular and plural context descriptions match the number of recovered records.
- [x] Empty discovery produces no context panel.
- [x] Existing chronology scope and no-causation caveat remain intact.
- [x] Production gate: 1,244/1,244 tests passed, 0 failed; TypeScript and Vite builds passed; Render LIVE at dep-dcbegg9ikr3c738bett0.

Manual acceptance:
- [ ] Recover only the first crew recording and confirm only that record appears in the chronology context.
- [ ] Recover a second recording and confirm only those two appear, sorted by timestamp.
- [ ] Recover all four and confirm the full context appears without duplicate entries.
- [ ] Reload the game and confirm recovered-record visibility matches the restored save.
- [ ] Check desktop/tablet layout, keyboard focus and chronology review progress.


## Part 47 — chronology spoiler gate
Automated coverage:
- [x] Incomplete five-file archive returns no visible chronology entries.
- [x] Complete archive reveals the existing 11 chronology entries without rewriting them.
- [x] Visibility checks do not mutate the canonical timeline.
- [x] Production gate: 1,247/1,247 tests passed, 0 failed; TypeScript and Vite production builds passed (2.01s).

Manual acceptance:
- [ ] Start a fresh save and open Mission Chronology; verify that no event dates or descriptions are exposed.
- [ ] Recover the maintenance case and only some recordings; verify the chronology remains sealed.
- [ ] Recover all five primary evidence files; verify all 11 entries and review actions appear.
- [ ] Reload before and after evidence completion; verify the gate follows restored evidence state.
- [ ] Check keyboard focus, screen-reader announcement of the sealed message and desktop/tablet layout.


## Part 48 — crew memory / forensic location context acceptance
Automated coverage:
- [x] No context appears until the selected personal memory and same-location forensic record are both recovered.
- [x] Every memory maps only to the forensic record from its exact authored compartment.
- [x] Both personal memory entries for a crew member compartment can reference the same independently recovered physical record.
- [x] A record from a different compartment cannot create a link.
- [x] Invalid memory and forensic IDs fail closed.
- [x] Context language explicitly limits the relationship to shared location and preserves independent source histories.
- [x] Resolver does not mutate discovery arrays or canonical catalogs.
- [x] Production gate: 1,255/1,255 tests, TypeScript and Vite passed; Render LIVE.

Manual browser acceptance still required:
- [ ] Recover each memory and its matching forensic record; confirm the context appears only after both are found.
- [ ] Recover an unrelated forensic record and confirm it does not appear in the memory context.
- [ ] Confirm all six compartment mappings and both memory entries per location.
- [ ] Confirm the panel remains readable with keyboard navigation, screen reader, small desktop and tablet widths.
- [ ] Play and stop memory voice playback with the context visible; verify no overlapping or duplicated speech.
- [ ] Reload with partial and complete discoveries and verify the same context appears without resetting or revealing undiscovered records.


## Part 51 — prelaunch cinematic prologue
- [x] Automated: scene IDs, durations, keyframe/cue ordering and bounded camera samples.
- [x] Automated: planning, crew-announcement, launch and Jupiter-orbit dates match the selected fanon dossier summary.
- [x] Automated: source-provenance caveats distinguish fanon dossier entries and original adaptation dialogue from authentic source recordings.
- [x] Automated: fresh-session resolver plays the three prelaunch scenes before the 2016 recovery opening.
- [x] Automated: existing saves with `recovery-opening` already in history do not replay the newly added prelaunch scenes.
- [ ] Browser: verify all three scenes render at the intended camera framing and complete in authored order.
- [ ] Browser: verify speech synthesis, speaker labels, subtitles, disabled-audio fallback, skip and interrupted playback.
- [ ] Browser/device: verify fresh and legacy save resume, keyboard/screen-reader behavior, tablet layout and controller operation.


## Part 52 — expanded incident-review cinematic acceptance
Automated coverage:
- [x] The three expanded scene IDs are unique and their camera keyframes and dialogue cues remain ordered and within scene duration.
- [x] First Contact, Ambush and Survival cues preserve the selected dossier's stated locations/roles and do not invent missing times or actions.
- [x] The pending cinematic resolver emits the 12 active scenes in progression order and waits for the incident-review gate.
- [x] The retired combined incident scene remains recognized for legacy save-history migration.
- [x] A legacy save that already completed the combined scene does not replay any of the three expanded scenes.
- [x] Final production gate: 1,272/1,272 tests, TypeScript and Vite production build passed; Render deployment LIVE.

Manual acceptance still required:
- [ ] Complete the evidence archive and chronology review in a fresh browser session; verify First Contact, Ambush and Survival play in order only after the review gate.
- [ ] Verify each camera move frames the intended ship environment and returns control cleanly after natural completion or skip.
- [ ] Verify spoken dialogue, speaker attribution, captions, muted-audio behavior and cue timing for all three scenes.
- [ ] Reload during and after the sequence; confirm interrupted scenes can resume and completed scenes do not replay.
- [ ] Load a pre-Part-52 save with the old combined scene recorded; confirm the expanded beats are skipped.
- [ ] Verify keyboard, screen-reader, controller and tablet interactions.


## Part 53 — physical incident archive terminal acceptance
Automated coverage:
- [x] The new mission stage follows the mandatory lower-deck escape-pod checklist and precedes final investigation.
- [x] Story guidance points to the terminal in the forward observation gallery.
- [x] The terminal cannot be activated before the maintenance case and all four crew transmissions are preserved.
- [x] Access state restores only a strict boolean and persists independently; fresh recovery sessions reset the gate.
- [x] Activating the terminal opens the existing source-qualified 11-entry chronology; menu shortcut does not satisfy the physical stage.
- [x] Final production gate: 1,278/1,278 tests, TypeScript and Vite production build passed; Render deployment LIVE.

Manual acceptance still required:
- [ ] Reach the terminal through the forward observation bulkhead and confirm its chunk is visible before approach without pop-in.
- [ ] Confirm its interaction prompt/raycast works from the intended approach and the console collider does not obstruct access.
- [ ] Verify activation is denied before all five primary evidence files are recovered.
- [ ] Verify activation opens the chronology, closes/returns cleanly and leaves the HUD objective consistent.
- [ ] Reload after activation; confirm the mission stage does not regress and the chronology review state remains intact.
- [ ] Verify keyboard/mouse, controller, touch and screen-reader access.


## Part 54 — physical incident reconstruction stations
Automated coverage:
- [x] Mission stage advances from First Contact to Ambush to Survival only in that order.
- [x] Invalid, unknown, duplicate or non-contiguous saved beat state fails closed.
- [x] Wayfinding targets the gallery, Signal Lab and lower-deck Armory stations.
- [x] Each station is authored inside an existing render chunk and carries a matching incident-beat interaction ID.
- [x] Matching cutscene completion or skip records the mission beat; out-of-order interaction is blocked.
- [x] Pending cinematic queue does not automatically start the three incident-review scenes.
- [x] Legacy cutscene history still recognizes the previously completed three-scene sequence.
- [x] Final production gate: 1,286/1,286 tests, TypeScript and Vite production build passed; Render deployment LIVE.

Manual acceptance still required:
- [ ] Reach the gallery First Contact station and verify its prompt/raycast target.
- [ ] Complete or skip First Contact and verify HUD guidance advances to Signal Lab.
- [ ] Verify Ambush remains locked before First Contact and becomes available afterward.
- [ ] Complete or skip Ambush and verify guidance advances to lower-deck Armory.
- [ ] Verify the Armory station is reachable on the lower deck and does not interfere with existing Armory evidence/inspection targets.
- [ ] Complete or skip Survival and verify final-investigation guidance resumes.
- [ ] Reload after each beat and verify ordered progress persists; verify a fresh recovery resets the route.
- [ ] Test keyboard/mouse, controller, touch and screen-reader access.
- [ ] Confirm the archive station interactions do not imply undocumented incident actions or settle disputed character outcomes.


## Part 55 — pre-launch sequence manual acceptance
- [ ] Start a fresh campaign and confirm the planning, crew-announcement and launch/orbit prologue cinematics play in order.
- [ ] Confirm the 2016 recovery opening does not play before the three physical checkpoints are preserved.
- [ ] Follow the Navigation waypoint, open the planning panel, inspect its source limitation and preserve the checkpoint.
- [ ] Follow the Crew Quarters waypoint, verify the five flight-crew names and Nicholas Stewart's ground-side CAPCOM / Flight Director role, then preserve the checkpoint.
- [ ] Follow the Command Deck waypoint, verify both dossier dates and the explicit absence of invented transit events, then preserve the checkpoint.
- [ ] Verify each panel can be closed without completing the objective and reopened later.
- [ ] Reload after each checkpoint and verify the next chronological objective restores correctly.
- [ ] Verify completing launch/orbit triggers the 2016 recovery-opening cinematic and existing Chapter 1 objective.
- [ ] Verify existing saves with a recorded recovery-opening scene do not get forced back into the new pre-launch sequence.
- [ ] Test keyboard/mouse, touch and controller interaction; confirm panel focus and screen-reader announcements.
- [ ] Confirm no undocumented planning decisions, transit events or crew outcomes are implied.


## Part 56 final status
- [x] Automated state-machine order, malformed restoration and source-boundary tests.
- [x] Production regression suite, TypeScript and Vite build.
- [ ] Manual inspection of the three consoles and their proximity to the existing archive station.
- [ ] Manual save/reload and keyboard, touch, controller and screen-reader acceptance.
