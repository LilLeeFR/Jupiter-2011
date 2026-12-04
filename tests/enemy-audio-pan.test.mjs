import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveEnemyAudioPan} from '../src/game/EnemyAudioPanSystem.mjs';
test('hostile audio pans right when the hostile is to the player right',()=>assert.ok(resolveEnemyAudioPan(0,0,4,0,0)>.9));
test('hostile audio pans left when the hostile is to the player left',()=>assert.ok(resolveEnemyAudioPan(0,0,-4,0,0)<-.9));
test('front and rear hostile audio is centered',()=>{assert.ok(Math.abs(resolveEnemyAudioPan(0,0,0,-4,0))<1e-9);assert.ok(Math.abs(resolveEnemyAudioPan(0,0,0,4,0))<1e-9);});
test('hostile audio pan follows player view yaw',()=>{assert.ok(Math.abs(resolveEnemyAudioPan(0,0,4,0,Math.PI/2))<1e-9);assert.ok(resolveEnemyAudioPan(0,0,0,-4,Math.PI/2)<-.9);});
test('hostile audio pan stays finite and bounded for malformed inputs',()=>{assert.equal(resolveEnemyAudioPan(NaN,0,1,1,0),0);assert.equal(resolveEnemyAudioPan(0,0,Infinity,1,0),0);const pan=resolveEnemyAudioPan(0,0,1e150,-1e150,1e120);assert.ok(Number.isFinite(pan)&&pan>=-1&&pan<=1);});
test('coincident hostile and player positions produce centered audio',()=>assert.equal(resolveEnemyAudioPan(2,3,2,3,1.2),0));
