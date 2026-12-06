import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceEnemy,createEnemyState,restoreEnemyState} from '../src/game/EnemySystem.ts';
test('enemy remains dormant until the communications relay activates it',()=>{
 const result=advanceEnemy(createEnemyState(),0,0,.1,false,true);
 assert.equal(result.state.mode,'dormant');assert.equal(result.damage,0);assert.equal(result.state.z,-69);
});
test('flashlight increases detection range and alert accumulates before pursuit',()=>{
 let state=createEnemyState();
 const dark=advanceEnemy(state,0,-42,.1,true,false);assert.equal(dark.visible,false);
 let tick=advanceEnemy(state,0,-42,.1,true,true);assert.equal(tick.visible,true);state=tick.state;
 for(let i=0;i<16;i++)state=advanceEnemy(state,0,-42,.1,true,true).state;
 assert.equal(state.mode,'pursuit');
});
test('enemy pursues a visible player and records last known position',()=>{
 let state={...createEnemyState(),mode:'pursuit',alert:2};
 const tick=advanceEnemy(state,0,-50,.1,true,true);
 assert.ok(tick.state.z>state.z);assert.equal(tick.state.lastKnownZ,-50);
});
test('enemy searches last known location when player leaves corridor sight',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-35,lastKnownX:0,lastKnownZ:-35};
 const tick=advanceEnemy(state,9,-35,.1,true,false,true);
 assert.equal(tick.state.mode,'search');assert.equal(tick.state.searchTime,16);
});
test('enemy telegraphs contact attacks before applying rate-limited damage',()=>{
 let state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20};
 let hit;let ticks=0;
 do{hit=advanceEnemy(state,0,-20,.1,true,false);state=hit.state;ticks++;}while(hit.damage===0&&ticks<6);
 assert.equal(hit.damage,18);assert.equal(hit.attacking,true);assert.ok(ticks>=4);assert.equal(hit.state.attackCooldown,1.4);
 const blocked=advanceEnemy(hit.state,0,-20,.1,true,false);
 assert.equal(blocked.damage,0);
});
test('moving out of contact range cancels the attack windup',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,attackWindup:.2};
 const escaped=advanceEnemy(state,0,-10,.1,true,false);
 assert.equal(escaped.damage,0);assert.equal(escaped.state.attackWindup,0);
});

test('blocked line of sight prevents detection and contact damage',()=>{
 const pursuing={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,lastKnownX:0,lastKnownZ:-20};
 const blocked=advanceEnemy(pursuing,0,-20,.1,true,false,true);
 assert.equal(blocked.visible,false);
 assert.equal(blocked.damage,0);
 assert.equal(blocked.state.mode,'search');
 assert.equal(blocked.state.searchTime,16);
});
test('enemy can reacquire the player after a sightline clears',()=>{
 const searching={...createEnemyState(),mode:'search',alert:2,x:0,z:-20,lastKnownX:0,lastKnownZ:-20,searchTime:3};
 const reacquired=advanceEnemy(searching,0,-20,.1,true,true,false);
 assert.equal(reacquired.visible,true);
 assert.equal(reacquired.state.mode,'pursuit');
});

test('enemy can perceive a player inside a room when the doorway sightline is clear',()=>{
 const state={...createEnemyState(),x:0,z:-12};
 const tick=advanceEnemy(state,8,-12,.1,true,true,false);
 assert.equal(tick.visible,true);
});

test('search duration scales to a distant navigation waypoint',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-69,lastKnownX:10,lastKnownZ:-12};
 const result=advanceEnemy(state,10,-12,.1,true,false,true,{x:0,z:-12});
 assert.ok(result.state.searchTime>40);
 assert.ok(result.state.searchTime<=65);
});

