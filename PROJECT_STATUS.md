# Project Status

**Project:** JUPITER 2011: THE LAST TRANSMISSION  
**Branch:** main  
**Latest verified gameplay/source revision:** `045569589f65608efea55ce9dacccfd2654708e9` (Part 59 post-game prerequisite integrity and regression tests).  
**Latest verified Render deployment:** `dep-dcbhm473l46c738b5ef0` (LIVE) for commit `045569589f65608efea55ce9dacccfd2654708e9`.

## Repository and deployment
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Render URL: https://jupiter-2011-last-transmission.onrender.com
- Render service: srv-dc8qeo3m8hqs73c6hde0
- Auto deploy from main: enabled.

## Stage status
| Stage | Status | Notes |
|---|---|---|
| 1. Repository foundation | Implemented; deployment verified | Vite/TypeScript/Three.js and Render static site |
| 2. Core 3D engine | Initial playable scene implemented | Renderer, camera, lighting, collision foundation |
| 3. Player controls | Substantial implementation; acceptance tests pending | Keyboard, mouse, touch, gamepad, rebinding and saved settings |
| 4. Spacecraft construction | Expanded procedural slice; acceptance tests and canon research pending | Six side compartments, command deck and corridor dressing |
| 5. Character systems | In progress | Crew dossier, contextual memory-echo behavior, emergency reactions, task acknowledgements, Chapter 1 diagnostics/CAPCOM scene, Chapter 2 engineering handoff, paired archival scenes and relationship beats are implemented; full crew simulation and manual narrative acceptance remain incomplete |
| 6. Enemy systems | In progress | Existing Stalker encounter now uses save-compatible archetype tuning; seven distinct Key profiles (Stalker, Swarm, Mimic, Ceiling, Hunter, Giant, Dormant) define separate senses, alert response, pursuit/search speed, damage and hiding inspection (including longer Giant inspections with restored timers). Direct player-noise hearing is attenuated by pressure-door acoustics. Existing path refresh remains throttled to 5 Hz; full navmesh, actual multi-entity Swarm, Mimic voice deception, Ceiling traversal, Giant encounter, canon-verified behaviors and manual acceptance remain incomplete |
| 7. Survival gameplay | In progress | Health, medkits, flashlight battery, vent air, coolant/pressure hazards and inventory are integrated. Part 8 adds continuous sprint with a 0.9-second post-exertion recovery delay, slower stamina recovery while walking than standing still, exhaustion HUD feedback and schema v14 persistence, plus the separate Part 9 cabin-atmosphere reserve in schema v15; broader supply placement and manual balance/playthrough acceptance remain |
| 8. Engineering gameplay | In progress | Physical fuse replacement, auxiliary-bus restoration, coolant-bypass repair, life-support and relay interlocks; cabin backup oxygen now drains while life support is offline and recovers after regulator restoration; schema v15 migration and regression tests |
| 9. Narrative and lore | In progress | Five-chapter objective map, directional guidance, four recoverable adaptation transmissions, source-qualified chronology, a three-scene prelaunch prologue followed by a first-person playable 2009–2011 planning/crew/launch checkpoint sequence, 12 active ordered triggered cinematics, incident review and debrief gates; playable incident-era sequence and manual campaign acceptance remain incomplete |
| 10. Audio and visual polish | In progress | Procedural low-frequency spacecraft ambience, radio static bursts, door motors and confirmation tones; player audio toggle and persistence |
| 11–14 | Not started | See MASTER_ROADMAP.md |

## Latest QA source review
- Added an expanding eight-point search sweep around the last known player position. Search elapsed time is now tracked separately from the countdown duration and sanitized when restoring saves; the hostile cycles around the area and increases its search radius over time. Five regression tests cover sweep progression, perimeter cycling, invalid timers, elapsed-time tracking and save sanitization. Three pathfinding tests cover sequential obstacles, clear routes and empty obstacle input. Render deployment dep-dc8slgo9kt9s73fba290 verified 83/83 tests, TypeScript and Vite build; deployment LIVE.
- Four discoverable crew transmission recorders are placed in crew quarters, navigation, medical bay and signal lab; recovered transcripts persist and can be reviewed from inventory. All dialogue is original adaptation text, not verbatim source audio.
- A source-attributed crew dossier UI is deployed for the six Fanon-baseline roster entries; it distinguishes creator-inspired fictional roles from the real people and retains disputed statuses. Full crew simulation, dialogue and animation remain incomplete.
- Added automated PlayerController regression tests for spawn reset, smooth acceleration, collision sweep, crouch easing and pitch clamp; these run in the same production test gate.
- Eighty Node regression tests PASS on Render deployment dep-dc8sf3fg7sqs73f97ib0 (80/80, zero failures); TypeScript compilation and Vite production build PASS.
- Working narrative baseline selected for the adaptation: the November 27 Fanon dossier summary, with its disputed statuses and contradictions preserved. This is not an official canon.
- Extracted key-binding validation into a pure module and added Node's built-in test runner to the production build gate; focused tests cover defaults, duplicate keys, custom swaps, fallback collisions and reserved keys.
- Pressure doors now use edge hinges and direction-aware swings, clearing the threshold when open; the live build has not been manually playtested.
- Terminal diagnostics now gate engineering power restoration; reading the terminal is persisted and updates the objective, while the terminal UI no longer offers a shortcut power button.
- Player restart now resets the spawn position, velocity, yaw, pitch, crouch camera height and flashlight state.
- Door panels now pivot from their side hinges instead of rotating around their centers; side doors swing into their respective compartments and the command bulkhead swings from its left hinge. Runtime traversal validation remains pending.
- Fresh-session start resets player position, velocity, view direction, flashlight state, door state, saved flags and visible auxiliary-bus/life-support/objective readouts.
- Captured keyboard rebinding events are stopped before gameplay input.
- Touch look deltas and gamepad right-stick input are independent; gamepad look is time-scaled.
- Persisted key bindings are sanitized against invalid types, duplicate assignments, Escape, function keys and OS modifier keys; fallback assignments are checked for uniqueness even when a custom key collides with another action's default.
- Focus loss and gamepad disconnect clear edge-trigger state to avoid stale one-shot actions.

## Part 52 latest verified work
- Expanded the single combined incident-review cinematic into three ordered archival beats: First Contact, Ambush and Survival. Each scene uses the selected dossier's source-qualified claims and avoids inventing exact incident times or undocumented actions.
- The three scenes are eligible only after the incident-review progression gate. Existing saves that recorded the prior combined `incident-reconstruction` scene are restored as having completed all three expanded beats, preventing replay. No save-schema change was made.
- Production verification: 1,272/1,272 tests passed; TypeScript project build passed; Vite production build passed in 2.27s. Render deployment `dep-dcbgmirbc2fs73ab1nng` is LIVE.
- Manual browser playback, speech/subtitle timing, skip/resume, accessibility and device acceptance remain NOT RUN.

## Part 53 latest verified work
- Added a physical incident reconstruction terminal to the forward observation gallery. After the maintenance case, four crew transmissions and lower-deck escape-pod checklist are preserved, the mission HUD directs the player to this station; activating it opens the existing 11-entry source-qualified chronology archive.
- The station access state is validated and persisted separately. It cannot be activated before all five primary evidence files are recovered. Fresh recovery sessions reset the access gate. The existing timeline menu remains available for reference but does not satisfy the physical mission gate.
- No incident timestamps, actions, crew outcomes, canon, ending, or save envelope schema were changed. The station opens the dossier chronology; it is not yet a playable reenactment of the 2011 incident.
- Final production gate: 1,278/1,278 tests passed; TypeScript project build passed; Vite production build passed in 1.70s (93 modules transformed). Render deployment `dep-dcbgqn60tbcc73d2308g` is LIVE.
- Manual browser interaction, route accessibility, collision/raycast acceptance, timeline open/close, save/reload, controller, tablet and screen-reader testing remain NOT RUN.

## Verification boundaries
- Engineering restoration now requires physical fuse replacement, auxiliary-bus restoration, coolant-bypass opening, life-support stabilization and relay activation. Circuit and fault state is saved in schema v6; older saves infer completed repairs from existing auxiliary/life-support progress.
- Crew dialogue/timeline revision 16cbb25e391695188a58ef34bc5b11f26ff8073c: Render tests PASS (70/70), TypeScript PASS, Vite production build PASS; deployment dep-dc8s95o9kt9s73fb0eog LIVE. The crew dossier now displays each character's dialogue lines as RECOVERED or LOCKED, and updates when dialogue is triggered or a save is loaded.
- Survival foundation commit 4726663bbae02b08c0e0bc97e1d95873279530ab: Render tests PASS (32/32), TypeScript PASS, Vite production build PASS; deployment dep-dc8rdim0tbcc73ed90fg LIVE. Save schema v7 stores bounded health, stamina, flashlight battery and medical-kit inventory; progression and survival values autosave every five seconds. An unrepaired coolant leak in engineering now damages the player, rate-limits exposure ticks and can trigger a recoverable operator-loss screen.
- Engineering fault-isolation commit dc869e45aa7e0ed36d21e11769e25d1ed7b1b143: Render tests PASS (27/27), TypeScript PASS, Vite production build PASS; deployment dep-dc8rc7ueddts73dpd63g LIVE.
- Procedural Web Audio layer is integrated with the recovery start, door interactions, evidence recovery and auxiliary-power/terminal confirmations. Audio preference persists and can be disabled in settings. Browser audio hardware playback is not manually verified.
- Audio integration commit a643e2862f14886768d6c116b9516cce0e0b2357: Render tests PASS (20/20), TypeScript PASS, Vite production build PASS; deployment dep-dc8r8o2ths7c73e78gfg LIVE.
- Raycast hitboxes now provide reticle-height interaction targets for terminal, evidence case, power panel and all four recorders without changing the visible prop meshes; helper is covered by two automated tests.
- Interaction hitbox commit 69ec9c959c82cfa8347d2f83ff030db13815ff12: Render tests PASS (18/18), TypeScript PASS, Vite production build PASS; deployment dep-dc8r7q0u01pc73e6grpg LIVE.
- Crew recording system commit 9ec1c334a388cff6ca52fb1a4fd55a3307c7f204: Render tests PASS (16/16), TypeScript PASS, Vite production build PASS; deployment dep-dc8r6diths7c73e76l0g LIVE.
- Commit 09ef6282488492083a1f1494d3c99bf3cab71411 was confirmed LIVE on Render as dep-dc8qtj4ipgvc739l5v20.
- Follow-up commit c42dab56dad6fe1e675fb12b1c98313afee7eafb was confirmed LIVE on Render as dep-dc8qvt95efls73e35o7g.
- Hinged-door commit 8e480712aa0f0b334c30335ca3b0044931f32e89 was confirmed LIVE as dep-dc8r0du0tbcc73ecft50.
- Terminal progression commit 72f44dedcd14541b410aa4d41c25bcde4a6a441c built and reached LIVE as dep-dc8r0rm8bjmc73ccs070.
- Saved-door hinge restoration commit 44b66611afaba05560cb07325294149382191027 built and reached LIVE as dep-dc8r0ujdhnjs73btu7vg.
- No interactive browser smoke test has been performed in this environment.
- Physical iPad and Xbox-compatible controller tests have not been performed.
- Scene performance profiling has not been performed.

## Known limitations
- This is an early environment slice, not the full campaign.
- Story text, room names and floorplan are provisional and not verified Jupiter 2011 canon.
- Full crew AI/animation, complete Keys AI, full navmesh and vent navigation, enemy animation/attack variety, additional environmental hazards, ammunition and additional survival supplies, further machinery-specific engineering tasks, full audio library and investigation mode remain incomplete.
- Stage 3/4 acceptance gates remain open until real gameplay/device tests and source research are complete.

## Latest unverified source changes
- Added alternating hostile attacks: a quick slash (0.35 s windup, 18 damage, 1.4 s cooldown) and a slower heavy lunge (0.6 s windup, 24 damage, 2.2 s cooldown). Attack pattern index and active timing are sanitized in saves; the procedural pose now distinguishes the heavy lunge.
- Added two regression tests. Expected suite count is 72; TypeScript/build and Render deployment must be verified before calling this production-ready.

## Next work
1. Manually verify recorder discovery, transcript UI, medical-kit pickup and inventory use in a browser session.
2. Manually test the fuse → auxiliary bus → coolant bypass → life-support → relay sequence, all interlocks and save/reload.
3. Expand Keys navigation/stealth with vent behavior and verify enemy pursuit, obstacle avoidance, contact, death/restart and medkit recovery in a browser.
3. Manually test fresh-session reset, hinged-door traversal, terminal-to-engineering progression and saved-door reload.
1. Manually test the crew dossier UI on desktop and touch layouts.
2. Expand Stage 5 from the crew dossier into in-world crew records, transmissions and character behavior.
2. Perform interactive browser tests for menu, controls, doors, terminals, power, evidence, save/reload and traversal.
3. Test touch controls on a physical iPad and gamepad on supported hardware.
4. Profile scene performance and refine environment collisions.
5. Research primary Jupiter 2011 source continuity before locking the floorplan or writing canonical story content.


## Latest navigation optimization — production verified
- Visibility-graph input is now filtered to valid, nearby obstacle rectangles within a three-metre-expanded route envelope; non-finite enemy coordinates receive a finite fallback. Three regression tests were added. Source commits: 00e7e5d771643ca9188a4098de00b62dbd9bd208 and 192b8c32b21cadaf77293fcca62a09d2b4fd05eb.
- Render source deployment dep-dc8sn3g9kt9s73fbbcbg is LIVE. Build logs confirm 86/86 Node tests PASS and Vite production build PASS (22 modules transformed); TypeScript production gate completed without a reported error. Manual browser navigation and measured performance acceptance remain NOT RUN.


## Connected maintenance vent implementation — production verified
- Added a rendered, low-clearance service duct along the starboard transit spine with two physical access hatches. Player traversal is constrained to the connected duct route; forward/back input advances along it, look controls remain active, and exiting is only permitted at either hatch.
- The hostile treats a player inside the duct as concealed, records the vent hatch/nearby crawl position as its last heard location, routes to the nearest connected hatch and can continue along the duct to that search point. It does not track the player's live position through the duct; browser encounter validation remains outstanding.
- Added `src/game/VentSystem.ts` and six automated tests. Expected suite count: 92. Source commits: d17248dd6c4d04c56f9cf18fb17d26c769095eb, 6486c55d1033239022da923c3d752a8fabe57465, 5c0b1a2e7dc1a6dec5b65baa9e1e9a4c5ea0147b, 6e27c644e91dc194087ecf94ff7aa2735a30557a, 0be15dac23d13258891ce11f3cdf60073d1c2bf2.
- Render verification, browser traversal, collision feel and visual acceptance pending.
- Player vent and basic hostile vent routing are now included. Latest source/test commit `a1b62c65bbba78ec99b1d3ef4901eef7bc96368b` is LIVE as `dep-dc8sqcc84ncc73altuq0`; Render logs confirm 96/96 tests PASS, TypeScript build gate PASS and Vite production build PASS (23 modules transformed). Browser traversal and hostile vent encounter acceptance remain NOT RUN.


## Hostile vent routing update — production verified
- `enemyVentWaypoint` routes the hostile to the nearest connected service hatch, retains pressure-door approach logic from side rooms, then permits movement along the duct to the last heard point. It does not track the player's live concealed position.
- Latest source/test commit `a1b62c65bbba78ec99b1d3ef4901eef7bc96368b`; Render deployment `dep-dc8sqcc84ncc73altuq0` — LIVE. Full suite 96/96 PASS; TypeScript and Vite production build PASS. Manual gameplay and encounter validation NOT RUN.


## Hostile vent crawling animation — implementation deployed, verification pending
- Added `src/game/EnemyAnimation.ts`, a deterministic pose module for horizontal low-profile crawling, alternating arm/leg movement, idle vent posture, normal upright locomotion and attack telegraphs.
- Integrated the pose into the Three.js hostile model. The model pitches horizontally while its position is within the connected service duct, and returns upright outside it. Corrected hostile route target selection so both X and Z remain at the last known vent location while the player is concealed.
- Five animation regression tests added; expected full suite 101. Render verification and browser visual acceptance pending.


## Hostile crawling animation — production verified
- Source/test commit `cc5363fc73820db8cc6b9852cf97d76addd212c6` is LIVE as Render deployment `dep-dc8ss1jdrqsc73dbrcug`. Render build logs confirm **101/101 Node tests PASS**, TypeScript gate PASS and Vite production build PASS (24 modules transformed). Browser animation appearance, vent clearance and player/hostile encounter behavior remain NOT RUN.


## Articulated hostile creature rig — build verification pending
- Replaced the previous capsule-and-sphere silhouette with a procedural skeletal humanoid: distinct skull and jaw, neck, rib/spine plates, pelvis, paired shoulder joints, upper/lower arms, palms and claws, thighs, knees, shins, feet and talons.
- Converted the hostile's arms and legs to pivot groups. Animation now drives shoulder, elbow, limb and head motion; searching adds head scanning and attacks add a forward torso/shoulder telegraph. Vent crawling retains a low horizontal posture and flexed elbows.
- New animation regression tests cover elbow flex, attack posture and search head scanning. Wait for the latest Render test/typecheck/build result; browser appearance and duct-clearance acceptance are still outstanding.

## Hostile attack animation phase pass — 2026-12-03
- Implemented distinct slash and lunge animation curves driven by attack type and remaining windup.
- Added progressive arm extension, elbow flex, shoulder roll, torso lean/twist, wrist snap, jaw opening, and body anticipation/recoil channels.
- Added low-amplitude idle breathing and vent jaw/torsion motion; connected animation channels to the procedural rig.
- 108 automated tests pass; TypeScript gate and Vite production build pass. Render deploy is live. Browser visual and gameplay review remains outstanding.

## Hostile attack follow-through — 2026-12-03
- Added a short attack recovery state after confirmed contact damage. Slash and lunge have different recovery durations.
- The hostile holds its committed strike pose during recovery; no second damage event is emitted during the follow-through.
- Breaking contact range cancels windup and recovery. Recovery state is sanitized and saved/restored.
- Automated verification and Render deployment for this follow-up are pending.

## Graded sound perception — 2026-12-03
- Added movement-noise input to hostile perception: ordinary walking produces a quieter investigation cue, sprinting remains much louder, and crouching suppresses footstep noise.
- Hearing range scales with sound intensity. Noise updates the hostile's last-known player position and builds suspicion into a search investigation; hidden/crouched movement remains suppressed.
- Automated tests cover walking detection, crouch suppression and quiet movement outside hearing range. Deployment verification pending.

## Verification follow-up — 2026-12-03
The graded footstep perception change initially exposed one legacy sprint-noise regression in the existing test suite. The compatibility path was corrected so a sprint flag still implies full noise when no explicit noise sample is provided. Final Render build for commit `c3c7fbe66c56f06da095e17f649b2a17f8033770` is **LIVE**: 114/114 tests pass, 0 fail; Vite production build passes. This does not replace browser/device playtesting.

## Search behavior refinement — 2026-12-03
Hostile search now deliberately inspects the exact last-known player position for 1.2 seconds before beginning its perimeter sweep. The sweep advances through eight waypoints at 2.4-second intervals and expands its radius more gradually, giving the creature time to investigate nearby clues instead of immediately wandering away. Added navigation tests for the inspection pause, sweep cycling and radius expansion. Deployment verification pending.

## Final verification — 2026-12-03
The search waypoint schedule now includes floating-point boundary tolerance, preventing nominal 2.4-second steps from collapsing onto duplicate phases. Final Render deployment `dep-dc8t3ics728c73fhbg6g` is **LIVE** for source commit `bacfce99934f01e6400f1c0f5abbdf3c5942dd8e`. Build: **116/116 tests pass, 0 fail**; Vite production build passed. No manual browser/device validation has been performed.

## Hiding-place investigation — 2026-12-03
Hide state now records the actual hiding-space coordinates separately from the player's return position. During an existing search, if the hostile physically reaches within 1.65m of that hiding location, it pauses for up to 1.5 seconds to inspect the space, then resumes its search. This does not automatically reveal or damage the hidden player; the creature only checks a hiding place it actually reaches. Added state restoration, transition and AI tests. Render verification pending.

## Final verification — 2026-12-03
Fair hiding-place inspection is live. Render deployment `dep-dc8t4fjdrqsc73dc1c50` is **LIVE** for commit `9361b2dab064241905d2dd05dd9ddeb7d965d089`. Build reports **119/119 tests passing, 0 failing** and Vite production build passed. Manual browser/visual/device playtesting remains outstanding.

## Search pattern variation — 2026-12-03
Hostile perimeter searches now use one of four deterministic orientations selected from the last-known location. The same incident location produces a repeatable pattern, while different encounter locations produce differently oriented sweeps. This varies approach angles without random teleportation or changing the underlying search radius/timing. Verification pending.

