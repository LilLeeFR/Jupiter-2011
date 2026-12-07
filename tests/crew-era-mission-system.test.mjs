import test from 'node:test';
import assert from 'node:assert/strict';
import {initialCrewEraMission,restoreCrewEraMission,completeCrewEraMission,completeCrewEraObjective,crewEraMissionComplete,canCompleteCrewEraObjective,resolveCrewEraGuidance,nextCrewEraObjective,crewEraObjectiveDetails} from '../src/game/CrewEraMissionSystem.ts';
test('pre-launch reconstruction follows the dossier chronology in strict order',()=>{
 let state=initialCrewEraMission();
 assert.equal(nextCrewEraObjective(state),'planning-record');
 assert.equal(canCompleteCrewEraObjective(state,'crew-announcement'),false);
 state=completeCrewEraObjective(state,'planning-record');
 assert.deepEqual(state.completed,['planning-record']);
 assert.equal(nextCrewEraObjective(state),'crew-announcement');
 state=completeCrewEraObjective(state,'crew-announcement');
 assert.equal(nextCrewEraObjective(state),'launch-orbit-record');
 state=completeCrewEraObjective(state,'launch-orbit-record');
 assert.equal(crewEraMissionComplete(state),true);
});
test('out-of-order, unknown and duplicate checkpoint completions cannot advance the route',()=>{
 const state=initialCrewEraMission();
 assert.deepEqual(completeCrewEraObjective(state,'launch-orbit-record'),state);
 assert.deepEqual(completeCrewEraObjective(state,'unknown'),state);
 const one=completeCrewEraObjective(state,'planning-record');
 assert.deepEqual(completeCrewEraObjective(one,'planning-record'),one);
});
test('restoration accepts only the contiguous valid prefix and ignores unknown entries',()=>{
 assert.deepEqual(restoreCrewEraMission({completed:['planning-record','unknown','crew-announcement','launch-orbit-record']}),{completed:['planning-record','crew-announcement','launch-orbit-record']});
 assert.deepEqual(restoreCrewEraMission({completed:['crew-announcement','planning-record']}),{completed:[]});
 assert.deepEqual(restoreCrewEraMission(null),{completed:[]});
 assert.deepEqual(completeCrewEraMission(),{completed:['planning-record','crew-announcement','launch-orbit-record']});
});
test('guidance always points to the next physical checkpoint and sanitizes invalid player coordinates',()=>{
 const guide=resolveCrewEraGuidance(initialCrewEraMission(),{x:NaN,z:Infinity},0);
 assert.equal(guide.destination,'NAVIGATION // PLANNING RECORD');
 assert.deepEqual(guide.target,{x:13.15,z:-14.6});
 assert.ok(Number.isFinite(guide.distance));
 assert.ok(guide.direction.length>0);
});
test('checkpoint copy is clearly framed as game adaptation rather than new canon',()=>{
 const guide=resolveCrewEraGuidance(initialCrewEraMission(),{x:0,z:0});
 assert.match(guide.instruction,/selected dossier supplies the date/i);
 assert.match(guide.instruction,/not the decisions made that day/i);const planning=crewEraObjectiveDetails('planning-record'),roster=crewEraObjectiveDetails('crew-announcement'),launch=crewEraObjectiveDetails('launch-orbit-record');assert.match(planning.record,/date only/i);assert.match(roster.record,/Case D\. Baker.*Forrest Waldron.*Mateo O\. Algo.*Joseph J\. Bartolozzi.*Darren Watkins Jr\./);assert.match(roster.record,/Nicholas Stewart.*ground-side.*CAPCOM/i);assert.match(launch.record,/March 23, 2011.*March 26, 2011/);
});

test('non-finite yaw cannot poison the checkpoint direction cue',()=>{const guide=resolveCrewEraGuidance(initialCrewEraMission(),{x:0,z:0},NaN);assert.ok(guide.direction.length>0);assert.ok(Number.isFinite(guide.distance));});
