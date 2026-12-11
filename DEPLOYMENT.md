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


## Latest verified playable chronology deployment — 2026-12-06
- Gameplay commit: `c55bd9155c24fbe2f834176a051f518dff179bb5`.
- Import correction / latest source commit: `369bf8d75e69d433d1a4f607ec7ae0191200ba9e`.
- Deploy ID: `dep-dcad2o49v7es73fmitvg`.
- Render status: LIVE.
- Automated tests: 993 passed, 0 failed.
- TypeScript compilation and Vite production build passed.
- Existing Three.js chunk-size advisory remains non-fatal.
- Manual browser interaction and full campaign playthrough have not been performed.


## Latest verified playable pre-launch deployment — 2026-12-07
- Gameplay source commit: `0ba754f825cf5aeb9771dd456dc7bdf0e1798c91`.
- Gameplay deployment: `dep-dcbh7bkipgvc73aodr30` — Render status LIVE.
- Final documentation revision: `90b9d2aaa7eb470501964814fc46fc45815f7650` — Render deployment `dep-dcbh803m8hqs73ch2k20` LIVE.
- Build pipeline: `npm ci && npm run build` (`npm test && tsc -b && vite build`).
- Automated tests: **1,295 passed, 0 failed**.
- TypeScript project build: PASS.
- Vite production build: PASS in 1.77s (95 modules transformed).
- The Three.js bundle-size advisory remains non-fatal.
- Manual browser interaction and full campaign playthrough remain NOT RUN.


## Part 56 verified deployment
- Main commit: `779b2670a542d413a646863465c19e594f85623e`.
- Render deployment: `dep-dcbhed60tbcc73935vq0` — LIVE.
- Production gate: 1,300/1,300 tests passed; TypeScript project build passed; Vite production build passed in 1.92s.
- Manual browser smoke test is not claimed; it remains outstanding.

## Part 57 verified deployment
- Main revision: `c1ec117e98d7f51816f2904bcfab18fc804326e4`.
- Render deployment: `dep-dcbhik3bc2fs739iith0` — LIVE.
- Production gate: 1,305/1,305 tests passed; TypeScript passed; Vite production build passed in 1.69s.
- Manual browser/device acceptance remains outstanding.

## Part 58 deployment verification
- Code revision: `5c793de050f57aec5abef8101fce438617b79d16`.
- Render deployment: `dep-dcbhk7mc6qcc73c5fv8g` — LIVE.
- 1,308/1,308 tests passed; TypeScript and Vite production build passed.


## Part 59 verification
- Commit: 045569589f65608efea55ce9dacccfd2654708e9
- Deploy: dep-dcbhm473l46c738b5ef0 — LIVE
- Build command: npm ci && npm run build
- Verification: 1,311 tests passed, zero failed; TypeScript project build passed; Vite production build passed (96 modules transformed, 2.25s).


## Part 60 verification
- Commit: 2aee1f780620aba9af709cb721f84ad25c7c4c4b
- Deploy: dep-dcbmc5t9lljc73doul5g — LIVE
- Build command: npm ci && npm run build
- Verification: 1,313 tests passed, zero failed; TypeScript project build passed; Vite production build passed (96 modules transformed, 1.52s).


## Part 61 verification
- Commit: bc6cfd2b9070d5543712685aa8fc163921de98c0
- Deploy: dep-dcbmdrbj11ns73dlsctg — LIVE
- Build command: npm ci && npm run build
- Verification: 1,316 tests passed, zero failed; TypeScript project build passed; Vite production build passed (96 modules transformed, 1.52s).


## Part 62 verification
Automated verification: 1,319/1,319 tests passed, zero failures; TypeScript passed; Vite production build passed (96 modules transformed, 2.04s). Render deployment dep-dcbmfbd9lljc73dp0j8g is LIVE for commit 027b5e62d1d22884f02c40739bfeece11318c316. Manual browser acceptance remains outstanding.


## Part 63 verification
- Source/test commit: 1ca4e3a3887651f0225c9b3247d45a9889a95c6f
- Deployment: dep-dcbmh9askpls73foq44g — LIVE
- Build command: npm run build (runs tests, TypeScript project build, then Vite production build)
- Verification: 1,322 tests passed, zero failed; TypeScript passed; Vite transformed 96 modules and built in 1.81s.


## Part 64 verification
- Source/test commit: 38b1c77cbbe2b3640e5609ec090a4990c2f5ca4b
- Deployment: dep-dcbmjc1ksfps73calfh0 — LIVE
- Automated gate: 1,326 tests passed, zero failed; TypeScript project build passed; Vite production build passed (96 modules, 1.78s).


