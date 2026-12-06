# Environment Database

## Current procedural technical slice (prototype only)
- Eighty-metre transit spine with individual floor plates.
- Six side compartments: crew quarters, navigation, medical bay, engineering, storage and signal lab.
- Forward command/flight deck.
- Pressure doors with open/closed collision updates.
- Structural ribs, ceiling service runs, floor safety strips, vents, alarm fixtures, cable trunking and room labels.
- Distinct room dressing: bunks/desks, medical consoles and transparent tank, engineering pipes/valves, navigation/lab consoles and specimen vials, storage shelving and lockers.
- Interactable hiding lockers in crew quarters and storage; these are original gameplay additions, not source-verified canonical fixtures.

## Canon status
**None of the current room names, number of decks, room adjacency, measurements, corridor lengths or ship dressing has been verified against a primary story source.** The 80-metre spine and six-room layout are game-development placeholders. The fan fiction has no single official ship schematic; fan retellings and simulations may depict different interiors.

## Production rule
Keep the current slice explicitly provisional. Before final environment production:
1. Select and document a source continuity.
2. Collect original videos, images, transcripts and/or creator-authored descriptions.
3. Build a source-linked room/deck map.
4. Label inferred geometry separately from source-visible details.
5. Preserve gameplay-critical additions as adaptation design, not source canon.


## Starboard service duct — adaptation geometry (production build verified)
- A low-clearance maintenance passage is built along the starboard edge of the transit spine, connecting hatch A near crew quarters to hatch B near the signal lab.
- The passage is an explicit gameplay addition, not canon-verified. It has a continuous shell and two marked entry/exit points; traversal is constrained to the passage rather than free teleportation.
- Clearance, hatch visibility and actual player collision behavior require browser playtesting. Hostile vent traversal is not implemented.
- Source deployment `dep-dc8spg4tif2c73cfvt70` is LIVE with 92/92 tests passing and production build gates passing. Browser hatch visibility, duct clearance and collision behavior still require manual validation.

## Aft service wing — six added compartments
- **Armory:** secured storage racks and a physical armory inventory ledger station. The incomplete ledger does not identify a weapon or prove weapon use.
- **Cargo Bay:** stacked freight containers, restraints, transfer lanes, and a cargo manifest station.
- **Security Station:** local monitoring consoles and an access-buffer forensic station; clock drift is explicitly noted.
- **Airlock Vestibule:** pressure-cycle controls and suit storage, with an incomplete airlock recorder.
- **Escape-Pod Bay:** two procedural pod shells and a launch-register forensic station. The selected campaign ending remains the single Case D. Baker escape-pod outcome.
- **Auxiliary Power Room:** distribution cabinets, power panels, and a forensic trace station. Its current state is not assumed to be the exact incident configuration.
- Access is gated behind restored auxiliary power. The aft connector and corridor are chunked; rooms remain hidden behind their doors.
- This is an aft service wing on the existing floor, not yet a vertically separate deck.
