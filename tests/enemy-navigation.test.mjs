import test from 'node:test';
import assert from 'node:assert/strict';
import {enemyRouteTarget,enemyObstacleWaypoint,enemyPathWaypoint,enemySearchWaypoint,enemyVentWaypoint,enemyFacingWaypoint,enemyTurnYaw} from '../src/game/EnemyNavigation.ts';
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
 const early=enemySearchWaypoint(2,-8,0);
 const later=enemySearchWaypoint(2,-8,20);
 assert.notDeepEqual(early,later);
 assert.deepEqual(early,{x:2,z:-8});
 assert.ok(Math.hypot(later.x-2,later.z+8)>0);
 assert.ok(Math.hypot(later.x-2,later.z+8)>Math.hypot(early.x-2,early.z+8));
});
test('hostile search sweep cycles through a deterministic eight-point perimeter',()=>{
 const points=Array.from({length:8},(_,i)=>enemySearchWaypoint(0,0,1.2+i*6.5));
 assert.equal(new Set(points.map(p=>p.x.toFixed(2)+','+p.z.toFixed(2))).size,8);
});
test('hostile search sweep clamps invalid timer values to a finite waypoint',()=>{
 const point=enemySearchWaypoint(1,2,Infinity);
 assert.ok(Number.isFinite(point.x)&&Number.isFinite(point.z));
});

test('hostile path planner routes around two obstacles in sequence',()=>{
 const obstacles=[{minX:3,maxX:4,minZ:-1,maxZ:1},{minX:6,maxX:7,minZ:-2,maxZ:0}];
 const target={x:10,z:0};
 const first=enemyPathWaypoint(0,0,target,obstacles);
 assert.notDeepEqual(first,target);
 assert.ok(Math.hypot(first.x,first.z)>0);
 const second=enemyPathWaypoint(first.x,first.z,target,obstacles);
 assert.notDeepEqual(second,target);
 assert.ok(Math.hypot(second.x-first.x,second.z-first.z)>.1);
});
test('hostile path planner keeps a direct route when all obstacles are clear',()=>{
 const target={x:10,z:0},obstacles=[{minX:3,maxX:4,minZ:3,maxZ:5}];
 assert.deepEqual(enemyPathWaypoint(0,0,target,obstacles),target);
});
test('hostile path planner returns finite waypoints with no obstacles',()=>{
 assert.deepEqual(enemyPathWaypoint(-2,3,{x:8,z:-4},[]),{x:8,z:-4});
});

test('hostile path planner ignores malformed obstacle rectangles',()=>{
 const target={x:10,z:0},obstacles=[{minX:4,maxX:3,minZ:-1,maxZ:1},{minX:4,maxX:6,minZ:-1,maxZ:1}];
 const waypoint=enemyPathWaypoint(0,0,target,obstacles);
 assert.notDeepEqual(waypoint,target);
 assert.ok(Number.isFinite(waypoint.x)&&Number.isFinite(waypoint.z));
});
test('hostile path planner ignores distant scenery outside its route envelope',()=>{
 const target={x:10,z:0},obstacles=[{minX:4,maxX:6,minZ:-1,maxZ:1},{minX:100,maxX:104,minZ:-2,maxZ:2}];
 const waypoint=enemyPathWaypoint(0,0,target,obstacles);
 assert.ok(waypoint.x<10&&Math.abs(waypoint.z)>1.5);
});
test('hostile path planner returns a finite fallback for non-finite enemy coordinates',()=>{
 const waypoint=enemyPathWaypoint(Number.NaN,0,{x:8,z:-4},[]);
 assert.deepEqual(waypoint,{x:8,z:-4});
});