## Final verification — 2026-12-03
Deterministic search-pattern variation is live. Render deployment `dep-dc8t517avr4c73fnp9vg` is LIVE for gameplay source commit `3c070c27d2bc1a82f36ae942086da0d6d8282888`. Build reports **119/119 tests passing, 0 failing** and Vite production build completed. Manual browser/visual/device playtesting remains outstanding.


## Environmental sound investigation — 2026-12-03
Added a bounded transient-noise system for door cycling, terminal access, engineering repairs/circuit activation and recovered evidence/transmissions. Events decay over a short acoustic window, are distance/intensity weighted, and the hostile can investigate the sound's recorded position without receiving the player's live coordinates. Active visual pursuit retains priority. Automated verification and deployment are pending; manual browser/audio/AI playtesting remains outstanding.


## Environmental sound feature verification — 2026-12-03
The environmental sound investigation implementation is deployed. Render deployment `dep-dc8t8nobhdps73do4gkg` is **LIVE** for repository commit `5cb8900a640ca7d8facb2a1835e37af712148feb`. Render build logs confirm **129 tests passed, 0 failed**, TypeScript build completed and Vite production assets were generated. This verifies automated tests/build only; manual browser gameplay, audio mix, enemy behavior and device testing remain outstanding.


## Coolant machinery alarm — 2026-12-03
Added a recurring machinery warning at the unrepaired coolant bypass: an immediate short-lived acoustic alarm, then controlled repeats every 4.5 seconds while the fault remains active. The warning has a two-tone synthesized audio pulse and a pulsing red point-light beacon at the valve. Repairing coolant flow stops future pulses and extinguishes the beacon. Automated verification/deployment pending; physical gameplay/audio balance remains untested.


## Coolant machinery alarm verification — 2026-12-03
The coolant alarm implementation is deployed. Render deployment `dep-dc8takune75s73a0enf0` is **LIVE** for commit `02f66bd2f9a095804d18b9b484ba0c0ec7285dbe`. Build logs confirm **134 tests passed, 0 failed**, and the Vite production build completed. This includes alarm cadence, repair shutdown, hostile hearing and safe audio fallback coverage. Manual browser, audio-mix, beacon-visibility and device testing remains outstanding.


## Coolant leak visual feedback — 2026-12-03
Added a subtle, animated vapor plume at the coolant bypass. The particles rise and drift locally while coolant flow remains unrepaired, then disappear immediately after repair. This is an additional visual cue alongside the warning beacon and alarm. Build/deployment verification pending; manual visual inspection remains outstanding.


## Coolant vapor build verification — 2026-12-03
The vapor plume source build is verified: Render deployment `dep-dc8tb7bn47kc73c21l2g` reached LIVE for commit `1b87ad532a6561620ad599b9e20615b93797e467`; Render build logs report **134 tests passed, 0 failed** and successful Vite asset generation. The subsequent documentation commit `0771711f1dcf070d58995933018b9b15fc869c71` also reached LIVE. Visual appearance still needs manual in-game inspection.


## Acoustic investigation refinement — 2026-12-03
Environmental noise now carries a source-specific hearing radius. Heavy machinery alarms propagate farther than doors, repairs, terminal activity and small evidence-handling sounds; the hostile uses the emitted signal's radius when deciding whether to investigate. Sound selection still weights source intensity, age and distance, and active visual pursuit retains priority. Render deployment `dep-dc8tfms1fsvs73focsq0` is LIVE for commit `a04cd5055d885e0ff39bc04d255a67117b5a558b`; build reports **136/136 tests PASS**, TypeScript gate and Vite production build PASS. Manual in-game acoustic balancing and hostile behavior remain untested.


## Hostile search pacing refinement — 2026-12-03
The eight-point search perimeter now holds each waypoint for 6.5 seconds rather than switching every 2.4 seconds. This gives the hostile time to physically travel to an offset and inspect it before choosing the next direction. The radius expands after four inspection legs (26 seconds), reaching its existing maximum gradually. Regression tests cover stable waypoint dwell, waypoint transitions, eight-point cycling and expansion. Render verification is pending.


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


## Latest verified update — 2026-12-03
Hostile pursuit now follows the safe waypoint supplied by the navigation planner, preserving door, vent-hatch and obstacle routing. Obstacle detour candidates and visibility-graph nodes are filtered to the playable hull bounds. Regression coverage includes pursuit waypoint behavior and obstacles near the forward/aft boundaries. Render deployment `dep-dc8ueoau06gc73ch2fcg` is LIVE; 164 tests passed, 0 failed; TypeScript and Vite production build passed. Manual browser/device gameplay validation remains outstanding. The overall game is still in development; story/canon completeness, final art, full levels, and end-to-end gameplay remain unfinished.

## Latest hostile-navigation verification — 2026-12-03
Door selection now prefers the nearest qualifying pressure door, and obstacle-contained goal projection keeps escape corners within spacecraft hull bounds. Tests cover multiple nearby doors and embedded goals near both hull ends. Render deployment `dep-dc8ufieba5cc739g26lg` is LIVE; 167 tests passed, 0 failed; TypeScript and Vite production build passed. Manual in-game doorway/vent traversal remains unverified. Overall game remains in development.

## Latest vent-system verification — 2026-12-03
Vent movement now uses actual route geometry, and exits are positioned beyond the selected route endpoint. Invalid routes/entry sides and corrupted exit progress are rejected safely. Render deployment `dep-dc8ugj67696c739fng80` is LIVE; 171 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual vent traversal and creature encounter testing remain outstanding. Overall game remains in development.

## Latest hostile collision verification — 2026-12-03
Hostile movement now passes through a swept, incremental, axis-separated collision solver for static obstacle rectangles. It can slide along obstacles and is clamped to hull bounds. Render deployment `dep-dc8uifp5efls73ce5tk0` is LIVE; 176 automated tests passed, 0 failed; TypeScript and Vite production build passed. Dynamic door collision and manual in-game creature traversal remain unverified. Overall game remains in development.

## Latest pressure-door collision verification — 2026-12-03
Hostile obstacle data now refreshes pressure-door leaf colliders dynamically: closed doors block movement, open doors permit passage, and occupied thresholds cannot be closed on the player or creature. Render deployment `dep-dc8ujdsfe5mc73fabplg` is LIVE; 179 automated tests passed, 0 failed; TypeScript and Vite production build succeeded. Manual doorway traversal and animation validation remain open. Overall game remains in development.

## Latest hostile doorway verification — 2026-12-03
Hostile navigation now requires alignment within 0.35 m of a pressure-door center before crossing, reducing the chance of scraping the open leaf or frame. Both traversal directions and closed-door waiting are covered by regression tests. Render deployment `dep-dc8ulukh2j6c73atts2g` is LIVE; 182 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual in-game traversal remains outstanding. Overall game remains in development.

## Latest doorway navigation verification — 2026-12-03
The hostile now aligns within 0.35 m before crossing doors. Regression coverage includes both sides of the ship, both traversal directions, closed-door waiting, and a path-planner fixture using the authored bulkhead opening and open-leaf bounds. Render deployment `dep-dc8umnppa3es73fad320` is LIVE; **184 automated tests passed, 0 failed**; TypeScript and Vite production build passed. Manual in-game traversal remains outstanding. Overall game remains in development.

## Latest hostile animation/navigation verification — 2026-12-03
The hostile now faces its resolved movement direction while navigating and smoothly turns along the shortest yaw path. Regression coverage includes movement-facing, stationary fallback, angle wraparound and invalid inputs. Render deployment `dep-dc8unqvpmjuc73a47vb0` is LIVE; 189 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual visual review remains outstanding. Overall game remains in development.

## Latest creature animation verification — 2026-12-03
Locomotion animation now reflects actual collision-resolved movement. The creature no longer cycles its walking gait while physically blocked, and movement animation scales with measured speed, including in vents. Render deployment `dep-dc8uqb6q1p3s73b6d1ug` is LIVE; 192 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual browser-based visual validation remains outstanding. Overall game remains in development.

## Latest hostile rig verification — 2026-12-03
The hostile now has articulated lower legs with separate knee and ankle/foot pivots. Walking, vent crawling, idle settling and attack bracing use distinct lower-limb poses. Render deployment `dep-dc8ur69pa3es73fafuvg` is LIVE; 195 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual browser-based visual review remains outstanding. Overall game remains in development.

## Latest hostile animation verification — 2026-12-03
The creature has articulated knee/ankle motion, gait driven by actual collision-resolved movement, and visible chest breathing. Breathing remains subtle at rest and tightens during attack windup. Render deployment `dep-dc8us949v7es73b97kq0` is LIVE; 198 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual browser-based visual review remains outstanding. Overall game remains in development.

## Latest hostile rig verification — 2026-12-03
The creature now has collision-driven locomotion, articulated knee/ankle pivots, visible breathing and attack tension, and secondary neck movement following head scans. Latest Render deployment `dep-dc8uspb1r82c73etf77g` is LIVE; 200 automated tests passed, 0 failed; TypeScript and Vite production build passed. Manual in-game visual review remains outstanding. Overall game remains in development.


## Latest verified gameplay update — 2026-12-03
Hostile animation transitions now blend smoothly between procedural poses rather than snapping between movement, search, attack and vent states. Render deployment `dep-dc8uu88m7kps73f3gfrg` is LIVE for commit `335f61c8481b1728f1eb67dd64fbce6e027b8769`; 203/203 tests pass, TypeScript and Vite build pass. Manual visual/browser validation is still outstanding; this is not final creature art or animation acceptance.


## Latest verified gameplay update — 2026-12-03
Hostile locomotion now includes gait-driven torso counter-rotation and lateral weight transfer, with a restrained profile for vent crawling. Deployment `dep-dc8uuv6i1gcs73fefqtg` is LIVE for commit `a252bfbf18c9d7d63e9c4c15f67781790222a0f6`; 205/205 tests pass, TypeScript and Vite production build pass. Visual/browser acceptance remains outstanding; the procedural creature is not final bespoke art.


## Latest verified gameplay update — 2026-12-03
Hostile attack cooldown now counts down correctly, allowing repeated alternating attacks instead of permanently disabling attacks after the first hit. Regression tests cover cooldown countdown and a subsequent slash-to-lunge sequence. Latest Render deployment `dep-dc8v42d69vvs73c6lck0` is LIVE; 207/207 automated tests passed, TypeScript compilation and Vite production build passed. Manual browser combat testing and balance review remain outstanding. The game is still in active development and is not complete.


## Latest verified update — 2026-12-03
- Hostile neck animation now has damped secondary follow-through driven by frame delta time.
- Automated verification: **209 passed, 0 failed**; TypeScript/Vite production build succeeded.
- GitHub `main` integration commit: `847f23e449c13f51fc2c710fdac3e49bcd28c4ab`.
- Render deployment `dep-dc91hsc3s6es73ad0de0`: **LIVE**.
- Remaining quality gate: manually inspect the creature in motion and tune its visual proportions/animation in the browser; automated pose tests are not a substitute for visual playtesting. The overall game remains in development and is not complete.


## Latest verified update — 2026-12-03
- Hostile obstacle collision now uses closest-point circle-vs-rectangle clearance, avoiding unnecessary square-corner blocks while retaining the .38 m radius and swept movement.
- Automated verification: **211 passed, 0 failed**; TypeScript/Vite production build succeeded.
- GitHub `main` test commit: `aadc0fb70fa943a23121503db789b5b620bf67ff`.
- Render deployment `dep-dc91j32fj3vc73b6e0fg`: **LIVE**.
- Manual validation of hostile movement around actual doors, equipment, and room geometry remains outstanding. The overall game is still in development.


## Latest verified update — 2026-12-03
- Hostile locomotion now calculates independent alternating foot lift and ankle counter-rotation; vent crawl and attack bracing suppress ground-walking lift.
- Automated verification: **214 passed, 0 failed**; TypeScript/Vite production build succeeded.
- GitHub `main` integration commit: `5d76fed35b18a5d1011b952ba94a2269f3551673`.
- Render deployment `dep-dc91jpdb47ls73fq7tk0`: **LIVE**.
- Foot placement is a procedural approximation, not world-space foot locking. Manual floor-contact/animation review remains outstanding. The game is still in development.


## Latest verified gameplay update — 2026-12-03
- Hostile attacks now have distinct impact recoil and timed follow-through during recovery; heavy lunges recoil more strongly than quick slashes.
- Automated verification: **217 passed, 0 failed**; TypeScript/Vite production build succeeded.
- Final verified gameplay commit: `b479621834b96a139b4cd1893e65abc464b0034a`.
- Render deployment `dep-dc91krut2fps73fqdmmg`: **LIVE**.
- Attack motion has not yet been visually validated in a live play session. The full game remains in development.


## Latest gameplay addition — 2026-12-03
- Added screen-space damage feedback for hostile contact and coolant exposure. Impact intensity accumulates safely and fades over time; the HUD remains above the effect.
- Automated verification: **220 passed, 0 failed**; TypeScript/Vite production build succeeded.
- Integration commit: `f3bb66f98257b3136b637630cf0466208c64acdf`; Render deployment `dep-dc91lql76cfc738l7f40` is being finalized.
- Manual visual/comfort/accessibility review remains outstanding. The game is still in development.


## Latest completed batch — ten survival/accessibility stages
- Completed ten focused improvements across survival state validation, damage/medical inventory safety, fatal-state handling, health classification, coolant hazard validation, hazard cooldown/damage consistency, frame-rate-independent damage feedback, reduced-flashing accessibility and low-health HUD announcements.
- Latest source commit: `c89ce6f5f58da983cc8f7fdcdfccde8fc535a214`.
- Render deployment `dep-dc91stqfj3vc73b6jvi0` is **LIVE**.
- Automated verification: **228 passed, 0 failed**; TypeScript and Vite production build passed.
- Manual gameplay, screen-reader and reduced-flashing visual checks remain outstanding; the full game remains in development.


## Latest completed batch — ten input/movement stages
- Completed ten focused input and movement improvements: robust analog deadzones, finite-safe camera/player updates, exponential movement response, frame-rate consistency checks, page-focus cleanup and reliable touch pointer lifecycle handling.
- Latest source commit: `f999f11b4eda77009f6f3af653bea499a6edca41`.
- Render deployment `dep-dc92csu7bikc738gritg` is **LIVE**.
- Automated verification: **235 passed, 0 failed**; TypeScript and Vite production build passed.
- Manual gamepad, touch-device and browser gameplay acceptance remains outstanding; full game remains in development.


## Latest verified update — ten-stage player collision fidelity batch
- Player movement collision now uses circular horizontal clearance, vertical body overlap, validated obstacle bounds, 0.04 m sweep substeps and full-radius hull margins.
- Automated verification: **249 passed, 0 failed**; TypeScript compilation and Vite production build passed.
- GitHub main commit: a6ccfcb36c30a566a6fd80d82bde43c721aa55c7.
- Render deployment dep-dc92fd6c6qcc73dl1elg: **LIVE**.
- The first wall-slide regression expectation was corrected after identifying that movement past the wall endpoint should be allowed; the final build passes.
- Manual doorway/corner/crouch visual testing on desktop and iPad remains outstanding. The full game remains in development.


## Latest verified update — ten-stage input reliability batch
- Keyboard controls respect editable fields and IME composition; default browser actions are suppressed only for active gameplay bindings.
- Touch axes/actions and pointer-look deltas are normalized, bounded and reset safely.
- Gamepad polling handles unavailable APIs, malformed values, analog buttons and disconnected controller slots.
- Added 12 dedicated input regression tests; rebinding/default restoration clears stale held/edge state.
- Automated verification: **261 passed, 0 failed**; TypeScript and Vite production build passed.
- GitHub main commit: `0712b3936942e59070a6965970bfddaf964ff308`.
- Render deployment `dep-dc92h93rjlhs73fgam20`: **LIVE**.
- Physical Xbox controller, iPad touch and browser accessibility acceptance remain outstanding. The full game remains in development.


## Latest verified update — ten-stage interaction visibility batch
- Reticle interactions now check opaque world geometry between the player and the target, preventing activation through walls and bulkheads.
- Targets remain interactable when the line is clear; objects behind the target do not occlude it. A small surface tolerance handles coincident raycast surfaces.
- Added eleven regression tests. Automated verification: **271 passed, 0 failed**; TypeScript and Vite production build passed.
- GitHub main commit: `18ebcfac819ea4fc6895ddd5f2bfb1e766c460ea`.
- Render deployment `dep-dc92iia1rhus73dajd6g`: **LIVE**.
- Manual checks of individual interactions on desktop and iPad remain outstanding. Full game remains in development.


## Latest verified update — interaction hitbox hardening
- Interaction hitbox creation now rejects invalid coordinates and dimensions, marks targets for debugging, guarantees non-rendering material flags while preserving raycasting, precomputes bounds and provides explicit geometry/material cleanup.
- Added 12 targeted regression tests. Automated verification: **281 passed, 0 failed**; TypeScript and Vite production build passed.
- Gameplay commit: `f0a4be5a4c633e2f9b27b60bf8f374f6e7d0bfdb`.
- Render deployment `dep-dc92kbgm7kps73fee8gg`: **LIVE**.
- Manual interaction testing on desktop/iPad remains outstanding. Full game remains in development.


## Latest verified update — pressure-door interaction integrity
- Door transitions now use a validated planner. Invalid actuator states/angles fail closed; signed opening directions are preserved; doors cannot close on the player or hostile; blocked closing attempts restore the original transform without changing the collider.
- Added 11 targeted tests. Automated verification: **292 passed, 0 failed**; TypeScript and Vite production build passed.
- Gameplay integration commit: `6fcbbe044ab26b00441c4d11bbb66e6e9fb91fa9`.
- Render deployment `dep-dc9c1eu9d1ac73e2q7og`: **LIVE**.
- Manual in-browser door/hostile traversal checks remain outstanding. The full game is still in development.

## Latest verified update — character voices and expanded gameplay audio
- Recovered crew recordings now play spoken dialogue; transcripts remain visible, and replay/stop controls are available.
- Crew archive dialogue and newly triggered radio lines can also be spoken.
- Added six distinct original voice profiles, transcript cue filtering and sequential speech playback.
- Added movement-synced footsteps, vent crawling, pickups, repairs, injuries, hostile vocal cues and coolant leak ambience.
- Automated verification: **300 passed, 0 failed**; TypeScript and Vite production build passed.
- GitHub main commit: `d8fed5dc344cb1f84ba92c3d41b4aa1e30a20e01`.
- Render deployment `dep-dc9c8vgm7kps73fql320`: **LIVE**.
- Important audio limitation: character voices currently use browser/device speech synthesis with per-character pitch/rate profiles. They are not fixed recorded actor performances, and actual voice selection/quality varies by browser/device. Full Foley, enemy movement/attack layers, room-specific ambience and professional character recordings remain future work. Manual audio QA on desktop, mobile Safari and headphones remains open. Full game remains in development.


## Latest verified update — hostile movement and attack audio
- Added a stateful hostile audio scheduler connected to actual movement, vent traversal, attack windups/impacts and AI mode changes.
- Added cadence-limited creature footfalls, vent scrapes, search calls and pursuit breathing/growl; slash and lunge have distinct telegraph/impact sounds.
- Added distance attenuation and provisional occlusion muffling using low-pass filtering behind opaque sight blockers.
- Automated verification: **309 passed, 0 failed**; TypeScript and Vite production build passed.
- Latest main commit: `6b4c695eb95ef3e7f99144921459526a95260ab1`.
- Render deployment `dep-dc9cg760tbcc73dg33og`: **LIVE**.
- Effects are procedural prototypes. Full acoustic propagation, recorded character performances/creature Foley, room-specific ambience and manual desktop/iPad/headphone QA remain outstanding. Full game remains in development.


## Latest completed batch — room-specific ambient audio
- Added nine distinct procedural ambience profiles for the transit spine, crew quarters, navigation, medical bay, engineering, storage, signal lab, command deck and maintenance vents.
- Added smooth gain/filter/frequency transitions and danger-reactive intensity for the active engineering coolant emergency and hostile pursuit.
- Integrated ambience selection with the player's live spacecraft location and vent state; invalid coordinates safely fall back to corridor ambience.
- Added ten room-audio regression tests. Final verification and deployment are pending; do not treat this batch as released until Render build logs confirm it.


