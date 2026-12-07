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


test('player collision uses a circular footprint and can pass a non-overlapping diagonal corner',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 player.position.set(.77,.45,.77);
 const corner={box:new THREE.Box3(new THREE.Vector3(1,-1,1),new THREE.Vector3(2,1,2)),active:true};
 player.update(.05,frame({moveX:-1}),[corner]);
 assert.ok(player.position.x<.77, 'movement away from a nearby corner should not be blocked');
});
test('player collision still blocks a true diagonal corner overlap',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 player.position.set(.8,.45,.8);
 const corner={box:new THREE.Box3(new THREE.Vector3(1,-1,1),new THREE.Vector3(2,1,2)),active:true};
 player.update(0,frame({moveX:.1}),[corner]);
 assert.ok(player.position.x<=.8);
});
test('player collision ignores an obstacle vertically separated from the body',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const overhead={box:new THREE.Box3(new THREE.Vector3(-1,1.1,-1),new THREE.Vector3(1,2,1)),active:true};
 player.update(.05,frame({moveY:1}),[overhead]);
 assert.ok(player.position.z<8);
});
test('inactive colliders do not obstruct player movement',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const door={box:new THREE.Box3(new THREE.Vector3(-1,-1,7.5),new THREE.Vector3(1,1,7.6)),active:false};
 player.update(.05,frame({moveY:1}),[door]);
 assert.ok(player.position.z<8);
});
test('malformed collider bounds are ignored without corrupting player transforms',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const malformed={box:{min:new THREE.Vector3(NaN,-1,7),max:new THREE.Vector3(1,1,8)},active:true};
 player.update(.05,frame({moveY:1}),[malformed]);
 assert.ok(Number.isFinite(player.position.z));
 assert.ok(player.position.z<8);
});
test('reversed collider bounds are ignored safely',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const malformed={box:{min:new THREE.Vector3(1,-1,7),max:new THREE.Vector3(-1,1,8)},active:true};
 player.update(.05,frame({moveY:1}),[malformed]);
 assert.ok(player.position.z<8);
});
test('diagonal movement is normalized to avoid a faster diagonal sprint',()=>{
 const run=(moveX,moveY)=>{const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));for(let i=0;i<20;i++)p.update(.05,frame({moveX,moveY,sprint:true}),[]);return p.position.distanceTo(new THREE.Vector3(0,.45,8));};
 const straight=run(0,1),diagonal=run(1,1);
 assert.ok(Math.abs(straight-diagonal)<.02);
});
test('player remains inside hull bounds even with outward movement input',()=>{
 const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));p.position.x=14.0;
 for(let i=0;i<20;i++)p.update(.05,frame({moveX:1}),[]);
 assert.ok(p.position.x<=14.03+1e-9);
 assert.ok(p.position.x+.32<=14.35+1e-9);
});
test('large frame deltas are capped before collision sweeps',()=>{
 const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 p.update(1,frame({moveY:1}),[]);
 assert.ok(p.position.z<8&&p.position.z>7.7);
});
test('blocked movement does not accumulate velocity that pushes through a wall',()=>{
 const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const wall={box:new THREE.Box3(new THREE.Vector3(-2,-1,7.5),new THREE.Vector3(2,1,7.6)),active:true};
 for(let i=0;i<30;i++)p.update(.05,frame({moveY:1}),[wall]);
 assert.ok(p.position.z>=7.919);
 assert.ok(p.position.z<=7.93);
});


test('crouching changes the collision body clearance beneath low machinery',()=>{
 const obstacle={box:new THREE.Box3(new THREE.Vector3(-1,.5,7),new THREE.Vector3(1,.7,9)),active:true};
 const standing=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const crouched=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 standing.update(.05,frame({moveY:1}),[obstacle]);
 crouched.update(.05,frame({moveY:1,crouch:true}),[obstacle]);
 assert.equal(standing.position.z,8);
 assert.ok(crouched.position.z<8);
});
test('player can slide along a wall when the other movement axis is blocked',()=>{
 const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const wall={box:new THREE.Box3(new THREE.Vector3(.5,-1,6),new THREE.Vector3(2,1,10)),active:true};
 for(let i=0;i<10;i++)p.update(.05,frame({moveX:1,moveY:1}),[wall]);
 assert.ok(p.position.x<=.18+1e-6, 'the blocked axis should stop at the circular clearance boundary');
 assert.ok(p.position.z<7.8, 'unblocked tangent movement should continue along the wall');
 for(let i=0;i<35;i++)p.update(.05,frame({moveX:1,moveY:1}),[wall]);
 assert.ok(p.position.x>.18, 'the player should be able to pass the wall after clearing its end');
});
test('exact tangent contact does not create a false corner collision',()=>{
 const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 p.position.set(.68,.45,.5);
 const wall={box:new THREE.Box3(new THREE.Vector3(1,-1,0),new THREE.Vector3(2,1,2)),active:true};
 p.update(.05,frame({moveY:1}),[wall]);
 assert.ok(p.position.z<.5);
});
test('hull boundary clearance applies to the rear and side of the player body',()=>{
 const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 p.position.z=-180.45;
 p.update(.05,frame({moveY:1}),[]);
 assert.ok(p.position.z>=-180.48-1e-6);
 assert.ok(p.position.z-.32>=-180.8-1e-6);
});

