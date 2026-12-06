import test from 'node:test';
import assert from 'node:assert/strict';
import {missionTimeline} from '../src/game/MissionTimelineSystem.ts';
import {initialIncidentReconstruction,restoreIncidentReconstruction,reviewIncidentEvent,incidentReconstructionProgress,incidentReconstructionComplete} from '../src/game/IncidentReconstructionSystem.ts';

test('incident reconstruction starts with no reviewed entries',()=>{
 const state=initialIncidentReconstruction();
 assert.deepEqual(state,{reviewed:[]});
 assert.equal(incidentReconstructionProgress(state),0);
 assert.equal(incidentReconstructionComplete(state),false);
});
test('primary evidence archive gates chronology review',()=>{
 const state=initialIncidentReconstruction();
 assert.equal(reviewIncidentEvent(state,'planning',false),state);
});
test('unknown chronology IDs cannot be reviewed',()=>{
 const state=initialIncidentReconstruction();
 assert.equal(reviewIncidentEvent(state,'invented-event',true),state);
});
test('valid chronology entries can be reviewed once after evidence recovery',()=>{
 const state=initialIncidentReconstruction();
 const next=reviewIncidentEvent(state,'first-contact',true);
 assert.deepEqual(next,{reviewed:['first-contact']});
 assert.equal(reviewIncidentEvent(next,'first-contact',true),next);
});
test('restoration filters unknown IDs, removes duplicates and follows dossier order',()=>{
 const state=restoreIncidentReconstruction({reviewed:['survival','unknown','planning','survival']});
 assert.deepEqual(state.reviewed,['planning','survival']);
 assert.deepEqual(restoreIncidentReconstruction(null),{reviewed:[]});
});
test('review progress remains bounded and completion requires every dossier entry',()=>{
 let state=initialIncidentReconstruction();
 for(const event of missionTimeline.slice(0,-1))state=reviewIncidentEvent(state,event.id,true);
 assert.ok(incidentReconstructionProgress(state)>0&&incidentReconstructionProgress(state)<1);
 assert.equal(incidentReconstructionComplete(state),false);
 state=reviewIncidentEvent(state,missionTimeline.at(-1)?.id,true);
 assert.equal(incidentReconstructionProgress(state),1);
 assert.equal(incidentReconstructionComplete(state),true);
});
test('review order does not rewrite the source chronology order',()=>{
 let state=initialIncidentReconstruction();
 state=reviewIncidentEvent(state,'recorder-recovery',true);
 state=reviewIncidentEvent(state,'planning',true);
 assert.deepEqual(state.reviewed,['planning','recorder-recovery']);
});