## Room-specific ambient audio — verified 2026-12-04
- Nine distinct procedural profiles are selected by the player's current room/vent location; profile transitions use smoothed AudioParam changes.
- Coolant emergency and hostile pursuit raise ambience intensity without rebuilding the audio graph per frame.
- Render deployment dep-dc9ciunrj1gc73bkgv9g is LIVE for documentation commit e1432e636aeda1d082e3b539b97490353f1acb38.
- Render build confirms **319 tests passed, 0 failed**, TypeScript compilation passed, and Vite production build completed. The existing Three.js chunk-size advisory remains non-fatal.
- Manual playback/mix checks, dialogue intelligibility, audio-toggle transition checks and mobile/headphone QA remain outstanding. Ambience is procedural prototype audio, not final recorded room tone.


## Latest audio-mix improvement — dialogue intelligibility
- Added a pure dialogue-aware mix policy that ducks room-tone/noise beds while character dialogue is playing, then smoothly restores the current room level when playback ends or is stopped.
- Danger ambience reserves additional mix headroom; all mix inputs are clamped to safe normalized gains.
- Corrected voice-line whitespace normalization so spoken dialogue collapses repeated whitespace correctly.
- Ten focused audio-mix regression tests added. Render verification pending; no new release status is claimed until deployment completes.


## Dialogue-aware mix — verified 2026-12-04
- Corrected the initial regression fixture's expected normalized gain; the implementation's clamped output was correct.
- Final Render deployment dep-dc9ckq3rjlhs73ft4qpg is LIVE for commit 635c043a896bf077b8d41e8e9d16c8a36607fbe1.
- Render confirms 329 tests passed, 0 failed; TypeScript compilation and Vite production build passed.
- Earlier intermediate documentation commits had failed builds solely because of the incorrect expected-value assertion; the corrected final commit passes. Manual listening remains outstanding.


## Mission progression implementation — verification pending
- Added an explicit eight-beat recovery/investigation progression: diagnostics, maintenance evidence, fuse replacement, auxiliary distribution, coolant restoration, life-support stabilization, communications relay and complete crew-transmission recovery.
- HUD objective text now derives from persistent mission facts rather than scattered hard-coded messages. Recovering a crew recording updates the final investigation objective and its progress state.
- Added eleven progression regression tests for ordering, prerequisites, completion and bounded progress. Build and deployment verification pending.


## Mission progression — verified 2026-12-04
- Fixed two remaining legacy objective references found by the first TypeScript build; all HUD objective paths now use MissionProgressionSystem.
- Render deployment dep-dc9cml68bjmc738pfoag is LIVE for commit eb0dd2582f3ce19ce98b1fa98cc10f9ee5aba229.
- Render confirms **340 tests passed, 0 failed**, TypeScript compilation passed and Vite production build completed.
- Manual fresh-session playthrough and save/load objective synchronization remain outstanding; the complete post-game debrief/investigation mode is not yet implemented.


## Post-incident investigation board — verification pending
- Added a deterministic evidence catalog for the sealed maintenance case and all four recovered crew transmissions.
- Added three competing investigator hypotheses: cascading instrumentation failure, physical compartment breach and anomalous return signal. Each displays recovered supporting evidence, counter-indicators and missing records; none is presented as canonically proven.
- Added an interactive in-game evidence board with locked/recovered file cards, transcript shortcuts, theory selection, review progress and a chronology link unlocked after all five files are recovered.
- The selected theory persists separately in local browser storage. The evidence board is accessible from the main menu and field inventory.
- Added eleven automated tests. Build/deployment verification pending.


## Post-incident investigation board — verified 2026-12-04
- Render deployment dep-dc9col6g51as73aq7n30 is LIVE for code commit 66069af23a2027bb3c434a0a41903749e3dcbe7f.
- Render confirms 351 tests passed, 0 failed; TypeScript compilation passed and Vite production build completed.
- The first build found an HTMLElement typing issue on the chronology button; it was corrected to HTMLButtonElement and the subsequent production build passed.
- Manual browser testing of localStorage persistence, evidence links and the full five-file unlock remains outstanding.


## Four-part post-incident debrief — verification pending
- Added a gated final debrief available only after all five evidence records have been recovered.
- The debrief moves through evidence preservation, cautious chronology reconstruction, selected-theory assessment and a closing statement.
- Each of the three investigator hypotheses receives distinct findings and explicit counter-indicators; all conclusions remain unresolved rather than inventing definitive canon or crew outcomes.
- Debrief progress is restored from a separate local browser-storage record, independent of the gameplay save.
- Added eleven automated tests for gating, stage order, sealing, restoration, progress and report variants. Final gameplay commit `0069bd5cff368136297ade3257631b22ee1b6592` is LIVE as `dep-dcae7hbtqb8s73fvu2sg`. Production gate: **1,081/1,081 tests passed, 0 failed**, TypeScript project check PASS, Vite production build PASS (`1.72s`). Existing Three.js bundle-size advisory remains. Full browser campaign/cinematic acceptance is NOT RUN.


## Final debrief — verified 2026-12-04
- Render deployment dep-dc9cql6g51as73aq95b0 is LIVE for commit e04c4f0154e540f6d8058882c95b2c606fa75fe9.
- Render confirms **362 tests passed, 0 failed**; TypeScript compilation passed and Vite production build completed.
- The debrief remains gated until the maintenance case and all four crew transmissions are recovered. Four ordered sections must be reviewed before the report can be sealed.
- Manual desktop/touch playthrough and browser-storage reload QA remain outstanding; the final sequence is a text-based dossier debrief, not a bespoke cinematic or recorded voice-over.


## Optional post-incident exploration gallery — verification pending
- Added a new forward observation gallery beyond the command deck, with an exterior starfield window, observation journal terminal, forward flight-recorder cache and unsent crew memorial.
- The gallery is physically sealed behind a pressure bulkhead. The bulkhead cannot be opened until all four debrief sections have been completed and the report sealed; the gate uses the normal collider/door safety path.
- Added a separate postgame archive state with three optional fragments, defensive restoration, progress and completion tracking. Fragment recovery requires both the sealed debrief and an unlocked archive.
- Added a responsive fragment-reading panel and persistent fragment preservation. Production verification pending; manual route/collision and save/reload QA remain outstanding.


## Post-incident exploration gallery — production verified
- Latest source commit `5e1cbb4db47ec6e6252ccda31ce39e4c322179b9` is LIVE as Render deployment `dep-dc9cu5rrjlhs73ftkh0g`.
- Render build logs confirm **372/372 tests PASS**, TypeScript compilation PASS and Vite production build PASS.
- The forward observation gallery is connected beyond the command deck and sealed behind a pressure bulkhead that requires a fully sealed four-part debrief. The observation window is physically solid and cannot be walked through.
- Three optional discoveries have separate persistent recovery state. Manual traversal, door occupancy, mobile touch and save/reload acceptance remain NOT RUN.


## Observation-array power restoration and return-pulse cache — verification pending
- Added a three-step auxiliary array restoration procedure: isolate, route, stabilize. Controls must be completed in order; an incorrect action after progress resets the procedure safely.
- Added a dedicated in-world console panel and physical switch levers that visibly move as stages are completed.
- Gallery lighting changes from emergency illumination to stable full lighting when restoration completes.
- Power state persists separately and is defensively restored; invalid final-step states are rejected.
- Added a fourth optional archive fragment, the return-pulse trace, which remains inaccessible until array power is restored.
- Expanded postgame archive progress to four discoveries. Automated regression coverage added; production verification pending.


## Observation-array restoration — production verified 2026-12-04
- Render deployment `dep-dc9d0ru8hq8s73dfl17g` is LIVE for commit `b3a120ad2feae5b50e6c580d91a1e6e4715b3bed`.
- Render build confirms **382 tests passed, 0 failed**, TypeScript compilation passed and Vite production build completed.
- The observation array has a three-stage puzzle, visible physical switch levers, persistent state and a lighting transition. The fourth archive discovery remains locked until the array is stabilized.
- Manual in-world console interaction, visual inspection, save/reload and full postgame walkthrough remain NOT RUN.


## Archive persistence and unlock-integrity correction — production verified 2026-12-04
- Fixed startup restoration of observation-array power: saved progress is now read from `jupiter2011-gallery-power-v1` instead of accidentally restoring the initial in-memory state. Restored switch positions are synchronized when the application initializes.
- The postgame archive's preserve button now validates every catalogued fragment through one authoritative identifier guard, including the fourth `signal-echo` fragment. The previous hard-coded three-ID UI allowlist silently prevented preserving that fourth discovery.
- Added a shared availability rule: ordinary gallery fragments require a sealed debrief; the return-pulse fragment additionally requires completed observation-array restoration. The same gate is enforced both when opening a fragment and in the domain recovery function.
- New Recovery resets debrief, postgame archive and observation-array progress, clears their independent storage keys, and returns the physical console to its initial state. Continue Recording retains the saved progress.
- Archive progress display derives its fragment count from the catalog rather than a hard-coded number.
- Render deployment `dep-dc9d5qrv73ms73824r10` is LIVE for commit `c763cae849959530b6fbd731f5b082d09e349f01`. Render confirms **389 tests passed, 0 failed**, TypeScript compilation passed and Vite production build completed.
- Manual browser reload, fresh-session reset, switch visuals and end-to-end archive walkthrough remain NOT RUN.


## Environmental exploration survey — production verified
- Added a persistent nine-zone environmental survey covering the transit spine, six side compartments, command deck and forward observation gallery.
- Entering a zone records it once; the HUD displays survey progress and the inventory opens a responsive survey archive with authored room-specific observations.
- Survey notes are original adaptation observations and preserve uncertainty rather than asserting a disputed incident explanation.
- New Recovery resets survey progress; Continue Recording restores it from its independent local-storage key.
- Added 15 automated tests for catalog coverage, identifier validation, discovery idempotence, progress, completion, malformed-save recovery and uncertainty wording.
- Source commit 9055101d49d4d4ae8f188bc07458d1cc21ca25c3 is LIVE on Render as dep-dc9dcfmmhmes738caae0. Render confirms 404/404 tests passed, TypeScript compilation and Vite production build succeeded. Manual traversal and persistence checks remain NOT RUN.


## In-world crew memory stations — production verified
- Added six optional crew-memory stations across crew quarters, navigation, medical, engineering, storage and signal-lab compartments.
- Each station unlocks an original personal record for one of the six dossier characters, with room-specific authored context and uncertainty-aware wording.
- Added an independent, catalog-validated persistence key; New Recovery clears the cache and Continue Recording restores it.
- Added a dedicated memory panel, six-record progress, speaker-specific browser voice playback, and stop/close audio handling.
- Added 15 automated regression tests. Source commit d51ca1794eb1d9d3b48a06e7161d9dd0acb182e0 is LIVE as Render deployment dep-dc9dfru0tbcc73dhqs60. Render confirms 419/419 tests passed, 0 failed, and Vite production build completed. Hands-on station/voice/save acceptance remains NOT RUN.


## Crew presence echoes — production verified
- Added six non-colliding translucent crew echo silhouettes, positioned in the crew quarters, navigation, medical, engineering, storage and signal-lab compartments.
- Echoes fade in within proximity, use subtle vertical drift/flicker and fade out after encounter; they do not block movement or interfere with the hostile creature.
- Entering an echo's bounded trigger radius plays its original character-specific spoken line and records the encounter once.
- Encounter IDs are catalog validated, deduplicated, restored safely and persisted separately in jupiter2011-crew-presence-v1. New Recovery resets the archive; Continue Recording preserves it.
- Added a six-echo archive progress readout and 15 automated regression tests.
- Source commit f382c876aba4a76061fe16766b11b834a926a0fa is LIVE as Render deployment dep-dc9dhpa1rhus73dhtjh0. Render confirms 434/434 tests passed, zero failures, Vite production build completed and site live. Manual visual/voice traversal remains NOT RUN.


## 2026-12-04 — Reactive crew apparition behavior
- Added `CrewBehaviorSystem.ts`: deterministic six-character gesture profiles, player-facing orientation, bounded approach motion, breathing/bobbing, reveal/fade timing and finite-input guards.
- Replaced capsule-only crew echoes with articulated torso/head/arm/leg pivot rigs in `WorldBuilder.ts`; `main.ts` applies the per-character pose while the encounter is active.
- Six gestures: Case acknowledgement, Forrest pointing, Mateo inspection, Darren bracing, Nicholas radio gesture, Joseph signal.
- Automated production suite: 452/452 PASS, 0 failures. TypeScript/Vite production build passed; Render deployment `dep-dc9dk095efls73apur80` is LIVE for commit `7fd20cad3e5536cdcc2f05b8ee8031987a8569ae`.
- Browser visual review, proximity timing, voice/gesture synchronization, desktop/iPad performance and manual gameplay acceptance remain NOT RUN. Apparition models are procedural prototypes, not final character assets.

- Continuity safeguard: Nicholas Stewart is kept as a remote radio/mission-control presence, not a physical apparition aboard the spacecraft; the other five onboard crew remain visual echoes. An additional regression test enforces this distinction. Updated production suite: 452/452 PASS, 0 failed. Latest code commit `405a9a5648bb20341e02fb3ea69a658c84857eae`; deployment verification pending.


## 2026-12-04 — Crew workstation routines and movement
- Expanded the short apparition into a 10.8-second authored memory-echo routine: reveal, walk toward an assigned nearby work position, perform a crew-specific task gesture, turn attention toward the player, then fade.
- Added `CrewRoutineSystem.ts` with five distinct task profiles: Case/manifest, Forrest/navigation, Mateo/medical, Darren/engineering and Joseph/signal. Nicholas remains a remote radio-only CAPCOM.
- Extended procedural rigs with separate forearm joints; integrated gait, task-driven hand motion and timed procedural footsteps through `CrewFootstepSystem.ts`.
- Added 17 routine tests and 9 footstep cadence tests; updated behavior lifecycle tests. Production suite **479/479 PASS, 0 failed**. TypeScript and Vite production build passed.
- Latest code commit `f2ff68c73e60dda754f7e2ec03a67a75b5f6be1c` deployed LIVE as `dep-dc9do53sb24c73e49m70`.
- Manual browser review of path placement, workstation contact, animation clipping, footstep audibility, voice timing and iPad performance remains NOT RUN. These remain procedural memory echoes, not proof of crew survival or final character assets.


## 2026-12-04 — Context-aware crew reactions
- Added `CrewReactionSystem.ts`: echoes respond to player proximity, crouching, flashlight use, sprinting, injury and nearby hostile threat with attention, look-away, defensive arm lift, recoil/lean and fear intensity.
- Added distinct original warning/distress lines for each onboard character and `CrewReactionCueSystem.ts` to prevent repeated voice spam while allowing one warning-to-distress escalation.
- Integrated reactions into the live crew pose and voice loop. Added 16 reaction tests and 11 cue-state tests.
- Production suite: **506/506 PASS, 0 failed**. TypeScript compilation and Vite production build passed. Code commit `5aac5073d8d4b4f706fda47d525b86e0f2ad91e1`; Render deployment `dep-dc9dr33rjlhs73fv9g00` LIVE.
- Manual browser testing of flashlight response, crouch/sprint reactions, enemy proximity, injury response, and spoken cue timing remains NOT RUN.


## 2026-12-04 — Crew emergency evasion and response continuity
- Added `CrewEvasionSystem.ts`: active hostile threats cause crew echoes to turn away and retreat in a bounded direction, with acceleration/deceleration smoothing and a safe return when danger passes.
- Dormant enemy state is explicitly excluded from crew threat calculations, preventing the hostile's parked spawn position from falsely frightening nearby echoes.
- Retreat motion now contributes to the crew gait and footsteps; new recoveries clear in-memory evasion and cue state. Warning/distress cue levels persist in `jupiter2011-crew-cues-v1` so reloads do not replay already delivered lines.
- Added 22 evasion tests and 2 cue persistence tests. Expected suite: **530 tests**; final Render logs are authoritative.
- Code commits include `22dcaaa4` (evasion integration), `39ce1230` (cue persistence), `d5fa36ab` (dormant-threat correction), `a11a9517` (continuity tests). Deployment verification pending.
- Manual hostile encounter, audio timing and retreat path visual QA remains NOT RUN.


### Verification closeout — 2026-12-04
- Final production run: **530/530 tests passed, 0 failed**.
- TypeScript compilation passed; Vite production build passed (`built in 1.29s`).
- Render deployment `dep-dc9dtv95efls73aqfgpg` is **LIVE** for code commit `ac5926d9d25c4914623442a9b573a7a83754b8e0`.
- Earlier test runs exposed an incorrect yaw expectation in a new retreat test; the test was corrected to match Three.js yaw convention, then the full suite passed. No unresolved test failures remain in the verified build.


## 2026-12-04 — Role-specific crew emergency responses (verification pending)
- Added `CrewAlarmSystem.ts` with coolant-leak warning and active-hostile distress states, smoothed intensity, and role-specific bracing/head/arm poses for Case, Forrest, Mateo, Darren and Joseph.
- Added distinct original warning and distress lines for each onboard echo. Alarm cues are gated until that echo has actually been encountered and reuse the persisted one-warning/one-distress cue gate, so hidden echoes do not speak and already-delivered cues do not replay after reload.
- Integrated response into the live crew pose loop; New Recovery clears transient alarm blend state. Added 26 automated tests.
- Expected total: 556 tests (530 previous verified baseline + 26 new). Render build, typecheck and deployment verification pending.
- Manual browser test of coolant alarm, pursuit escalation, character poses and voice mix remains NOT RUN.


### Verification closeout — 2026-12-04
- Final Render build: **556/556 tests passed, 0 failed**.
- TypeScript compilation passed and Vite production build passed (`built in 1.51s`).
- Deployment `dep-dc9e01f3fafs73bp5hbg` is **LIVE** for documentation commit `379b88b00c0eb169594ea0812f2747a68dfe09cf`; the build contains the crew alarm implementation and tests.
- Manual browser testing of the coolant alarm, pursuit escalation, crew-specific poses and voice mix remains NOT RUN.


## 2026-12-04 — Crew-to-crew archival cross-talk (verification pending)
- Added `CrewCoordinationSystem.ts` with four role-based paired exchanges: Case/Darren, Forrest/Joseph, Mateo/Case, and remote Nicholas/Forrest.
- Exchanges unlock only after both participating crew echoes have been encountered. Multiple newly eligible exchanges are returned in stable catalog order and played in one sequential SpeechSynthesis queue, avoiding cancellation between speakers.
- Delivered exchange IDs are sanitized and saved independently under `jupiter2011-crew-exchanges-v1`; Continue Recording preserves them and New Recovery clears them.
- Dialogue is explicitly reconstructed, non-canonical archival cross-talk; it does not establish new incident events or character relationships.
- Added 26 tests. Previous verified baseline 556; expected current total 581. Render verification pending.
- Manual browser and speech queue QA remains NOT RUN.


### Verification closeout — 2026-12-04
- Production suite: **582/582 tests passed, 0 failed**.
- TypeScript compilation passed; Vite production build passed (`built in 1.39s`).
- Render deployment `dep-dc9e30umhmes738cqsb0` completed its test/build pipeline and emitted `Your site is live`; deployment status confirmation is pending.
- Manual browser test of paired speech ordering, echo encounter gates and reload persistence remains NOT RUN.


## 2026-12-04 — Discovery-gated crew task acknowledgements (verification pending)
- Added `CrewTaskResponseSystem.ts` with six response events tied to actual player milestones: fuse replacement, coolant restoration, auxiliary bus, life support, outbound relay, and signal-recording recovery.
- Responses are delivered only when the corresponding crew echo has been encountered. Completed tasks are retained as pending events and can be acknowledged later when that echo is discovered.
- Responses use the responsible crew member's existing voice profile and are appended to an existing dialogue/discovery sequence to avoid speech queue cancellation.
- Task event history and delivered-response history persist independently and reset on New Recovery.
- Added 24 automated tests. Previous verified baseline 582; 606. Render verification pending.
- Manual browser testing of deferred playback, task milestones and reload persistence remains NOT RUN.


### Production verification — 2026-12-04
- Render test run: **606 tests, 606 passed, 0 failed**.
- TypeScript compilation passed with no reported errors.
- Vite production build passed (`built in 1.33s`).
- Render deployment `dep-dc9e5kdg1s2s73ak7sjg` is **LIVE**; build log confirms `Your site is live`.
- Browser/manual QA remains NOT RUN: verify each of the six gameplay event triggers, pending responses after delayed echo discovery, voice sequencing, Continue Recording restoration and New Recovery clearing.