## Part 65 deployment verification

- Source commit: `29f740fa81387112d07155bf87b3aced3435c94c`.
- Render deployment: `dep-dcbmnajtqb8s73fjcg20` — **LIVE**.
- Build command: `npm ci && npm run build`.
- Verified: 1,329/1,329 tests passed; TypeScript project build passed; Vite production build passed (96 modules transformed, 1.53s).
- Manual browser acceptance and historical-save migration testing remain outstanding.


## Part 66 deployment verification

- Gameplay source commit: `fad8a541344ea80ec9b38a53640a6cc0a54b390d`.
- Render deployment: `dep-dcc1ct95efls73a4otfg` — **LIVE**.
- Build command: `npm ci && npm run build`.
- Verified: 1,330/1,330 tests passed; TypeScript project build passed; Vite production build passed (96 modules transformed, 3.56s).
- Manual browser recorder/revisit and historical-save acceptance remain outstanding.


## Part 67 deployment verification

- Gameplay source commit: `a4b9dc9407a94a005f5ed52348888703e99bbf7e`.
- Render deployment: `dep-dcc1et3tqb8s73822oq0` — **LIVE**.
- Build command: `npm ci && npm run build`.
- Verified: 1,331/1,331 tests passed; TypeScript project build passed; Vite production build passed (96 modules transformed, 1.63s).
- Manual browser traversal, revisit and historical-save acceptance remain outstanding.


## Part 68 deployment verification

- Gameplay/test commit: `93c1cd328c32e5f101e8d9a4760a21a523c0a6ad`.
- Render deployment: `dep-dcc1miu7bikc738uier0` — **LIVE**.
- Build command: `npm ci && npm run build`.
- Verified: 1,334/1,334 tests passed; TypeScript project build passed; Vite production build passed (96 modules transformed).
- Manual browser completion of the final investigation/archive sequence and device acceptance remain outstanding.


## Part 69 deployment verification

- Gameplay/test commit: `bd14e5141124f7b6bb8a30d71e5565908ee02899`.
- Render deployment: `dep-dcc1o0lg1s2s73ej7afg` — **LIVE**.
- Verified build: 1,336/1,336 tests passed; TypeScript project build passed; Vite production build passed (96 modules, 1.65s).
- Browser corrupted-save and upper/lower checkpoint restoration acceptance remains outstanding.

## Part 70 — Investigation persistence damage reporting

- Audited separately persisted campaign investigation records: debrief, incident chronology reconstruction, archive station access, incident-beat reviews, First Contact review, pre-launch crew-era progress, gallery-array power, and post-game archive progress.
- Previously, malformed JSON in these records was caught and silently replaced with initial state. This could make players believe their review progress was retained when it had actually been reset, and could leave dependent archive/post-game state inconsistent.
- Startup now records damage when any of these persisted records cannot be parsed and displays one clear warning after the toast UI is ready. The affected record still resets safely through its existing fail-closed initializer; unrelated records are retained. Missing keys remain normal for a new game and do not trigger the warning.
- Regression coverage checks every critical story record catch path and the visible warning.
- Automated tests: pending Render build verification. Manual corrupted-storage/browser recovery acceptance remains outstanding.

## Part 71 — Strict debrief record validation

- Audited valid-JSON but inconsistent debrief records. The previous restore path inferred completion from the `visited` list and silently corrected stale `step` / `closed` fields. A parseable but contradictory record could therefore be promoted to a sealed debrief without a canonical state transition.
- Debrief restoration now accepts only the exact canonical representation: `visited` must be a duplicate-free contiguous prefix of the four ordered steps; `step` must identify the next step (or remain at closing after all steps); and `closed` must be true if and only if all four steps are visited. Any contradictory, malformed, unknown, duplicated, skipped, or out-of-order record resets to the safe initial debrief.
- Added regression coverage for stale completion flags, future step claims, duplicate entries, invalid sequence order, and JSON round trips for every legitimate partial and complete checkpoint.
- Render automated build verification: pending. Browser acceptance and legacy saved-debrief imports remain outstanding.

### Part 71 verification addendum

- The first deployment exposed one stale test expectation that still expected the old permissive sanitization behavior for a skipped chronology step. The test was corrected to assert fail-closed reset; the implementation itself passed its new canonical-record cases.
- Final gameplay/test deployment: `dep-dcc1r2jtqb8s7382pccg` — LIVE.
- Final automated suite: **1,339 passed, 0 failed**. TypeScript project build passed. Vite transformed 96 modules and the production build completed successfully.
- Documentation deployment verification follows the final documentation commit.

