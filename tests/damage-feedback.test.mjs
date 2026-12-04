import test from 'node:test';
import assert from 'node:assert/strict';
import {initialDamageFeedback,pulseDamageFeedback,advanceDamageFeedback} from '../src/game/DamageFeedback.ts';
test('damage feedback starts invisible and decays smoothly',()=>{
 const initial=initialDamageFeedback();
 assert.equal(initial.intensity,0);
 const pulsed=pulseDamageFeedback(initial,.8);
 assert.equal(pulsed.intensity,.8);
 const faded=advanceDamageFeedback(pulsed,.1);
 assert.ok(faded.intensity<pulsed.intensity&&faded.intensity>0);
});
test('stronger repeated hits never reduce the active flash',()=>{
 const first=pulseDamageFeedback(initialDamageFeedback(),.35);
 const second=pulseDamageFeedback(first,.9);
 assert.equal(second.intensity,.9);
 assert.equal(pulseDamageFeedback(second,.2).intensity,.9);
});
test('damage feedback clamps invalid severity and elapsed time',()=>{
 assert.equal(pulseDamageFeedback(initialDamageFeedback(),9).intensity,1);
 assert.equal(pulseDamageFeedback(initialDamageFeedback(),Number.NaN).intensity,0);
 assert.equal(advanceDamageFeedback({intensity:1},Number.NaN).intensity,1);
 assert.equal(advanceDamageFeedback({intensity:1},-1).intensity,1);
 assert.ok(Math.abs(advanceDamageFeedback({intensity:1},2).intensity-Math.exp(-.6))<1e-12);
});

test('damage vignette decay is consistent across different frame rates',()=>{
 let slow={intensity:1};
 for(let i=0;i<10;i++)slow=advanceDamageFeedback(slow,.01);
 const fast=advanceDamageFeedback({intensity:1},.1);
 assert.ok(Math.abs(slow.intensity-fast.intensity)<1e-12);
});

test('reduced-flashing preference lowers damage vignette intensity',async()=>{
 const {damageFeedbackOpacity}=await import('../src/game/DamageFeedback.ts');
 const state={intensity:.8};
 assert.equal(damageFeedbackOpacity(state,false),.576);
 assert.equal(damageFeedbackOpacity(state,true),.144);
 assert.equal(damageFeedbackOpacity({intensity:NaN},true),0);
});
