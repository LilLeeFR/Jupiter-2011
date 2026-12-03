import test from 'node:test';
import assert from 'node:assert/strict';
import {enemyRouteTarget,enemyObstacleWaypoint,enemySearchWaypoint} from '../src/game/EnemyNavigation.ts';
const openRight={side:1,z:-12,open:true};
const closedLeft={side:-1,z:-34,open:false};

test('player in transit spine needs no doorway detour',()=>{
 assert.deepEqual(enemyRouteTarget(0,-20,0,-25,[openRight]),{x:0,z:-25});
});
test('closed pressure door stops search on the corridor side',()=>{
 assert.deepEqual(enemyRouteTarget(0,-34,-10,-34,[closedLeft]),{x:-4.1,z:-34});
});
test('enemy aligns with the correct doorway before moving laterally',()=>{
 assert.deepEqual(enemyRouteTarget(0,-20,10,-12,[openRight]),{x:0,z:-12});
});
test('open doorway provides a threshold waypoint after alignment',()=>{
 assert.deepEqual(enemyRouteTarget(4.1,-12,10,-12,[openRight]),{x:6.3,z:-12});
});
test('hostile inside a room can close directly on its player',()=>{
 assert.deepEqual(enemyRouteTarget(7,-12,10,-13,[openRight]),{x:10,z:-13});
});

test('hostile exits its current room before crossing the spine to another room',()=>{
 const doors=[{side:1,z:-12,open:true},{side:-1,z:-34,open:true}];
 assert.deepEqual(enemyRouteTarget(8,-12,-10,-34,doors),{x:4.1,z:-12});
});
test('closed room door prevents hostile from clipping through its bulkhead',()=>{
 const doors=[{side:1,z:-12,open:false},{side:-1,z:-34,open:true}];
 assert.deepEqual(enemyRouteTarget(8,-12,-10,-34,doors),{x:6.3,z:-12});
});

test('hostile in the same room pursues directly even when offset from the door center',()=>{
 const doors=[{side:1,z:-12,open:false}];
 assert.deepEqual(enemyRouteTarget(8,-8,12,-16,doors),{x:12,z:-16});
});

test('hostile takes a corner waypoint around an intervening equipment crate',()=>{
 const target={x:10,z:0},obstacles=[{minX:4,maxX:6,minZ:-1,maxZ:1}];
 const waypoint=enemyObstacleWaypoint(0,0,target,obstacles);
 assert.notDeepEqual(waypoint,target);
 assert.ok(Math.abs(waypoint.z)>1.5);
 assert.ok(waypoint.x>=3.3&&waypoint.x<=6.7);
});
test('hostile keeps a direct waypoint when no obstacle intersects its route',()=>{
 const target={x:10,z:0},obstacles=[{minX:4,maxX:6,minZ:3,maxZ:5}];
 assert.deepEqual(enemyObstacleWaypoint(0,0,target,obstacles),target);
});
test('hostile ignores inactive obstacles supplied by the caller',()=>{
 const target={x:10,z:0};
 assert.deepEqual(enemyObstacleWaypoint(0,0,target,[]),target);
});

test('hostile search sweep expands around the last known position',()=>{
 const early=enemySearchWaypoint(2,-8,60);
 const later=enemySearchWaypoint(2,-8,35);
 assert.notDeepEqual(early,later);
 assert.ok(Math.hypot(early.x-2,early.z+8)>=1.7);
 assert.ok(Math.hypot(later.x-2,later.z+8)>Math.hypot(early.x-2,early.z+8));
});
test('hostile search sweep cycles through a deterministic eight-point perimeter',()=>{
 const points=Array.from({length:8},(_,i)=>enemySearchWaypoint(0,0,64-i*1.8));
 assert.equal(new Set(points.map(p=>p.x.toFixed(2)+','+p.z.toFixed(2))).size,8);
});
test('hostile search sweep clamps invalid timer values to a finite waypoint',()=>{
 const point=enemySearchWaypoint(1,2,Infinity);
 assert.ok(Number.isFinite(point.x)&&Number.isFinite(point.z));
});
