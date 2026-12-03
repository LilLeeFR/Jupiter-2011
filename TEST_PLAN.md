# Test Plan

## Build and deployment
- [x] Earlier Render dependency install and TypeScript/Vite production build passed.
- [x] Revision 716d97044e963236561822a7299237ba8fba0ccc confirmed LIVE.
- [ ] Build and deploy current QA patch.
- [ ] Resolve or measure Vite large-chunk advisory.

## Stage 3 controls
- [ ] Diagonal keyboard movement does not exceed cardinal speed.
- [ ] Releasing keys or losing browser focus does not leave movement stuck.
- [ ] Sprint and crouch transition smoothly without camera jitter.
- [ ] Player cannot tunnel through doors/walls at sprint speed.
- [ ] Duplicate key binding is rejected; defaults restore correctly.
- [ ] Captured rebind key does not trigger the underlying gameplay action.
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
- [ ] Begin/continue, terminal, power panel, evidence pickup and inventory work.
- [ ] Reload preserves save flags and opened doors.
- [ ] Physical iPad landscape/portrait touch test.
- [ ] Physical Xbox-compatible controller test.

Do not mark an item passed until its test has actually been performed.
