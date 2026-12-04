import test from 'node:test';
import assert from 'node:assert/strict';
import {requestCrewCue,restoreCrewCueState} from '../src/game/CrewReactionCueSystem.ts';
test('first warning cue is allowed',()=>assert.equal(requestCrewCue({},'case','warning').play,true));
test('same warning does not repeat',()=>{const a=requestCrewCue({},'case','warning');assert.equal(requestCrewCue(a.state,'case','warning').play,false);});
test('distress may escalate an earlier warning once',()=>{const a=requestCrewCue({},'case','warning'),b=requestCrewCue(a.state,'case','distress');assert.equal(b.play,true);});
test('distress never repeats',()=>{const a=requestCrewCue({},'case','distress');assert.equal(requestCrewCue(a.state,'case','distress').play,false);});
test('warning cannot downgrade a distress cue',()=>{const a=requestCrewCue({},'case','distress'),b=requestCrewCue(a.state,'case','warning');assert.equal(b.play,false);assert.equal(b.state.case,'distress');});
test('different crew members have independent cue state',()=>{const a=requestCrewCue({},'case','warning'),b=requestCrewCue(a.state,'mateo','warning');assert.equal(b.play,true);});
test('blank crew identifiers fail closed',()=>assert.equal(requestCrewCue({},' ','warning').play,false));
test('invalid stored state restores empty',()=>assert.deepEqual(restoreCrewCueState(null),{}));
test('malformed cue levels are discarded',()=>assert.deepEqual(restoreCrewCueState({case:'panic',mateo:'warning'}),{mateo:'warning'}));
test('array storage is rejected',()=>assert.deepEqual(restoreCrewCueState(['warning']),{}));
test('oversized ids are discarded',()=>assert.deepEqual(restoreCrewCueState(Object.fromEntries([['x'.repeat(90),'warning']])),{}));

test('restored distress cue does not replay after reload',()=>{const first=requestCrewCue({},'case','distress');const restored=restoreCrewCueState(JSON.parse(JSON.stringify(first.state)));assert.equal(requestCrewCue(restored,'case','distress').play,false);});
test('restored warning can escalate once to distress',()=>{const first=requestCrewCue({},'mateo','warning');const restored=restoreCrewCueState(JSON.parse(JSON.stringify(first.state)));const next=requestCrewCue(restored,'mateo','distress');assert.equal(next.play,true);});
