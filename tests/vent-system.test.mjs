import test from 'node:test';
import assert from 'node:assert/strict';
import {SPINE_VENT,initialVentState,enterVent,advanceVent,ventPosition,exitVent} from '../src/game/VentSystem.ts';

test('maintenance vent entry initializes at the selected physical hatch',()=>{
 const state=enterVent(initialVentState(),SPINE_VENT,'start');
 assert.ok(state?.active);
 assert.equal(state.progress,0);
 assert.deepEqual(ventPosition(state,SPINE_VENT),SPINE_VENT.start);
});
test('maintenance vent can be entered from either connected hatch',()=>{
 const state=enterVent(initialVentState(),SPINE_VENT,'end');
 assert.equal(state?.progress,1);
 assert.deepEqual(ventPosition(state,SPINE_VENT),SPINE_VENT.end);
});
test('vent crawl advances gradually and clamps at the connected endpoint',()=>{
 let state=enterVent(initialVentState(),SPINE_VENT,'start');
 for(let i=0;i<5;i++)state=advanceVent(state,1,.1,100);
 assert.equal(state.progress,1);
 assert.deepEqual(ventPosition(state,SPINE_VENT),SPINE_VENT.end);
});
test('vent crawl rejects exit from the middle of the passage',()=>{
 const state=advanceVent(enterVent(initialVentState(),SPINE_VENT,'start'),1,1);
 assert.equal(exitVent(state),null);
});
test('vent exit returns the player outside the corresponding physical hatch',()=>{
 let state=enterVent(initialVentState(),SPINE_VENT,'start');
 for(let i=0;i<5;i++)state=advanceVent(state,1,.1,100);
 const result=exitVent(state);
 assert.ok(result);
 assert.equal(result.state.active,false);
 assert.deepEqual(result.position,{x:3.75,z:-59.9});
});
test('invalid input cannot move the player through a vent wall',()=>{
 const state=enterVent(initialVentState(),SPINE_VENT,'start');
 assert.equal(advanceVent(state,Number.NaN,1).progress,0);
 assert.equal(advanceVent(state,1,-2).progress,0);
});


test('vent crawl progress uses the selected route length rather than a fixed duct distance',()=>{
 const shortRoute={id:SPINE_VENT.id,start:{x:0,z:0},end:{x:0,z:-10}};
 const state=enterVent(initialVentState(),shortRoute,'start');
 const moved=advanceVent(state,1,.1,1.25,shortRoute);
 assert.equal(moved.progress,.0125);
});

test('vent exit position is calculated from the selected route endpoint',()=>{
 const angledRoute={id:SPINE_VENT.id,start:{x:2,z:3},end:{x:12,z:3}};
 const state=advanceVent(enterVent(initialVentState(),angledRoute,'start'),1,.1,1000,angledRoute);
 const result=exitVent(state,angledRoute);
 assert.ok(result);
 assert.ok(Math.abs(result.position.x-13.1)<1e-9);
 assert.ok(Math.abs(result.position.z-3)<1e-9);
});

test('vent state rejects invalid entry sides and zero-length routes',()=>{
 const zeroRoute={id:SPINE_VENT.id,start:{x:1,z:1},end:{x:1,z:1}};
 assert.equal(enterVent(initialVentState(),zeroRoute,'start'),null);
 assert.equal(enterVent(initialVentState(),SPINE_VENT,'invalid'),null);
});

test('vent position and exit safely reject corrupted progress values',()=>{
 const corrupt={active:true,routeId:SPINE_VENT.id,progress:Number.NaN,enteredFrom:'start'};
 assert.equal(ventPosition(corrupt,SPINE_VENT).z,SPINE_VENT.start.z);
 assert.equal(exitVent(corrupt,SPINE_VENT),null);
});
