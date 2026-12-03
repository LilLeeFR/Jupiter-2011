import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceNoise,emitNoise,initialNoiseState,strongestAudibleNoise} from '../src/game/NoiseSystem.ts';
test('noise events are finite, normalized and retained in a bounded queue',()=>{
 let state=initialNoiseState();
 state=emitNoise(state,NaN,Infinity,9,'door');
 assert.equal(state.events[0].x,0);assert.equal(state.events[0].z,0);assert.equal(state.events[0].intensity,1);
 for(let i=0;i<14;i++)state=emitNoise(state,i,-i,.8,'machinery');
 assert.equal(state.events.length,10);
});
test('weak events are ignored and invalid intensities cannot create noise',()=>{
 const state=emitNoise(initialNoiseState(),1,2,.1,'terminal');
 assert.equal(state.events.length,0);
});
test('noise decays and expires after its short-lived acoustic window',()=>{
 let state=emitNoise(initialNoiseState(),0,0,.9,'door');
 for(let i=0;i<8;i++)state=advanceNoise(state,.1);
 assert.ok(state.events[0].age>.79);
 for(let i=0;i<25;i++)state=advanceNoise(state,.1);
 assert.equal(state.events.length,0);
});
test('strongest audible event is selected by intensity, age and distance',()=>{
 let state=emitNoise(initialNoiseState(),0,0,.6,'terminal');
 state=emitNoise(state,3,0,1,'door');
 const selected=strongestAudibleNoise(state,3,0);
 assert.ok(selected);assert.equal(selected.x,3);assert.equal(selected.intensity,1);
});
test('noise is not heard beyond its intensity-scaled radius',()=>{
 const state=emitNoise(initialNoiseState(),0,0,.3,'terminal');
 assert.equal(strongestAudibleNoise(state,30,0),null);
});
test('expired or fully decayed events cannot be selected',()=>{
 let state=emitNoise(initialNoiseState(),0,0,1,'door');
 for(let i=0;i<33;i++)state=advanceNoise(state,.1);
 assert.equal(strongestAudibleNoise(state,0,0),null);
});