const serviceVent={start:{x:3.75,z:-9.2},end:{x:3.75,z:-58.8}};
test('hostile approaches the nearest vent hatch before entering the duct',()=>{
 const waypoint=enemyVentWaypoint(0,-30,{x:3.75,z:-10.4},serviceVent,[]);
 assert.deepEqual(waypoint,serviceVent.start);
});
test('hostile already inside the vent can follow the duct to a search position',()=>{
 const target={x:3.75,z:-45};
 assert.deepEqual(enemyVentWaypoint(3.75,-20,target,serviceVent,[]),target);
});
test('hostile in a side room routes to the doorway before reaching the vent hatch',()=>{
 const doors=[{side:1,z:-12,open:true}];
 assert.deepEqual(enemyVentWaypoint(8,-12,{x:3.75,z:-10.4},serviceVent,doors),{x:4.1,z:-12});
});
test('hostile ignores vent routing for targets outside the duct',()=>{
 const target={x:0,z:-30};
 assert.deepEqual(enemyVentWaypoint(0,-20,target,serviceVent,[]),target);
});

test('hostile pauses at the last-known position before widening its search sweep',()=>{
 const inspect=enemySearchWaypoint(4,-9,0);
 const sweep=enemySearchWaypoint(4,-9,1.2);
 assert.deepEqual(inspect,{x:4,z:-9});
 assert.notDeepEqual(sweep,inspect);
});
test('hostile search radius expands more slowly to allow close inspection of clues',()=>{
 const near=enemySearchWaypoint(0,0,1.2);
 const far=enemySearchWaypoint(0,0,30);
 assert.ok(Math.hypot(far.x,far.z)>Math.hypot(near.x,near.z));
});

test('hostile search patterns vary by last-known location but remain deterministic',()=>{
 const originA=enemySearchWaypoint(0,0,3.6);
 const originB=enemySearchWaypoint(1,0,3.6);
 assert.notDeepEqual({x:originA.x,z:originA.z},{x:originB.x-1,z:originB.z});
 assert.deepEqual(enemySearchWaypoint(1,0,3.6),originB);
});

test('hostile holds each search waypoint long enough to approach and inspect it',()=>{
 const first=enemySearchWaypoint(0,0,1.2);
 const midway=enemySearchWaypoint(0,0,5.5);
 const next=enemySearchWaypoint(0,0,7.8);
 assert.deepEqual(midway,first);
 assert.notDeepEqual(next,first);
 assert.ok(Math.hypot(first.x,first.z)/1.25<6.5);
});
test('search perimeter expansion waits for four deliberate inspection legs',()=>{
 const first=enemySearchWaypoint(0,0,1.2);
 const expanded=enemySearchWaypoint(0,0,27.2);
 assert.ok(Math.hypot(expanded.x,expanded.z)>Math.hypot(first.x,first.z));
});

test('hostile search perimeter stays inside the spacecraft navigation bounds',()=>{
 const points=[0,1.2,8,27.2,53,65].map(time=>enemySearchWaypoint(14.35,9.6,time));
 for(const p of points){assert.ok(p.x>=-13.7&&p.x<=13.7);assert.ok(p.z>=-80.8&&p.z<=8.9);}
 const aft=enemySearchWaypoint(-14.35,-81.5,65);
 assert.ok(aft.x>=-13.7&&aft.z>=-80.8);
});

test('hostile path planner moves an investigation target out of an obstructing crate',()=>{
 const obstacles=[{minX:4,maxX:6,minZ:-1,maxZ:1}];
 const waypoint=enemyPathWaypoint(0,0,{x:5,z:0},obstacles);
 assert.notDeepEqual(waypoint,{x:5,z:0});
 assert.ok(waypoint.x<4||waypoint.x>6||waypoint.z<-1||waypoint.z>1);
});