## Latest implementation — adaptive crew behavior (verification pending)
- Added `src/game/CrewAdaptiveBehaviorSystem.ts` with five role-specific adaptive profiles driven by actual coolant, auxiliary, life-support and relay facts.
- Coolant emergencies interrupt normal workstation motions: Case secures records, Forrest verifies the route, Mateo checks life-support readings, Darren contains the coolant fault, and Joseph preserves the raw signal.
- Restored systems change later-discovered echoes' work: Case audits maintenance, Darren monitors coolant load, Mateo monitors life support, and Forrest/Joseph monitor the return/relay.
- Integrated adaptive task offsets, reduced work/footstep motion during interruptions, and role-mapped arm animation into `main.ts`. Hostile pursuit raises urgency without falsely asserting a coolant fault.
- Added 20 focused regression tests. The prior verified baseline was 606 tests; expected suite total is 626. The focused module suite passes 20/20 locally. Full suite, TypeScript, Vite and Render verification are pending.
- This affects the task performed by an echo when first encountered after a milestone; already-faded one-shot apparitions are not respawned. Manual browser animation, task timing, persistence and device QA remain NOT RUN.


### Adaptive crew behavior — production verification closeout
- Render deployment `dep-dc9e8pu9d1ac73e4bvh0` is **LIVE** at commit `631e5b2875d36f5f1dc24d2a8c36a04842fad976`.
- Production test run: **626/626 passed, 0 failed**. TypeScript compilation and Vite production build passed (`built in 1.50s`); Render log confirms `Your site is live`.
- The existing Three.js chunk-size advisory remains non-fatal.
- Manual browser/device QA remains NOT RUN. Specifically inspect role-specific interruptions, post-restoration tasks, pose/prop alignment, and Continue Recording/New Recovery behavior.


## Latest implementation — persistent crew echo continuity (verification pending)
- Added `CrewEchoReplaySystem.ts` with bounded, catalog-validated per-character task history and one-shot replay eligibility.
- First discovery records the character's current adaptive task as baseline. A task change while the echo is visible updates the routine in place; a new task discovered after the apparition has faded schedules one renewed apparition.
- Replays are restricted to the five onboard visual echoes. Nicholas Stewart remains radio-only.
- Replay task history persists under `jupiter2011-crew-echo-replay-v1`; Continue Recording restores it and New Recovery resets it.
- Added 20 regression tests. Previous verified suite: 626; expected total: 646. Full test, TypeScript, Vite and Render verification pending.
- Replays are one-shot per distinct task per character and are silent visual memory recurrences; no new canonical dialogue or physical crew survival is implied. Manual browser QA pending.


### Persistent crew echo continuity — production verification closeout
- Render deployment `dep-dc9ebabv73ms7382vh5g` is **LIVE** at commit `c9804d2674a61b3b929f8bc5e877120e766e91cc`.
- Production test run: **646/646 passed, 0 failed**. TypeScript compilation passed and Vite production build passed (`built in 1.76s`); Render confirms `Your site is live`.
- The existing Three.js chunk-size advisory remains non-fatal.
- Manual browser/device acceptance remains NOT RUN: confirm faded echoes reappear after a new mission milestone, verify active task adaptation, one-shot history across reload, static cue timing and New Recovery reset.


### Mission-aware paired crew scenes — production verification
- Added `src/game/CrewSceneSystem.ts` with six paired archival scenes for Case/Darren, Mateo/Case and Forrest/Joseph. Scenes require both exact onboard echoes and the matching mission milestone.
- Repair and recording event order is persisted. Coolant/auxiliary and life-support/relay order select distinct contextual variants without rewriting the recorded sequence.
- Scenes are queued with existing character-voiced task responses, released when the second participant is discovered, and saved under `jupiter2011-crew-scenes-v1`. New Recovery clears this state; Continue Recording restores it. Nicholas remains radio-only.
- Render deployment `dep-dc9eo1uc6qcc73fdtorg` is LIVE at test-fix commit `1efaaf3de0f992203ae9838c753cde7036699ec2`. **670/670 tests passed**, TypeScript compilation passed, Vite production build passed (`1.48s`), and Render confirms `Your site is live`.
- A first build exposed two incorrect test fixtures for the progress helper; the fixtures were corrected and the final build passed. The existing Three.js chunk-size advisory remains non-fatal.
- Manual browser acceptance remains NOT RUN: verify actual paired scene timing, voice queue ordering, repair-order branches, delayed echo discovery and save/reset behavior.


### Performance guardrails — adaptive quality and frame-loop allocation reduction
- Added src/game/PerformanceSystem.ts: hardware-aware low/balanced/high render profiles, bounded pixel-ratio presets, shadow/antialias choices and a hysteretic frame-time governor. Sustained slow frames step quality down; prolonged stable frames permit gradual recovery.
- Initial quality uses hardware concurrency, device-memory hint, coarse-pointer status and viewport size. Conservative fallbacks apply when device telemetry is unavailable.
- Reused Three.js interaction-raycast result arrays and precomputed interaction mesh/target lookup structures; blocker visibility is evaluated directly from reusable hit buffers.
- Precomputed enemy door references and reused dynamic obstacle/output buffers. Removed repeated collision obstacle filtering allocations from the hostile movement hot path.
- Final code deployment dep-dc9etlj70vvc73bbj6u0 is LIVE at 82df008f81d4a97586ab2e86eed957da84b32f3b: 691/691 tests passed, TypeScript passed, Vite production build passed (1.77s), and Render confirms the site is live.
- This is a defensive performance improvement, not a claim of measured lag-free operation. Desktop/iPad FPS, GPU memory, draw-call and long-session profiling have not yet been run. Existing Vite chunk-size advisory remains.


### Door-aware spacecraft render streaming — 2026-12-04
- Split the six side compartments, command deck and forward observation gallery into eight independent render groups; split the transit spine into seven nearby corridor chunks.
- Room/deck/gallery groups stay hidden until the player enters, their own pressure door opens, or the player approaches within the prewarm radius. Doorway prewarming intentionally uploads geometry while the closed opaque door still occludes the room, reducing the first-open upload hitch without revealing the room early.
- Corridor chunks activate within 12 metres of their segment. Long structural floor, ceiling, service duct and trunk lines remain shared/global where segmenting them would break continuity.
- Hidden chunks are removed from active interaction raycasts and hostile line-of-sight occluders. Collision data remains independent and active, so hiding render geometry does not remove physical barriers or repair logic.
- Active raycast lists rebuild only when chunk visibility changes. Door-state lookups and visibility checks use prebuilt data structures.
- Production deployment `dep-dc9f47j70vvc73bbo5i0` is LIVE at `ce81185df00d7f41cc1812d657b48466c8b64cce`: 703/703 tests passed, TypeScript passed, Vite build passed in 1.42s, and Render confirms the site is live.
- This reduces off-screen draw/visibility work and defers first GPU use until the area is approached. Actual desktop/iPad FPS, GPU memory, doorway transition hitch and long-session profiling remain unmeasured.


### Static geometry instancing — 2026-12-04
- `WorldBuilder.ts` now reuses `BoxGeometry` objects for identical dimensions instead of allocating a fresh geometry for every box prop.
- Added `StaticInstancing.ts`: opaque, static `BoxGeometry` meshes sharing the same parent render chunk, geometry and material are combined into one `InstancedMesh` per compatible group.
- Instancing occurs after chunk assignment, so geometry in different rooms/corridor chunks is never combined across streaming boundaries. World transforms are converted into parent-local instance matrices; instance bounds are recalculated.
- Dynamic gallery switches remain individual meshes; transparent meshes, non-box geometry, singletons, detached objects and other unsupported candidates are preserved. Physical colliders and interaction targets are separate and unchanged.
- Added 10 instancing regression tests. Latest verified production build: 713/713 tests passed, TypeScript passed, Vite built in 1.40s. Render deployment `dep-dc9fa89srm7s73b594o0` LIVE at code commit `03a183a994dcba0cf43bc736e69fcbf3f54c5902`.
- Vite reports application JS 159.56 kB (54.96 kB gzip) and Three.js chunk 506.50 kB (128.30 kB gzip). No real FPS/draw-call measurement or desktop/iPad visual QA has been performed; actual instancing counts and GPU frame-time impact remain to be profiled.


## 2026-12-04 — Opt-in runtime performance diagnostics
- Added a hidden F3 developer overlay with rolling frame-time average, p50/p95/p99/max, estimated FPS, Three.js draw calls/triangles, geometry/texture counts, visible chunk count and room-transition timing.
- Diagnostics are disabled by default. The fixed 240-frame ring records only while enabled; DOM output refreshes at 2 Hz. Chunk transition timing is measured only when diagnostics are enabled.
- Added 10 diagnostics regression tests. Render build verified 723/723 tests, zero failures, TypeScript build and Vite production build (1.78s); deployment dep-dc9fdblf04nc73bs84h0 LIVE at c819a07fe89674ccb2f115b224946cea8205e5e3.
- Browser FPS/GPU measurements have not been collected; values appear only when a player enables F3 and plays the game. Estimated FPS is calculated from the sampled average frame duration, not a hardware benchmark.


## 2026-12-04 — Local corridor point-light budgeting
- Added `LightingBudgetSystem.ts` to keep corridor point lights within a 24 m player radius, with a 3 m exit hysteresis margin to avoid boundary flicker. Invalid player/light coordinates fail closed.
- The budget now covers both corridor ceiling fixtures and warning/alarm point lights (33 authored corridor point lights total). It updates on the existing 0.12 s world refresh, not every render frame.
- F3 diagnostics now display the number of active corridor point lights. Fixed the overlay line-break formatting while extending the diagnostic row.
- Added 14 lighting-budget tests and 4 lighting-telemetry tests. Production verification: 741/741 tests passed, zero failures; TypeScript passed; Vite built in 1.65s; Render deploy dep-dc9fn2mpb8vc739mp6h0 LIVE at 825eab36b1ebfef59223ed8c387dc65baf6ad2e3.
- This is a conservative visibility budget based on authored light distance, not a measured GPU benchmark. Visual lighting balance and frame-time impact still require browser/device profiling.

## Latest continuation — distance-tiered rig animation budget
- Added `AnimationBudgetSystem.ts` with four distance tiers: near updates every frame, mid targets 30 Hz, far targets 15 Hz, and culled rigs stop visual updates. Tier boundaries use hysteresis; a culled rig updates immediately when it re-enters range.
- Crew apparitions use accumulated elapsed time for their lower-frequency behavior/pose updates. Distant crew meshes are hidden, but encounter ages continue advancing so one-shot/replay progression is not frozen.
- The creature's visual rig uses the same budget, while enemy AI, pathing, collision resolution, attacks/damage, and enemy audio continue to run on the normal simulation tick.
- Added 12 deterministic scheduler tests. Final gameplay commit `0069bd5cff368136297ade3257631b22ee1b6592` is LIVE as `dep-dcae7hbtqb8s73fvu2sg`. Production gate: **1,081/1,081 tests passed, 0 failed**, TypeScript project check PASS, Vite production build PASS (`1.72s`). Existing Three.js bundle-size advisory remains. Full browser campaign/cinematic acceptance is NOT RUN. No measured FPS improvement is claimed; browser/device profiling and animation re-entry visual QA remain outstanding.

### Distance-tiered animation — production verification
- Render deployment `dep-dc9ftjsipgvc739ni5ug` is LIVE at code commit `a12c8668a97b744f9592e369c55b09a7950d11aa`.
- **753/753 automated tests passed**, zero failures; TypeScript compilation passed; Vite production build passed in 1.65s.
- The animation budget is implemented, but actual FPS gains and visual continuity have not been measured in a browser. Desktop/iPad acceptance remains outstanding.

## Latest continuation — spacecraft material reuse and chunk-preload cost
- Added `MaterialCacheSystem.ts`, a generic descriptor-key cache with lazy construction, exact-key identity reuse, and safe retry after a failed factory.
- `WorldBuilder.ts` now shares identical standard-material descriptors and repeated ceiling-panel, medical glass, lab vial, crew-memory screen and recorder-display materials. Dynamic crew apparition materials remain separate because their opacity is animated independently.
- Exposes static-world unique material count, cache reuse count, static instancing batch count and instanced source-mesh count in F3 diagnostics.
- Room preloading now uses squared-distance comparisons rather than a square root while preserving the same circular boundary behavior.
- Added 10 material-cache tests, four diagnostics tests and three chunk-preload tests, plus two static-instancing diagnostics tests. Production verification pending.
- No draw-call or FPS improvement is claimed until F3 measurements are collected on real devices.

### Shared material cache — production verification
- Render deployment `dep-dc9g180clc5c73ej5nug` is LIVE at code commit `9f88d425b6ca20afc6d6db6a4e6876ac1882087d`.
- **772/772 automated tests passed**, zero failures; TypeScript compilation passed; Vite production build passed in 1.38s.
- F3 now reports world material/cache totals and static instancing batches/source meshes. Use these in-game values for device profiling; no FPS or draw-call reduction is claimed until measured.


## 2026-12-04 — Static shadow-caster budget — production verified
- Added a finite-safe classifier for static box meshes. Substantial structure, floor slabs, pressure doors and large equipment remain shadow casters; thin floor plates, cable strips, trim and small indicators are excluded.
- `WorldBuilder.ts` applies the rule at construction and reports eligible/excluded counts. F3 now shows static caster count, total box count and excluded count; no per-frame scene traversal is added.
- Added 12 classifier tests and three diagnostics tests. Render build confirms **787/787 tests passed, 0 failed**; TypeScript compilation passed; Vite production build passed in **1.86s**.
- Render deployment `dep-dc9g3n693pps7397mcg0` is **LIVE** for documentation commit `f2b1aac9f2c17f932afbc0f54f1652fb07c7bb93` and includes the static shadow budget implementation.
- Existing Three.js chunk-size advisory remains non-fatal. Visual shadow appearance, desktop/iPad FPS and GPU-time impact remain unmeasured; browser/device visual QA is NOT RUN.


## 2026-12-04 — Room-specific harmonic ambience — production verification
- Added a persistent triangle oscillator and low-pass filter to the existing ambience graph. All nine room profiles have distinct harmonic frequency/gain values; the oscillator is smoothly retuned during room transitions instead of allocated per transition.
- Danger subtly modulates the harmonic layer; dialogue ducking attenuates it. Disposal resets the oscillator references and target gain.
- Added 10 regression tests for profile bounds, room differentiation, danger handling and room/vent resolution. Render confirms **797/797 tests passed, 0 failed**, TypeScript passed, and Vite built in **1.98s**.
- Render deployment `dep-dc9g7vqhfp6c73fjq3sg` was LIVE for documentation revision `a7618da9331b981aad76205973fca73081bf4601`. Further documentation-only commits are being auto-deployed separately.
- Manual headphone, desktop and iPad listening QA remains NOT RUN. The harmonic ambience is procedural and does not replace the planned recorded machinery Foley or professional character performances.


## Latest audio work — radio-linked character voice delivery (verification pending)
- Joseph and Nicholas now use radio-linked delivery profiles with a short static lead-in, lower voice gain and longer interline pauses; direct onboard crew use no pre-roll.
- Pending speech timers are cancelled on stop/dispose and stale callbacks are token-guarded. Empty recordings return before enabling dialogue ducking.
- Five new regression tests; Render confirms **802/802 tests passed, 0 failed**, TypeScript passed and Vite built in **1.44s**. Gameplay/test deployment `dep-dc9gaf4cpn9c73beld40` is LIVE at commit `67a0e81ea884e31b5d8edbbcb3295556946087db`. Manual browser/headphone/iPad listening QA remains NOT RUN. SpeechSynthesis voice output is not truly radio-EQ filtered and varies by device.


## Latest audio work — directional hostile cues (verification pending)
- Added relative stereo positioning for hostile footsteps, vent movement, search/pursuit, breathing and attack cues, with mono fallback.
- Six regression tests; expected suite total 808. Render build/deployment verification pending. Manual listening tests on headphones, speakers and mono devices remain NOT RUN.


### Directional hostile audio (2026-12-04)
- Added player-relative stereo panning using player/hostile positions and camera yaw; malformed/coincident inputs center safely.
- Routed both tonal and transient hostile cue layers through one shared StereoPannerNode, with mono fallback when unsupported. Unrelated footsteps, repair sounds, and enemy vocal methods retain their original routing.
- Six isolated pan regression tests added. Latest verified suite: **808/808 passing**; TypeScript and Vite production build passed. Render deploy `dep-dc9gudjrjlhs73e5nnmg` is LIVE.
- Manual headphone/speaker and browser-specific stereo QA remain outstanding.

### One-shot hostile audio graph cleanup (2026-12-04)
- Added `AudioNodeCleanupSystem.ts` to disconnect short-lived hostile cue graphs after their scheduled source nodes have ended.
- Tonal-only cues clean up after the oscillator; cues with transient noise wait for both oscillator and noise source. Shared panner and filters are disconnected together only after both sources finish.
- Cleanup is idempotent and tolerates nodes already disconnected during browser teardown.
- Six lifecycle tests added. Verified suite: **814/814 passing**; TypeScript and Vite production build passed. Render deploy `dep-dc9gvnu5uj3c739kigsg` LIVE.
- Manual audio/device profiling remains outstanding.

## 2026-12-04 — Character voice playback hardening (verified)
- Normalized speaker aliases so punctuation and spacing variants resolve to the intended crew identity.
- Sanitized spoken text by removing recorder/stage cues and unsafe control characters while preserving word boundaries.
- Split long dialogue into bounded utterance chunks, including safe splitting of oversized unbroken tokens; speaker identity is retained across chunks.
- Added preferred-English voice selection with an English fallback and a no-match system-voice fallback.
- Added duration-scaled speech watchdog recovery; a stalled browser utterance is cancelled before the queue advances, and duplicate completion/error callbacks are guarded.
- Ten focused regression tests were added. Render verified **824/824 tests passing**, TypeScript project build passed, Vite production build passed in 1.50s, and deploy `dep-dc9h4qihfp6c73fkdleg` is LIVE. Manual browser/device listening remains outstanding.

## Character voice playback resilience — 2026-12-04
- Normalized speaker labels before alias matching; stripped unsafe control characters from spoken text.
- Added preferred-English voice selection with safe fallback for incomplete or unavailable browser voice metadata.
- Long dialogue is split into bounded utterances while preserving speaker identity; a bounded watchdog advances playback if a browser speech event never arrives.
- Automated voice-specific regression coverage added. Recorded voices and device-level listening remain outstanding; SpeechSynthesis output is still browser/system generated.


## 2026-12-04 — Emergency flashlight battery supply
- Added a dedicated, defensive battery-cell recovery system: one cell restores 50 charge points, clamps at 100%, and rejects repeat recovery.
- Placed one interactable emergency cell in the storage compartment with a compact emissive indicator and low-intensity locator light.
- Added the `battery-cell` pickup target type and interaction handling; successful collection plays the existing pickup cue and displays a clear confirmation.
- Persisted `batteryCellFound` in save schema v10; old saves without the field safely treat the cell as uncollected. New Recovery resets the flag.
- Added three regression tests covering bounded restoration, duplicate recovery, malformed charge fallback, and input immutability.
- Render verification: 828/828 tests PASS; TypeScript compilation PASS; Vite production build PASS; deployment dep-dc9hcmmc6qcc73fiq7s0 LIVE at commit 96c353d7e21a20843e5b448591f9c8d2af2e7b08.
- Manual in-browser pickup, save/reload and device QA remain outstanding.

## 2026-12-04 — Environmental and flashlight warning feedback
- Added proximity-based coolant-leak warnings with caution, danger and exposure tiers around the engineering leak.
- Warning thresholds use squared-distance checks and hysteresis; escalation messages occur only on tier increases, with a single clear message on leaving the zone or repairing the leak.
- Added flashlight battery warning tiers at low, critical and empty charge. Messages are transition-only; recharge hysteresis prevents threshold flicker. Existing automatic flashlight shutoff at zero remains authoritative.
- Both warning systems run in the existing gameplay update loop with small scalar state only; no new scene objects, per-frame allocations, timers or rendering passes were added.
- Automated regression coverage added for thresholds, escalation, hysteresis, leak repair, invalid coordinates and malformed battery values. Render verification: 848/848 tests PASS; TypeScript compilation PASS; Vite production build PASS; latest documentation deployment dep-dc9hhr5fbnus73am5fg0 LIVE. Gameplay code commit: de06760ce2e4ead325a97de20a6484dc4390cc93.
- Manual in-browser warning timing, pickup, reload, desktop/iPad and audio checks remain outstanding.


## Latest verified update — 2026-12-05
- Added maintenance-vent air reserve gameplay: vent-only drain, outside recharge, staged warning tiers with hysteresis, audible warning cues, HUD reserve readout, and respiratory damage after depletion.
- Automated verification: **858/858 tests passed**; TypeScript compilation passed; Vite production build passed.
- Gameplay commit: `e86e0b81c910e2ca533db8818897b72283a81a66`; Render deployment verified LIVE.
- Manual desktop/iPad/gamepad playtesting, audio listening, and real frame-rate profiling remain outstanding.


