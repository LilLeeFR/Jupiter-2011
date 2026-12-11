import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/game/WorldBuilder.ts', import.meta.url), 'utf8');
const start = source.indexOf('const crewApparitions=');
const end = source.indexOf('\nfunction recorder(', start);
const model = source.slice(start, end);

test('crew apparitions retain synchronized translucent material and animation pivots', () => {
  assert.ok(start >= 0 && end > start);
  assert.ok(model.includes('transparent:true,opacity:0,depthWrite:false'));
  for (const pivot of ['torso','head','leftArm','rightArm','leftForearm','rightForearm','leftLeg','rightLeg']) {
    assert.ok(model.includes(pivot));
  }
});

test('crew apparitions include recognizable human facial structure', () => {
  for (const feature of ['jaw','nose','brow','hair','ear','eye','neck','cheek','eyelid','iris','nostril','mouth','chin']) {
    assert.ok(model.includes('const ' + feature + '='));
  }
  assert.ok(model.includes('SphereGeometry(.17,16,12)'));
  assert.ok(model.includes('Subtle facial planes'));
});

test('crew apparitions include crew-specific rank and role markings', () => {\n  for (const role of [\"item.crew==='case'\",\"item.crew==='forrest'\",\"item.crew==='mateo'\",\"item.crew==='darren'\",\"item.crew==='nicholas'\",\"rolePatch\",\"nameplate\",\"rankBars\"]) assert.ok(model.includes(role));\n});\n\ntest('crew apparitions include role-specific carried equipment', () => {\n  for (const feature of ['commandSlate','navPad','medScanner','sampleVial','wrenchGrip','wrenchJaw','headset','micBoom','sensorCase','sensorLoop']) assert.ok(model.includes(feature));\n});\n\ntest('crew apparitions use subtle individual build profiles without changing the shared rig', () => {\n  assert.ok(model.includes('const buildProfile=item.crew'));\n  for (const crew of ['case','forrest','mateo','darren','nicholas']) assert.ok(model.includes(\"item.crew==='\"+crew+\"'\"));\n  assert.ok(model.includes('torso.scale.set(buildProfile.width,buildProfile.height,buildProfile.depth)'));\n});\n\ntest('crew apparitions include layered flight-suit details and articulated limbs', () => {
  for (const feature of ['collar','pelvis','shoulder','elbow','cuff','hand','thigh','knee','shin','boot','radioPack','antenna','commMic','pouch','digit','thumb','sole']) {
    assert.ok(model.includes('const ' + feature + '='));
  }
  assert.ok(model.includes('CapsuleGeometry(.205,.66,6,10)'));
  assert.ok(model.includes('harnessLeft'));
  assert.ok(model.includes('reinforced seams'));
  assert.ok(model.includes('new T.BoxGeometry(.026,.43,.025)'));
  assert.ok(model.includes('boot.position.set(side*.12,-.82,-.055)'));
  assert.ok(model.includes('Individually shaped fingers'));
  assert.ok(model.includes('Compact life-support/radio pack'));
});