test('crouching reduces visual detection range',()=>{
 const state={...createEnemyState(),x:0,z:-20};
 const standing=advanceEnemy(state,0,-5,.1,true,false,false,null,false,false);
 const crouched=advanceEnemy(state,0,-5,.1,true,false,false,null,true,false);
 assert.equal(standing.visible,true);
 assert.equal(crouched.visible,false);
});
test('sprinting creates a sound cue while crouch suppresses sprint noise',()=>{
 let state={...createEnemyState(),x:0,z:-20};
 for(let i=0;i<25;i++)state=advanceEnemy(state,0,-10,.1,true,false,true,null,false,true).state;
 assert.equal(state.mode,'search');
 let quiet={...createEnemyState(),x:0,z:-20};
 for(let i=0;i<30;i++)quiet=advanceEnemy(quiet,0,-10,.1,true,false,true,null,true,true).state;
 assert.equal(quiet.mode,'dormant');
});

test('enemy save restoration preserves valid pursuit and attack state',()=>{
 const restored=restoreEnemyState({...createEnemyState(),x:8,z:-20,mode:'pursuit',alert:1.8,attackWindup:.2,attackCooldown:.7});
 assert.equal(restored.mode,'pursuit');assert.equal(restored.x,8);assert.equal(restored.attackWindup,.2);assert.equal(restored.attackCooldown,.7);
});
test('enemy save restoration clamps corrupted coordinates and rejects invalid modes',()=>{
 const restored=restoreEnemyState({x:999,z:-999,mode:'teleport',alert:Infinity,attackWindup:9,attackCooldown:-2});
 assert.equal(restored.x,14.35);assert.equal(restored.z,-81.5);assert.equal(restored.mode,'dormant');assert.equal(restored.alert,0);assert.equal(restored.attackWindup,.6);assert.equal(restored.attackCooldown,0);
});
test('legacy saves without enemy data restore a safe dormant state',()=>{
 assert.deepEqual(restoreEnemyState(undefined),createEnemyState());
});

test('hiding prevents visual detection and sprint-noise tracking',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,lastKnownX:0,lastKnownZ:-15};
 const result=advanceEnemy(state,0,-20,.1,true,true,false,{x:0,z:-15},false,true,true);
 assert.equal(result.visible,false);
 assert.equal(result.damage,0);
 assert.equal(result.state.mode,'search');
 assert.equal(result.state.lastKnownZ,-15);
});

test('enemy alternates a slower heavy lunge with the quick slash and applies distinct damage',()=>{
 let state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,attackCount:1};
 let hit;let ticks=0;
 do{hit=advanceEnemy(state,0,-20,.1,true,false);state=hit.state;ticks++;}while(hit.damage===0&&ticks<8);
 assert.equal(hit.attackType,'lunge');
 assert.equal(hit.damage,24);
 assert.equal(hit.state.attackCooldown,2.2);
 assert.ok(ticks>=6);
});
test('enemy attack pattern index survives save restoration',()=>{
 const restored=restoreEnemyState({...createEnemyState(),attackCount:7,attackWindup:.5,attackCooldown:2});
 assert.equal(restored.attackCount,7);
 assert.equal(restored.attackWindup,.5);
 assert.equal(restored.attackCooldown,2);
});

test('hostile search timer resets on entering search and tracks elapsed time',()=>{
 const pursuit={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,lastKnownX:0,lastKnownZ:-20};
 const first=advanceEnemy(pursuit,0,-20,.1,true,false,true,{x:0,z:-20});
 assert.equal(first.state.mode,'search');
 assert.ok(first.state.searchElapsed>.09);
 const next=advanceEnemy(first.state,0,-20,.1,true,false,true,{x:1.8,z:-20});
 assert.ok(next.state.searchElapsed>.09);
});
test('hostile search elapsed time is sanitized when restoring saves',()=>{
 const restored=restoreEnemyState({...createEnemyState(),mode:'search',searchElapsed:999});
 assert.equal(restored.searchElapsed,65);
 const invalid=restoreEnemyState({...createEnemyState(),searchElapsed:NaN});
 assert.equal(invalid.searchElapsed,0);
});

