import test from 'node:test';
import assert from 'node:assert/strict';
import {initialIncidentArchiveStation,restoreIncidentArchiveStation,activateIncidentArchiveStation} from '../src/game/IncidentArchiveStationSystem.ts';
test('incident archive station begins sealed and rejects activation before the five primary records are complete',()=>{const state=initialIncidentArchiveStation();assert.equal(state.accessed,false);assert.deepEqual(activateIncidentArchiveStation(state,false),state);});
test('complete primary evidence activates the physical archive station exactly once',()=>{const state=initialIncidentArchiveStation();const active=activateIncidentArchiveStation(state,true);assert.deepEqual(active,{accessed:true});assert.deepEqual(activateIncidentArchiveStation(active,true),active);});
test('archive station restoration fails closed for malformed and truthy non-boolean data',()=>{assert.deepEqual(restoreIncidentArchiveStation(null),{accessed:false});assert.deepEqual(restoreIncidentArchiveStation({accessed:'true'}),{accessed:false});assert.deepEqual(restoreIncidentArchiveStation({accessed:true}),{accessed:true});});
