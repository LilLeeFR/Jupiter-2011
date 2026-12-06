import test from 'node:test';
import assert from 'node:assert/strict';
import {initialSurvival,restoreSurvival,advanceSurvival,canSprint,applyDamage,addMedkit,useMedkit,survivalHealthBand} from '../src/game/SurvivalSystem.ts';
test('survival defaults and saved values are bounded',()=>{
 assert.deepEqual(initialSurvival(),{health:100,stamina:100,battery:100,medkits:0,staminaRecoveryDelay:0});
 assert.deepEqual(restoreSurvival({health:140,stamina:-2,battery:55,medkits:9}),{health:100,stamina:0,battery:55,medkits:2,staminaRecoveryDelay:0});
});
test('sprinting drains stamina and recovery restores it',()=>{
 const tired=advanceSurvival(initialSurvival(),.1,true,false);
 assert.equal(tired.stamina,97.8);
 assert.equal(advanceSurvival(tired,.1,false,false).stamina,97.8);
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

test('survival simulation ignores invalid or negative frame deltas',()=>{
 const base=initialSurvival();
 assert.deepEqual(advanceSurvival(base,Number.NaN,true,true),base);
 assert.deepEqual(advanceSurvival(base,Number.POSITIVE_INFINITY,true,true),base);
 assert.deepEqual(advanceSurvival(base,-1,true,true),base);
});

test('damage and medical inventory normalize malformed state safely',()=>{
 const malformed={health:NaN,stamina:Infinity,battery:-5,medkits:99};
 assert.deepEqual(applyDamage(malformed,10),{health:90,stamina:100,battery:0,medkits:2,staminaRecoveryDelay:0});
 assert.deepEqual(addMedkit(malformed),{health:100,stamina:100,battery:0,medkits:2,staminaRecoveryDelay:0});
 const used=useMedkit({...malformed,health:40});
 assert.equal(used.ok,true);
 assert.deepEqual(used.state,{health:85,stamina:100,battery:0,medkits:1,staminaRecoveryDelay:0});
});

test('medical kits cannot revive an operator after fatal damage',()=>{
 const dead={...initialSurvival(),health:0,medkits:2};
 const result=useMedkit(dead);
 assert.equal(result.ok,false);
 assert.equal(result.state.health,0);
 assert.equal(result.state.medkits,2);
 assert.match(result.reason,/OPERATOR IS LOST/);
});

test('health band transitions at clear warning thresholds',()=>{
 assert.equal(survivalHealthBand(100),'stable');
 assert.equal(survivalHealthBand(50),'injured');
 assert.equal(survivalHealthBand(25),'critical');
 assert.equal(survivalHealthBand(-1),'critical');
 assert.equal(survivalHealthBand(Number.NaN),'critical');
});

import {recoverBatteryCell} from '../src/game/BatterySupplySystem.ts';
test('emergency battery cell restores charge once and clamps at maximum',()=>{
 const low={...initialSurvival(),battery:18};
 const recovered=recoverBatteryCell(low,false);
 assert.equal(recovered.ok,true);assert.equal(recovered.state.battery,68);
 assert.equal(recoverBatteryCell(recovered.state,true).ok,false);
 assert.equal(recoverBatteryCell({...low,battery:90},false).state.battery,100);
});
test('battery cell recovery rejects malformed charge without mutating input',()=>{
 const input={...initialSurvival(),battery:NaN};
 const result=recoverBatteryCell(input,false);
 assert.equal(result.ok,true);assert.equal(result.state.battery,100);
 assert.ok(Number.isNaN(input.battery));
});
test('battery cell capacity and duplicate recovery are explicit',()=>{
 const full=recoverBatteryCell(initialSurvival(),false);
 assert.equal(full.state.battery,100);assert.equal(full.ok,true);
 const duplicate=recoverBatteryCell(full.state,true);
 assert.equal(duplicate.ok,false);assert.match(duplicate.reason,/ALREADY/);
});
test('battery recovery preserves stamina recovery state',()=>{
 const recovering={...initialSurvival(),stamina:60,staminaRecoveryDelay:.7};
 const result=recoverBatteryCell({...recovering,battery:10},false);
 assert.equal(result.state.stamina,60);
 assert.equal(result.state.staminaRecoveryDelay,.7);
 assert.equal(result.state.battery,60);
});


test('sprinting imposes a recovery delay before stamina can return',()=>{
 const tired=advanceSurvival(initialSurvival(),.1,true,false);
 assert.equal(tired.stamina,97.8);
 assert.equal(tired.staminaRecoveryDelay,.9);
 assert.equal(canSprint(tired,true),true);
 const waiting=advanceSurvival(tired,.1,false,false);
 assert.equal(waiting.stamina,97.8);
 assert.equal(waiting.staminaRecoveryDelay,.8);
 assert.equal(canSprint(waiting,true),true);
});
test('walking recovers stamina more slowly than standing still after exertion',()=>{
 const ready={...initialSurvival(),stamina:50};
 const walking=advanceSurvival(ready,.1,false,false,true);
 const resting=advanceSurvival(ready,.1,false,false,false);
 assert.equal(walking.stamina,50.75);
 assert.equal(resting.stamina,51.8);
});
test('recovery delay slows stamina regeneration without interrupting a held sprint',()=>{
 const recovering={...initialSurvival(),stamina:40,staminaRecoveryDelay:.7};
 assert.equal(canSprint(recovering,true),true);
 assert.equal(canSprint({...recovering,stamina:0},true),false);
 const after=advanceSurvival(recovering,.1,false,false);
 assert.equal(after.stamina,40);
 assert.equal(after.staminaRecoveryDelay,.6);
});
test('sprint eligibility safely rejects invalid stamina values',()=>{
 assert.equal(canSprint({...initialSurvival(),stamina:NaN},true),false);
 assert.equal(canSprint({...initialSurvival(),stamina:Infinity},true),false);
 assert.equal(canSprint(initialSurvival(),false),false);
});

test('legacy survival saves default the new recovery timer safely',()=>{
 const legacy=restoreSurvival({health:80,stamina:45,battery:20,medkits:1});
 assert.equal(legacy.staminaRecoveryDelay,0);
});
test('recovery timer is bounded when restoring malformed save data',()=>{
 assert.equal(restoreSurvival({...initialSurvival(),staminaRecoveryDelay:99}).staminaRecoveryDelay,1.25);
 assert.equal(restoreSurvival({...initialSurvival(),staminaRecoveryDelay:NaN}).staminaRecoveryDelay,0);
});