test('contact hit enters a visible recovery animation without repeating damage',()=>{
 let state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20};
 let hit;for(let i=0;i<6;i++){hit=advanceEnemy(state,0,-20,.1,true,false);state=hit.state;if(hit.damage>0)break;}
 assert.ok(hit.damage>0);
 assert.ok(state.attackRecovery>0);
 const recovery=advanceEnemy(state,0,-20,.1,true,false);
 assert.equal(recovery.damage,0);
 assert.equal(recovery.attacking,true);
 assert.ok(recovery.state.attackRecovery<state.attackRecovery);
});
test('leaving contact range cancels both windup and recovery',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,attackRecovery:.3};
 const escaped=advanceEnemy(state,0,-10,.1,true,false);
 assert.equal(escaped.state.attackRecovery,0);
 assert.equal(escaped.attacking,false);
});
test('enemy recovery timer is clamped during save restoration',()=>{
 const restored=restoreEnemyState({...createEnemyState(),attackRecovery:9});
 assert.equal(restored.attackRecovery,.55);
});

test('ordinary walking creates a quieter sound investigation than sprinting',()=>{
 let state={...createEnemyState(),x:0,z:-20};
 for(let i=0;i<60;i++)state=advanceEnemy(state,0,-12,.1,true,false,true,null,false,false,false,.45).state;
 assert.equal(state.mode,'search');
});
test('crouched movement suppresses footstep noise even when a noise sample is supplied',()=>{
 let state={...createEnemyState(),x:0,z:-20};
 for(let i=0;i<80;i++)state=advanceEnemy(state,0,-12,.1,true,false,true,null,true,false,false,.9).state;
 assert.equal(state.mode,'dormant');
});
test('quiet player outside hearing radius does not update the hostile investigation target',()=>{
 const state={...createEnemyState(),x:0,z:-20};
 const tick=advanceEnemy(state,0,-2,.1,true,false,true,null,false,false,false,.2);
 assert.equal(tick.state.lastKnownZ,-69);
 assert.equal(tick.state.mode,'dormant');
});

test('hostile pauses to inspect a nearby hiding place but does not reveal the occupant',()=>{
 let state={...createEnemyState(),mode:'search',x:0,z:-20,searchTime:10};
 const spot={x:0,z:-20};
 for(let i=0;i<10;i++){const tick=advanceEnemy(state,0,-20,.1,true,false,true,{x:0,z:-25},false,false,true,0,spot);state=tick.state;assert.equal(tick.damage,0);}
 assert.ok(state.hideCheckElapsed>0);
 assert.equal(state.hideCheckDone,false);
 for(let i=0;i<8;i++)state=advanceEnemy(state,0,-20,.1,true,false,true,{x:0,z:-25},false,false,true,0,spot).state;
 assert.equal(state.hideCheckDone,true);
 assert.equal(state.mode,'search');
});
test('hostile does not inspect a hiding place it has not reached',()=>{
 const state={...createEnemyState(),mode:'search',x:0,z:-30,searchTime:10};
 const tick=advanceEnemy(state,0,-20,.1,true,false,true,{x:0,z:-29},false,false,true,0,{x:8,z:-20});
 assert.equal(tick.state.hideCheckElapsed,0);
 assert.equal(tick.state.hideCheckDone,false);
});

test('hostile investigates a nearby environmental disturbance without seeing the player',()=>{
 let state={...createEnemyState(),x:0,z:-69};
 const disturbance={x:0,z:-65,intensity:.9};
 for(let i=0;i<30;i++)state=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,disturbance).state;
 assert.equal(state.mode,'search');
 assert.equal(state.lastKnownX,0);assert.equal(state.lastKnownZ,-65);
});
test('environmental sound outside hearing range does not reveal its source',()=>{
 const state=createEnemyState();
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,{x:0,z:-20,intensity:.25});
 assert.equal(tick.state.mode,'dormant');
 assert.equal(tick.state.lastKnownZ,-69);
});
test('environmental sound cannot divert an active visual pursuit',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,lastKnownX:0,lastKnownZ:-20};
 const tick=advanceEnemy(state,0,-15,.1,true,true,false,null,false,false,false,0,null,{x:8,z:-30,intensity:1});
 assert.equal(tick.state.mode,'pursuit');
 assert.equal(tick.state.lastKnownZ,-15);
});