## Latest verified update — 2026-12-05
- Added a memory-sequence calibration challenge to auxiliary, life-support, and communications restoration. Each circuit has a unique five-pulse signal, observe/repeat phases, mistake tracking, three-error lockout, and reset.
- Automated verification: **868/868 tests passed**; TypeScript compilation passed; Vite production build passed.
- Gameplay commits: `e868640344b337fdb5f270ee07a73d11c0fea828`, `8a0d4cbb467aa0aca4d9867a608a7387e11d6fc5`, `8a6f0c29165908c0903f13fb49e26c0a1093ac12`, `baf0ed4c1fda518949bcc7c4583b4d3b65e56aac`.
- Manual desktop/iPad puzzle testing, audio listening, and real frame-rate profiling remain outstanding.

## Current development increment — corridor decompression hazard
- Implemented a repairable corridor pressure breach with staged warnings, grace period, periodic damage, and a physical seal control.
- Integrated save schema version 11; repaired state persists through Continue and resets on New Recovery.
- Added 11 automated tests. Strict TypeScript issue corrected; Render verified **879/879 tests passed**, TypeScript compilation passed, Vite production build passed (`✓ built in 1.39s`), and deployment `dep-dcabev73idrs738ermhg` is LIVE.
- Latest gameplay commit: `9822732f01a383b65015a1d41fe8bb645204f8f4`.
- Manual gameplay, audio, save/reload and device QA remain outstanding.

## Current verified increment — environmental forensic records
- Added six recoverable physical evidence stations across the six side compartments and a new forensic archive section in the spacecraft survey panel.
- Recovery is deduplicated, persisted separately, restored on Continue, and reset on New Recovery. Save schema is version 12.
- Archives pause gameplay and close with Escape; evidence stations are assigned to their matching room render chunks.
- Automated verification: **890/890 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.99s`). Render deployment `dep-dcabif40916s73dg9otg` LIVE.
- Latest verified gameplay commit: `882b32d751041063694ae92d799c7285fe30e139`.
- Manual gameplay/device acceptance remains outstanding.

## Current verified increment — live dialogue subtitles
- Added speaker-labelled on-screen subtitles synchronized to the existing SpeechSynthesis queue, with safe plain-text sanitization and clearing on stop/end/cancel.
- Added a persistent subtitle toggle, enabled by default, and an accessible `aria-live` caption region.
- Automated verification: **897/897 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.52s`). Render deployment `dep-dcabjkn3idrs738eudd0` LIVE.
- Latest verified gameplay commit: `1775d5e46a205ecea0efb7b44729889f63c192dc`.
- Manual audio, mobile, and screen-reader acceptance remains outstanding.

## Current verified performance increment — hidden-room effect gating
- The engineering coolant-steam animation now skips all 24 particle position updates and buffer uploads while its owning room chunk is hidden; it resumes when the room becomes visible.
- Added a strict chunk/effect visibility helper and two regression tests.
- Automated verification: **899/899 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.41s`). Render deployment `dep-dcabkb8ic9ks73ff7710` LIVE.
- Latest verified gameplay commit: `74b7a83387e887985474a130fc935ec314172bcc`.
- Real-device FPS/GPU measurements and manual visual testing remain outstanding.

## Current verified environment increment — power-state lighting
- Existing compartment lights now reflect mission power: red emergency output before auxiliary restoration, intermediate output after auxiliary power, and normal output after life-support stabilization.
- Profiles are reapplied on Continue, New Recovery, and circuit activation; no extra lights or per-frame light updates were added.
- Automated verification: **907/907 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.59s`). Render deployment `dep-dcablb48srqc73bqrr20` LIVE.
- Latest verified gameplay commit: `8d67cf5bbc37987774c17b6e56777c4da7a68bc8`.
- Manual lighting and device acceptance remain outstanding.

## Current verified gameplay increment — engineering fault telemetry
- Added five prerequisite-aware diagnostic cards for the fuse, coolant loop, auxiliary bus, life-support regulator, and communications relay.
- Cards report severity, current reading, explanatory detail, and the next valid action; refresh is event-driven rather than per-frame.
- Automated verification: **917/917 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 2.62s`). Render deployment `dep-dcabmjk63mjs73acirag` LIVE.
- Latest verified gameplay commit: `a2519d672faf1421cfaa05048c2c7e5fc12ec701`.
- Manual engineering playthrough and device acceptance remain outstanding.

## Current verified story increment — final archive-ending cinematic
- Added a dedicated 10-second seventh cinematic that plays after the fourth post-game archive fragment is preserved; it reinforces the selected single ending and leaves unresolved signal origin and disputed crew statuses intact.
- The final cinematic is queued through the same ordered pending-scene resolver, so older eligible unseen scenes are not skipped.
- Automated verification: **1,148/1,148 tests passed**, TypeScript PASS, Vite production build PASS (1.71s). Render deployment dep-dcbd0kk9v7es738sgd80 LIVE.
- Latest verified gameplay/source commit: `2f1dfc14f0fba93c98039c9c4f96144fef040365`.
- Manual ending playback, full campaign, save/reload and device acceptance remain outstanding.

## Current verified story increment — final archive ending
- Added a final epilogue report that unlocks only after all four postgame fragments are recovered, including the gallery-powered signal trace.
- The report closes the recovery archive while preserving unresolved incident details and fanon-continuity uncertainty. Return-to-title stops gameplay and keeps the Continue save.
- Automated verification: **921/921 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.31s`). Render deployment `dep-dcabnp48srqc73bqtbg0` LIVE.
- Latest verified gameplay commit: `b3065eb592119db0a633da8068eae2f13f952f10`.
- Manual full-story/ending QA remains outstanding.

## Current verified reliability increment — save backup controls
- Added Settings actions to export and restore all local Jupiter 2011 progress/settings in a versioned JSON backup.
- Import validates namespace, format, version, key count, and UTF-8 size; asks before replacing progress and attempts rollback if storage writes fail.
- Automated verification: **932/932 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.66s`). Render deployment `dep-dcabp54ec2ms73a9jjf0` LIVE.
- Latest verified gameplay commit: `17b4d4adea189963c914725a0a15e9ce9d684f18`.
- Manual file picker/download, cross-device restore, and quota-failure testing remain outstanding.

## Current verified accessibility increment — environmental sound captions
- Added separate live captions for key nonverbal sounds, including door, repair, pickup, injury, alarm, radio, vent, and hostile cues. Hostile footsteps include left/right direction when clear.
- Captions use an independent persistent Settings toggle and accessible live region; audio disable clears active captions.
- Automated verification: **940/940 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.49s`). Render deployment `dep-dcabqf95gl4c73bddtbg` LIVE.
- Latest verified gameplay commit: `f92347e3c13eaec5ed9eb7ea16f97d5fc8d11395`.
- Manual listening, screen-reader, and mobile acceptance remain outstanding.

## Current world expansion — aft service wing
- Added armory, cargo bay, security station, airlock vestibule, escape-pod bay, and auxiliary-power room behind an auxiliary-power-gated bulkhead.
- Aft corridor uses six locally streamed 12 m chunks; six rooms are independently hidden behind doors. New ambience, survey entries, and hostile navigation bounds are integrated.
- This is an aft service wing on the current floor; a true vertically separate deck and lift remain open.

## Current inventory increment
- Added an eight-slot capacity model and itemized UI for the maintenance key, medical kits, recovered voice recordings, forensic records, and crew memories.
- Mission records are weightless/protected; medical kits consume one slot each. Weapon/ammunition categories are supported, but pickups/fire/reload are not implemented yet.
- Latest verified Render build at commit `a1215ef02673dc14faa380df7f41f59ba5ca7949`: **959/959 tests passed**, TypeScript passed, Vite passed (`✓ built in 2.24s`). Final inventory display commits remain pending deployment verification.

## Current verified aft service archive increment
- Added six physical forensic stations to the armory, cargo bay, security station, airlock, escape-pod bay, and auxiliary-power room. The ship now has 12 forensic discoveries total.
- Connected the gallery landing to the aft service wing and extended player collision bounds to the aft end wall. Six local corridor chunks and independently door-hidden rooms remain in place.
- The final report now states the single selected campaign ending: Case D. Baker escapes in the pod; other crew statuses follow the selected dossier. No alternate endings are added.
- Automated verification: **963/963 tests passed**, TypeScript passed, Vite production build passed (`✓ built in 1.52s`). Render deployment `dep-dcac1l95gl4c73bdi6ng` LIVE.
- Latest verified gameplay commit: `09f3a3d343d294816f36c56db8bd9b62f42583c3`.
- Manual full playthrough, forensic interaction, and device QA remain outstanding.


## Story campaign guidance reliability — completed implementation

The live campaign HUD now refreshes its chapter, objective, destination, distance and directional cue during active gameplay at a bounded 5 Hz interval. Direction is calculated relative to the player's actual camera heading through a read-only PlayerController facingYaw getter. The story-guidance resolver now sanitizes malformed player coordinates and heading values before calculating destinations.

The previous main-branch story-guidance revision referenced undefined safePosition/safeYaw variables and caused the Render build to fail its test suite. That regression has been corrected. The newest verified deployment is commit c0429ab06ae2bb8958c3eac31deeac4ebc9e258d, deployment dep-dcacjg4ec2ms73aa33vg, status LIVE. Render build logs show 971 tests passed, 0 failed, and the Vite production build completed. This verifies automated tests and production compilation, not manual gameplay/device acceptance.

This milestone completes the reliability foundation for the existing objective guidance HUD. It does NOT complete the full campaign narrative, mission chapter content, or cinematic cutscene system. Those remain open work and retain highest priority.


## 2026-12-06 — Part 2: five-chapter story campaign and cinematic foundation

- Added a data-driven five-chapter campaign director covering every existing mission stage: Recovery Signal, Restore the Vessel, Open the Channel, Crew Records and Incident Reconstruction. Every playable story stage maps to exactly one chapter.
- Added chapter summaries and archive goals to the live HUD briefing, alongside the existing current objective, destination, player-relative direction and instruction.
- Added a data-driven cinematic director with three authored sequences: new-game recovery opening, outbound relay return trace, and archive reconstruction after the final listed transmission is recovered.
- Each sequence has timed camera keyframes, eased camera interpolation, timed character dialogue cues, an on-screen title/subtitle card, progress bar and skip control. The camera moves through the existing in-world Three.js environment; it is not a static slideshow.
- Connected character dialogue to the existing voice engine and subtitles. Dialogue is original game adaptation text, not presented as verbatim source recordings or actual actor recordings.
- Integrated the opening cinematic with fresh campaign start, the relay cinematic with relay activation, and the reconstruction cinematic with recovery of the final listed transmission. Existing saved sessions continue without replaying the opening.
- Kept the opening camera path inside the spacecraft corridor and bounded the cinematic update path to the active sequence; normal gameplay updates are paused while a cinematic is playing.
- Added 9 focused campaign/cinematic regression tests. Latest Render build reports 980/980 tests passing, 0 failing; TypeScript production gate and Vite build pass.
- Latest source commit: 27475b19e5bd62baf1c581504baad62a61899876. Render deployment dep-dcacm9463mjs73ad69u0 is LIVE.
- Manual browser playthrough, cinematic visual review, voice playback review and device acceptance have NOT been performed.
- Remaining narrative work: expand beyond the three milestone cinematics, implement the complete source-attributed incident chronology as playable missions and story events, connect all relevant crew encounters/recordings to the timeline, and validate the full campaign from a fresh save through the selected single ending. Do not describe the story campaign as complete yet.


## Current verified story increment — Part 3: chapter narrative and cinematic progression
- Expanded the five existing campaign chapters with explicit location, narrative purpose, objective, required interactions, discoveries, story trigger, conclusion, transition and source-basis fields.
- The live chapter briefing now includes its location and narrative purpose, alongside the current objective and navigation guidance.
- Added two gameplay-triggered cinematics: maintenance-case review after first evidence recovery, and life-support stabilization after the life-support circuit is restored.
- Added persistent cutscene history to save schema v13. Known IDs are validated, duplicates removed, and a seen cinematic is not replayed on repeat interaction or after Continue. New Recovery clears the history.
- Render deployment `dep-dcacprc0916s73dhdbqg` is LIVE for commit `a898e4eb324d8b5c96450eee2fa9ff7630cfa00c`.
- Automated suite: **985 passed, 0 failed**; TypeScript project compilation and Vite production build passed. The existing Three.js chunk-size advisory remains non-fatal.
- Manual browser cinematic framing, trigger/skip/reload behavior, speech playback, full campaign completion and device testing remain NOT RUN.
- Story campaign remains IN PROGRESS. The five-chapter structure and five cinematic definitions are implemented, but the complete source-attributed incident narrative and end-to-end acceptance playthrough are not yet verified.


## Current verified story increment — Part 4: playable incident chronology
- Added `IncidentReconstructionSystem.ts` with validated, deduplicated, ordered review state for the 11 existing dossier timeline entries.
- Each chronology entry now has a review action. Review actions remain locked until the maintenance case and all four crew transmissions are recovered.
- Reviewed-entry progress is persisted separately in local storage and survives Continue/reload. New Recovery resets the review state.
- The chronology section of the four-part debrief cannot advance until all 11 entries have been reviewed.
- Source ordering, exact dates, version-dependent incident beats and disputed outcomes are preserved; no missing incident timestamps are invented.
- Source commit `369bf8d75e69d433d1a4f607ec7ae0191200ba9e`; Render deployment `dep-dcad2o49v7es73fmitvg` is LIVE.
- Automated suite: **993 passed, 0 failed**; TypeScript and Vite production build passed. Existing Three.js chunk-size advisory remains non-fatal.
- Manual browser interaction, save/reload, New Recovery and full-campaign acceptance remain NOT RUN.


## Part 5 — Crew personal logs (verified)
- Expanded six existing personal-memory records to twelve, with two distinct original logs per crew member.
- Added six physical memory stations in the existing crew compartments; no new room chunks or heavy external assets.
- Updated archive progress to twelve. Existing six-entry saves retain their recovered IDs and restore at 50% progress.
- Tests: **996 passed, 0 failed**; TypeScript and Vite production build passed.
- Render deployment `dep-dcad5as63mjs73adg82g` is LIVE for commit `d6c20b8e8cb275a899ed2750f8f1836dec50b980`.
- Manual station reachability, room collision, voice playback and save/reload testing remain NOT RUN.


## Part 6 — Dynamic crew relationships (verified)
- Added `src/game/CrewRelationshipSystem.ts`: validated, deterministic relationship progression driven by already-authored crew exchanges, crew scenes and task-response events.
- Added recognition/trust milestones for Case–Darren, Forrest–Joseph and Mateo–Case, plus a remote-channel recognition beat for Nicholas–Forrest.
- Milestone dialogue is original, pair-specific and delivered once when qualifying shared events occur; it is not a per-frame or proximity polling system.
- Relationship signals and delivered milestones persist in local storage, reject unknown values, survive reload and reset on New Recovery.
- Integrated milestone dialogue into existing crew encounter and repair-event voice/subtitle flow. No additional meshes, room chunks, animation loops or always-running background work were added.
- Tests: **1,013 passed, 0 failed**; TypeScript compilation and Vite production build passed.
- Feature implementation commit: `e005ec7b8a4a046e64e120bf968c3c159dbc4267`; final regression-test correction commit: `878de9ecd3b494ed29f2b1a7730dd13659b538c4`.
- Render deployment: `dep-dcad7bcipgvc73a9aomg` LIVE.
- Manual browser dialogue playback/subtitle order, save/reload and New Recovery acceptance remain NOT RUN.


## Part 7 — Key AI and acoustic horror foundation (implemented; browser acceptance pending)
- Added `src/game/EnemyArchetypeSystem.ts` with seven validated, distinct tactical profiles: Stalker, Swarm, Mimic, Ceiling, Hunter, Giant and Dormant.
- Enemy state now carries its archetype through each simulation tick and save/restore. Older saves with no archetype safely default to Stalker; invalid archetype values are rejected to that default.
- The existing in-game Key remains the Stalker profile. Other profiles are implemented as data-driven behavior tuning for future authored encounters; this part does NOT claim that seven separate enemy entities or their unique traversal/voice abilities have been spawned.
- Direct player noise now uses the same door-transmission model as environmental noise: closed bulkheads reduce hearing reach; open doorways transmit more sound. This prevents the enemy from treating a sprint on the other side of a sealed pressure door as an unobstructed sound source.
- Profile tuning currently affects visual range, hearing range, alert gain, pursuit/search speed, contact damage and hiding-place inspection duration.
- Performance: no new meshes, lights, particles, background workers or per-frame path searches; existing path refresh remains throttled to 5 Hz and chunk visibility remains unchanged.
- Tests: **1,023 passed, 0 failed**; TypeScript compilation and Vite production build passed.
- Source commit: `d49985247619e96c4ae71db750c2c8194269c876`; Render deployment: `dep-dcadanojp5vs73a66s0g` LIVE.
- Manual browser stealth, closed/open-door hearing, archetype encounter balance, save/reload and performance profiling remain NOT RUN.


## Part 8 — Survival endurance pacing (implemented; manual balance acceptance pending)
- Sprinting drains stamina at the existing 22 points/second rate. Releasing sprint starts a 0.9-second recovery delay; stamina does not regenerate during that delay.
- After the delay, moving recovery is 7.5 points/second and stationary recovery is 18 points/second. Holding sprint continuously is not interrupted by the recovery timer; sprint is blocked only when stamina is depleted.
- HUD and inventory stamina readouts distinguish EXHAUSTED and RECOVERING states only after sprinting stops.
- Added a bounded `staminaRecoveryDelay` field to survival state. Save schema is now v14; older saves without the field safely restore a zero delay.
- Battery-cell recovery now preserves the complete survival state, including endurance recovery timing.
- `canSprint` uses direct finite-value checks without creating a normalized state object each frame; no new geometry, animation loops, or background processes were introduced.
- Render verification: **1,032/1,032 tests passed, 0 failed**; TypeScript and Vite production build passed. Deployment `dep-dcadf48ae00c73dtu930` LIVE for gameplay commit `f1bc345e35aae5ac46cd82c032c976cc5cb519bf`.
- Manual controller/keyboard stamina feel, inventory display, save/reload and target-device performance checks remain NOT RUN.


## Part 9 — Cabin atmosphere and life-support consequences (implemented; manual balance acceptance pending)
- Added a persistent shipwide cabin-air reserve, separate from the short-duration vent-air reserve. It drains slowly while the life-support regulator is offline and replenishes once the interlocked life-support circuit is restored.
- Warning thresholds: LOW at 35%, CRITICAL at 15%, and EMPTY at 0%. Recovery uses hysteresis so warnings do not flicker around thresholds.
- At zero cabin reserve, respiratory damage begins after five seconds and applies four health points per five-second interval. Restoring life support immediately stops damage accumulation and begins replenishment.
- Added cabin-air status to the HUD, inventory and engineering panel. HUD status changes from LIFE SUPPORT OFFLINE / BACKUP AIR to low/critical/depleted warnings and finally LIFE SUPPORT STABLE.
- Save schema v15 persists atmosphere reserve and damage timing. Existing saves without atmosphere data safely start with a full reserve; fresh recovery resets the reserve.
- The simulation advances only during active gameplay, not while a modal panel or menu pauses the game. It uses the existing bounded frame delta and adds no geometry, particle systems or background timers.
- Render verification: **1,044/1,044 tests passed, 0 failed**; TypeScript compilation and Vite production build passed. Deployment `dep-dcadip29lscs73agk52g` LIVE for source commit `79d9f6e947bcabc7fdf0b0ac8cd55e8aa3841003`.
- Manual browser playthrough, atmosphere pacing/balance, save/reload migration and mobile HUD layout acceptance remain NOT RUN.


## Latest verified gameplay increment — cabin atmosphere and life support
- Added `src/game/CabinAtmosphereSystem.ts`: bounded backup cabin-air reserve, slow passive loss while the life-support regulator is offline, controlled replenishment when online, four warning states and respiratory damage after five seconds at zero reserve.
- Added recovery hysteresis so warnings do not flicker as reserve rises; invalid values and legacy saves restore to safe bounded defaults.
- Integrated atmosphere into the survival loop, death/recovery path, HUD, engineering panel and inventory. Save schema v15 persists the reserve; older saves without the field restore at 100%.
- No new geometry, lights, particle systems or per-frame scene objects were introduced.
- Render deployment `dep-dcadip29lscs73agk52g` is LIVE for commit `79d9f6e947bcabc7fdf0b0ac8cd55e8aa3841003`: 1,044/1,044 tests passed, TypeScript compilation passed, and Vite production build passed (`✓ built in 1.72s`).
- Full browser puzzle playthrough, save/reload acceptance and target-device performance measurements remain NOT RUN.


