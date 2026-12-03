import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {createInteractionHitbox} from '../src/game/InteractionTargets.ts';

test('interaction hitbox is attached to the scene at the authored position',()=>{
 const scene=new THREE.Scene();
 const hitbox=createInteractionHitbox(scene,3,.4,-8,1.2,1.8,.9);
 assert.equal(hitbox.parent,scene);
 assert.deepEqual(hitbox.position.toArray(),[3,.4,-8]);
});
test('interaction hitbox covers the reticle height without rendering a visible prop',()=>{
 const scene=new THREE.Scene();
 const hitbox=createInteractionHitbox(scene,0,.3,0,1,1.8,1);
 const geometry=hitbox.geometry as THREE.BoxGeometry;
 const material=hitbox.material as THREE.MeshBasicMaterial;
 assert.equal(geometry.parameters.height,1.8);
 assert.equal(material.opacity,0);
 assert.equal(material.transparent,true);
 assert.equal(hitbox.frustumCulled,false);
});
