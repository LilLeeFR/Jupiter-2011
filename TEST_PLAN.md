# Test Plan

## Build checks
- [x] Render dependency install completed.
- [x] Render TypeScript/Vite production build passed for the preceding environment commit.
- [ ] Latest settings commit build/deploy confirmed.
- [ ] Resolve or measure the Vite large-chunk advisory.

## Stage 3 controls
- [ ] Diagonal keyboard movement does not exceed cardinal speed.
- [ ] Releasing keys or losing browser focus does not leave movement stuck.
- [ ] Sprint and crouch transition smoothly without camera jitter.
- [ ] Player cannot tunnel through doors/walls at sprint speed.
- [ ] Duplicate key binding is rejected; defaults restore correctly.
- [ ] Look sensitivity and invert-Y persist after reload.
- [ ] Gamepad reconnect/disconnect and deadzone work.
- [ ] Touch joystick and camera can be used simultaneously.

## Stage 4 environment
- [ ] Each room is accessible through its pressure door.
- [ ] Room geometry has no blocking prop in required doorways.
- [ ] Player remains inside floors/walls and can return to the spine.
- [ ] Door opening/closing collision updates correctly.
- [ ] Room-specific props and labels render without missing assets.

## Browser and device
- [ ] Menu loads without console errors.
- [ ] Begin/continue, terminal, power panel, evidence pickup and inventory work.
- [ ] Reload preserves save flags and opened doors.
- [ ] Physical iPad landscape/portrait touch test.
- [ ] Physical Xbox-compatible controller test.

Do not mark an item passed until its test has actually been performed.