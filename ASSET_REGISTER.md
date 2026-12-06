# Asset Register

## Current assets
- All current 3D geometry is procedural Three.js geometry created in source, including the hostile humanoid placeholder, animated limbs/eyes, pressure-door panels and two locker hiding props.
- No third-party model, texture, sound or music files are bundled.
- UI fonts request IBM Plex Mono and Rajdhani from Google Fonts with generic fallbacks.

## Asset policy
Track source, license, attribution, file size, resolution, compression and in-game use for every external asset. Prefer original or properly licensed assets.

## Audio assets and runtime-generated sound
- No bundled recorded voice performances, licensed sound libraries or music files are present yet.
- Crew dialogue and recovered recorder lines currently use browser Web Speech synthesis with six original per-character pitch/rate profiles and optional preferred installed English voice-name hints. Actual voice selection and quality vary by browser/device; this is a prototype, not a final recorded cast.
- Procedural Web Audio currently covers ship ambience/ventilation, radio static, door movement, alarm/confirmation tones, player footsteps, vent crawling, pickups, repairs, injury, hostile vocal cues and the coolant leak.
- Future audio assets must be tracked with source, license, attribution, format, duration, sample rate, channel count, loudness target, compression and in-game use. Prioritize original character voice recordings, room ambience, machinery loops, creature movement/attacks, impacts and environmental Foley.


## Hostile audio cue prototypes — 2026-12-04
- Added runtime-generated enemy footfall, maintenance-vent scrape, attack windup, slash/lunge impact, search-call and pursuit-breathing/growl cues.
- The cues are scheduled from AI/movement/attack state, attenuated by distance, and provisionally muffled by sight-ray occlusion.
- These sounds are synthesized Web Audio prototypes; no recorded creature performances or licensed Foley assets are bundled. Full acoustic propagation, positional audio, mix mastering and manual device listening remain outstanding.


## Room ambience prototypes — 2026-12-04
- Added nine procedural soundscape profiles generated at runtime: transit spine, crew quarters, navigation, medical bay, engineering, storage, signal lab, command deck and maintenance vent.
- Room changes smooth tone frequency, filter and layer gains instead of cutting abruptly. Coolant emergency and hostile pursuit raise ambience intensity.
- These are generated synthesis layers, not recorded room-tone/Foley assets. No external audio files or licenses were introduced. Manual listening and final sound design remain required.


## Dialogue-aware mix — 2026-12-04
No new external assets. Browser-generated voice dialogue now ducks the procedural room ambience layers through a smoothed gain policy. Final recorded character voices and manual mix tuning remain outstanding.


## Mission progression UI data — 2026-12-04
No external assets added. Mission stage names, objective text and progress are generated from deterministic state data in MissionProgressionSystem.ts. Final debrief presentation and evidence visualization assets remain unbuilt.


## Investigation board UI — 2026-12-04
No external art assets added. Evidence cards, locked states, hypothesis panels and review status are rendered from typed investigation data. Final debrief cinematic, archival imagery and custom evidence photographs remain outstanding.


## Final debrief interface — 2026-12-04
No external assets added. The debrief uses responsive HTML/CSS panels and typed report content. A bespoke ending cinematic, recorded narrator performance, archival imagery and final environment art remain outstanding.


## Post-incident observation gallery — 2026-12-04
No external assets added. The new gallery, observation glass, starfield points, journal terminal, recorder cache and memorial plinth are procedural Three.js geometry/materials. The room is a functional prototype; bespoke exterior vista art, authored environmental audio and detailed cinematic assets remain outstanding.


## Observation-array puzzle — 2026-12-04
No external assets added. The console, three physical switch levers, indicators and emergency lighting are procedural Three.js meshes and point lights. Bespoke panel textures, recorded electrical Foley and a unique return-pulse waveform asset remain outstanding.


## 2026-12-04 — Crew routine prototype assets
- Procedural crew rigs: torso, head, upper arms, forearms, hands and legs, constructed in `WorldBuilder.ts` with translucent material.
- Runtime motion: `CrewBehaviorSystem.ts` gesture profiles and `CrewRoutineSystem.ts` walk/work/react/fade choreography.
- Audio: timed footsteps synthesized through `AudioManager.footstep`; character dialogue still uses browser SpeechSynthesis.
- Status: prototype assets only. No bespoke character meshes, motion capture, recorded voice performances or final spatial Foley have been delivered. Browser/device visual and audio QA pending.


## 2026-12-04 — Character voice playback hardening
- No new audio assets were added. Existing six character voice profiles continue to use browser SpeechSynthesis, with preferred voice hints and fallback selection.
- Playback now sanitizes transcript text, chunks long lines, preserves speaker identity and has watchdog recovery for stalled utterances.
- Status: procedural/browser-generated voices only; no professional cast recordings. Voice playback hardening verified with 824/824 tests, TypeScript and Vite passed, Render gameplay deployment LIVE. Manual listening and browser/device QA pending.

## 2026-12-05 — Environmental forensic station props
- Added six compact procedural evidence stations, one per side compartment. Each uses existing cached structural/panel/warning materials and a small interaction hitbox.
- Stations are static and assigned to their room render chunks; no external image, texture, voice, or audio asset was added.
- Status: procedural placeholder props; visual legibility and reachability need manual desktop/iPad inspection.

## 2026-12-05 — Dialogue subtitle UI
- Added one responsive HTML/CSS caption overlay using plain text and an `aria-live` status region; no external image, font, audio or video assets were added.
- Captions display the same sanitized text sent to browser SpeechSynthesis and are controlled by a persistent settings toggle.
- Status: implementation and automated tests verified; visual, mobile, voice timing and screen-reader acceptance pending.

## Aft service wing procedural assets
- Armory rack banks, secured equipment case, and armory ledger terminal.
- Cargo container stacks, restraint rails, and manifest terminal.
- Security console bank and access-buffer terminal.
- Airlock suit racks, cycle control panel, and pressure vestibule props.
- Two escape-pod shells, pod control surfaces, and launch-register terminal.
- Auxiliary distribution cabinets, breaker panels, and power-trace terminal.
- All are procedural Three.js primitives/materials at this stage; final bespoke models, textures, and authored animations remain outstanding.