test('room search sweep remains inside its compartment instead of crossing the bulkhead',()=>{
 const doors=[{side:1,z:-12,open:true}];
 const points=[1.2,8,27.2,53,65].map(time=>enemySearchWaypoint(6.1,-12,time,doors));
 for(const p of points){assert.ok(p.x>=5.8);assert.ok(p.z>=-18.4&&p.z<=-5.6);}
});
test('corridor search sweep stays on the corridor side of room bulkheads',()=>{
 const doors=[{side:-1,z:-34,open:true},{side:1,z:-12,open:true}];
 const points=[8,27.2,53].map(time=>enemySearchWaypoint(0,-20,time,doors));
 for(const p of points)assert.ok(p.x>=-4.6&&p.x<=4.6);
});


test('hostile projects a search target out of overlapping obstacles instead of leaving it embedded',()=>{
 const obstacles=[{minX:4,maxX:6,minZ:-2,maxZ:2},{minX:5,maxX:7,minZ:-1,maxZ:3}];
 const waypoint=enemyPathWaypoint(0,0,{x:5.5,z:0.5},obstacles);
 const inside=obstacles.some(o=>waypoint.x>=o.minX-.29&&waypoint.x<=o.maxX+.29&&waypoint.z>=o.minZ-.29&&waypoint.z<=o.maxZ+.29);
 assert.equal(inside,false);
 assert.ok(Number.isFinite(waypoint.x)&&Number.isFinite(waypoint.z));
});


test('hostile obstacle detours stay inside the spacecraft hull near the forward wall',()=>{
 const obstacles=[{minX:4,maxX:6,minZ:7.5,maxZ:8.7}];
 const waypoint=enemyPathWaypoint(0,7,{x:10,z:7},obstacles);
 assert.ok(waypoint.x>=-13.7&&waypoint.x<=13.7);
 assert.ok(waypoint.z>=-180.8&&waypoint.z<=8.9);
 assert.ok(waypoint.z<7.5);
});

test('hostile obstacle detours stay inside the spacecraft hull near the aft wall',()=>{
 const obstacles=[{minX:4,maxX:6,minZ:-80.5,maxZ:-78.5}];
 const waypoint=enemyPathWaypoint(0,-79.5,{x:10,z:-79.5},obstacles);
 assert.ok(waypoint.x>=-13.7&&waypoint.x<=13.7);
 assert.ok(waypoint.z>=-180.8&&waypoint.z<=8.9);
 assert.ok(waypoint.x<3.71||waypoint.x>6.29||waypoint.z< -80.79||waypoint.z> -78.21);
});


test('embedded obstacle target near the forward hull chooses an interior detour',()=>{
 const obstacles=[{minX:4,maxX:6,minZ:7.8,maxZ:9.2}];
 const waypoint=enemyPathWaypoint(0,7.2,{x:5,z:8.4},obstacles);
 assert.ok(waypoint.x>=-13.7&&waypoint.x<=13.7);
 assert.ok(waypoint.z>=-180.8&&waypoint.z<=8.9);
 assert.ok(waypoint.z<7.8);
});

test('embedded obstacle target near the aft hull chooses an interior detour',()=>{
 const obstacles=[{minX:4,maxX:6,minZ:-81.8,maxZ:-79.2}];
 const waypoint=enemyPathWaypoint(0,-79,{x:5,z:-80},obstacles);
 assert.ok(waypoint.x>=-13.7&&waypoint.x<=13.7);
 assert.ok(waypoint.z>=-180.8&&waypoint.z<=8.9);
 assert.ok(waypoint.z> -79.2);
});


test('hostile selects the nearest doorway when multiple room doors are within range',()=>{
 const doors=[{side:1,z:-5,open:true},{side:1,z:-12,open:true}];
 const waypoint=enemyRouteTarget(8,-10.5,0,-12,doors);
 assert.deepEqual(waypoint,{x:6.3,z:-12});
});


test('room-side hostile centers on the narrow doorway before crossing its open leaf',()=>{
 const doors=[{side:1,z:-12,open:true}];
 assert.deepEqual(enemyRouteTarget(6.3,-11.5,0,-12,doors),{x:6.3,z:-12});
 assert.deepEqual(enemyRouteTarget(6.3,-11.8,0,-12,doors),{x:4.1,z:-12});
});