## Part 72 — Strict archive and gallery-power persistence

- Audited parseable but contradictory post-game and observation-gallery power records.
- Gallery-power restore now accepts only a finite canonical step from 0 through 3 and a boolean completion flag that is true exactly at step 3. It no longer clamps an impossible step such as 999 into a completed power state.
- Post-game restore now requires exact boolean/array field types, known unique fragment IDs, a sealed debrief before archive unlock, no fragments while locked, and completed gallery power before accepting the return-pulse fragment. Contradictory records fail closed to the initial state rather than silently retaining a partial subset.
- Startup now detects these structurally invalid but valid-JSON records and raises the existing campaign investigation data warning. Absent keys remain normal new-game defaults.
- Added regression tests for impossible and contradictory gallery checkpoints, malformed archive roots/fields, duplicate and unknown fragments, missing prerequisite proofs, legitimate JSON round trips, and the startup warning integration.
- Final Render deployment: `dep-dcc1t8btqb8s7382tfh0` — LIVE.
- Automated verification: 1,349 tests passed, 0 failed; TypeScript build passed; Vite transformed 96 modules and completed the production build in 1.64 seconds.
- Manual browser acceptance for intentionally corrupted localStorage records and restoration of real campaign progress remains outstanding.


## Part 73 — Final investigation-to-ending progression gates

- Tightened the ordered cinematic resolver so the archive-reconstruction cinematic is eligible only after all crew transmissions, the lower-deck escape-pod checklist, and the completed eleven-entry incident chronology review are all proven.
- Tightened the final archive-ending cinematic so it additionally requires explicit sealed-debrief proof as well as all four post-incident archive fragments. The runtime supplies these facts to both fresh cinematic selection and saved-cinematic resume validation; a stale or incomplete investigation can no longer unlock the ending scene.
- Added regression coverage for the missing chronology gate, the independent debrief gate, the ordered campaign queue, and runtime fact wiring.
- Automated verification and live deployment are recorded after the branch is merged and Render finishes the deployment. Manual in-browser full-campaign acceptance, save/reload acceptance, controller/iPad, and accessibility testing remain outstanding unless separately recorded.


### Part 73 progression handoff correction

- The debrief transition handler now calls the ordered pending-cinematic resolver after each step update. When the chronology is complete and the player enters the assessment step, the newly eligible archive-reconstruction scene is requested immediately rather than waiting for an unrelated panel-close or Escape action.
- The full Render build after this correction is the authoritative test/build result for Part 73.


## Part 74 — Structural validation for debrief persistence

- Added a canonical debrief-record validator that checks the ordered prefix of evidence, chronology, assessment, and closing steps; rejects duplicate/skipped/future milestones and contradictory closed flags; and accepts every legitimate partial checkpoint plus the fully sealed state.
- Startup now distinguishes an absent debrief key (normal new session) from a present but structurally invalid JSON record. Invalid persisted records still fail closed to the initial debrief, but now also set the existing campaign-persistence warning so players know progress was reset and can recheck the investigation.
- Added unit coverage for all canonical stages and invalid structural examples, plus a runtime integration assertion for the warning path.
- Automated verification and Render deployment results are to be confirmed against the merged main revision. Manual browser corruption/recovery acceptance remains outstanding.


### Part 74 verified delivery

- GitHub `main` includes the completed implementation and regression tests at source revision `0296143cc3008d4080f85671c3adccd175ec16d9`, with documentation consolidated through `880f5d7f28edc2e4a97d048cf9276c86bcfae5cf`.
- Render production build executed `npm test && tsc -b && vite build`: **1,351 tests passed, 0 failed**, TypeScript passed, and Vite transformed 96 modules and completed successfully. Render deployment `dep-dcc3jj9srm7s73e0dem0` is LIVE for the documented `main` revision.
- Manual browser testing with deliberately corrupted localStorage and verification of recovery messaging remains unperformed; do not treat automated source assertions as a substitute for that acceptance test.


## Part 75 — Incident chronology persistence integrity

