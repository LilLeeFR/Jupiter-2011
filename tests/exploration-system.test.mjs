import test from 'node:test';
import assert from 'node:assert/strict';
import {explorationEntries,initialExploration,isExplorationId,restoreExploration,discoverExploration,explorationProgress,explorationComplete,getExplorationEntry,explorationIdForRoom} from '../src/game/ExplorationSystem.ts';
test('catalog covers fifteen distinct playable spacecraft zones',()=>{assert.equal(explorationEntries.length,15);assert.equal(new Set(explorationEntries.map(x=>x.id)).size,15);});
test('every survey entry has authored environmental observation',()=>{for(const item of explorationEntries){assert.ok(item.name.length>2);assert.ok(item.source.startsWith('ENVIRONMENTAL SURVEY'));assert.ok(item.note.length>80);}});
test('initial exploration starts empty',()=>{assert.deepEqual(initialExploration(),{discovered:[]});assert.equal(explorationProgress(initialExploration()),0);});
test('valid exploration identifiers are catalog-backed',()=>{assert.equal(isExplorationId('engineering'),true);assert.equal(isExplorationId('engine-room'),false);assert.equal(isExplorationId(null),false);});
test('discovery adds a valid room exactly once',()=>{const one=discoverExploration(initialExploration(),'engineering');assert.deepEqual(one.discovered,['engineering']);assert.equal(discoverExploration(one,'engineering'),one);});
test('invalid discovery identifiers cannot alter progress',()=>{const state=discoverExploration(initialExploration(),'not-a-room');assert.deepEqual(state,initialExploration());});
test('progress is normalized across the full catalog',()=>{let state=initialExploration();for(const id of ['transit-spine','crew-quarters','navigation'])state=discoverExploration(state,id);assert.equal(explorationProgress(state),3/15);});
test('completion requires every catalog zone',()=>{let state=initialExploration();for(const item of explorationEntries.slice(0,-1))state=discoverExploration(state,item.id);assert.equal(explorationComplete(state),false);state=discoverExploration(state,explorationEntries.at(-1).id);assert.equal(explorationComplete(state),true);});
test('restoration filters malformed and unknown IDs and deduplicates',()=>{assert.deepEqual(restoreExploration({discovered:['engineering','engineering','bogus',3,null]}),{discovered:['engineering']});});
test('restoration rejects malformed containers',()=>{assert.deepEqual(restoreExploration(null),initialExploration());assert.deepEqual(restoreExploration({discovered:'engineering'}),initialExploration());});
test('restored progress is bounded by catalog size',()=>{assert.equal(explorationProgress({discovered:explorationEntries.map(x=>x.id).concat(['bogus'])}),1);});
test('entry lookup returns only catalog records',()=>{assert.equal(getExplorationEntry('signal-lab')?.name,'Signal Lab');assert.equal(getExplorationEntry('bogus'),null);});
test('discovery preserves prior records without mutation',()=>{const before=discoverExploration(initialExploration(),'crew-quarters');const next=discoverExploration(before,'medical-bay');assert.deepEqual(before.discovered,['crew-quarters']);assert.deepEqual(next.discovered,['crew-quarters','medical-bay']);});
test('room note language preserves uncertainty rather than declaring a cause',()=>{const joined=explorationEntries.map(x=>x.note).join(' ').toLowerCase();assert.ok(joined.includes('does not establish'));assert.ok(joined.includes('uncertain'));});
test('progress remains zero for an all-invalid restored save',()=>{assert.equal(explorationProgress(restoreExploration({discovered:['x','y']})),0);});

test('aft service wing rooms are included in the exploration catalog',()=>{for(const id of ['armory','cargo-bay','security','airlock','escape-pod-bay','auxiliary-power'])assert.equal(isExplorationId(id),true);});

test('all six aft-deck compartments map to their own environmental survey zones',()=>{
 const pairs=[['ARMORY','armory'],['CARGO BAY','cargo-bay'],['SECURITY','security'],['AIRLOCK','airlock'],['ESCAPE POD BAY','escape-pod-bay'],['AUXILIARY POWER','auxiliary-power']];
 for(const [room,id] of pairs){assert.equal(explorationIdForRoom(room,-140),id);assert.equal(isExplorationId(explorationIdForRoom(room,-140)),true);}
});
test('survey mapping preserves gallery, command-deck, corridor and maintenance-vent fallbacks',()=>{
 assert.equal(explorationIdForRoom('FORWARD OBSERVATION GALLERY',-90),'observation-gallery');
 assert.equal(explorationIdForRoom(undefined,-90),'command-deck');
 assert.equal(explorationIdForRoom(undefined,-20),'transit-spine');
 assert.equal(explorationIdForRoom('ENGINEERING',-140,true),'transit-spine');
});
