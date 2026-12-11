import test from 'node:test';
import assert from 'node:assert/strict';
import {crewBehavior,crewBehaviorDuration} from '../src/game/CrewBehaviorSystem.ts';
const base={age:2,delta:1/60,playerX:2,playerZ:0,originX:0,originZ:0,phase:0,crew:'case'};
test('crew apparition has a bounded reveal and fade lifetime',()=>{assert.equal(crewBehaviorDuration,10.8);assert.equal(crewBehavior({...base,age:11}).active,false);assert.equal(crewBehavior({...base,age:.2}).active,true);});
test('apparition approaches only a short bounded distance',()=>{const p=crewBehavior(base);assert.ok(Math.abs(p.offsetX)<=.34);assert.ok(Math.abs(p.offsetZ)<=.34);});
test('apparition turns toward the player with finite yaw',()=>{const p=crewBehavior(base);assert.ok(Number.isFinite(p.yaw));assert.ok(p.yaw>0);});
test('invalid player coordinates fail closed',()=>{const p=crewBehavior({...base,playerX:NaN});assert.equal(p.active,false);assert.equal(p.opacity,0);});
test('invalid age fails closed',()=>{assert.equal(crewBehavior({...base,age:Infinity}).active,false);});
test('time step is bounded and cannot create non-finite output',()=>{const p=crewBehavior({...base,delta:100});for(const v of Object.values(p))if(typeof v==='number')assert.ok(Number.isFinite(v));});
test('Case receives an acknowledgement gesture',()=>{assert.equal(crewBehavior(base).gesture,'acknowledge');assert.ok(crewBehavior(base).leftArm<0);});
test('Forrest receives a pointing gesture',()=>{const p=crewBehavior({...base,crew:'forrest'});assert.equal(p.gesture,'point');assert.ok(p.rightArm<0);});
test('Mateo receives an inspecting gesture',()=>{const p=crewBehavior({...base,crew:'mateo'});assert.equal(p.gesture,'inspect');assert.ok(p.headPitch<0);});
test('Darren receives a braced gesture',()=>{const p=crewBehavior({...base,crew:'darren'});assert.equal(p.gesture,'brace');assert.ok(p.leftArm<0&&p.rightArm<0);});
test('Nicholas receives a radio gesture',()=>{assert.equal(crewBehavior({...base,crew:'nicholas'}).gesture,'radio');});
test('Joseph receives a raised signal gesture',()=>{const p=crewBehavior({...base,crew:'joseph'});assert.equal(p.gesture,'signal');assert.ok(p.rightArm<0);});
test('gait settles after the approach phase',()=>{const early=crewBehavior({...base,age:.1}),late=crewBehavior({...base,age:2});assert.ok(Math.abs(early.leftLeg)+Math.abs(early.rightLeg)>Math.abs(late.leftLeg)+Math.abs(late.rightLeg));});
test('opacity is bounded and fades at the end',()=>{const p=crewBehavior({...base,age:10.6});assert.ok(p.opacity>=0&&p.opacity<=.32);assert.ok(p.opacity<.1);});
test('gesture releases during the disappearance phase',()=>{const p=crewBehavior({...base,crew:'case',age:10.6});assert.ok(Math.abs(p.leftArm)<.82);assert.equal(p.gesture,'fade');});
test('pose remains deterministic for identical inputs',()=>{assert.deepEqual(crewBehavior(base),crewBehavior(base));});
test('crew not in roster receives a safe neutral gesture',()=>{assert.equal(crewBehavior({...base,crew:'unknown'}).gesture,'acknowledge');});

test('crew breathing is subtle, finite and phase-specific',()=>{
 const a=crewBehavior({...base,age:3,phase:0}),b=crewBehavior({...base,age:3,phase:Math.PI/2});
 assert.ok(Math.abs(a.breath)<=.0035);
 assert.ok(Math.abs(b.breath)<=.0035);
 assert.notEqual(a.breath,b.breath);
});
test('breathing settles to zero when the apparition is inactive',()=>{
 const p=crewBehavior({...base,age:crewBehaviorDuration+1});
 assert.equal(p.breath,0);
});
