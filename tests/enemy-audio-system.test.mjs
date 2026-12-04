import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceEnemyAudio,initialEnemyAudioState} from '../src/game/EnemyAudioSystem.ts';
const {resolveEnemyAudioPan}=await import('../src/game/EnemyAudioPanSystem.mjs').catch(error=>{console.error('PAN_IMPORT_FAILURE',error);throw error;});
const input=(overrides={})=>({dt:.1,mode:'dormant',moving:false,speed:0,insideVent:false,attacking:false,attackType:null,attackWindup:0,attackRecovery:0,distance:0,occluded:false,...overrides});
test('hostile audio announces a pursuit transition once',()=>{const r=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit'}));assert.deepEqual(r.events.map(e=>e.cue),['pursuit','breath']);});
test('hostile audio distinguishes entering a search state',()=>{const r=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'search'}));assert.deepEqual(r.events.map(e=>e.cue),['search']);});
test('enemy footfalls are emitted only while actually moving and respect a cadence clock',()=>{let r=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',moving:true,speed:1}));assert.ok(r.events.some(e=>e.cue==='step'));r=advanceEnemyAudio(r.state,input({mode:'pursuit',moving:true,speed:1}));assert.equal(r.events.some(e=>e.cue==='step'),false);});
test('vent movement uses a separate scrape cadence rather than upright footfalls',()=>{const r=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'search',moving:true,speed:.8,insideVent:true}));assert.ok(r.events.some(e=>e.cue==='vent'));assert.equal(r.events.some(e=>e.cue==='step'),false);});
test('attack windup cues fire once when a slash or lunge begins',()=>{const r=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',attackType:'lunge',attackWindup:.6}));assert.ok(r.events.some(e=>e.cue==='windup'&&e.attackType==='lunge'));const next=advanceEnemyAudio(r.state,input({mode:'pursuit',attackType:'lunge',attackWindup:.5}));assert.equal(next.events.some(e=>e.cue==='windup'),false);});
test('attack impact cue fires on windup completion and carries attack type',()=>{const prior={...initialEnemyAudioState(),mode:'pursuit',previousWindup:.1,previousAttackType:'slash'};const r=advanceEnemyAudio(prior,input({mode:'pursuit',attackType:'slash',attackWindup:0,attackRecovery:.32}));assert.ok(r.events.some(e=>e.cue==='impact'&&e.attackType==='slash'));});
test('search and pursuit breathing calls are cadence-limited',()=>{let r=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit'}));assert.ok(r.events.some(e=>e.cue==='breath'));r=advanceEnemyAudio(r.state,input({mode:'pursuit'}));assert.equal(r.events.some(e=>e.cue==='breath'),false);});
test('hostile sound gain falls with distance and stays bounded for invalid inputs',()=>{const near=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',distance:0}));const far=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',distance:30}));assert.ok(near.events[0].gain>far.events[0].gain);const bad=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',dt:NaN,distance:NaN,speed:Infinity}));assert.ok(bad.events.every(e=>Number.isFinite(e.gain)&&e.gain>=0&&e.gain<=1));});

test('opaque geometry muffles hostile cues without muting them completely',()=>{const clear=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',distance:8}));const blocked=advanceEnemyAudio(initialEnemyAudioState(),input({mode:'pursuit',distance:8,occluded:true}));assert.ok(blocked.events[0].gain<clear.events[0].gain);assert.ok(blocked.events[0].gain>0);assert.equal(blocked.events[0].occluded,true);});

test('hostile audio pans right when the hostile is to the player's right',()=>{
 assert.ok(resolveEnemyAudioPan(0,0,4,0,0)>0.9);
});
test('hostile audio pans left when the hostile is to the player's left',()=>{
 assert.ok(resolveEnemyAudioPan(0,0,-4,0,0)<-.9);
});
test('hostile audio centers when the hostile is directly ahead or behind',()=>{
 assert.ok(Math.abs(resolveEnemyAudioPan(0,0,0,-4,0))<1e-9);
 assert.ok(Math.abs(resolveEnemyAudioPan(0,0,0,4,0))<1e-9);
});
test('hostile audio pan follows player view yaw',()=>{
 assert.ok(Math.abs(resolveEnemyAudioPan(0,0,4,0,Math.PI/2))<1e-9);
 assert.ok(resolveEnemyAudioPan(0,0,0,-4,Math.PI/2)<-.9);
});
test('hostile audio pan is finite and clamped for malformed and extreme inputs',()=>{
 assert.equal(resolveEnemyAudioPan(NaN,0,1,1,0),0);
 assert.equal(resolveEnemyAudioPan(0,0,Infinity,1,0),0);
 const p=resolveEnemyAudioPan(0,0,1e150,-1e150,1e120);assert.ok(Number.isFinite(p)&&p>=-1&&p<=1);
});
test('coincident hostile and player positions produce centered audio',()=>{
 assert.equal(resolveEnemyAudioPan(2,3,2,3,1.2),0);
});
