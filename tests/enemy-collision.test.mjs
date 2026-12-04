import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveEnemyPosition,ENEMY_HULL_BOUNDS,collectEnemyObstacles} from '../src/game/EnemyCollision.ts';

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

test('closed pressure door blocks hostile crossing but an open door does not',()=>{
 const door={minX:4.9,maxX:5.1,minZ:-1.4,maxZ:1.4};
 const closed=collectEnemyObstacles([],[{...door,active:true}]);
 const open=collectEnemyObstacles([],[{...door,active:false}]);
 const stopped=resolveEnemyPosition({x:0,z:0},{x:8,z:0},closed);
 const passed=resolveEnemyPosition({x:0,z:0},{x:8,z:0},open);
 assert.ok(stopped.x<4.55,'closed door crossing x='+stopped.x);
 assert.ok(passed.x>7.9,'open door crossing x='+passed.x);
});

test('door collider state is read dynamically instead of retaining a stale closed-door box',()=>{
 const door={minX:4.9,maxX:5.1,minZ:-1.4,maxZ:1.4};
 const closed=collectEnemyObstacles([],[{...door,active:true}]);
 const open=collectEnemyObstacles([],[{...door,active:false}]);
 assert.equal(closed.length,1);
 assert.equal(open.length,0);
});

test('invalid dynamic door bounds are ignored',()=>{
 const result=collectEnemyObstacles([],[{minX:4,maxX:3,minZ:-1,maxZ:1,active:true}]);
 assert.deepEqual(result,[]);
});


test('hostile can pass a diagonal route outside the true rounded corner clearance',()=>{
 const obstacle={minX:1,maxX:2,minZ:1,maxZ:2};
 const p=resolveEnemyPosition({x:0,z:0},{x:.7,z:.7},[obstacle]);
 assert.ok(p.x>.69&&p.z>.69,'resolved '+p.x+','+p.z);
 const distance=Math.hypot(1-p.x,1-p.z);
 assert.ok(distance>=.38-1e-6);
});

test('hostile still collides with a diagonal approach inside the rounded corner radius',()=>{
 const obstacle={minX:1,maxX:2,minZ:1,maxZ:2};
 const p=resolveEnemyPosition({x:0,z:0},{x:.75,z:.75},[obstacle]);
 assert.ok(Math.hypot(1-p.x,1-p.z)>=.38-1e-6);
 assert.ok(p.x<.75||p.z<.75);
});

test('obstacle collection reuses a caller-owned output buffer',()=>{
 const output=[{minX:99,maxX:100,minZ:99,maxZ:100}];
 const first=collectEnemyObstacles([{minX:0,maxX:1,minZ:0,maxZ:1}],[{minX:2,maxX:3,minZ:0,maxZ:1,active:true}],output);
 assert.equal(first,output);
 assert.deepEqual(output,[{minX:0,maxX:1,minZ:0,maxZ:1},{minX:2,maxX:3,minZ:0,maxZ:1}]);
 const second=collectEnemyObstacles([],[{minX:4,maxX:5,minZ:0,maxZ:1,active:false}],output);
 assert.equal(second,output);
 assert.deepEqual(output,[]);
});
test('reused obstacle output excludes malformed static and inactive dynamic entries',()=>{
 const output:unknown[]=[];
 const result=collectEnemyObstacles([{minX:2,maxX:1,minZ:0,maxZ:1},{minX:0,maxX:1,minZ:0,maxZ:1}],[{minX:1,maxX:2,minZ:0,maxZ:1,active:false}],output as never);
 assert.deepEqual(result,[{minX:0,maxX:1,minZ:0,maxZ:1}]);
});
