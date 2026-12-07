import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlayerCheckpoint,restorePlayerCheckpoint} from '../src/game/SaveCheckpointSystem.ts';

test('checkpoint stores finite in-hull player coordinates and normalized facing',()=>{
 const checkpoint=createPlayerCheckpoint({x:4.5,z:-83.25},Math.PI*3);
 assert.ok(checkpoint);
 assert.equal(checkpoint.deck,'upper');
 assert.equal(checkpoint.x,4.5);
 assert.equal(checkpoint.z,-83.25);
 assert.ok(Math.abs(checkpoint.yaw-Math.PI)<1e-9);
});
test('checkpoint rejects malformed coordinates, non-finite values and out-of-hull positions',()=>{
 for(const [position,yaw] of [[null,0],[{},0],[{x:NaN,z:0},0],[{x:0,z:Infinity},0],[{x:15,z:0},0],[{x:0,z:-181},0],[{x:0,z:0},NaN],[{x:0,z:0},Infinity],[{x:0,z:0},1e7]])assert.equal(createPlayerCheckpoint(position,yaw),null);
});
test('legacy saves without checkpoint safely fall back to the normal spawn',()=>{
 assert.equal(restorePlayerCheckpoint(undefined),null);
 assert.equal(restorePlayerCheckpoint(null),null);
});
test('checkpoint restore rejects tampered coordinate and yaw fields',()=>{
 assert.equal(restorePlayerCheckpoint({x:99,z:0,yaw:0}),null);
 assert.equal(restorePlayerCheckpoint({x:0,z:0,yaw:'north'}),null);
});

test('checkpoint records the selected lower deck and restores it safely',()=>{const checkpoint=createPlayerCheckpoint({x:2,z:-143},Math.PI/4,'lower');assert.deepEqual(checkpoint,{x:2,z:-143,yaw:Math.PI/4,deck:'lower'});assert.deepEqual(restorePlayerCheckpoint(checkpoint),checkpoint);});
test('legacy checkpoint without a deck migrates to the upper deck',()=>{assert.deepEqual(restorePlayerCheckpoint({x:0,z:8,yaw:0}),{x:0,z:8,yaw:0,deck:'upper'});});
test('checkpoint rejects an unknown deck identifier',()=>{assert.equal(createPlayerCheckpoint({x:0,z:-140},0,'engineering'),null);assert.equal(restorePlayerCheckpoint({x:0,z:-140,yaw:0,deck:'engineering'}),null);});