- Added strict validation for the separately persisted eleven-entry chronology review. Valid records must contain only known event IDs, no duplicates, and IDs in the canonical dossier order; valid records may still be any noncontiguous subset because players can inspect events in any order.
- Unknown IDs, duplicates, wrong order, non-array data, nulls and other invalid structures now fail closed to an empty review state rather than being silently filtered/reordered. Startup distinguishes an absent key (new session) from a present but invalid JSON record and raises the existing campaign-investigation recovery warning.
- Added unit tests for canonical partial records and malformed records, plus runtime integration coverage for the startup warning path.
- Automated build and deployment verification are recorded after the Part 75 branch is merged. Manual browser storage-corruption acceptance remains outstanding.


### Part 75 verified build and deployment

- Verified Part 75 source and regression-test commits: `db344acf3758836e32e98c1352251abef5b1757f` (validator), `ddc6a963b2c7c65c9e84aabc2150125adc3fb629` (runtime), `17026f187fa00f33efccd609d38e4522054399dd` and `48876e5f85bb69c1b42cdcebfe11a22c588fba58` (unit tests), and `4be575f5db94e222f00a11579b7fd6f0217edb2c` (runtime integration test).
- Render production command `npm ci && npm run build` completed successfully: **1,353 tests passed, 0 failed**; TypeScript build passed; Vite transformed 96 modules and completed the production bundle in 3.64 seconds.
- Render deployment `dep-dcc3ln0jo6nc739oak3g` is LIVE for source revision `5b95120dc5497d4db03c85abc4b4aed4a4fedfa6`.
- Manual browser validation using intentionally corrupted chronology localStorage, restoration messaging, and persistence through a complete play session remains outstanding.


## Part 76 — Validate full save backups before replacement

- Backup creation and parsing now require the core `jupiter2011-save-v1` entry. Its JSON must parse and pass the same `validateSaveEnvelope` checks used by the live save loader (including supported legacy versions and the current version-18 checkpoint/elevator consistency rules).
- A settings-only, partial, malformed-JSON, unsupported-version, or structurally incomplete backup is rejected before the storage replacement transaction starts. This prevents a seemingly valid partial bundle from deleting existing progress. Existing rollback behavior for storage quota/removal failures and preservation of unrelated site keys remains intact.
- Added unit cases for partial/invalid backup rejection and integration coverage for the shared save-envelope validator. Verification and Render deployment are recorded after the branch is merged.
- Manual import/export testing in an actual browser, including cross-browser restore and storage quota behavior, remains outstanding.


### Part 76 verified production result

- GitHub `main` includes the validated backup importer at source revision `aa2dda25b550796f4676097a0cf2789c77d8332a`, backup regression tests at `9568aeaa2bc545f4b57fe115a3508a45e81bc20f`, and integration assertions at `b6bd7ca6b997d936fd7e1f09f9232fbdc0c0da35`.
- Render production build completed successfully: **1,356 tests passed, 0 failed**; TypeScript build passed; Vite transformed 96 modules and completed the production bundle in 1.83 seconds.
- Render deployment `dep-dcc3nbgae00c7387ba20` is LIVE for source revision `60a21ebd177fb1f1cf650a42dd7555c1ea518a5f`.
- Manual browser import/export acceptance, cross-browser restore and storage-quota fault injection remain outstanding.


### Part 77 verified production result
- GitHub `main` source revision: `31a03ca6b4b7faed629a1ac304eb04611555c9c2`.
- Render deployment: `dep-dcc3q09srm7s73e0qlag` — **LIVE**.
- Production build: 1,360 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and completed in 1.74 s.
- Published bundle still reports Three.js vendor chunk 506.50 kB minified / 128.30 kB gzip; this part did not reduce the bundle.
- Deployment is live, but manual browser gameplay/visual acceptance and physical-device profiling were not performed.


### Part 78 verified production result
- GitHub `main` source revision: `b276e4f4f30fc02f4b40d140023409976dd56f9a`.
- Render deployment: `dep-dcc3rl9srm7s73e0ucc0` — **LIVE**.
- Production build: 1,363 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and completed in 1.70 s.
- Three.js vendor chunk remains 506.50 kB minified / 128.30 kB gzip.
- Manual browser gameplay/visual acceptance and physical-device profiling were not performed.


### Part 79 verified production result
- GitHub `main` gameplay/test revision: `5dff3a5bae06aebbb79b1729360cb50bd2856a37`.
- Render deployment: `dep-dcc3sts9v7es73e48k5g` — **LIVE**.
- Production verification: 1,367 tests passed, 0 failed; TypeScript passed; Vite 96 modules, 1.71 s.
- Three.js vendor chunk warning remains at 506.50 kB minified / 128.30 kB gzip. No manual browser/device acceptance is claimed.


