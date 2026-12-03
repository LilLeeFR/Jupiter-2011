import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveEnemyPosition,ENEMY_HULL_BOUNDS} from '../src/game/EnemyCollision.ts';

test('hostile cannot tunnel through a narrow obstacle during a long movement step',()=>{
 const obstacles=[{minX:1,maxX:1.2,minZ:-1,maxZ:1}];
 const p=resolveEnemyPosition({x:0,z:0},{x:3,z:0},obstacles);
 assert.ok(p.x<.62,`resolved x=${p.x}`);
 assert.ok(Math.abs(p.z)<1e-9);
});

test('hostile slides along an obstacle instead of stopping all movement',()=>{
 const obstacles=[{minX:1,maxX:1.2,minZ:-2,maxZ:2}];
 const p=resolveEnemyPosition({x:0,z:0},{x:2,z:3},obstacles);
 assert.ok(p.x>.2);
 assert.ok(p.z>2.5);
});

test('hostile remains inside spacecraft hull bounds',()=>{
 const p=resolveEnemyPosition({x:13,z:8},{x:30,z:20},[]);
 assert.ok(p.x<=ENEMY_HULL_BOUNDS.maxX-.38+1e-9);
 assert.ok(p.z<=ENEMY_HULL_BOUNDS.maxZ-.38+1e-9);
});

test('malformed obstacle rectangles are ignored safely',()=>{
 const p=resolveEnemyPosition({x:0,z:0},{x:2,z:0},[{minX:2,maxX:1,minZ:-1,maxZ:1},{minX:1,maxX:1.2,minZ:-1,maxZ:1}]);
 assert.ok(p.x<.62,`resolved x=${p.x}`);
 assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.z));
});

test('non-finite desired positions do not corrupt hostile coordinates',()=>{
 const p=resolveEnemyPosition({x:2,z:3},{x:Number.NaN,z:4},[]);
 assert.deepEqual(p,{x:2,z:3});
});
