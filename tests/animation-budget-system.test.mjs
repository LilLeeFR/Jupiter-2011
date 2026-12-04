import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceAnimationBudget} from '../src/game/AnimationBudgetSystem.ts';

test('near rigs update every frame',()=>{const a=advanceAnimationBudget(undefined,5,1/60);assert.equal(a.tier,'near');assert.equal(a.update,true);});
test('mid tier waits for its 30 Hz interval',()=>{let a=advanceAnimationBudget(undefined,20,1/120);assert.equal(a.update,false);for(let i=0;i<3;i++)a=advanceAnimationBudget(a.state,20,1/120);assert.equal(a.update,true);assert.ok(a.elapsed>=1/30);});
test('far tier uses a slower 15 Hz interval',()=>{let a=advanceAnimationBudget(undefined,35,1/120);for(let i=0;i<7;i++)a=advanceAnimationBudget(a.state,35,1/120);assert.equal(a.update,true);assert.ok(a.elapsed>=1/15);});
test('distant rigs are culled without requesting visual updates',()=>{const a=advanceAnimationBudget(undefined,60,1/60);assert.equal(a.tier,'culled');assert.equal(a.update,false);});
test('invalid distances fail closed',()=>{for(const d of [NaN,Infinity,-1]){const a=advanceAnimationBudget(undefined,d,1/60);assert.equal(a.tier,'culled');assert.equal(a.update,false);}});
test('invalid and negative delta never creates negative elapsed time',()=>{for(const dt of [NaN,Infinity,-1,0]){const a=advanceAnimationBudget(undefined,20,dt);assert.ok(a.state.elapsed>=0);}});
test('near-to-mid and mid-to-far boundaries have hysteresis',()=>{let a=advanceAnimationBudget(undefined,14,1/60);assert.equal(a.tier,'near');a=advanceAnimationBudget(a.state,15.5,1/60);assert.equal(a.tier,'near');a=advanceAnimationBudget(a.state,17,1/60);assert.equal(a.tier,'mid');});
test('far tier remains active through its exit margin',()=>{let a=advanceAnimationBudget(undefined,40,1/60);assert.equal(a.tier,'far');a=advanceAnimationBudget(a.state,45,1/60);assert.equal(a.tier,'far');a=advanceAnimationBudget(a.state,47,1/60);assert.equal(a.tier,'culled');});
test('culled rigs reactivate immediately when they return',()=>{const hidden=advanceAnimationBudget(undefined,60,1/60);const shown=advanceAnimationBudget(hidden.state,40,1/60);assert.equal(shown.update,true);assert.equal(shown.tier,'far');});
test('scheduler returns accumulated elapsed time on a due update',()=>{let a=advanceAnimationBudget(undefined,20,.01);a=advanceAnimationBudget(a.state,20,.02);assert.equal(a.update,true);assert.ok(a.elapsed>=.03);});
test('input state is not mutated',()=>{const state={tier:'mid' as const,elapsed:.01};const before={...state};advanceAnimationBudget(state,24,.02);assert.deepEqual(state,before);});
test('large frame deltas are bounded',()=>{const a=advanceAnimationBudget(undefined,20,5);assert.ok(a.elapsed<=.25);});
