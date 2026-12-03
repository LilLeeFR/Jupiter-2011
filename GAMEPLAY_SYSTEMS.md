# Gameplay Systems

## Current playable foundations
- Three.js renderer and scene lifecycle.
- First-person yaw/pitch camera.
- Keyboard movement with acceleration/deceleration and axis-separated, subdivided collision sweeps.
- Crouch camera height eases between standing and crouched positions.
- Touch movement joystick and right-side look region.
- Gamepad API polling, standard left/right stick mapping, common action buttons and analog deadzone.
- Keyboard remapping with duplicate-binding rejection and default reset.
- Look sensitivity and vertical inversion settings persist locally.
- Flashlight spot light.
- Raycast-based interactions, doors, terminal, auxiliary power and evidence pickup.
- Engineering fault isolation: replace a failed auxiliary fuse, restore the auxiliary bus, open the coolant bypass, stabilize life support and energize the communications relay.
- Save schema v6 preserves engineering circuit and fault-repair progress with migration from older engineering saves.
- Survival schema v7 stores bounded health, stamina, flashlight battery and medical-kit inventory.
- Sprint stamina drains while moving and regenerates while resting; flashlight battery drains while illuminated and the light shuts off at depletion.
- Emergency medical kit pickup in the medical bay; inventory use restores up to 45 health and consumes one kit.
- LocalStorage save flags for progress and open doors.

## Not yet implemented
- Full gamepad remapping and comprehensive per-controller layouts.
- Full rigid-body physics and zero gravity.
- Character simulation and dialogue system.
- Key AI and navigation.
- Weapons, ammunition and full item management.
- The unrepaired engineering coolant bypass produces a localized exposure hazard: 12 damage every 1.5 seconds within a 2.15 m radius; restoring coolant disables it.
- Fatal exposure opens an operator-loss screen and allows restart at the entry safe point with at least 55 health.
- First hostile pursuit prototype activates after relay restoration, detects corridor-visible players, searches last known position and applies 18 contact damage on a 1.4-second cooldown.
- Enemy currently lacks side-room door navigation, full animation, hiding/vent behavior and saved AI state; this is not yet a completed Keys encounter.
- Further machinery-specific engineering tasks and richer fault-diagnostic presentation.
- Chapter/narrative state machine.
- Audio system.
- Versioned save migration.
- Investigation mode.