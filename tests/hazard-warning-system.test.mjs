import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceHazardWarning,initialHazardWarning} from '../src/game/HazardWarningSystem.ts';
const tick=(s,x,z,leak=true,dt=.1)=>advanceHazardWarning(s,x,z,dt,leak);
test('warning starts clear outside the engineering leak radius',()=>{const r=tick(initialHazardWarning(),0,0);assert.equal(r.level,'clear');assert.equal(r.message,null);});
test('caution begins at the outer approach boundary',()=>{const r=tick(initialHazardWarning(),20, -37.5);assert.equal(r.level,'caution');assert.equal(r.entered,true);});
test('danger tier begins near the leak',()=>{const r=tick(initialHazardWarning(),16.5,-37.5);assert.equal(r.level,'danger');assert.match(r.message,/COOLANT LEAK DETECTED/);});
test('exposure tier begins inside the damage area',()=>{const r=tick(initialHazardWarning(),12.1,-37.5);assert.equal(r.level,'exposure');assert.match(r.message,/IMMEDIATE EXPOSURE/);});
test('warning message is emitted only on zone entry',()=>{const a=tick(initialHazardWarning(),19,-37.5);const b=tick(a.state,19,-37.5);assert.equal(b.entered,false);assert.equal(b.message,null);});
test('hysteresis retains caution until beyond the outer exit boundary',()=>{const a=tick(initialHazardWarning(),19,-37.5);const b=tick(a.state,21.3,-37.5);assert.equal(b.level,'caution');const c=tick(b.state,22,-37.5);assert.equal(c.level,'clear');assert.equal(c.exited,true);});
test('hysteresis retains danger near its boundary',()=>{const a=tick(initialHazardWarning(),16.5,-37.5);const b=tick(a.state,17.35,-37.5);assert.equal(b.level,'danger');});
test('leak repair clears the warning immediately',()=>{const a=tick(initialHazardWarning(),12.1,-37.5);const b=tick(a.state,12.1,-37.5,false);assert.equal(b.level,'clear');assert.equal(b.exited,true);assert.match(b.message,/CLEARED/);});
test('malformed coordinates fail safely and clear active warnings',()=>{const a=tick(initialHazardWarning(),12.1,-37.5);const b=tick(a.state,NaN,Infinity);assert.equal(b.level,'clear');assert.equal(b.exited,true);});
test('frame deltas are clamped and cannot create unbounded exposure time',()=>{const r=tick(initialHazardWarning(),12.1,-37.5,true,100);assert.equal(r.state.insideSince,.25);});
test('negative and non-finite frame deltas do not advance exposure time',()=>{const a=tick(initialHazardWarning(),12.1,-37.5,true,NaN);const b=tick(initialHazardWarning(),12.1,-37.5,true,-5);assert.equal(a.state.insideSince,0);assert.equal(b.state.insideSince,0);});

test('severity escalation from caution to danger emits a new warning',()=>{const a=tick(initialHazardWarning(),19,-37.5);const b=tick(a.state,16.5,-37.5);assert.equal(b.level,'danger');assert.match(b.message,/COOLANT LEAK DETECTED/);});
