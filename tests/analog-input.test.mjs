import test from 'node:test';
import assert from 'node:assert/strict';
import {clamp,dead,radialDeadzone} from '../src/game/bindings.ts';

test('axis clamping maps non-finite values to neutral',()=>{assert.equal(clamp(NaN),0);assert.equal(clamp(Infinity),0);assert.equal(clamp(-Infinity),0);assert.equal(clamp(2),1);assert.equal(clamp(-2),-1);});
test('scalar deadzone handles malformed axes and thresholds',()=>{assert.equal(dead(NaN),0);assert.equal(dead(Infinity),0);assert.equal(dead(.1),0);assert.ok(Math.abs(dead(.5)-((.5-.17)/.83))<1e-12);assert.equal(dead(.5,NaN),0);});
test('radial deadzone removes diagonal drift and preserves direction',()=>{assert.deepEqual(radialDeadzone(.1,.1),{x:0,y:0});const value=radialDeadzone(.6,.8);assert.ok(Math.abs(Math.hypot(value.x,value.y)-1)<1e-12);assert.ok(Math.abs(value.x/value.y-.75)<1e-12);});
test('radial deadzone is bounded and rejects invalid input',()=>{assert.deepEqual(radialDeadzone(NaN,1),{x:0,y:0});assert.deepEqual(radialDeadzone(1,Infinity),{x:0,y:0});const value=radialDeadzone(1,1);assert.ok(Math.hypot(value.x,value.y)<=1.0000001);});
