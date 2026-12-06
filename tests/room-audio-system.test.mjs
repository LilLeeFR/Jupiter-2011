import test from 'node:test';
import assert from 'node:assert/strict';
import {ambientProfile,resolveAmbientRoom} from '../src/game/RoomAudioSystem.ts';
test('all fifteen authored compartments have distinct room profiles',()=>{const rooms=['transit-spine','crew-quarters','navigation','medical-bay','engineering','storage','signal-lab','command-deck','maintenance-vent','armory','cargo-bay','security','airlock','escape-pod-bay','auxiliary-power'];const profiles=rooms.map(r=>ambientProfile(r));assert.equal(profiles.length,15);assert.equal(new Set(profiles.map(p=>p.toneHz)).size,15);});
test('transit spine is selected in the central corridor',()=>assert.equal(resolveAmbientRoom(0,-30),'transit-spine'));
test('port quarters and starboard navigation have distinct identities',()=>{assert.equal(resolveAmbientRoom(-9,-12),'crew-quarters');assert.equal(resolveAmbientRoom(9,-12),'navigation');});
test('medical bay and engineering are split by deck side',()=>{assert.equal(resolveAmbientRoom(-9,-34),'medical-bay');assert.equal(resolveAmbientRoom(9,-34),'engineering');});
test('storage and signal lab are split by deck side',()=>{assert.equal(resolveAmbientRoom(-9,-56),'storage');assert.equal(resolveAmbientRoom(9,-56),'signal-lab');});
test('command deck overrides corridor side selection',()=>assert.equal(resolveAmbientRoom(0,-76),'command-deck'));
test('vent location overrides all room coordinates',()=>assert.equal(resolveAmbientRoom(0,-34,true),'maintenance-vent'));
test('invalid coordinates safely fall back to transit spine',()=>assert.equal(resolveAmbientRoom(Number.NaN,0),'transit-spine'));
test('danger increases intensity without changing room identity frequencies',()=>{const calm=ambientProfile('engineering'),danger=ambientProfile('engineering',1);assert.ok(danger.toneGain>calm.toneGain);assert.ok(danger.noiseGain>calm.noiseGain);assert.equal(danger.lowpassHz,calm.lowpassHz);});
test('danger input is finite-clamped',()=>{assert.deepEqual(ambientProfile('storage',Infinity),ambientProfile('storage',0));assert.deepEqual(ambientProfile('storage',9),ambientProfile('storage',1));});

test('aft service wing rooms resolve to their distinct ambient identities',()=>{assert.equal(resolveAmbientRoom(-9,-124),'armory');assert.equal(resolveAmbientRoom(9,-124),'cargo-bay');assert.equal(resolveAmbientRoom(-9,-146),'security');assert.equal(resolveAmbientRoom(9,-146),'airlock');assert.equal(resolveAmbientRoom(-9,-168),'escape-pod-bay');assert.equal(resolveAmbientRoom(9,-168),'auxiliary-power');});
test('all aft service wing ambience profiles are authored and distinct',()=>{const rooms=['armory','cargo-bay','security','airlock','escape-pod-bay','auxiliary-power'];const profiles=rooms.map(room=>ambientProfile(room));assert.equal(new Set(profiles.map(p=>p.toneHz)).size,6);});
