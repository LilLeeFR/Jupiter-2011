import test from 'node:test';
import assert from 'node:assert/strict';
import {enemyRouteTarget} from '../src/game/EnemyNavigation.ts';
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
