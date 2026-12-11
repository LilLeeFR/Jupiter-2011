import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/game/WorldBuilder.ts', import.meta.url), 'utf8');
const start = source.indexOf('const crewApparitions=');
const end = source.indexOf('\nfunction recorder(', start);
const model = source.slice(start, end);

test('crew apparitions retain synchronized translucent material and animation pivots', () => {
  assert.ok(start >= 0 && end > start);
  assert.match(model, /transparent:true,opacity:0,depthWrite:false/);
  for (const pivot of ['torso','head','leftArm','rightArm','leftForearm','rightForearm','leftLeg','rightLeg']) {
    assert.match(model, new RegExp('\\b' + pivot + '\\b'));
  }
});

test('crew apparitions include recognizable human facial structure', () => {
  for (const feature of ['jaw','nose','brow','hair','ear','eye','neck']) {
    assert.match(model, new RegExp('const ' + feature + '='));
  }
  assert.match(model, /SphereGeometry\\(\.17,16,12\\)/);
});

test('crew apparitions include layered flight-suit details and articulated limbs', () => {
  for (const feature of ['collar','pelvis','shoulder','elbow','cuff','hand','thigh','knee','shin','boot']) {
    assert.match(model, new RegExp('const ' + feature + '='));
  }
  assert.match(model, /CapsuleGeometry\\(\.205,\.66,6,10\\)/);
  assert.match(model, /boot\.position\.set\\(side\\*\.12,-\.82,-\.055\\)/);
});
