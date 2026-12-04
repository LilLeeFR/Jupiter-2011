import test from 'node:test';
import assert from 'node:assert/strict';
import {initialSurvival,restoreSurvival,advanceSurvival,applyDamage,addMedkit,useMedkit} from '../src/game/SurvivalSystem.ts';
test('survival defaults and saved values are bounded',()=>{
 assert.deepEqual(initialSurvival(),{health:100,stamina:100,battery:100,medkits:0});
 assert.deepEqual(restoreSurvival({health:140,stamina:-2,battery:55,medkits:9}),{health:100,stamina:0,battery:55,medkits:2});
});
test('sprinting drains stamina and recovery restores it',()=>{
 const tired=advanceSurvival(initialSurvival(),.1,true,false);
 assert.equal(tired.stamina,97.8);
 assert.equal(advanceSurvival(tired,.1,false,false).stamina,99.3);
});
test('flashlight battery drains only while the light is on',()=>{
 assert.equal(advanceSurvival(initialSurvival(),.1,false,true).battery,99.865);
 assert.equal(advanceSurvival(initialSurvival(),.1,false,false).battery,100);
});
test('damage is clamped and medical kits restore health once',()=>{
 const injured=applyDamage(initialSurvival(),70),withKit=addMedkit(injured),used=useMedkit(withKit);
 assert.equal(used.ok,true);assert.equal(used.state.health,75);assert.equal(used.state.medkits,0);
 assert.equal(useMedkit(used.state).ok,false);
});
test('medical kit capacity and full-health use are guarded',()=>{
 let state=initialSurvival();state=addMedkit(state);state=addMedkit(state);state=addMedkit(state);
 assert.equal(state.medkits,2);assert.equal(useMedkit(state).ok,false);
});
\ntest('survival simulation ignores invalid or negative frame deltas',()=>{\n const base=initialSurvival();\n assert.deepEqual(advanceSurvival(base,Number.NaN,true,true),base);\n assert.deepEqual(advanceSurvival(base,Number.POSITIVE_INFINITY,true,true),base);\n assert.deepEqual(advanceSurvival(base,-1,true,true),base);\n});\n