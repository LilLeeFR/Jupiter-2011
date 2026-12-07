import test from 'node:test';
import assert from 'node:assert/strict';
import {initialIncidentBeatState,restoreIncidentBeatState,nextIncidentBeat,canBeginIncidentBeat,completeIncidentBeat,incidentBeatForCutscene} from '../src/game/IncidentBeatMissionSystem.ts';
test('incident reconstruction stations unlock in source-dossier order',()=>{let state=initialIncidentBeatState();assert.equal(nextIncidentBeat(state),'first-contact');assert.equal(canBeginIncidentBeat(state,'ambush'),false);state=completeIncidentBeat(state,'first-contact');assert.equal(nextIncidentBeat(state),'ambush');state=completeIncidentBeat(state,'ambush');assert.equal(nextIncidentBeat(state),'survival');state=completeIncidentBeat(state,'survival');assert.equal(nextIncidentBeat(state),null);});
test('out-of-order and unknown station activations cannot advance reconstruction',()=>{const state=initialIncidentBeatState();assert.equal(completeIncidentBeat(state,'survival').reviewed.length,0);assert.equal(completeIncidentBeat(state,'unknown').reviewed.length,0);assert.equal(completeIncidentBeat(state,'ambush').reviewed.length,0);});
test('restoration rejects malformed state and truncates non-contiguous completion',()=>{assert.deepEqual(restoreIncidentBeatState(null),{reviewed:[]});assert.deepEqual(restoreIncidentBeatState({reviewed:['first-contact','survival']}),{reviewed:['first-contact']});assert.deepEqual(restoreIncidentBeatState({reviewed:['first-contact','ambush','survival','bad','ambush']}),{reviewed:['first-contact','ambush','survival']});assert.deepEqual(restoreIncidentBeatState({reviewed:'first-contact'}),{reviewed:[]});});
test('the three dossier reconstruction cutscenes map to their physical mission beats',()=>{assert.equal(incidentBeatForCutscene('first-contact-reconstruction'),'first-contact');assert.equal(incidentBeatForCutscene('ambush-reconstruction'),'ambush');assert.equal(incidentBeatForCutscene('survival-reconstruction'),'survival');assert.equal(incidentBeatForCutscene('relay-return'),null);});

import {canActivateIncidentBeat} from '../src/game/IncidentBeatMissionSystem.ts';
test('the First Contact physical station remains sealed until all three analysis passes are preserved',()=>{
 const state=initialIncidentBeatState();
 assert.equal(canActivateIncidentBeat(state,'first-contact',false,false),false);
 assert.equal(canActivateIncidentBeat(state,'first-contact',true,false),false);
 assert.equal(canActivateIncidentBeat(state,'first-contact',true,true),true);
});
test('Ambush and Survival stations require their immediately preceding beat and an accessed archive',()=>{
 const first=completeIncidentBeat(initialIncidentBeatState(),'first-contact');
 assert.equal(canActivateIncidentBeat(first,'ambush',false,true),false);
 assert.equal(canActivateIncidentBeat(first,'ambush',true,true),true);
 assert.equal(canActivateIncidentBeat(first,'survival',true,true),false);
 const second=completeIncidentBeat(first,'ambush');
 assert.equal(canActivateIncidentBeat(second,'survival',true,true),true);
});
test('invalid IDs and malformed archive/review proof fail closed at physical stations',()=>{
 const state=initialIncidentBeatState();
 for(const id of ['unknown',null,{},'ambush','survival'])assert.equal(canActivateIncidentBeat(state,id,true,true),false);
 assert.equal(canActivateIncidentBeat(state,'first-contact',1,true),false);
 assert.equal(canActivateIncidentBeat(state,'first-contact',true,1),false);
});
