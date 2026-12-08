import test from 'node:test';
import assert from 'node:assert/strict';
import {initialGalleryPower,isValidGalleryPowerRecord,restoreGalleryPower,applyGalleryPowerAction,galleryPowerProgress,galleryPowerSequence} from '../src/game/GalleryPowerSystem.ts';
test('gallery power begins unpowered',()=>assert.deepEqual(initialGalleryPower(),{step:0,complete:false}));
test('requires isolation before routing power',()=>assert.deepEqual(applyGalleryPowerAction(initialGalleryPower(),'route'),initialGalleryPower()));
test('correct sequence advances one circuit stage at a time',()=>{let s=initialGalleryPower();s=applyGalleryPowerAction(s,'isolate');assert.equal(s.step,1);s=applyGalleryPowerAction(s,'route');assert.equal(s.step,2);s=applyGalleryPowerAction(s,'stabilize');assert.deepEqual(s,{step:3,complete:true});});
test('incorrect action after progress resets the procedure safely',()=>{let s=applyGalleryPowerAction(initialGalleryPower(),'isolate');s=applyGalleryPowerAction(s,'stabilize');assert.deepEqual(s,initialGalleryPower());});
test('completed power sequence cannot be altered',()=>{let s=initialGalleryPower();for(const a of galleryPowerSequence)s=applyGalleryPowerAction(s,a);assert.equal(applyGalleryPowerAction(s,'isolate'),s);});
test('restoration rejects impossible step values instead of clamping them into completion',()=>{assert.equal(isValidGalleryPowerRecord({step:999,complete:true}),false);assert.deepEqual(restoreGalleryPower({step:999,complete:true}),initialGalleryPower());});
test('restoration rejects incomplete or malformed completion claims',()=>{assert.deepEqual(restoreGalleryPower({step:2,complete:true}),initialGalleryPower());assert.deepEqual(restoreGalleryPower({step:-4,complete:true}),initialGalleryPower());});
test('progress remains bounded',()=>{assert.equal(galleryPowerProgress(initialGalleryPower()),0);assert.equal(galleryPowerProgress(restoreGalleryPower({step:2,complete:false})),2/3);assert.equal(galleryPowerProgress(restoreGalleryPower({step:3,complete:true})),1);});

test('restoration rejects a final step without a valid completion flag',()=>assert.deepEqual(restoreGalleryPower({step:3,complete:false}),initialGalleryPower()));

test('gallery power records require a non-array object with exact typed fields',()=>{
 for(const value of [null,[],{}, {step:'3',complete:true},{step:3},{step:0,complete:1}]) {
  assert.equal(isValidGalleryPowerRecord(value),false);
  assert.deepEqual(restoreGalleryPower(value),initialGalleryPower());
 }
});
test('gallery power rejects contradictory completion and step combinations',()=>{
 for(const value of [{step:0,complete:true},{step:1,complete:true},{step:2,complete:true},{step:3,complete:false},{step:-1,complete:false},{step:4,complete:true},{step:1.5,complete:false}]) {
  assert.equal(isValidGalleryPowerRecord(value),false);
  assert.deepEqual(restoreGalleryPower(value),initialGalleryPower());
 }
});
test('every legitimate gallery power checkpoint survives JSON round trip',()=>{
 let state=initialGalleryPower();
 assert.deepEqual(restoreGalleryPower(JSON.parse(JSON.stringify(state))),state);
 for(const action of galleryPowerSequence) {
  state=applyGalleryPowerAction(state,action);
  assert.deepEqual(restoreGalleryPower(JSON.parse(JSON.stringify(state))),state);
 }
});