test('hostile uses the supplied sound-specific hearing radius',()=>{
 const state={...createEnemyState(),x:0,z:-20};
 const machinery=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,{x:0,z:-2,intensity:.8,range:20});
 const muffled=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,{x:0,z:-2,intensity:.8,range:12});
 assert.equal(machinery.state.lastKnownZ,-2);
 assert.equal(muffled.state.lastKnownZ,-69);
});

test('nearby lost-player searches last long enough to inspect multiple perimeter points',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,lastKnownX:0,lastKnownZ:-20};
 const tick=advanceEnemy(state,0,-20,.1,true,false,true,{x:0,z:-20});
 assert.equal(tick.state.mode,'search');
 assert.ok(tick.state.searchTime>=15.9);
 assert.ok(tick.state.searchTime>1.2+6.5);
});
test('environmental disturbances receive enough investigation time to reach and inspect their source',()=>{
 let state={...createEnemyState(),x:0,z:-20},tick;
 for(let i=0;i<30;i++){tick=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,{x:0,z:-19,intensity:1,range:8});state=tick.state;}
 assert.equal(state.mode,'search');
 assert.ok(state.searchTime>15);
});
test('distant search duration still scales with the actual navigation waypoint',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-69,lastKnownX:10,lastKnownZ:-12};
 const tick=advanceEnemy(state,10,-12,.1,true,false,true,{x:0,z:-12});
 assert.ok(tick.state.searchTime>40);
 assert.ok(tick.state.searchTime<=65);
});

test('a fresh distant sound retargeting an active search grants a full investigation window',()=>{
 const state={...createEnemyState(),mode:'search',alert:1.8,x:0,z:-20,lastKnownX:0,lastKnownZ:-20,searchTime:1,searchElapsed:12};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,{x:4,z:-20,intensity:1,range:8});
 assert.equal(tick.state.mode,'search');
 assert.equal(tick.state.lastKnownX,4);
 assert.ok(tick.state.searchTime>=15.9);
 assert.ok(tick.state.searchElapsed<.2);
});
test('repeated sound from the same source does not keep restarting a search',()=>{
 const state={...createEnemyState(),mode:'search',alert:1.8,x:0,z:-20,lastKnownX:4,lastKnownZ:-20,searchTime:12,searchElapsed:8};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,null,false,false,false,0,null,{x:4,z:-20,intensity:1,range:8});
 assert.equal(tick.state.searchElapsed,8);
 assert.ok(tick.state.searchTime<12);
});

test('search sweep timer pauses while the hostile is still travelling to its waypoint',()=>{
 const state={...createEnemyState(),mode:'search',x:0,z:-30,lastKnownX:0,lastKnownZ:-20,searchTime:20,searchElapsed:4};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.equal(tick.state.searchElapsed,4);
 assert.ok(tick.state.z>-30&&tick.state.z<-20);
});
test('search sweep timer advances after the hostile reaches its waypoint',()=>{
 const state={...createEnemyState(),mode:'search',x:0,z:-20,lastKnownX:0,lastKnownZ:-20,searchTime:20,searchElapsed:4};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.ok(tick.state.searchElapsed>4);
});


test('search grace period is extended when a routed waypoint takes longer than the original search timer',()=>{
 const state={...createEnemyState(),mode:'search',x:0,z:-69,lastKnownX:0,lastKnownZ:-20,searchTime:.1,searchElapsed:4};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.equal(tick.state.mode,'search');
 assert.ok(tick.state.searchTime>8);
 assert.ok(tick.state.z>-69&&tick.state.z<-20);
});

test('search grace period does not extend after the hostile reaches its inspection waypoint',()=>{
 const state={...createEnemyState(),mode:'search',x:0,z:-20,lastKnownX:0,lastKnownZ:-20,searchTime:10,searchElapsed:4};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.equal(tick.state.searchTime,9.9);
 assert.ok(tick.state.searchElapsed>4);
});


