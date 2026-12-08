import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceCinematicElapsed,restoreCinematicResume} from '../src/game/CinematicPlaybackSystem.ts';

test('cinematic clock pauses without advancing while voice playback is pending',()=>{
 assert.equal(advanceCinematicElapsed(2.4,.05,true,9),2.4);
 assert.ok(Math.abs(advanceCinematicElapsed(2.4,.05,false,9)-2.45)<1e-9);
});
test('cinematic clock resumes from the exact held timestamp after dialogue completes',()=>{
 const held=advanceCinematicElapsed(3.7,.05,true,9);
 assert.equal(advanceCinematicElapsed(held,.05,false,9),3.75);
});
test('cinematic clock clamps frame delta and scene duration safely',()=>{
 assert.equal(advanceCinematicElapsed(8.98,10,false,9),9);
 assert.equal(advanceCinematicElapsed(2,Number.NaN,false,9),2);
 assert.equal(advanceCinematicElapsed(Number.NaN,.05,false,9),.05);
 assert.equal(advanceCinematicElapsed(2,.05,true,Number.NaN),2);
});
test('cinematic clock never moves backwards or below zero',()=>{
 assert.equal(advanceCinematicElapsed(2,-.05,false,9),2);
 assert.equal(advanceCinematicElapsed(-4,.05,true,9),0);
});

test('cinematic resume snapshots preserve a valid interrupted scene timestamp and camera origin',()=>{
 const saved={id:'relay-return',elapsed:4.25,origin:{x:2,y:1.7,z:-8},yaw:1.2};
 assert.deepEqual(restoreCinematicResume(saved),saved);
});
test('cinematic resume snapshots reject unknown scenes and malformed or out-of-range state',()=>{
 for(const saved of [null,{}, {id:'not-a-scene',elapsed:1,origin:{x:0,y:0,z:0},yaw:0},{id:'relay-return',elapsed:13,origin:{x:0,y:0,z:0},yaw:0},{id:'relay-return',elapsed:1,origin:{x:999,y:0,z:0},yaw:0},{id:'relay-return',elapsed:1,origin:{x:0,y:0,z:0},yaw:Number.NaN}])assert.equal(restoreCinematicResume(saved),null);
});
