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
