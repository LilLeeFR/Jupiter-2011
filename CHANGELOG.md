# Changelog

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
