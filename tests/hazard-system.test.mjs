import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceHazards,initialHazards} from '../src/game/HazardSystem.ts';
import {initialSurvival} from '../src/game/SurvivalSystem.ts';
test('coolant leak damages the player only inside the unrepaired engineering zone',()=>{
 const hit=advanceHazards(initialHazards(),initialSurvival(),12.1,-37.5,.05,false);
 assert.equal(hit.active,true);assert.equal(hit.damaged,true);assert.equal(hit.survival.health,88);
 const safe=advanceHazards(initialHazards(),initialSurvival(),12.1,-37.5,.05,true);
 assert.equal(safe.active,false);assert.equal(safe.survival.health,100);
});
test('coolant exposure damage is rate limited and cooldown expires',()=>{
 const first=advanceHazards(initialHazards(),initialSurvival(),12.1,-37.5,.05,false);
 const blocked=advanceHazards(first.state,first.survival,12.1,-37.5,.05,false);
 assert.equal(blocked.damaged,false);assert.equal(blocked.survival.health,88);
 const ready=advanceHazards(blocked.state,blocked.survival,12.1,-37.5,.1,false);
 assert.equal(ready.damaged,false);
 let state=ready.state,survival=ready.survival;
 for(let i=0;i<13;i++){const tick=advanceHazards(state,survival,12.1,-37.5,.1,false);state=tick.state;survival=tick.survival;}
 const next=advanceHazards(state,survival,12.1,-37.5,.1,false);
 assert.equal(next.damaged,true);assert.equal(next.survival.health,76);
});
test('fatal exposure reports operator loss and never drives health below zero',()=>{
 const low={...initialSurvival(),health:5};
 const hit=advanceHazards(initialHazards(),low,12.1,-37.5,.05,false);
 assert.equal(hit.fatal,true);assert.equal(hit.survival.health,0);
 const alreadyLost=advanceHazards(hit.state,hit.survival,0,0,.05,false);
 assert.equal(alreadyLost.fatal,true);assert.equal(alreadyLost.damaged,false);
});
test('outside the leak radius the cooldown decreases without damage',()=>{
 const first=advanceHazards(initialHazards(),initialSurvival(),12.1,-37.5,.05,false);
 const away=advanceHazards(first.state,first.survival,0,0,.1,false);
 assert.equal(away.active,false);assert.equal(away.damaged,false);assert.equal(away.state.damageCooldown,1.4);
});

test('invalid hazard coordinates and frame deltas cannot create exposure',()=>{
 const base=initialSurvival();
 for(const [x,z] of [[NaN,-37.5],[12.1,Infinity],[Infinity,NaN]]){
  const tick=advanceHazards(initialHazards(),base,x,z,.05,false);
  assert.equal(tick.active,false);assert.equal(tick.damaged,false);assert.equal(tick.survival.health,100);
 }
 const invalidDt=advanceHazards(initialHazards(),base,12.1,-37.5,NaN,false);
 assert.equal(invalidDt.active,true);assert.equal(invalidDt.damaged,true);
 assert.equal(invalidDt.survival.health,88);
});

test('corrupt hazard cooldown is normalized before damage scheduling',()=>{
 const result=advanceHazards({damageCooldown:NaN},initialSurvival(),12.1,-37.5,.05,false);
 assert.equal(result.damaged,true);
 assert.equal(result.state.damageCooldown,1.5);
 assert.equal(result.survival.health,88);
 const waiting=advanceHazards({damageCooldown:Infinity},initialSurvival(),12.1,-37.5,.05,false);
 assert.equal(waiting.damaged,true);
});
