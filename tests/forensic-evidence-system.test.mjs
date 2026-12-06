import test from 'node:test';
import assert from 'node:assert/strict';
import {forensicEntries,forensicProgress,getForensicEntry,initialForensicState,isForensicId,recoverForensicEvidence,restoreForensicState} from '../src/game/ForensicEvidenceSystem.ts';

test('forensic catalog contains twelve distinct room discoveries',()=>{assert.equal(forensicEntries.length,12);assert.equal(new Set(forensicEntries.map(x=>x.id)).size,12);assert.equal(new Set(forensicEntries.map(x=>x.location)).size,12);});
test('initial state has no recovered evidence',()=>{assert.deepEqual(initialForensicState(),{recovered:[]});assert.equal(forensicProgress(initialForensicState()),0);});
test('valid forensic identifiers are recognized',()=>{for(const item of forensicEntries)assert.equal(isForensicId(item.id),true);assert.equal(isForensicId('unknown'),false);assert.equal(isForensicId(null),false);});
test('recovering a clue appends it once',()=>{const first=recoverForensicEvidence(initialForensicState(),'quarters-manifest');assert.deepEqual(first.recovered,['quarters-manifest']);assert.equal(recoverForensicEvidence(first,'quarters-manifest'),first);});
test('recovering a clue does not mutate the prior state',()=>{const before=initialForensicState();const after=recoverForensicEvidence(before,'signal-spectrum');assert.deepEqual(before.recovered,[]);assert.deepEqual(after.recovered,['signal-spectrum']);});
test('invalid clue identifiers cannot alter state',()=>{const state=initialForensicState();assert.equal(recoverForensicEvidence(state,'fake'),state);assert.equal(recoverForensicEvidence(state,undefined),state);});
test('restoration removes invalid and duplicate entries',()=>{const state=restoreForensicState({recovered:['quarters-manifest','bogus','quarters-manifest','signal-spectrum']});assert.deepEqual(state.recovered,['quarters-manifest','signal-spectrum']);});
test('malformed persistence restores a clean state',()=>{for(const value of [null,undefined,4,'bad',{}, {recovered:'quarters-manifest'}])assert.deepEqual(restoreForensicState(value),initialForensicState());});
test('progress reflects recovered fraction and is bounded',()=>{const state=recoverForensicEvidence(initialForensicState(),'quarters-manifest');assert.equal(forensicProgress(state),1/12);assert.ok(forensicProgress(state)>=0&&forensicProgress(state)<=1);});
test('each forensic record includes a restrained evidence note',()=>{for(const item of forensicEntries){assert.ok(item.name.length>5);assert.ok(item.note.length>80);assert.ok(item.location.length>3);}});
test('entry lookup is safe for valid and invalid identifiers',()=>{assert.equal(getForensicEntry('medical-inventory')?.location,'Medical Bay');assert.equal(getForensicEntry('missing'),null);});

test('aft service rooms add six distinct physical forensic discoveries',()=>{for(const id of ['armory-log','cargo-manifest','security-access','airlock-cycle','escape-pod-launch','aux-power-trace'])assert.equal(isForensicId(id),true);});
test('aft forensic records preserve uncertainty and do not create alternate endings',()=>{const pod=getForensicEntry('escape-pod-launch');const armory=getForensicEntry('armory-log');assert.ok(pod?.note.includes('does not support additional escape outcomes'));assert.ok(armory?.note.includes('cannot identify a weapon'));});
test('forensic progress includes both original compartments and aft service rooms',()=>{let state=initialForensicState();for(const id of ['quarters-manifest','armory-log','cargo-manifest'])state=recoverForensicEvidence(state,id);assert.equal(forensicProgress(state),3/12);});
