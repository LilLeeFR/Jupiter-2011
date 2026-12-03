# Test Plan

## Build checks
- [ ] npm install completes.
- [ ] npm run typecheck passes.
- [ ] npm run build passes.
- [ ] Production assets resolve from deployed root path.

## Browser smoke tests
- [ ] Main menu loads without console errors.
- [ ] Begin Recovery enters the 3D scene.
- [ ] WASD and mouse movement work.
- [ ] Player remains within corridor and prop collision boundaries.
- [ ] Flashlight toggles.
- [ ] Communications terminal can be targeted and opened.
- [ ] Auxiliary power interaction updates state.
- [ ] Evidence pickup updates inventory count.
- [ ] Reload preserves local save flags.
- [ ] Settings sensitivity and VHS toggle work.

## Touch tests
- [ ] Joystick captures/releases pointer cleanly.
- [ ] Right-side look does not conflict with joystick.
- [ ] Action buttons work.
- [ ] Portrait and landscape iPad layouts fit.

## Production
- [ ] Render build succeeds.
- [ ] Live URL responds and loads game.
- [ ] Live game begins and core interactions work.

Only check an item after executing its test. Physical device tests must be distinguished from simulated tests.