test('search travel grace is granted once per waypoint and cannot keep an unreachable search alive forever',()=>{
 let state={...createEnemyState(),mode:'search',x:0,z:-69,lastKnownX:0,lastKnownZ:-20,searchTime:.1,searchElapsed:4};
 const first=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.equal(first.state.searchTravelGrace,true);
 state={...first.state,searchTime:.1};
 const second=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.equal(second.state.searchTime,0);
 assert.equal(second.state.mode,'dormant');
});

test('search travel grace resets after reaching an inspection waypoint',()=>{
 const state={...createEnemyState(),mode:'search',x:0,z:-20,lastKnownX:0,lastKnownZ:-20,searchTime:10,searchElapsed:4,searchTravelGrace:true};
 const tick=advanceEnemy(state,12,-30,.1,true,false,true,{x:0,z:-20});
 assert.equal(tick.state.searchTravelGrace,false);
 assert.ok(tick.state.searchElapsed>4);
});


test('pursuit follows a supplied safe navigation waypoint instead of cutting directly toward the player',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20};
 const tick=advanceEnemy(state,10,-20,.1,true,false,false,{x:0,z:-18});
 assert.equal(tick.state.x,0);
 assert.ok(tick.state.z>-20&&tick.state.z<-18);
 assert.equal(tick.state.mode,'pursuit');
});

test('pursuit still moves directly toward the player when no navigation waypoint is supplied',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20};
 const tick=advanceEnemy(state,10,-20,.1,true,false);
 assert.ok(tick.state.x>0);
 assert.equal(tick.state.z,-20);
});


test('hostile attack cooldown counts down in simulation time',()=>{
 const state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20,attackCooldown:1.4};
 const tick=advanceEnemy(state,0,-20,.1,true,false);
 assert.ok(Math.abs(tick.state.attackCooldown-1.3)<1e-9);
});

test('hostile can perform a second alternating attack after its cooldown expires',()=>{
 let state={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20};
 let firstHit;
 for(let i=0;i<8;i++){const tick=advanceEnemy(state,0,-20,.1,true,false);state=tick.state;if(tick.damage>0){firstHit=tick;break;}}
 assert.ok(firstHit);
 assert.equal(firstHit.damage,18);
 assert.equal(state.attackCooldown,1.4);
 let secondHit=null;
 for(let i=0;i<40;i++){const tick=advanceEnemy(state,0,-20,.1,true,false);state=tick.state;if(tick.damage>0){secondHit=tick;break;}}
 assert.ok(secondHit,'the next attack should become available after cooldown');
 assert.equal(secondHit.attackType,'lunge');
 assert.equal(secondHit.damage,24);
 assert.equal(secondHit.state.attackCooldown,2.2);
});

