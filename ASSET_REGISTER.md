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
