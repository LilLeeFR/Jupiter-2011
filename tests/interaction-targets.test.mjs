import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createInteractionHitbox,disposeInteractionHitbox} from '../src/game/InteractionTargets.ts';

test('interaction hitbox is attached to the scene at the authored position',()=>{
 const scene=new THREE.Scene();
 const hitbox=createInteractionHitbox(scene,3,.4,-8,1.2,1.8,.9);
 assert.equal(hitbox.parent,scene);
 assert.deepEqual(hitbox.position.toArray(),[3,.4,-8]);
});
test('interaction hitbox dimensions match the authored volume',()=>{
 const hitbox=createInteractionHitbox(new THREE.Scene(),0,.3,0,1,1.8,1);
 assert.deepEqual([hitbox.geometry.parameters.width,hitbox.geometry.parameters.height,hitbox.geometry.parameters.depth],[1,1.8,1]);
});
test('hitbox is explicitly marked for interaction tooling',()=>{
 const hitbox=createInteractionHitbox(new THREE.Scene(),0,0,0,1,1,1);
 assert.equal(hitbox.name,'interaction-hitbox');
 assert.equal(hitbox.userData.interactionHitbox,true);
});
test('hitbox is invisible to rendering without disabling raycasting',()=>{
 const hitbox=createInteractionHitbox(new THREE.Scene(),0,0,0,1,1,1);
 const material=hitbox.material;
 assert.equal(material.opacity,0);
 assert.equal(material.transparent,true);
 assert.equal(material.colorWrite,false);
 assert.equal(material.depthWrite,false);
 assert.equal(material.side,THREE.DoubleSide);
 const ray=new THREE.Raycaster(new THREE.Vector3(0,0,3),new THREE.Vector3(0,0,-1));
 assert.equal(ray.intersectObject(hitbox).length,1);
});
test('hitbox precomputes finite geometry bounds',()=>{
 const hitbox=createInteractionHitbox(new THREE.Scene(),2,1,-3,2,4,6);
 assert.ok(hitbox.geometry.boundingBox);
 assert.ok(hitbox.geometry.boundingSphere);
 assert.ok(Number.isFinite(hitbox.geometry.boundingSphere.radius));
});
test('hitbox remains available when its bounds extend beyond the camera frustum',()=>{
 const hitbox=createInteractionHitbox(new THREE.Scene(),0,0,0,1,1,1);
 assert.equal(hitbox.frustumCulled,false);
});
test('non-finite positions are rejected',()=>{
 for(const values of [[NaN,0,0],[0,Infinity,0],[0,0,-Infinity]])
  assert.throws(()=>createInteractionHitbox(new THREE.Scene(),...values,1,1,1),RangeError);
});
test('non-finite dimensions are rejected',()=>{
 for(const values of [[NaN,1,1],[1,Infinity,1],[1,1,-Infinity]])
  assert.throws(()=>createInteractionHitbox(new THREE.Scene(),0,0,0,...values),RangeError);
});
test('zero-sized hitbox dimensions are rejected',()=>{
 for(const values of [[0,1,1],[1,0,1],[1,1,0]])
  assert.throws(()=>createInteractionHitbox(new THREE.Scene(),0,0,0,...values),RangeError);
});
test('negative hitbox dimensions are rejected instead of silently flipping geometry',()=>{
 for(const values of [[-1,1,1],[1,-1,1],[1,1,-1]])
  assert.throws(()=>createInteractionHitbox(new THREE.Scene(),0,0,0,...values),RangeError);
});
test('disposing a hitbox detaches it and releases geometry and material',()=>{
 const scene=new THREE.Scene(),hitbox=createInteractionHitbox(scene,0,0,0,1,1,1);
 let geometryDisposed=0,materialDisposed=0;
 hitbox.geometry.dispose=()=>geometryDisposed++;
 hitbox.material.dispose=()=>materialDisposed++;
 disposeInteractionHitbox(hitbox);
 assert.equal(hitbox.parent,null);
 assert.equal(geometryDisposed,1);
 assert.equal(materialDisposed,1);
});
test('disposing a hitbox is safe when it is already detached',()=>{
 const hitbox=createInteractionHitbox(new THREE.Scene(),0,0,0,1,1,1);
 hitbox.removeFromParent();
 assert.doesNotThrow(()=>disposeInteractionHitbox(hitbox));
});