import {enemyArchetypes,getEnemyArchetypeProfile,isEnemyArchetype,setEnemyArchetype} from '../src/game/EnemyArchetypeSystem.ts';
test('enemy archetype catalog defines seven distinct tactical profiles',()=>{
 assert.deepEqual(enemyArchetypes.map(p=>p.id),['stalker','swarm','mimic','ceiling','hunter','giant','dormant']);
 assert.equal(new Set(enemyArchetypes.map(p=>p.pursuitSpeed)).size,7);
 assert.ok(enemyArchetypes.every(p=>p.visualMultiplier>0&&p.hearingMultiplier>0&&p.pursuitSpeed>0&&p.searchSpeed>0&&p.attackDamageMultiplier>0));
});
test('new hostile uses the Stalker doctrine while legacy saves retain a safe default',()=>{
 assert.equal(createEnemyState().archetype,'stalker');
 assert.equal(restoreEnemyState({x:0,z:-20,mode:'search'}).archetype,'stalker');
});
test('archetype restoration rejects unknown types without invalidating enemy state',()=>{
 const restored=restoreEnemyState({...createEnemyState(),archetype:'teleporter'});
 assert.equal(restored.archetype,'stalker');
 assert.equal(restored.mode,'dormant');
});
test('enemy archetype can be changed through a validated deterministic state transition',()=>{
 const changed=setEnemyArchetype(createEnemyState(),'hunter');
 assert.equal(changed.archetype,'hunter');
 assert.equal(setEnemyArchetype(changed,'unknown').archetype,'stalker');
});
test('Hunter closes distance faster than Stalker under identical pursuit conditions',()=>{
 const base={...createEnemyState(),mode:'pursuit',alert:2,x:0,z:-20};
 const stalker=advanceEnemy(base,10,-20,.1,true,false,false,{x:10,z:-20});
 const hunter=advanceEnemy({...base,archetype:'hunter'},10,-20,.1,true,false,false,{x:10,z:-20});
 assert.ok(hunter.state.x>stalker.state.x);
});
test('Giant archetype applies a heavier hit than Stalker',()=>{
 let state={...createEnemyState(),archetype:'giant',mode:'pursuit',alert:2,x:0,z:-20};
 let hit;for(let i=0;i<10;i++){hit=advanceEnemy(state,0,-20,.1,true,false);state=hit.state;if(hit.damage>0)break;}
 assert.ok(hit.damage>18);
});
test('Giant completes its longer hiding-place inspection without timer clamping',()=>{
 let state={...createEnemyState(),archetype:'giant',mode:'search',x:0,z:-20,searchTime:10};
 const spot={x:0,z:-20},route={x:0,z:-25};
 for(let i=0;i<18;i++){state=advanceEnemy(state,0,-20,.1,true,false,true,route,false,false,true,0,spot).state;}
 assert.equal(state.hideCheckDone,false);
 for(let i=0;i<5;i++)state=advanceEnemy(state,0,-20,.1,true,false,true,route,false,false,true,0,spot).state;
 assert.equal(state.hideCheckDone,true);
});
test('save restoration preserves the longer Giant hiding inspection timer',()=>{
 const restored=restoreEnemyState({...createEnemyState(),archetype:'giant',hideCheckElapsed:2});
 assert.equal(restored.hideCheckElapsed,2);
});

test('closed bulkheads attenuate sprint hearing while open routes transmit sound',()=>{
 const state={...createEnemyState(),x:0,z:-20};
 const sealed=advanceEnemy(state,0,-17,.1,true,false,true,null,false,true,false,0,null,null,.2);
 const open=advanceEnemy(state,0,-17,.1,true,false,true,null,false,true,false,0,null,null,.88);
 assert.equal(sealed.state.alert,0);
 assert.ok(open.state.alert>0);
});
test('strong sprint noise is reduced by closed bulkheads at equal distance',()=>{
 const state={...createEnemyState(),x:0,z:-20};
 const blocked=advanceEnemy(state,0,-12,.1,true,false,true,null,false,true,false,0,null,null,.2);
 const transmitted=advanceEnemy(state,0,-12,.1,true,false,true,null,false,true,false,0,null,null,.88);
 assert.equal(blocked.state.alert,0);
 assert.ok(transmitted.state.alert>blocked.state.alert);
});
test('highly muffled footsteps cannot trigger direct hearing at long distance',()=>{
 const state={...createEnemyState(),x:0,z:-20};
 const tick=advanceEnemy(state,0,-12,.1,true,false,true,null,false,false,false,.45,null,null,.1);
 assert.equal(tick.state.mode,'dormant');
});
test('Mimic and Swarm have distinct hearing and search responses',()=>{
 const base={...createEnemyState(),x:0,z:-20};
 const mimic=advanceEnemy({...base,archetype:'mimic'},0,-12,.1,true,false,true,null,false,false,false,.45);
 const swarm=advanceEnemy({...base,archetype:'swarm'},0,-12,.1,true,false,true,null,false,false,false,.45);
 assert.ok(swarm.state.alert>mimic.state.alert);
 assert.ok(getEnemyArchetypeProfile('mimic').searchSpeed>getEnemyArchetypeProfile('stalker').searchSpeed);
});
