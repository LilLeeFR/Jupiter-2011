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