## Latest verified story increment — source-qualified incident reconstruction
- Added a 12-second archival cinematic with four original Nicholas Stewart recovery-record cues covering First Contact, Ambush, Survival and the limits of the dossier.
- The scene uses only the selected Fanon dossier's supported details: Darren outside the Camera Room; Joseph and a group of seven Keis followed by communications loss; Case near the armory and the selected escape-pod ending; and the dossier's unresolved crew statuses.
- Exact incident times remain explicitly unknown. The playback is labeled as a selected fan-created branch, not official canon or a real event.
- The cinematic triggers once when the player advances from the chronology debrief section after reviewing all 11 timeline entries. Its history is saved through the existing cutscene-history path.
- Render deployment `dep-dcadlcoae00c73du3su0` is LIVE for gameplay commit `7d644b1661e237400f87f909aa990ef05220941c`: 1,046/1,046 tests passed, TypeScript passed and Vite built in 1.49s.
- Browser cinematic playback, voice/subtitle timing, skip behavior and save/reload acceptance remain NOT RUN.


## Part 11 — Hostile animation input hardening (implemented and production-verified)
- Continued from the latest main-branch enemy animation implementation; no creature model, AI, pathfinding or animation timing was replaced.
- Found a concrete robustness gap: a non-finite attack windup timer could propagate NaN values into the articulated pose, potentially contaminating joint transforms.
- Updated the animation pose resolver to clamp valid windup time to the attack duration and treat malformed values as a fresh windup. This preserves a visible attack telegraph instead of allowing an invalid timer to jump directly to impact.
- Added regression coverage for NaN and infinite timers, negative/oversized timers, and blending the resulting pose.
- Render deployment `dep-dcadot3tqb8s73fvhokg` is LIVE for commit `5c45909e964d42d09d8d35021038babb60f5035f`; production build verified **1,049/1,049 tests passed, 0 failed**, TypeScript PASS and Vite production build PASS (`1.57s`). The deployment status is LIVE; an independent HTTP response check and browser visual inspection were not available. Visual/browser animation acceptance remains unperformed.


## Part 12 — Story waypoint guidance hardening (implemented and production-verified)
- Fixed a gap in fixed-objective guidance: the resolver sanitized invalid player coordinates but calculated the distance from the original unsanitized position. A malformed coordinate could therefore leak NaN into the mission HUD distance.
- All seven fixed mission waypoints now calculate distance from the same sanitized player position already used for direction cues. Transmission guidance already used sanitized coordinates and remains unchanged.
- Added two regression tests covering all seven fixed stages and verifying invalid positions produce the same finite distance/direction as the safe origin fallback.
- Render deployment `dep-dcadq6c9v7es73fn4fag` is LIVE for commit `f87b61c5a6f354d2505c99e5d0f6126bf18b088c`; full production gate: **1,051/1,051 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`2.40s`).
- Browser-level objective HUD walkthrough and manual campaign playthrough remain NOT RUN.


## Part 13 — Campaign progression integrity (implemented and production-verified)
- Mission progression now requires objective facts to be explicitly boolean `true`; truthy strings/objects cannot bypass terminal, evidence, engineering, coolant, life-support or relay gates.
- Malformed/null mission facts and missing nested engineering/fault containers fail closed at the earliest incomplete objective rather than throwing or advancing the story.
- Required recording count is normalized before recovered count, so progress cannot exceed the configured requirement even when saved values are oversized.
- Added five regression tests covering truthy non-booleans, malformed nested state, oversized recording counts and null/malformed mission facts.
- The first automated deployment attempt exposed a mistake in the new test fixture (mutating a deliberately null object); the fixture was corrected in a follow-up commit and the full suite rerun successfully.
- Render deployment `dep-dcadrl68bjmc7396bleg` is LIVE for commit `85ebf417a63f55a84d749a8d708f712ffdc9ac6f`: **1,056/1,056 tests passed, 0 failed**, TypeScript PASS and Vite production build PASS (`1.60s`).
- Browser campaign walkthrough, real save corruption/recovery test and full story acceptance remain NOT RUN.

## Part 14 — Contextual crew-scene dialogue (implemented and production-verified)
- Continued from the actual main-branch crew scene resolver. The repair-order variants already existed in the scene metadata, but the running dialogue always used the same lines, so those variants had no audible narrative effect.
- Added distinct spoken lines for coolant-first versus auxiliary-first repair order, relay-first life-support handoff, and life-support-first relay activation. The original event order remains preserved; no repair or progression rules were changed.
- Added three regression tests verifying that each alternate sequence selects the correct variant and produces the corresponding contextual dialogue.
- Gameplay commit `e47e4fdeda59345cda3fc0f76f8c045e54202608` is deployed LIVE as `dep-dcadt567bikc739om5dg`. Production gate: **1,059/1,059 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.79s`).
- Browser voice playback, subtitle timing and in-game scene acceptance remain NOT RUN. The current work verifies deterministic scene selection and dialogue content, not the audible presentation.

## Part 15 — Reliable crew-scene delivery (implemented and production-verified)
- Found a real delivery/persistence bug: the crew-scene resolver marked scenes as played before the audio manager confirmed that speech playback could start. When audio was disabled or the browser lacked SpeechSynthesis, scenes could be permanently skipped even though the player never heard them.
- Added a safe requeue transition that restores the prior played-scene set while retaining newly observed mission-event history. The game now uses the audio manager's boolean playback result and requeues crew scenes whenever speech delivery is unavailable.
- Applied the delivery check to crew task conversations, the fuse repair response, and crew-echo task responses. Other mission/task state is not rolled back.
- Added two regression tests for preserving event history, requeueing undelivered scenes and retaining previously delivered scenes.
- The initial Render run exposed a missing import in the new test file; corrected it in a follow-up commit and reran the complete production gate successfully.
- Gameplay commit `ca5374e131f2f6c8214477cd40d9d4ac7cb49d59` plus test-import correction `6ee9f745b1a9c59e2966cfdd55572bad195226cb` are deployed LIVE as `dep-dcadui4s728c738srl8g`. Final gate: **1,061/1,061 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`2.42s`).
- Browser testing with audio disabled, unsupported speech synthesis, subtitles and save/reload remains NOT RUN; automated coverage verifies the deterministic requeue transition.

## Part 16 — Confirm actual speech delivery before consuming crew scenes (implemented and production-verified)
- Re-audited Part 15 and found its initial check was too early: `AudioManager.speakLines()` returned true when speech was queued, not when the browser actually completed it. An utterance error, watchdog timeout, or player cancellation could still leave a scene marked as played even though it was not heard.
- Added an asynchronous speech completion callback. It reports success only after every queued utterance ends; utterance errors, watchdog expiry and explicit stop/cancel report incomplete delivery.
- Crew scene state now rolls back to the previously delivered scene IDs when playback fails or is interrupted, while retaining mission event history. If the browser cannot queue speech at all, the scene is requeued immediately.
- Added three AudioManager regression tests for successful completion, utterance error and explicit interruption. The first test attempt exposed a timing issue in the test itself; the test was simplified to one deterministic utterance and the final run passed.
- Final gameplay/test commit `79945b5f690c0a3c93831600d9d0d054cd6268d4` deployed LIVE as `dep-dcadvqa9lscs73agvo2g`. Production gate: **1,064/1,064 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.49s`).
- Vite reports the existing Three.js vendor chunk at approximately 506.50 kB minified, above its 500 kB advisory threshold. This is a warning, not a failed build; no claim of a performance improvement is made in this part.
- Browser testing across actual browser voices, user cancellation and saved-game reload remains NOT RUN.

## Part 17 — Persist cinematic history only after delivery (implemented and production-verified)
- Campaign-flow audit found the cutscene ID was persisted to `cutscenesSeen` at the moment playback began. Closing or reloading during a cinematic could permanently skip the unfinished story sequence on the next session.
- Changed the history rule: starting a cinematic does not consume its one-time history entry. Natural completion records it; deliberate skip also records it. An interrupted session leaves it unseen and eligible to play on the next trigger.
- Added history-system tests for interruption, successful completion and idempotent deliberate skip. A first build caught an event-listener callback type mismatch after the finish function gained an optional parameter; the skip listener was corrected to call it through a zero-argument wrapper.
- Gameplay commits: `4437de4d5f06afe2ab5a2c2ca3d6dee24e85ae66` (initial implementation; TypeScript gate failed on listener signature) and `888f44c6ae83006cd0c82e8b3cddd41ba56d036a` (corrected listener; final successful build).
- Final Render deployment `dep-dcae16bbc2fs73ee0m70` is LIVE for commit `888f44c6ae83006cd0c82e8b3cddd41ba56d036a`. Production gate: **1,066/1,066 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.84s`).
- Manual browser acceptance for reload during playback, skip behavior, and re-trigger after reload remains NOT RUN.

## Part 18 — Resume pending story cinematics after save reload (implemented and production-verified)
- Follow-up audit of Part 17 found a second half to the interruption bug: history correctly left an interrupted cutscene unseen, but most triggers existed only in one-time interaction handlers. On reload, already-recovered evidence and already-restored systems did not fire those handlers again, so the unfinished cinematic could remain eligible forever without being shown.
- Added a deterministic pending-cinematic resolver. On Continue, it inspects saved mission facts and selects the earliest eligible unseen campaign cinematic in story order: recovery opening, maintenance case, life-support stable, relay return, archive reconstruction, incident reconstruction.
- It uses restored save facts (terminal/session, maintenance case, engineering state, recordings) and restored chronology/debrief state. It does not mark anything seen merely by selecting it. The existing completion/skip rule still records it only after completion or deliberate skip.
- Added four regression tests covering interrupted opening replay, chronological pending selection, eligibility gates, and non-started/invalid history handling. Also prevented a second cutscene from starting over an active one.
- Gameplay commit `bf502d93f3a693b227f32ec9fe5c4ebd03b84dd7` deployed LIVE as `dep-dcae27oae00c73duduu0`. Production gate: **1,070/1,070 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.51s`).
- Existing Three.js bundle-size advisory remains above 500 kB; build succeeded. Browser reload/replay acceptance remains NOT RUN.


## Part 19 — Complete chapter-five post-game objective guidance (implemented and production-verified)
- The mission HUD previously stopped at “all transmissions recovered” even though Chapter 5's authored goal includes restoring the observation array and preserving the post-incident archive.
- Story guidance now routes a debrief-unlocked player to the observation-array console, then through the four authored archive fragments in narrative order, and reports archive completion after all four are preserved.
- The work extends the existing mission guidance path; it does not add a parallel mission tracker. Final gameplay commit `e341f795dfac7d34af89c3272034d2622c742838` is LIVE on Render as `dep-dcae485hsj3c738bogqg`. Production gate: **1,074/1,074 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.64s`). The Three.js chunk remains 506.50 kB and emits the existing advisory. Browser walkthrough of the new gallery route remains NOT RUN.


## Part 20 — Final investigation and debrief guidance (implemented and production-verified)
- Chapter Five now routes completed transmission recovery through the five-file evidence check, all 11 chronology entries, and each of the four debrief steps before the post-incident archive unlocks.
- Guidance is driven by the existing evidence, chronology and debrief state; no parallel progression state or alternate ending was added. First Render gate exposed two legacy tests that expected the prior no-state archive fallback; the compatibility fallback and explicit debrief-state assertions were corrected in the follow-up. Final production gate pending.


## Part 21 — Pending cinematic continuation (implemented and production-verified)
- Cutscene eligibility was previously re-evaluated only when a saved session began. If another story milestone became eligible while a cinematic was already playing, the direct trigger could be ignored by the active-cutscene guard and the next eligible cinematic would wait until a later reload.
- The cinematic controller now resolves the next earliest eligible unseen story beat after every natural completion or deliberate skip. This also drains any eligible earlier story beats in order after resuming a save. Regression coverage verifies the complete six-cutscene order and later milestone gating. Part 22 corrected the runtime helper wiring. The corrected resolver is live as `dep-dcaeat3tqb8s73800r00` (1,082/1,082 tests, TypeScript and Vite PASS). Browser playback acceptance remains NOT RUN.


## Part 22 — Cinematic and mission-objective integration (implemented and production-verified)
- The Part 21 resolver tests passed, but a main-runtime integration review found that the helper itself had accidentally been replaced with a self-call. This caused unbounded recursion after a completed/skipped cinematic; the saved-session path still contained the original inline resolver.
- Corrected the helper to resolve the next eligible cinematic from the current saved mission facts and routed saved-session resume through that same helper.
- Added integration coverage for resolver delegation, no self-recursion, completion/skip continuation and shared Continue handling. The mission audit also found that the sealed maintenance case was described as mandatory before Engineering but physical repairs and circuit interactions did not enforce it. Engineering repair and circuit APIs now require explicit evidence recovery; the panel refuses access until the case is recovered. Added tests matching fixed objective waypoints and all four recorder guidance locations to authored world positions, plus runtime evidence-gate wiring. Final production gate: **1,088/1,088 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`2.05s`); deployment `dep-dcaed0u8bjmc7396r110` LIVE for commit `0400161e9ca6d4ac41f7de5520784d5f2ae8ed52`. Three.js chunk-size advisory remains. Browser campaign walkthrough and save/reload acceptance remain NOT RUN.


## Part 22 — ten-step mission and objective integration pass
1. Rechecked the actual main-branch runtime and found the Part 21 pending-cinematic helper was still recursively calling itself.
2. Replaced recursion with the real eligibility resolver using restored story facts.
3. Routed Continue/resume through the same helper and added runtime integration assertions.
4. Mapped every fixed objective destination to the corresponding authored world interaction.
5. Added world-source checks for terminal, evidence case, fuse rack, power panel and coolant valve.
6. Matched all four recording catalog entries to their physical recorder locations and guidance positions.
7. Found that maintenance evidence was mandatory in the mission stage but not in engineering interaction logic.
8. Added an explicit evidence prerequisite to fuse/coolant repair and all circuit activations; the physical panel now explains the block.
9. Added regression tests for pure engineering gates and main-runtime wiring.
10. Ran the complete production gate and updated project records. Final: 1,088/1,088 tests, TypeScript PASS, Vite PASS; Render LIVE. Manual browser/device testing remains NOT RUN.


## Part 23 — Save backup import/export integrity (implemented and production-verified)
- Audited the current save-backup UI and found export storage reads were unguarded, while import duplicated its own destructive remove/write/rollback sequence directly inside the event handler.
- Added `collectSaveEntries` to read only `jupiter2011-` keys and fail closed when browser storage access is denied. Export now uses this helper and reports a clear read failure rather than throwing from the click handler.
- Added `replaceSaveEntries` to validate the incoming bundle, snapshot current namespaced data, replace only Jupiter keys, preserve unrelated site storage, and restore the previous namespaced values after a write/removal failure where storage permits.
- Routed the import handler through the tested transaction helper; failed imports return without reloading. Successful imports reload only after the complete replacement succeeds.
- Added simulated storage tests for read denial, successful replacement, unrelated-key preservation, quota failure rollback, removal failure rollback, and invalid input no-mutation. Added source integration checks proving the actual export/import UI uses the helpers.
- Production gate: **1,096/1,096 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`1.57s`). Gameplay commit `7721f533269b78af30f9bad0deede3679105b25a`; Render deployment `dep-dcbbn84ipgvc73bd5oh0` LIVE. Existing Three.js chunk-size advisory remains.
- Browser file-picker/download and Safari/iPad backup acceptance remain NOT RUN. The rollback path is best-effort because browser storage can deny all subsequent writes; the UI reports this honestly.

### Ten-step implementation record
1. Re-inspected current main-branch save-backup format and event handlers.
2. Identified unguarded localStorage reads in the export flow.
3. Identified duplicated destructive import/rollback logic embedded in the UI.
4. Added a storage adapter contract for deterministic tests.
5. Implemented a guarded namespaced save-entry collector.
6. Implemented validated replacement with pre-import snapshot and rollback.
7. Wired export and import controls to the shared helpers.
8. Added failure-injection tests for read, removal and quota errors.
9. Added UI integration tests to prevent the controls bypassing the helpers.
10. Ran the production gate and deployed the verified result. Manual browser/device tests remain outstanding.


## Part 24 — Safe player checkpoint persistence (implemented and production-verified)
- The main save schema previously stored mission facts, doors, enemy and survival state but omitted player coordinates and heading. The five-second autosave therefore preserved campaign progress while every page reload resumed the player at the constructor spawn.
- Added version 16 checkpoint data with finite, hull-bounded x/z coordinates and normalized yaw. Legacy saves without checkpoint data continue to load at the established spawn.
- PlayerController now validates checkpoint clearance against current active colliders and hull bounds before restoring position, camera orientation and zero velocity. Invalid or obstructed checkpoints fail closed without moving the player.
- Save captures only a safe standing position; entering a hiding spot or maintenance vent cannot overwrite the last safe checkpoint. Door states are restored before checkpoint collision validation so an opened doorway remains traversable.
- Added unit tests for checkpoint parsing, invalid/tampered values, legacy save fallback, orientation restoration, collision rejection, hull rejection and velocity reset; added main-runtime integration assertions.
- Production gate: **1,104/1,104 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`1.55s`). Render deployment `dep-dcbcd6gae00c73f1qdgg` LIVE for gameplay commit `e2c161127990d76baa7a11c4eab9fa5b4fbf6694`. Three.js chunk-size advisory remains.
- Manual browser reload at multiple rooms, doorway/vent/hiding edge cases, Safari/iPad and controller acceptance remain NOT RUN. Checkpoint persistence does not yet add a lower deck/elevator; those remain separate roadmap work.

### Ten-step implementation record
1. Rechecked actual main-branch save schema, periodic autosave cadence and Continue flow.
2. Confirmed the save payload omitted player position and facing yaw, despite five-second autosaves.
3. Confirmed PlayerController initializes at the title spawn and had no safe restore API.
4. Added a versioned, typed checkpoint record with strict finite-value and hull-bound validation.
5. Normalized saved yaw to a stable signed angle.
6. Added collision-aware PlayerController restore and safe-position checks.
7. Wired autosave to retain the last safe standing checkpoint, excluding active hiding and vent traversal.
8. Restored saved doors before validating checkpoint collision so open doors remain passable.
9. Preserved compatibility with legacy version-15 saves that have no checkpoint and added regression tests for all paths.
10. Ran the full production gate and verified Render LIVE. Manual browser/device acceptance remains outstanding.


## Part 25 — Fresh-browser save backup restoration (implemented and production-verified)
- Re-audited the actual save-backup replacement flow after Parts 23–24. Found that `replaceSaveEntries` called `collectSaveEntries` and rejected a `null` result. That result represented both an empty Jupiter namespace and a failed storage read, so a valid backup could not be imported into a fresh browser with no existing Jupiter keys.
- Added a distinct internal storage snapshot result that represents a successful empty namespace separately from blocked/failed reads. Kept the export collector's existing `null` result for empty/unreadable export data.
- Save import now accepts a validated backup when the browser has no prior Jupiter keys, while preserving all unrelated localStorage keys. A failed initial snapshot still aborts before any mutation.
- Added tests for successful fresh-browser import, preservation of unrelated keys, quota failure after a partial write into an initially empty namespace (rollback removes the partial import), and initial read denial without mutation. Existing replacement, rollback and export/import UI integration tests remain active.
- One intermediate Render build exposed an outdated source-level test matcher after the snapshot refactor; updated the matcher to assert the new explicit snapshot contract. Final production gate: **1,108/1,108 tests passed, 0 failed**, TypeScript PASS, Vite PASS (`2.33s`). Render deployment `dep-dcbcigs0916s73en9g20` LIVE for verified main commit `ef6b63b4ec9e07ffc045d60686f3e5c5ba42e29a`. Existing Three.js chunk-size advisory remains.
- Manual file-picker/download/import testing in Safari, Chrome, iPad and fresh browser profiles remains NOT RUN. Browser storage denial/quota behavior is covered through injected storage tests, not physical browser acceptance.

### Ten-step implementation record
1. Rechecked the current main-branch backup format, storage adapter, import UI and prior rollback behavior.
2. Traced the fresh-browser failure to `collectSaveEntries` returning `null` for both empty and unreadable namespaces.
3. Added an internal snapshot result with separate success/failure semantics.
4. Preserved the public export collector behavior so an empty namespace is still not exportable.
5. Updated import replacement to accept a successfully read empty namespace.
6. Preserved unrelated website storage during fresh and existing-profile imports.
7. Verified rollback removes partially imported keys when a quota failure occurs with no prior save.
8. Verified read denial aborts before mutation and existing-profile rollback remains covered.
9. Updated source-level tests for the new snapshot contract after an intermediate matcher failure.
10. Ran the full production gate and confirmed Render LIVE. Manual browser/device acceptance remains outstanding.


## Part 26 — Campaign save-envelope validation (implemented and production-verified)
- Audited the current main-branch save loader, backup import/export, checkpoint validation and existing per-system restore functions. The primary campaign loader parsed JSON and applied fields without checking the envelope version or the types of collection fields.
- Added `SaveValidationSystem` as a fail-closed gate before any campaign state is applied. It accepts the current version 16 and documented legacy version 15, rejects unknown/future versions, requires a boolean campaign-start flag, validates optional booleans and state containers, and requires progression/door collections to be arrays of strings.
- Invalid or incompatible primary saves now leave the freshly initialized session state untouched and show a clear recovery message instead of partially applying malformed values. Existing restore functions still clamp/sanitize individual numeric state values and preserve version-15 checkpoint fallback behavior.
- Added 12 focused tests covering current saves, version-15 compatibility, unsupported versions, malformed roots, booleans, state containers, progression arrays, door collections, input immutability and main-loader integration.
- Production gate: **1,120/1,120 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.70s`). Existing Three.js 506.50 kB chunk-size advisory remains non-fatal.
- Gameplay commit `6d9d5b568aa10ab58adecc5293cacdb16480f7eb`; Render deployment `dep-dcbcku4ipgvc73berf1g` LIVE. Manual browser corruption/recovery and legacy-save acceptance remain NOT RUN.

