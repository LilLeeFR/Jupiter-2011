import test from 'node:test';
import assert from 'node:assert/strict';
import {updateLocalPointLightBudget} from '../src/game/LightingBudgetSystem.ts';
const light=(x,z,visible=true)=>({position:{x,z},visible});
test('enables only point lights inside the configured player radius',()=>{const a=[light(0,0,false),light(0,20,false),light(0,25,false)];assert.equal(updateLocalPointLightBudget(a,0,0,24),2);assert.deepEqual(a.map(x=>x.visible),[true,true,false]);});
test('includes lights exactly on the radius boundary',()=>{const a=[light(3,4,false)];assert.equal(updateLocalPointLightBudget(a,0,0,5),1);assert.equal(a[0].visible,true);});
test('disables distant lights after the player moves away',()=>{const a=[light(0,0,true),light(0,30,true)];assert.equal(updateLocalPointLightBudget(a,0,30,10),1);assert.deepEqual(a.map(x=>x.visible),[false,true]);});
test('uses the conservative default radius for invalid radius input',()=>{const a=[light(0,24,false),light(0,25,false)];assert.equal(updateLocalPointLightBudget(a,0,0,NaN),1);});
test('clamps negative radius to zero',()=>{const a=[light(0,0,false),light(.01,0,false)];assert.equal(updateLocalPointLightBudget(a,0,0,-5),1);});
test('invalid player coordinates disable every tracked light',()=>{const a=[light(0,0,true),light(1,1,true)];assert.equal(updateLocalPointLightBudget(a,NaN,0),0);assert.deepEqual(a.map(x=>x.visible),[false,false]);});
test('invalid light positions fail closed',()=>{const a=[light(NaN,0,true),light(0,Infinity,true),light(0,0,false)];assert.equal(updateLocalPointLightBudget(a,0,0),1);assert.deepEqual(a.map(x=>x.visible),[false,false,true]);});
test('returns the active count and leaves stable states unchanged',()=>{const a=[light(0,0,true),light(0,40,false)];assert.equal(updateLocalPointLightBudget(a,0,0),1);assert.equal(updateLocalPointLightBudget(a,0,0),1);assert.deepEqual(a.map(x=>x.visible),[true,false]);});
test('empty input returns zero',()=>{assert.equal(updateLocalPointLightBudget([],0,0),0);});
test('does not mutate light positions',()=>{const a=[light(2,3,false)];updateLocalPointLightBudget(a,0,0);assert.deepEqual(a[0].position,{x:2,z:3});});

test('hysteresis keeps an enabled light on just beyond the entry radius',()=>{const a=[light(0,26,true)];assert.equal(updateLocalPointLightBudget(a,0,0,24,3),1);assert.equal(a[0].visible,true);});
test('hysteresis turns a light off beyond the exit radius',()=>{const a=[light(0,28,true)];assert.equal(updateLocalPointLightBudget(a,0,0,24,3),0);assert.equal(a[0].visible,false);});
test('hysteresis does not activate an inactive light outside the entry radius',()=>{const a=[light(0,26,false)];assert.equal(updateLocalPointLightBudget(a,0,0,24,3),0);});
test('invalid hysteresis uses the safe default margin',()=>{const a=[light(0,26,true)];assert.equal(updateLocalPointLightBudget(a,0,0,24,NaN),1);});
