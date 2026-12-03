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