test('corridor-side hostile finishes doorway alignment before entering a room',()=>{
 const doors=[{side:1,z:-12,open:true}];
 assert.deepEqual(enemyRouteTarget(0,-11.5,10,-12,doors),{x:0,z:-12});
 assert.deepEqual(enemyRouteTarget(0,-11.8,10,-12,doors),{x:6.3,z:-12});
});

test('hostile waits at the corridor threshold when the door is closed even after alignment',()=>{
 const doors=[{side:1,z:-12,open:false}];
 assert.deepEqual(enemyRouteTarget(0,-11.8,10,-12,doors),{x:4.1,z:-12});
 assert.deepEqual(enemyRouteTarget(6.3,-11.8,0,-12,doors),{x:6.3,z:-12});
});


test('left-side doorway uses the same narrow alignment and crossing rules',()=>{
 const door={side:-1,z:-34,open:true};
 assert.deepEqual(enemyRouteTarget(-6.3,-33.5,0,-34,[door]),{x:-6.3,z:-34});
 assert.deepEqual(enemyRouteTarget(-6.3,-33.8,0,-34,[door]),{x:-4.1,z:-34});
 assert.deepEqual(enemyRouteTarget(0,-33.5,-10,-34,[door]),{x:0,z:-34});
 assert.deepEqual(enemyRouteTarget(0,-33.8,-10,-34,[door]),{x:-6.3,z:-34});
});

test('open pressure doorway remains a clear path through the authored bulkhead gap',()=>{
 const bulkhead=[
  {minX:4.945,maxX:5.295,minZ:-10.55,maxZ:11},
  {minX:4.945,maxX:5.295,minZ:-32.55,maxZ:-13.45},
  // The open leaf lies along the room wall, away from the centerline.
  {minX:5,maxX:7.72,minZ:-13.49,maxZ:-13.23}
 ];
 assert.deepEqual(enemyPathWaypoint(8,-12,{x:4.1,z:-12},bulkhead),{x:4.1,z:-12});
});


test('hostile faces its actual resolved movement around an obstacle instead of staring at the player',()=>{
 const facing=enemyFacingWaypoint({x:2,z:0},{x:2,z:1},{x:10,z:0});
 assert.deepEqual(facing,{x:2,z:2});
});

test('stationary hostile keeps facing its intended target',()=>{
 const fallback={x:8,z:-4};
 assert.deepEqual(enemyFacingWaypoint({x:2,z:3},{x:2.005,z:3},fallback),fallback);
});


test('hostile turns gradually toward the resolved movement direction',()=>{
 const yaw=enemyTurnYaw(0,{x:0,z:0},{x:1,z:0},.05);
 assert.ok(yaw>0&&yaw<Math.PI/2);
});

test('hostile turning takes the short path across the angle wrap boundary',()=>{
 const current=Math.PI-.05,targetYaw=-Math.PI+.05;
 const target={x:Math.sin(targetYaw),z:Math.cos(targetYaw)};
 const next=enemyTurnYaw(current,{x:0,z:0},target,.05);
 assert.ok(Math.abs(Math.atan2(Math.sin(next-targetYaw),Math.cos(next-targetYaw)))<.1);
});

test('hostile yaw remains unchanged for invalid timing or a coincident target',()=>{
 assert.equal(enemyTurnYaw(.7,{x:0,z:0},{x:1,z:0},0),.7);
 assert.equal(enemyTurnYaw(.7,{x:0,z:0},{x:0,z:0},.05),.7);
});

test('enemy obstacle routing remains inside the expanded aft service wing hull',()=>{const waypoint=enemyObstacleWaypoint(0,-168,{x:10,z:-168},[{minX:4,maxX:6,minZ:-170,maxZ:-166}]);assert.ok(waypoint.z< -160);assert.ok(waypoint.z>=-180.8);});