### Ten-step implementation record
1. Re-verified the live `main` branch and latest Render deployment before editing.
2. Inspected the active save backup, checkpoint, campaign loader and restore-system implementations.
3. Confirmed that the primary loader did not inspect the serialized version before applying data.
4. Confirmed that string-valued progression collections could be iterated as if they were valid arrays.
5. Added a dedicated save-envelope validator without replacing existing per-system recovery functions.
6. Preserved the version-15 legacy path while allowing current version 16 saves.
7. Rejected malformed flags, state containers, progression arrays and open-door collections before mutation.
8. Connected validation directly between JSON parsing and campaign-state application.
9. Added 12 regression tests, including source-level proof that the loader validates before restoring.
10. Ran the complete production gate and verified the resulting Render deployment LIVE. Manual browser acceptance remains outstanding.


## Part 27 — Post-game archive dependency reconciliation (implemented and production-verified)
- Audited the live restore order for the debrief, incident chronology, observation-gallery power and post-game archive.
- Found that post-game fragments were restored before gallery power, so a forged or stale save could preserve the `signal-echo` fragment without satisfying its observation-array power prerequisite. This could make the post-game archive report completion inconsistently with actual gameplay state.
- Restored gallery power first, then restored post-game progress with the verified `galleryPower.complete` prerequisite.
- Hardened `restorePostgame` to reject array roots, keep the archive locked unless the debrief is complete, and retain the return-pulse fragment only when gallery power is complete. Unknown and duplicate IDs continue to normalize to the known catalog.
- Added six regression tests for dependency gating, legacy two-argument safe behavior, malformed roots, duplicate/unknown IDs and loader restore ordering.
- Production gate: **1,126/1,126 tests passed, 0 failed**, TypeScript PASS, Vite production build PASS (`1.97s`). Existing Three.js 506.50 kB chunk-size advisory remains non-fatal.
- Gameplay commit `65ebe787663f71548635bb1362c057463fbb2e30`; Render deployment `dep-dcbcmfe7bikc73atgo10` LIVE. Manual browser backup-import and archive recovery acceptance remain NOT RUN.

### Ten-step implementation record
1. Re-verified the live `main` branch and current Render deployment.
2. Inspected evidence, debrief, chronology, post-game and gallery-power restore systems.
3. Traced startup restore order and identified post-game restoration occurring before gallery power.
4. Confirmed the return-pulse fragment has a live collection prerequisite that restoration did not enforce.
5. Added the gallery-power prerequisite to the post-game restore API.
6. Made invalid array-root post-game data fail closed.
7. Reordered startup restore so gallery power is restored before post-game state.
8. Added six regression tests covering gating, normalization and integration order.
9. Ran the full test, TypeScript and Vite production gates successfully.
10. Verified the gameplay commit deployed LIVE on Render. Manual browser acceptance remains outstanding.


## Part 28 — Crew relationship save reconciliation (implemented and production-verified)
- Audited saved crew memories, relationship milestones, cinematic history, forensic evidence and mission progression. Found that relationship restore accepted any known milestone ID independently of the shared signals that should have earned it.
- A corrupted or inconsistent save could therefore display a trusted crew relationship while preserving only one shared signal, or borrow a signal from another pair. The live resolver requires two distinct pair-specific signals for the trusted milestone.
- Updated relationship restoration to normalize valid pair-specific signals first, then retain only saved milestones whose pair has met the exact recognition/trust threshold. Unknown IDs, duplicate signals and unrelated pair signals cannot satisfy those thresholds.
- Existing valid history remains stable; previously earned milestones remain delivered and are not replayed. Inconsistent unearned milestones are removed and may be earned normally later when their real signals arrive.
- Added five regression tests for threshold reconciliation, pair isolation, duplicate/unknown signals, and resolver behavior after sanitization.
- Production deployment: `dep-dcbco04ipgvc73bf1eb0` LIVE for commit `0f4978e149de9b7671f1bda99cb4dafc363fe360`. Full production test command, TypeScript check and Vite build passed; Vite completed in 2.08s. The pre-existing Three.js 506.50 kB chunk-size advisory remains non-fatal.
- The first run exposed one outdated test that treated unearned milestones as valid; it was corrected to provide the full valid signal set. The subsequent production deployment passed. Manual browser backup import and crew dialogue replay acceptance remain NOT RUN.

### Ten-step implementation record
1. Re-verified GitHub `main` HEAD and current Render deployment.
2. Inspected crew memory, relationship, cinematic-history, forensic and mission-progress restore modules.
3. Traced relationship save schema and identified that milestone restoration checked IDs but not earning conditions.
4. Compared restore behavior with the live resolver's one-signal recognition and two-signal trust thresholds.
5. Added pair-aware milestone validation using only the signals belonging to the milestone's own crew pair.
6. Preserved valid recognized/trusted history and catalog order while removing unearned entries.
7. Ensured unknown and duplicate signals cannot inflate the relationship state or satisfy thresholds.
8. Added five focused regression tests, including a corrected progress test for a fully earned state.
9. Ran the full production test command, TypeScript project check and Vite build; corrected the one stale test assumption and reran.
10. Verified the resulting deployment LIVE on Render. Manual browser acceptance remains outstanding.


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


## Current verified state — Part 37
- True lower-deck separation is implemented in the world scene: the six aft compartments and aft service corridor are parented under a lower-deck root at Y = -8; their collision volumes are translated to match.
- The vertical elevator has a shaft, moving cabin, upper/lower landing gates, call panels, cabin controls, smooth 4.5-second travel, player carry, and empty-cabin calling.
- Elevator operation is interlocked on restored auxiliary distribution. Both landing call panels and cabin controls share the same requirement.
- Cabin travel now has a subdued synthesized motor loop and a moving cabin point light; door and confirmation cues remain active.
- Player checkpoint and elevator landing are saved independently in save version 18. Versions 15–17 remain accepted; older saves derive the initial elevator landing from the player's saved deck.
- World chunks, hostile pathfinding/perception, and hostile audio/animation updates are deck-aware.
- Production verification: **1,214/1,214 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed (2.06s). Existing Three.js >500 kB chunk-size advisory remains non-fatal.
- Latest verified deployment: dep-dcbdkss9v7es738tnfn0 LIVE for commit 6f6cff7f7a6bd7b63f5791e9d44d1a7618d0a327.
- Manual browser acceptance of elevator travel both directions, empty-cabin call, power lockout, physical shaft collision, save/reload with player and elevator on different decks, sound/light presentation, controller/touch and visual layout remains NOT RUN.


## Part 38 — Elevator cabin/deck surface alignment (implemented and production-verified)
- Added shared `ELEVATOR_CABIN_BASE_Y=-0.14`; with the 0.28 m floor mesh, the cabin floor top aligns with upper-deck Y=0 and lower-deck Y=-8.
- Reused the shared origin in WorldBuilder and all runtime setup, travel, reset and save-restore paths.
- Added a unit regression test for both deck elevations and updated integration assertions to validate the shared-origin wiring.
- Final production gate: **1,215/1,215 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.02s. Existing Three.js >500 kB advisory remains non-fatal.
- LIVE Render deployment: `dep-dcbdp0niu5ks738aqcj0`, deployed commit `2b82038f3dc091dd554cfd3ce4db5c5bfa0e0903`.
- Manual browser acceptance remains NOT RUN for physical elevator boarding, travel, gate/collision clearance, power lockout, save restoration, sound/light, controller/touch and responsive layout.


## Part 39 — mandatory lower-deck campaign integration (implemented and production-verified)
- Added a mandatory lower-deck pod-record mission stage after all four crew transmissions and before Chapter 5 final investigation.
- Reused the existing Escape Pod Bay inspection record; the new waypoint is X=-12.25, Z=-172.65 and matches the physical lower-deck inspection station.
- Chapter 4 / CREW RECORDS now includes the elevator trip and launch-checklist preservation. Chapter 5 and the five-chapter campaign structure remain intact.
- The checklist is explicitly a recovery-era preparation observation; it does not create a second launch record or change the selected single-survivor outcome.
- Existing inspection persistence is reused. Players who previously inspected the checklist retain credit; the other five lower-deck survey stations remain optional.
- Added progression, malformed-state, guidance and world-integration regression tests.
- Production verification: **1,219/1,219 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.63s. Three.js chunk-size advisory remains non-fatal.
- LIVE Render deployment: dep-dcbdrtfja79c73ap09c0, commit 9091ac23210115727b50df8e64b5fbfec4d93e4c.
- Manual browser acceptance remains NOT RUN for elevator travel, lower-deck route, checklist interaction, immediate HUD advancement, save/reload and device controls.


## Part 40 — cinematic / lower-deck mission synchronization (implemented and production-verified)
- Archive-reconstruction is now gated on both all four crew transmissions and the mandatory Escape Pod Bay checklist record.
- Removed the direct cutscene trigger from the final transmission interaction; all eligibility is resolved through the persistent pending-cutscene resolver.
- Playback is deferred until the recording or environmental-inspection journal closes, including Escape-key dismissal, so the cinematic cannot start underneath an open journal.
- Existing saves with the checklist already inspected satisfy the gate. Pending cutscenes remain resumable through the existing saved history.
- Chapter 4 narrative now states that the lower-deck checklist is completed before the archive-reconstruction cinematic and final review.
- Regression coverage added for the lower-deck gate, both prerequisites, UI dismissal handoff and Chapter 4 story order.
- Production verification: **1,221/1,221 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.76s. Existing Three.js chunk-size advisory remains non-fatal.
- LIVE Render deployment: dep-dcbduhhikr3c738b0ojg, commit 16c9e8da99d415740aa99f951e3fea5a8b716f10.
- Manual browser acceptance remains NOT RUN for the complete fourth-transmission → lower-deck checklist → journal dismissal → cinematic sequence, skip behavior, save/reload and controller/touch.

## Part 41 — dialogue-aware cinematic playback (implemented and production-verified)
- Fixed a timing defect in which cinematic cues were scheduled at fixed camera timestamps even when the preceding spoken line had not finished.
- Added a bounded playback clock that holds cinematic elapsed time while a cue's AudioManager speech is pending.
- The cue completion callback releases only the same active cinematic instance, preventing a late callback from changing a later scene.
- Camera interpolation resumes after the voice finishes. When audio is disabled or speech synthesis is unavailable, the clock continues normally.
- Skip still completes the active scene, cancels pending speech and preserves the existing one-time cutscene history/progression behavior.
- Added clock unit tests for hold/resume, safe delta and duration bounds, invalid values and no backwards movement, plus runtime integration assertions.
- Production verification: **1,226/1,226 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.66s. Existing Three.js >500 kB chunk advisory remains non-fatal.
- LIVE Render deployment: dep-dcbe19eq1p3s73ff8ia0, commit e51700acce7e6088131c4f48e7749112f8d26db1.
- Manual browser acceptance remains NOT RUN for actual voice duration, subtitles, camera pause/resume, audio-disabled behavior, skip during speech and controller/touch.

## Part 42 — cinematic character identity and presentation (implemented and production-verified)
- Added a dedicated attribution line to the cinematic overlay, showing the canonical full name for each cue's speaker.
- Current authored cinematic speakers resolve to Case D. Baker, Forrest Waldron, Joseph J. Bartolozzi and Nicholas Stewart. Attribution updates in the same cue transition as the title and dialogue.
- Before the first cue, the overlay shows a neutral source-identification placeholder.
- The speaker attribution and dialogue caption are polite live regions; existing dialogue-subtitle and sound-caption settings remain unchanged.
- Added four regression tests covering canonical mappings, all authored cue IDs, runtime cue updates, accessible markup and speaker styling.
- Production verification: **1,230/1,230 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.71s. Existing Three.js >500 kB chunk advisory remains non-fatal.
- LIVE Render deployment: dep-dcbe2vd9pp7s73fveesg, deployed commit 27f23fc0de403b5da2d44db50205892f8edba645.
- Manual browser acceptance remains NOT RUN for all seven cinematic scenes, speaker/voice alignment, subtitle settings, responsive layout and screen-reader announcements.

## Part 43 — canonical names in all spoken dialogue subtitles (implementation committed; deployment verification pending)
- Dialogue subtitles previously rendered the internal voice IDs (for example, CASE or NICHOLAS), while the cinematic archive attribution used full canonical names.
- Added a voice-speaker label resolver that reads names from the existing CrewSystem roster, rather than duplicating a second list of names.
- Known spoken dialogue now displays the same full names as cinematic cues for all six roster members: Case D. Baker, Forrest Waldron, Mateo O. Algo, Joseph J. Bartolozzi, Darren Watkins Jr. and Nicholas Stewart.
- Unknown non-roster identifiers retain the prior normalized fallback, and the existing spoken-text sanitizer is unchanged.
- Added regression tests for all six labels and roster/voice consistency.
- Production tests/build and final Render deployment have not yet been verified for the documentation-updated HEAD. Browser acceptance has not been performed.

## Part 44 — final debrief chronology gate (implementation committed; production verification pending)
- Hardened `advanceDebrief`: chronology completion now defaults to `false`, rather than permissively assuming completion when callers omit the argument.
- The runtime already passes the actual `incidentReconstructionComplete` value and retains its explicit user-facing gate; that behavior is unchanged.
- Updated debrief tests to provide explicit chronology proof for valid advancement and added a regression test that omission of proof leaves the chronology step unchanged.
- No save keys, debrief step IDs, chronology IDs, dialogue, or campaign facts were changed.
- Production verification: **1,233/1,233 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.58s.
- Render deployment **LIVE**: dep-dcbe75fb9u1s73fndvhg, commit c329c49bfa217923507dc584547cd7ee909136b7.
- Manual acceptance pending for a fresh save, all 11 chronology entries, valid debrief progression and restored progress.


## Part 45 — recovered evidence / chronology context (implementation committed; production verification pending)
- Added a dedicated context panel below the 11-entry mission chronology. It displays the four recovered crew anomaly reports whose own timestamps precede the dossier's 2011-08-29 07:30 incident recording.
- Each record retains its own timestamp, title, speaker and location. The panel does not rewrite the chronology or claim that a recording directly proves a dossier event.
- The caveat explicitly preserves independent device/source limitations and states that temporal precedence does not establish a shared cause or the incident sequence.
- The panel is scoped only to the incident-recording chronology entry; First Contact, Ambush and Survival receive no unsupported evidence links.
- Added eight automated tests for ordering, malformed timestamps, scope, empty results, non-mutation and uncertainty language.
- Production verification: **1,241/1,241 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.16s. Render deployment `dep-dcbedi7n46os73eukj10` is **LIVE** for commit `19521c052bb6acf6730ccec2a75c3b945230136b`. Manual browser acceptance remains pending for timeline layout, readability and responsive behavior.


## Part 46 — discovery-gated chronology evidence (implemented and production-verified)
- Corrected a discovery leak in the Part 45 timeline context: the renderer previously supplied the full recording catalog, so all four anomaly reports appeared even before the player recovered them.
- The timeline now supplies only records whose IDs are present in the player's recovered-recording set. The context resolver independently returns no panel for an empty set and derives singular/plural copy from the records actually supplied.
- Original record timestamps, speaker/location attribution, ordering, temporal-only caveat and chronology scope are preserved. No story facts, save keys, evidence IDs or progression gates changed.
- Added three regression tests for partial recovery, singular wording and empty discovery state.
- Production verification: **1,244/1,244 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 1.82s. Render deployment `dep-dcbegg9ikr3c738bett0` is **LIVE** for commit `ba17ea57265206e0d6a7533d31f7781e055f9161`.
- Manual browser acceptance remains pending for partial/full evidence visibility, responsive layout and persistence across reload.


## Part 47 — evidence-gated Mission Chronology (implemented; production gate passed)
- Found that all 11 chronology event titles, dates and descriptions were visible before the player recovered the five required evidence files. Only the review buttons were locked, so the archive exposed story information prematurely.
- Added `timelineEventsForArchive()` to return no chronology entries until the maintenance case and all four crew recordings are recovered.
- Updated `renderTimeline()` to show a clear sealed-archive message before evidence completion, then reveal the existing 11 entries and review actions after the archive gate is satisfied.
- Preserved every canonical chronology entry, date, certainty label, source attribution, review state and the separate recovered-record context. No save schema or campaign progression requirements changed.
- Added three regression tests for sealed visibility, full reveal and canonical timeline immutability.
- Production gate for code commit `d65521b8411a6961669966d713ffaf802a5fc486`: **1,247/1,247 tests passed, 0 failed**; TypeScript project build passed; Vite production build passed in 2.01s. Existing Three.js chunk-size advisory remains non-fatal.
- Manual browser acceptance remains pending: verify locked message on a fresh save, reveal after all five files, partial-save reload behavior, keyboard navigation and tablet layout.


## Part 48 — crew memory / forensic location context (implemented and production-verified)
- Added `CrewMemoryForensicContextSystem` to connect a personal memory to a physical forensic record only when both are recovered and their authored compartment labels match exactly.
- All 12 crew memories now have a same-compartment comparison path across six locations. The memory panel only displays the related recovered record; it does not expose an unrecovered item.
- The panel labels the relationship as a location match only and explicitly says the records may differ in time, author, action and reason. No causation, chronology, crew fate or new lore is inferred.
- No save keys, schema version, evidence identifiers or campaign progression gates changed.
- Added eight tests. Production gate: **1,255/1,255 passed, 0 failed**; TypeScript project build and Vite production build passed. Render deployment `dep-dcbeoqae8djc739jbcjg` is LIVE for code commit `4c84ac1b689a157e4f8c08b593d1894da2bd3840`.
- Two early deploy attempts exposed unused type imports in the new module; removed them and verified the corrected commit live. No test failures remained in the final production gate.
- Manual browser/device acceptance remains NOT RUN for all six location pairings, memory playback, responsive layout, keyboard/screen-reader behavior and save/reload.


## Part 50 verification
- Forensic archive reverse links are actionable only when both same-compartment source records are already recovered. Opening a link displays the existing crew-memory record and does not alter discovery or campaign progression.
- Production gate: **1,265/1,265 tests passed**, TypeScript passed, Vite production build passed in 2.05s (92 modules transformed).
- Render deployment `dep-dcbfho0ae00c73favh8g` is LIVE for source commit `7dbabed6b5715ce386bd4450cf02ad2473beabd0`.
- Manual browser/device and assistive-technology acceptance remains outstanding.


## Part 51 verification
- Added a three-scene archival prologue before the 2016 recovery opening: mission planning (2009-02-04), crew announcement (2010-11-29), launch (2011-03-23) and Jupiter orbit (2011-03-26).
- The prologue is explicitly based on the selected fan-created dossier; spoken lines are original game adaptation dialogue, not recovered source audio. No exact incident times or new incident events are invented.
- New scenes use the existing cinematic camera, subtitle, voice playback, skip and history systems. Fresh sessions use the ordered pending-scene resolver. Existing saves that already recorded `recovery-opening` skip the newly added prologue, preserving their current sequence.
- Final production gate: **1,269/1,269 tests passed**, TypeScript project build passed, Vite production build passed in 1.70s (92 modules transformed).
- Render deployment `dep-dcbfvjoae00c73fbro00` is LIVE for source commit `27d4e892bdf90f1cd68bd59cf5afea3754a09ebd`.
- Manual browser playback, subtitle timing, voice output, skip/reload behavior, keyboard/screen-reader and tablet/controller acceptance remain NOT RUN. This prologue does not yet constitute the complete playable 2011 incident campaign.