test('player collision hull permits the aft service wing but blocks beyond its end wall',()=>{const p=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));assert.equal(p.blocked(0,-179,false,[]),false);assert.equal(p.blocked(0,-181,false,[]),true);});

test('safe checkpoint restoration resumes position and facing without carrying velocity',()=>{
 const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);
 player.update(.05,frame({moveY:1}),[]);
 const checkpoint={x:4.25,z:-42.5,yaw:Math.PI/2};
 assert.equal(player.restoreCheckpoint(checkpoint,[]),true);
 assert.ok(Math.abs(player.position.x-4.25)<1e-9);
 assert.ok(Math.abs(player.position.z+42.5)<1e-9);
 assert.ok(Math.abs(player.facingYaw-Math.PI/2)<1e-9);
 assert.ok(Math.abs(camera.rotation.y-Math.PI/2)<1e-9);
 player.update(.016,frame(),[]);
 assert.ok(Math.abs(player.position.x-4.25)<1e-9);
 assert.ok(Math.abs(player.position.z+42.5)<1e-9);
});
test('checkpoint restore rejects a position inside an active collider without moving the player',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 const before=player.position.clone();
 const wall={box:new THREE.Box3(new THREE.Vector3(3,-1,-43),new THREE.Vector3(5,1,-42)),active:true};
 assert.equal(player.restoreCheckpoint({x:4,z:-42.5,yaw:1},[wall]),false);
 assert.ok(player.position.distanceTo(before)<1e-9);
});
test('checkpoint restore rejects positions outside the spacecraft hull',()=>{
 const player=new PlayerController(new THREE.PerspectiveCamera(72,1,.08,120));
 assert.equal(player.restoreCheckpoint({x:30,z:-42,yaw:0},[]),false);
 assert.deepEqual(player.position.toArray(),[0,.45,8]);
});

test('player deck offset moves camera and collision body to the lower level',()=>{const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);player.setDeck('lower');assert.equal(player.currentDeck,'lower');assert.equal(player.position.y,-7.55);assert.equal(camera.position.y,-7.55);const upperOnly={box:new THREE.Box3(new THREE.Vector3(-1,-1,-1),new THREE.Vector3(1,1,1)),active:true};assert.equal(player.blocked(0,8,false,[upperOnly]),false);const lowerBlock={box:new THREE.Box3(new THREE.Vector3(-1,-9,-1),new THREE.Vector3(1,-7,1)),active:true};assert.equal(player.blocked(0,0,false,[lowerBlock]),true);});
test('vertical elevator travel can set an intermediate deck offset without changing horizontal position',()=>{const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);player.position.set(1.5,.45,-113);player.setVerticalOffset(-4);assert.equal(player.position.y,-3.55);assert.equal(camera.position.y,-3.55);assert.equal(player.currentDeck,'lower');assert.equal(player.position.x,1.5);assert.equal(player.position.z,-113);});
test('restoring a lower-deck checkpoint uses lower-deck collision height',()=>{const camera=new THREE.PerspectiveCamera(72,1,.08,120),player=new PlayerController(camera);const upperBlock={box:new THREE.Box3(new THREE.Vector3(3,-1,-43),new THREE.Vector3(5,1,-42)),active:true};assert.equal(player.restoreCheckpoint({x:4,z:-42.5,yaw:0,deck:'lower'},[upperBlock]),true);assert.equal(player.currentDeck,'lower');assert.equal(camera.position.y,-7.55);});