### Part 80 deployment record
- Gameplay/test changes: engineering coolant-steam now uses room-local particle coordinates and is parented to the ENGINEERING room's door-aware chunk. Production verification: 1,368 tests passed, 0 failed; TypeScript passed; Vite transformed 96 modules and built in 1.87 s. Render deployment `dep-dcc3uo0ae00c7387qd90` LIVE for `ee17f487f3f05600e7ea7d7f6185ff2affe32732`.


## Part 81 deployment
- Source branch: `part-81-hidden-crew-apparition-culling`.
- Change: explicit crew apparition room-chunk parenting and hidden-parent update culling, with integration regression coverage.
- Production build passed with 1,369/1,369 tests, TypeScript and Vite. Gameplay deployment `dep-dcc40kmc6qcc73a2h1s0` is LIVE for commit `70cb125c47073e547cafc8de21a4bac99160ac39`; this is the gameplay revision before this docs-only update.


## Part 82 deployment
- Source branch: `part-82-hidden-room-light-animation`.
- Change: skip dynamic observation-gallery and engineering alarm-light intensity writes while their room chunks are hidden; includes integration regression coverage.
- Production build passed with 1,370/1,370 tests, TypeScript and Vite. Gameplay deployment `dep-dcc42a6tlv9c73ev21ag` is LIVE for commit `eced6ee31f751be5b8bfc7b8c7dc304911ecad5b`; this is the gameplay revision before this docs-only update.


## Part 83 deployment verification
- GitHub `main` source revision: `ddc3fd7d78b117a4d6ec3116afce3217637b0692`.
- Render deployment: `dep-dcc4968u01pc73asqj70` — **LIVE** for that exact source revision.
- Build command: `npm ci && npm run build`.
- Build result: 1,371 tests passed, TypeScript passed, Vite production build passed (96 modules, 1.71 s).
- Existing Three.js chunk-size advisory remains 506.50 kB minified / 128.30 kB gzip.


## Part 84 deployment verification
- GitHub `main` source revision: `51bbc41f54c3499b6f617c42a0ef3ddef213581a`.
- Render deployment: `dep-dcc4c410rdis73dpeah0` — **LIVE** for that exact source revision.
- Build command: `npm ci && npm run build`.
- Build result: 1,377 tests passed, TypeScript passed, Vite production build passed in 1.98 s.
- The build emitted the existing Three.js vendor chunk advisory; it was not suppressed or hidden.


## Part 85 deployment — 2026-12-08
- Main revision: `3aff89c042a6efdb05a9c78316b8bc11dd1ede1a`
- Render deployment: `dep-dcc4qp17lnhs73flcog0`
- Final status: **LIVE**
- Build verification: 1,381 tests passed, TypeScript passed, Vite build completed in 2.01 s. The pre-existing Three.js bundle-size advisory remains.


## Part 86 deployment — 2026-12-08
- Main revision: `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`
- Render deployment: `dep-dcc55597lnhs73flvuq0`
- Final status: **LIVE**
- Build verification: 1,384 tests passed, TypeScript passed, Vite build completed in 2.21 s. The existing Three.js bundle-size advisory remains.

## Part 87 verification and deployment status — 2026-12-08
- Main revision containing the Part 87 code, tests, and CI workflow: `978e8b1c66622ef4b86977c8cab6b61e5fbb651f` (documentation updates follow this revision).
- GitHub Actions workflow: `.github/workflows/build.yml`; run `48144488362` completed successfully.
- Build result: 1,386 tests passed, TypeScript passed, Vite production build passed (96 modules; 2.16 s).
- Render service `srv-dc8qeo3m8hqs73c6hde0` has auto-deploy enabled for `main`, but the Part 87 attempts failed before build execution with `pipeline_minutes_exhausted`. No Part 87 Render deployment is LIVE or claimed.
- Last verified LIVE deployment remains Part 86: `dep-dcc55k2vf9sc738ldfk0`, for `eae26ba991597fc3401bfa9f7155ba5a3f2a7526`.


## 2026-12-11 deployment status
- The Jupiter static site is configured for automatic deploys from `main`.
- GitHub Actions verified main revision `ca71bf2605146c4198f0a9aa35173935651d3701` with the automated test, TypeScript and Vite build gate.
- Render event history confirms automatic deploy attempts for the recent commits were blocked before build execution by `pipeline_minutes_exhausted`; these are quota failures, not evidence of a source build failure. Do not report these commits as live. Restore pipeline-minute availability in the Render billing/workspace settings, then allow the queued/current main revision to deploy and verify its deploy status and live URL.
