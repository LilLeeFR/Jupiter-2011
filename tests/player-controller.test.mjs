import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {PlayerController} from '../src/game/PlayerController.ts';

const frame = (overrides = {}) => ({
  moveX:0, moveY:0, lookX:0, lookY:0, gamepadLookX:0, gamepadLookY:0,
  sprint:false, crouch:false, interactPressed:false, flashlightPressed:false,
  inventoryPressed:false, gamepad:false, ...overrides
});

test('reset restores spawn position, camera orientation and zero velocity', () => {
  const camera = new THREE.PerspectiveCamera(72, 1, .08, 120);
  const player = new PlayerController(camera);
  player.update(.05, frame({moveY:1,lookX:40}), []);
  assert.notEqual(player.position.z, 8);
  player.reset();
  assert.deepEqual(player.position.toArray(), [0,.45,8]);
  assert.deepEqual(camera.position.toArray(), [0,.45,8]);
  assert.equal(camera.rotation.x, 0);
  assert.equal(camera.rotation.y, 0);
});

test('forward input accelerates smoothly instead of jumping to full speed', () => {
  const player = new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
  player.update(.05, frame({moveY:1}), []);
  assert.ok(player.position.z < 8);
  assert.ok(player.position.z > 7.8);
});

test('collision sweep prevents a movement step from crossing a nearby solid', () => {
  const player = new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
  const blocker = {
    box:new THREE.Box3(new THREE.Vector3(-.5,-1,7.5),new THREE.Vector3(.5,1,7.6)),
    active:true
  };
  player.update(.05, frame({moveY:1}), [blocker]);
  assert.ok(player.position.z>=7.92, 'player should ease up to the collision boundary');
  assert.ok(player.position.z-.32>=7.6-1e-9, 'player body must not overlap the blocker');
});

test('crouch eases camera height instead of snapping', () => {
  const camera = new THREE.PerspectiveCamera(72,1,.08,120);
  const player = new PlayerController(camera);
  player.update(.05, frame({crouch:true}), []);
  assert.ok(camera.position.y < .45);
  assert.ok(camera.position.y > .05);
});

test('look pitch remains clamped to a safe range', () => {
  const camera = new THREE.PerspectiveCamera(72,1,.08,120);
  const player = new PlayerController(camera);
  player.rotate(0,10000);
  player.update(0,frame(),[]);
  assert.ok(Math.abs(camera.rotation.x) <= 1.480001);
});

test('invalid frame axes and frame deltas cannot corrupt player or camera transforms',()=>{
 const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);
 player.update(NaN,frame({moveX:NaN,moveY:Infinity,lookX:NaN,lookY:Infinity,gamepadLookX:NaN,gamepadLookY:Infinity}),[]);
 assert.deepEqual(player.position.toArray(),[0,.45,8]);
 assert.ok(camera.position.toArray().every(Number.isFinite));
 assert.ok([camera.rotation.x,camera.rotation.y,camera.rotation.z].every(Number.isFinite));
 player.rotate(Infinity,NaN);player.update(.016,frame(),[]);
 assert.ok([camera.rotation.x,camera.rotation.y,camera.rotation.z].every(Number.isFinite));
});
test('negative and infinite frame deltas do not advance player motion',()=>{
 for(const dt of [-1,Infinity,-Infinity]){
  const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);
  player.update(dt,frame({moveY:1}),[]);
  assert.deepEqual(player.position.toArray(),[0,.45,8]);
 }
});

test('movement acceleration remains consistent at 30 and 60 updates per second',()=>{
 const run=(steps)=>{const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);for(let i=0;i<steps;i++)player.update(1/steps,frame({moveY:1}),[]);return player.position.z;};
 const at30=run(30),at60=run(60);
 assert.ok(Math.abs(at30-at60)<.035, '30Hz and 60Hz travel should remain close');
});
