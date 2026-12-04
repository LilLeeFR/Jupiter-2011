import test from 'node:test';
import assert from 'node:assert/strict';
import {doorIsOpen,resolveDoorToggle} from '../src/game/DoorInteraction.ts';

test('a zero-rotation pressure door is considered closed',()=>{
 assert.equal(doorIsOpen(0),false);
});
test('a positive rotation beyond the threshold is considered open',()=>{
 assert.equal(doorIsOpen(Math.PI/2),true);
});
test('a negative rotation beyond the threshold is considered open',()=>{
 assert.equal(doorIsOpen(-Math.PI/2),true);
});
test('non-finite door rotations never count as open',()=>{
 for(const value of [NaN,Infinity,-Infinity])assert.equal(doorIsOpen(value),false);
});
test('a closed door plans to open using its authored signed angle',()=>{
 const plan=resolveDoorToggle(0,-Math.PI/2,false);
 assert.deepEqual(plan,{ok:true,opening:true,rotationY:-Math.PI/2,colliderActive:false});
});
test('an open door plans to close at zero rotation',()=>{
 const plan=resolveDoorToggle(Math.PI/2,Math.PI/2,false);
 assert.deepEqual(plan,{ok:true,opening:false,rotationY:0,colliderActive:true});
});
test('closing is blocked when the player or hostile occupies the threshold',()=>{
 for(const occupied of [true])assert.deepEqual(resolveDoorToggle(Math.PI/2,Math.PI/2,occupied),{ok:false,opening:false,rotationY:Math.PI/2,colliderActive:false,reason:'occupied'});
});
test('opening remains allowed even if the threshold is occupied',()=>{
 assert.equal(resolveDoorToggle(0,Math.PI/2,true).ok,true);
});
test('invalid rotation state is rejected without producing a new transform',()=>{
 for(const value of [NaN,Infinity,-Infinity]){
  const plan=resolveDoorToggle(value,Math.PI/2,false);
  assert.equal(plan.ok,false);
  assert.equal(plan.reason,'invalid-state');
 }
});
test('invalid or insufficient open angles are rejected',()=>{
 for(const value of [NaN,Infinity,-Infinity,0,.79,-.79]){
  const plan=resolveDoorToggle(0,value,false);
  assert.equal(plan.ok,false);
  assert.equal(plan.reason,'invalid-angle');
 }
});
test('blocked and invalid plans preserve the original rotation and keep collider closed/open state coherent',()=>{
 const blocked=resolveDoorToggle(-Math.PI/2,-Math.PI/2,true);
 assert.equal(blocked.rotationY,-Math.PI/2);
 assert.equal(blocked.colliderActive,false);
 const invalid=resolveDoorToggle(0,0,false);
 assert.equal(invalid.rotationY,0);
 assert.equal(invalid.colliderActive,true);
});
