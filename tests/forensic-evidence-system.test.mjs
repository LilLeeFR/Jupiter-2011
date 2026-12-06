import test from 'node:test';
import assert from 'node:assert/strict';
import {forensicEntries,forensicProgress,getForensicEntry,initialForensicState,isForensicId,recoverForensicEvidence,restoreForensicState} from '../src/game/ForensicEvidenceSystem.ts';

test('forensic catalog contains six distinct room discoveries',()=>{assert.equal(forensicEntries.length,6);assert.equal(new Set(forensicEntries.map(x=>x.id)).size,6);assert.equal(new Set(forensicEntries.map(x=>x.location)).size,6);});
test('initial state has no recovered evidence',()=>{assert.deepEqual(initialForensicState(),{recovered:[]});assert.equal(forensicProgress(initialForensicState()),0);});
test('valid forensic identifiers are recognized',()=>{for(const item of forensicEntries)assert.equal(isForensicId(item.id),true);assert.equal(isForensicId('unknown'),false);assert.equal(isForensicId(null),false);});
test('recovering a clue appends it once',()=>{const first=recoverForensicEvidence(initialForensicState(),'quarters-manifest');assert.deepEqual(first.recovered,['quarters-manifest']);assert.equal(recoverForensicEvidence(first,'quarters-manifest'),first);});
test('recovering a clue does not mutate the prior state',()=>{const before=initialForensicState();const after=recoverForensicEvidence(before,'signal-spectrum');assert.deepEqual(before.recovered,[]);assert.deepEqual(after.recovered,['signal-spectrum']);});
test('invalid clue identifiers cannot alter state',()=>{const state=initialForensicState();assert.equal(recoverForensicEvidence(state,'fake'),state);assert.equal(recoverForensicEvidence(state,undefined),state);});
test('restoration removes invalid and duplicate entries',()=>{const state=restoreForensicState({recovered:['quarters-manifest','bogus','quarters-manifest','signal-spectrum']});assert.deepEqual(state.recovered,['quarters-manifest','signal-spectrum']);});
test('malformed persistence restores a clean state',()=>{for(const value of [null,undefined,4,'bad',{}, {recovered:'quarters-manifest'}])assert.deepEqual(restoreForensicState(value),initialForensicState());});
test('progress reflects recovered fraction and is bounded',()=>{const state=recoverForensicEvidence(initialForensicState(),'quarters-manifest');assert.equal(forensicProgress(state),1/6);assert.ok(forensicProgress(state)>=0&&forensicProgress(state)<=1);});
test('each forensic record includes a restrained evidence note',()=>{for(const item of forensicEntries){assert.ok(item.name.length>5);assert.ok(item.note.length>80);assert.ok(item.location.length>3);}});
test('entry lookup is safe for valid and invalid identifiers',()=>{assert.equal(getForensicEntry('medical-inventory')?.location,'Medical Bay');assert.equal(getForensicEntry('missing'),null);});
