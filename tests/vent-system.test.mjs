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
 let state=enterVent(initialVentState(),SPINE_VENT,'start');\n for(let i=0;i<5;i++)state=advanceVent(state,1,.1,100);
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
