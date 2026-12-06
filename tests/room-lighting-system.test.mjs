import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveRoomLighting} from '../src/game/RoomLightingSystem.ts';

test('unpowered auxiliary bus keeps rooms in emergency lighting',()=>{const p=resolveRoomLighting(false,false);assert.equal(p.tier,'emergency');assert.equal(p.intensity,2.35);assert.ok(p.emergencyTint>.5);});
test('auxiliary bus alone restores intermediate room lighting',()=>{const p=resolveRoomLighting(true,false);assert.equal(p.tier,'auxiliary');assert.equal(p.intensity,6.1);assert.ok(p.emergencyTint>0&&p.emergencyTint<.5);});
test('life support restoration produces stable room lighting',()=>{const p=resolveRoomLighting(true,true);assert.equal(p.tier,'stable');assert.equal(p.intensity,10.5);assert.equal(p.emergencyTint,0);});
test('life support cannot imply stable lighting while auxiliary is offline',()=>{assert.equal(resolveRoomLighting(false,true).tier,'emergency');});
test('invalid auxiliary state fails to emergency lighting',()=>{for(const value of [null,undefined,0,1,'true',{}])assert.equal(resolveRoomLighting(value,true).tier,'emergency');});
test('invalid life support state fails to emergency lighting',()=>{for(const value of [null,undefined,0,1,'true',{}])assert.equal(resolveRoomLighting(true,value).tier,'emergency');});
test('profiles are deterministic and immutable between calls',()=>{const a=resolveRoomLighting(true,false),b=resolveRoomLighting(true,false);assert.deepEqual(a,b);assert.notEqual(a,b);});
test('all lighting intensities and tint values remain bounded',()=>{for(const a of [false,true])for(const l of [false,true]){const p=resolveRoomLighting(a,l);assert.ok(p.intensity>=0&&p.intensity<=12);assert.ok(p.emergencyTint>=0&&p.emergencyTint<=1);}});
