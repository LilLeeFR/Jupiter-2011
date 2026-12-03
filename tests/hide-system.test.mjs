import test from 'node:test';
import assert from 'node:assert/strict';
import {enterHide,exitHide,initialHideState} from '../src/game/HideSystem.ts';

test('player can enter a hiding spot and retain the return position',()=>{
 const result=enterHide(initialHideState(),3,-12,{x:13.4,z:-12});
 assert.deepEqual(result?.position,{x:13.4,z:-12});
 assert.equal(result?.state.hidden,true);
 assert.equal(result?.state.returnX,3);
});
test('player can exit a hiding spot to the saved position',()=>{
 const entered=enterHide(initialHideState(),3,-12,{x:13.4,z:-12});
 const exited=exitHide(entered.state);
 assert.deepEqual(exited?.position,{x:3,z:-12});
 assert.equal(exited?.state.hidden,false);
});
test('invalid and nested hide transitions are rejected',()=>{
 assert.equal(enterHide(initialHideState(),NaN,0,{x:1,z:2}),null);
 const entered=enterHide(initialHideState(),0,0,{x:1,z:2});
 assert.equal(enterHide(entered.state,1,1,{x:2,z:3}),null);
 assert.equal(exitHide(initialHideState()),null);
});

test('hiding state records the actual locker location separately from the return position',()=>{
 const entered=enterHide(initialHideState(),3,-12,{x:13.4,z:-12});
 assert.equal(entered.state.spotX,13.4);
 assert.equal(entered.state.spotZ,-12);
 const exited=exitHide(entered.state);
 assert.equal(exited.state.spotX,0);
 assert.equal(exited.state.spotZ,0);
});