## Part 54 — ordered physical incident reconstruction missions
- Added three mandatory first-person archive stations in existing world chunks: First Contact in the Forward Observation Gallery, Ambush / signal interruption in the Signal Lab, and Survival in the lower-deck Armory.
- Each station triggers its matching source-qualified cinematic; completion or deliberate skip records the corresponding beat and advances the objective/destination guidance. Stations cannot be activated out of order.
- The three incident-review cinematics were removed from the automatic pending-cutscene queue so they now depend on physical player interaction. Existing legacy cutscene history remains recognized; old saves can mark previously seen beats complete when reaching the matching station.
- Added a separate validated local-storage state (`jupiter2011-incident-beats-v1`), reset on a fresh recovery. No save envelope/schema migration.
- This is a 2016 investigator's physical archive-reconstruction route, not a playable reenactment of undocumented 2011 actions. The source dossier's unknown timing and action details remain unresolved.
- Final production gate: **1,286/1,286 tests passed**, TypeScript passed, Vite production build passed in 1.63s (94 modules transformed). Render deployment `dep-dcbgu4ek1f9s73dsgbk0` is LIVE.
- Manual browser interaction, collision/raycast, cinematic skip/reload, station accessibility, controller/touch and save/reload acceptance remain NOT RUN.


## Part 55 — playable pre-launch and departure sequence
- First-person exploration follows the planning, crew-announcement and launch/orbit cinematics and precedes the 2016 recovery frame.
- Three physical checkpoints are embedded in existing Navigation, Crew Quarters and Command Deck chunks. Each opens a readable source-qualified dossier panel and requires explicit preservation.
- Objective order: planning 2009-02-04 → crew announcement 2010-11-29 → launch 2011-03-23 / Jupiter orbit 2011-03-26.
- The recovery-opening cinematic is gated behind all three checkpoints. Legacy saves that already recorded the recovery-opening scene migrate as pre-launch-complete.
- Progress uses `jupiter2011-crew-era-v1`; existing save envelope/schema is unchanged.
- Latest verified code commit `da059e6499c9b3e4c6636c9700153fdd01b34559`; Render `dep-dcbh5jgae00c73fe4f70` LIVE; 1,294/1,294 tests passed, TypeScript passed, Vite build passed in 1.75s (95 modules transformed).
- Manual browser interaction, door access, panel reading/preserve, reload/resume and full 2011→2016 transition remain NOT RUN.
- Adaptation boundary: physical stations are original game presentation, not assertions about undocumented planning decisions, transit events or crew actions.

- Final Chapter 1 narrative integration commit: `0ba754f825cf5aeb9771dd456dc7bdf0e1798c91`; Render `dep-dcbh7bkipgvc73aodr30` LIVE; **1,295/1,295 tests passed**, TypeScript passed, Vite build passed in 1.55s (95 modules transformed).


## Part 56 — playable First Contact field investigation
- Added an ordered first-person analysis bench in the Forward Observation Gallery with three physical review passes: Camera Room location anchor, Darren Watkins Jr. subject/role reference, and explicit time/sequence uncertainty.
- Each pass opens the existing dossier panel and requires explicit preservation. The First Contact cinematic station remains gated until all three passes are preserved; First Contact → Ambush → Survival order is unchanged.
- This is a 2016 investigator analysis workflow, not a 2011 reenactment. No undocumented actions, dialogue, room layout, exact time, visual encounter or character outcome is asserted.
- Progress uses a separate validated local-storage key (`jupiter2011-first-contact-review-v1`); the existing save envelope/schema is unchanged. New recovery resets this fieldwork state.
- Final production verification: **1,300/1,300 tests passed**, TypeScript project build passed, Vite production build passed in 1.92s; Render deployment `dep-dcbhed60tbcc73935vq0` is LIVE for `779b2670a542d413a646863465c19e594f85623e`.
- Manual browser interaction, collision/raycast, reload/resume, input-device and screen-reader acceptance remain NOT RUN.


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


## Part 65 — Mission progression integrity

- Fixed the legacy-save campaign bypass in `src/game/MissionProgressionSystem.ts`: the four crew transmissions remain mandatory when `recordingsRequired` is missing, malformed, or below four.
- Mission progression now defaults malformed/missing requirement data to four and clamps undersized values up to the campaign minimum. The lower-deck checklist objective and later Chapter 5 gates remain in their existing order.
- Added regression coverage for absent/null/string/NaN requirements, undersized values from zero through three, and the exact four-recording threshold.
- Verified Render build: 1,329 tests passed, 0 failed; TypeScript project build passed; Vite transformed 96 modules and completed production build in 1.53s. Deployment `dep-dcbmnajtqb8s73fjcg20` is LIVE for commit `29f740fa81387112d07155bf87b3aced3435c94c`.
- Manual browser campaign traversal, old-save import/reload, and controller/touch/accessibility acceptance remain unperformed.


## Part 66 — Objective and waypoint synchronization

- Fixed the physical recorder pickup handler in `src/main.ts`: after a new crew transmission is added to the recovered-record set and saved, the live story guidance is immediately recalculated as well as the objective instruction.
- This keeps the mission objective, destination label, directional cue and waypoint target in sync at the moment evidence is recovered, rather than waiting for a later guidance refresh.
- Added an integration regression test that checks the physical interaction handler adds the recorder before refreshing guidance and verifies the objective and destination refresh paths.
- Verified Render build: 1,330 tests passed, 0 failed; TypeScript project build passed; Vite transformed 96 modules and completed production build in 3.56s. Deployment `dep-dcc1ct95efls73a4otfg` is LIVE for commit `fad8a541344ea80ec9b38a53640a6cc0a54b390d`.
- Manual browser pickup/revisit testing, old-save import/reload, and controller/touch/accessibility acceptance remain unperformed.


## Part 67 — Campaign transition guidance synchronization

- Audited mission-changing world interactions and found several state transitions that updated the objective line but did not explicitly refresh the navigation resolver in the same interaction.
- Updated `src/main.ts` so reading the communications diagnostics terminal, recovering the maintenance case, repairing the auxiliary fuse/coolant, activating auxiliary/life-support/relay circuits, and activating the incident archive all immediately recalculate the story destination and directional waypoint after the state change.
- Added a world-integration regression test covering all five interaction paths (including both engineering handlers) to prevent future objective/navigation divergence.
- Verified Render build: 1,331 tests passed, 0 failed; TypeScript project build passed; Vite transformed 96 modules and completed production build in 1.63s. Deployment `dep-dcc1et3tqb8s73822oq0` is LIVE for commit `a4b9dc9407a94a005f5ed52348888703e99bbf7e`.
- Manual browser traversal of each transition, room revisits, old-save import/reload, and controller/touch/accessibility acceptance remain unperformed.


## Part 68 — Final investigation guidance synchronization

- Audited the final chronology, debrief, observation-array and post-incident archive interactions. Found that these state changes could leave the displayed next objective/destination stale until the periodic guidance refresh.
- Updated `src/main.ts` to immediately refresh story guidance after each chronology entry review, each debrief step, observation-array control changes, archive unlock/console access, and post-incident fragment recovery.
- Added world-integration regression tests for the final-review interaction boundaries, including moving to the next fragment and preserving pending ending progression.
- Verified Render deployment `dep-dcc1miu7bikc738uier0` LIVE for gameplay/test commit `93c1cd328c32e5f101e8d9a4760a21a523c0a6ad`. Build: 1,334 tests passed, 0 failed; TypeScript project build passed; Vite transformed 96 modules and built successfully.
- Manual browser completion of the full debrief/archive sequence, fragment-by-fragment traversal, ending playback, save/reload and controller/touch/accessibility acceptance remain unperformed.


## Part 69 — Current save checkpoint integrity

- Audited the actual version-18 save writer and validator. The writer's required schema always includes a checkpoint with finite x/z/yaw, a deck identifier, and a confirmed elevator landing. The validator previously allowed these current-version fields to be absent or incomplete, so malformed version-18 data could be accepted and silently fall back to the default spawn.
- Version-18 validation now requires a checkpoint record, finite x/z/yaw values, a valid checkpoint deck, a valid elevator landing, and matching checkpoint/elevator deck values.
- Legacy version-15/16/17 migration behavior remains compatible, including version-17 saves without elevator/checkpoint deck fields.
- Automated suite: 1,336/1,336 passed, 0 failed. Render TypeScript + Vite production build passed (96 modules transformed; built in 1.65s). Deployment `dep-dcc1o0lg1s2s73ej7afg` LIVE.
- Manual corrupted-save import, save/reload on both decks, and browser acceptance remain outstanding.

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


### Part 77 — Upper transit spine chunk ownership
- Split the upper transit spine's long floor, ceiling, side service rails and overhead cylindrical runs into seven contiguous segments aligned to the existing corridor chunks (maximum segment length 12 m). This fixes long geometry that previously exceeded the chunk-reparenting depth threshold and stayed at the always-visible scene root.
- Preserved floor collision coverage and existing shared materials; added unit and world-builder integration regressions.
- Verified production result: 1,360 tests passed, 0 failed; TypeScript passed; Vite built 96 modules in 1.74 s. Render deployment `dep-dcc3q09srm7s73e0qlag` is LIVE for `31a03ca6b4b7faed629a1ac304eb04611555c9c2`.
- No FPS, GPU-time, memory, or visual no-pop claim is made. Manual browser, desktop/iPad profiling and door-transition acceptance remain outstanding. Three.js chunk advisory remains at 506.50 kB minified / 128.30 kB gzip.


### Part 78 — Lower-deck corridor wall chunk alignment
- Fixed long aft-deck side-wall runs that crossed multiple 12 m corridor chunks but were previously assigned as a single mesh to only the chunk containing their center.
- Added grid-aligned segmentation anchored at Z=-182; each lower-deck side-wall render mesh now lies within one corridor chunk (maximum 12 m). Door openings are retained.
- Preserved each full original wall collision run as one continuous collider, avoiding collision seams at render boundaries.
- Verified production result: **1,363 tests passed, 0 failed**; TypeScript passed; Vite transformed 96 modules and built in 1.70 s. Render deployment `dep-dcc3rl9srm7s73e0ucc0` is LIVE for source revision `b276e4f4f30fc02f4b40d140023409976dd56f9a`.
- Manual browser inspection, door/elevator transition testing, device profiling and no-pop acceptance remain outstanding. Three.js bundle advisory remains 506.50 kB minified / 128.30 kB gzip.


### Part 79 — deterministic corridor chunk boundary ownership
- Added shared `worldChunkIndexAt` lookup for upper and lower corridor geometry. Adjacent chunk intervals now use one half-open ownership rule: a shared boundary belongs only to the next chunk; the final endpoint remains inclusive for the last chunk.
- This removes the lower-deck inclusive-end mismatch and the separate upper-deck endpoint special case. Invalid, gapped, non-finite and out-of-range coordinates fail closed.
- Verification: 1,367 tests passed, 0 failed; TypeScript passed; Vite 96 modules, 1.71 s. Render deployment `dep-dcc3sts9v7es73e48k5g` is LIVE for gameplay/test revision `5dff3a5bae06aebbb79b1729360cb50bd2856a37`.
- Manual browser inspection of all lower-deck chunk boundaries, elevator trips, door transitions, desktop/iPad profiling and visual no-pop acceptance remain outstanding. Three.js warning remains 506.50 kB minified / 128.30 kB gzip.


### Part 80 — engineering hidden-effect ownership
- Corrected coolant-steam particle coordinates to be local to the engineering valve and explicitly parented the effect to the ENGINEERING room's existing door-aware render chunk.
- The existing `shouldUpdateChunkEffect` guard now sees the actual room chunk visibility, so hidden-room particle positions stop updating while that room chunk is hidden.
- Verification: 1,368 tests passed, 0 failed; TypeScript passed; Vite 96 modules, 1.87 s. Render deployment `dep-dcc3uo0ae00c7387qd90` is LIVE for revision `ee17f487f3f05600e7ea7d7f6185ff2affe32732`. Manual visual inspection of steam placement, room transitions, door behavior and device profiling remain outstanding.


## Part 81 latest work — crew apparition room ownership
- Explicitly parented visual crew apparitions to their matching door-aware room chunks. Their animation, reaction and footstep update loop now skips hidden room parents, clears stale animation-budget accumulation, and advances an already-started apparition's routine age without performing hidden visual/audio work.
- Added an integration regression test for explicit chunk ownership and the hidden-parent guard.
- Production verification: 1,369 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.73 s. Render deployment `dep-dcc40kmc6qcc73a2h1s0` is LIVE for gameplay commit `70cb125c47073e547cafc8de21a4bac99160ac39`. Manual visual and device acceptance remain outstanding.


## Part 82 latest work — hidden-room light update culling
- Observation-gallery lights and the engineering coolant alarm light now skip per-frame intensity writes while their owning room chunks are hidden. Their existing intensity formulas are unchanged and refresh when the parent chunk becomes visible.
- Added integration regression coverage for both guards. Production verification: 1,370 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.66 s. Render deployment `dep-dcc42a6tlv9c73ev21ag` is LIVE for gameplay commit `eced6ee31f751be5b8bfc7b8c7dc304911ecad5b`. Manual visual and device acceptance remain outstanding.


## Part 83 latest work — bounded door-aware chunk retention
- Removed the rule that kept room/deck chunks visible merely because their pressure door remained open. Chunks now remain active only while occupied or inside their authored prewarm radius; approaching doors still preloads room geometry.
- Added unit and world integration regressions for room, command-deck and aft-service doorway behavior.
- Production verification: 1,371 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.71 s. Render deployment `dep-dcc4968u01pc73asqj70` is LIVE for gameplay commit `ddc3fd7d78b117a4d6ec3116afce3217637b0692`.
- Manual visual inspection of open-door return transitions, first-open hitch timing, desktop/iPad profiling and controller testing remain outstanding. No FPS/GPU improvement is claimed.


## Part 84 latest work — enforce actual render pixel budgets
- Fixed the mismatch where performance profiles advertised maximum pixel counts but fixed device-pixel-ratio caps could exceed those limits on large displays.
- Pixel ratio is now additionally capped by the square root of `maxPixelCount / viewportCssPixels`. The calculation is applied on initial profile selection, adaptive quality-tier changes and window resize. Tier budgets remain low 1.8M, balanced 2.8M and high 4.8M pixels.
- Added regression tests for large viewports, all runtime tiers and resize behavior.
- Production verification: 1,377 tests passed, 0 failed; TypeScript passed; Vite built in 1.98 s. Render deployment `dep-dcc4c410rdis73dpeah0` is LIVE for source commit `51bbc41f54c3499b6f617c42a0ef3ddef213581a`.
- Manual browser resize inspection and desktop/iPad GPU/frame-time profiling remain outstanding; no measured FPS improvement is claimed.


### Part 85 — static instancing render-state correctness (2026-12-08)
- Static box instance batches now split on cast-shadow, receive-shadow, camera layer mask and frustum-culling state, and copy the compatible settings onto the resulting `InstancedMesh`.
- Regression coverage added for mixed shadow states, layer masks and frustum-culling policies. Production build: 1,381 tests passed, TypeScript passed, Vite built; Render LIVE at `dep-dcc4qp17lnhs73flcog0` for `3aff89c042a6efdb05a9c78316b8bc11dd1ede1a`.
- This is a rendering-correctness fix, not a measured performance gain. Manual browser/device validation remains outstanding.


### Part 86 — preserve custom per-mesh rendering hooks (2026-12-08)
- Static box instancing now leaves meshes with custom depth/distance shadow materials or per-object before/after render callbacks untouched.
- Added three regression tests. Final production build: 1,384 passed, 0 failed; TypeScript passed; Vite built; Render LIVE at `dep-dcc55597lnhs73flvuq0` for `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`.
- First build found a null-vs-undefined default-value assumption in the new guard; the check was corrected to treat both as absent and the final build passed. No measured performance gain is claimed.

### Part 87 — static instancing shadow callback preservation
- Preserved individual meshes with custom `onBeforeShadow` / `onAfterShadow` callbacks from static instancing; added two regression tests.
- GitHub Actions run `48144488362`: **1,386 tests passed, 0 failed**; TypeScript and Vite production build passed (96 modules, 2.16 s).
- Render has not deployed this revision: deployment attempts fail before build execution with `pipeline_minutes_exhausted`. Last verified LIVE version remains Part 86 (`dep-dcc55k2vf9sc738ldfk0`).
- Manual browser rendering, desktop/iPad/controller acceptance and performance measurements remain outstanding. No FPS/GPU improvement is claimed.


### Latest development verification — 2026-12-11
- Main revision: `ca71bf2605146c4198f0a9aa35173935651d3701` (Parts 96–98 plus documentation).
- GitHub Actions run `48823350623`: successful; the exact revision completed the automated test, TypeScript and Vite production-build gate. The preceding Part 98 gameplay/test revision `4007e622ab1c561ce285ff41a867f91e50fb56f7` also passed Actions run `48823316231`.
- Render auto-deploy is configured for main, but each attempted deployment for these commits was rejected before build execution with `pipeline_minutes_exhausted`. The latest source is therefore **not deployed**. Last known LIVE revision remains the previously recorded Part 86 deployment; confirm the dashboard before treating that as current runtime state.
- No browser visual QA or iPad/controller acceptance is claimed. Crew apparition refinements remain stylized translucent figures, not photorealistic assets.


### Parts 99–101 verification — 2026-12-11
- Verified revision `37f60ed75732b45922a7ecde8e7e62da647b5d3a`: GitHub Actions run `48824131086` completed successfully, including the full automated test suite, TypeScript check and Vite production build.
- Subsequent source-only comment cleanup: `5458a5f42b6a1ee9ef472dabdda906c34fa82123`; no runtime behavior changed.
- Render remains blocked by `pipeline_minutes_exhausted`; no deployment of these changes is claimed.


### Audio improvements in progress — 2026-12-11
- Parts 102–104 implement stacked sound captions, reading-time-aware caption dwell and crew-specific synthetic dialogue cadence with non-overlapping radio static lead-in.
- Regression tests added; exact main revision awaits GitHub Actions verification. Render pipeline quota still blocks automatic deploys.


## Parts 102–104 verification — 2026-12-11
- Verified cumulative revision `7662ea5a42e3aef894f6b46c4b247260637b4495`; GitHub Actions run `48824598561` completed successfully.
- Automated suite: **1,408 passed, 0 failed**.
- TypeScript check: passed.
- Vite production build: passed (96 modules; 2.07 s).
- A preceding run exposed three test expectation/timing issues; tests were corrected to reflect the 320 ms minimum onboard cadence and one-item minimum caption stack. The final cumulative run passed.
- Render auto-deploy remains blocked by `pipeline_minutes_exhausted`; no live deployment is claimed.


### Crew animation improvements in progress — 2026-12-11
- Parts 105–107 add encounter-time deterministic motion, subtle crew breathing and restrained fear/alarm-responsive breathing intensity.
- Regression tests added; the cumulative revision is awaiting GitHub Actions. Render automatic deployment is still blocked by pipeline-minute quota.


### Elevator ride refinement in progress — 2026-12-11
- Parts 108–110 add eased cabin movement, a bounded velocity profile and speed-responsive motor pitch/volume.
- Regression tests added; final cumulative GitHub Actions verification pending. Render automatic deployment remains blocked by pipeline-minute quota.


## Parts 108–110 verification — 2026-12-11
- Verified cumulative revision `152db4219f784003eb2bd0c24d6c4eb5591d3424`; GitHub Actions run `48827654970` completed the test, TypeScript and production-build workflow successfully.
- Automated suite: **1,418 passed, 0 failed**.
- TypeScript check: passed.
- Vite production build: passed (built in 1.61 s).
- Earlier intermediate runs caught an easing-helper formatting issue and an incorrect velocity test bound; both were corrected before the passing cumulative run.
- Render automatic deployment remains blocked by `pipeline_minutes_exhausted`; this source revision is not claimed live.


## Latest continuation — Part 111
- First Contact objective progress now remains continuous from the three analysis passes to the required physical archive-station review (0/4 through 3/4); it no longer appears to reset when the player reaches the final review step.
- Added automated regression tests for the complete First Contact progress sequence and ordered Ambush/Survival progression. CI verification is pending; this source revision is not yet declared verified or deployed.


## Latest continuation — Part 111 (verified)
- First Contact objective progress now remains continuous from its three analysis passes to the required physical archive-station review (0/4 through 3/4); it no longer appears to reset when the player reaches the final review step.
- Automated regression tests cover all First Contact pass counts and ordered Ambush/Survival progression.
- GitHub Actions run `48828522148` on `085662947eb196d792ef37ac6ea8729e9724d3b5` passed: **1,420/1,420 tests**, TypeScript and Vite production build.
- Render deployment is still blocked before build by the workspace pipeline-minute quota. The revision is committed to GitHub but is not confirmed live.
