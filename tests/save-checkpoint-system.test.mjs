import test from 'node:test';
import assert from 'node:assert/strict';
import {createPlayerCheckpoint,restorePlayerCheckpoint} from '../src/game/SaveCheckpointSystem.ts';

test('checkpoint stores finite in-hull player coordinates and normalized facing',()=>{
 const checkpoint=createPlayerCheckpoint({x:4.5,z:-83.25},Math.PI*3);
 assert.ok(checkpoint);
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
