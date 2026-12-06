# Deployment

## Live Render site
- Service: jupiter-2011-last-transmission
- URL: https://jupiter-2011-last-transmission.onrender.com
- Service ID: srv-dc8qeo3m8hqs73c6hde0
- Dashboard: https://dashboard.render.com/static/srv-dc8qeo3m8hqs73c6hde0
- Repository: https://github.com/LilLeeFR/Jupiter-2011
- Branch: main
- Automatic deploy: enabled on commits to main.
- Build command: `npm ci && npm run build`
- Publish directory: `dist`

## First deployment
- Deploy ID: dep-dc8qeojm8hqs73c6hhh0
- Deployed revision: b66c075e22d98c78d3746fd6598ac21a8d919709
- Render status: live.
- Build/typecheck command completed successfully.
- Vite emitted a non-blocking large JavaScript chunk advisory (503.77 kB).

## Verification limits
The deploy is confirmed live by Render. Interactive gameplay has not yet been manually tested in a browser or on a physical iPad/controller. Keep these checks pending until performed.

## Latest verified campaign deployment — 2026-12-06
- Source commit: `a898e4eb324d8b5c96450eee2fa9ff7630cfa00c`.
- Deploy ID: `dep-dcacprc0916s73dhdbqg`.
- Render status: LIVE.
- Build pipeline: `npm test && tsc -b && vite build`.
- Automated tests: 985 passed, 0 failed.
- TypeScript compilation and Vite production build passed.
- The existing Three.js chunk-size warning remains non-fatal.
- The deployment status is confirmed by Render. An interactive browser smoke test and complete gameplay playthrough have not been performed.
