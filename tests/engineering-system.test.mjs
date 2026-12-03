import test from 'node:test';
import assert from 'node:assert/strict';
import {activateCircuit,emptyEngineering,engineeringComplete,engineeringObjective,restoreEngineering} from '../src/game/EngineeringSystem.ts';

test('engineering circuits cannot bypass the communications diagnostic gate',()=>{
 const state=emptyEngineering();
 assert.equal(activateCircuit(state,'auxiliary',false).ok,false);
 assert.equal(engineeringComplete(state),false);
});
test('life support requires auxiliary distribution first',()=>{
 const state=emptyEngineering();
 const result=activateCircuit(state,'lifeSupport',true);
 assert.equal(result.ok,false);
 assert.equal(result.state.lifeSupport,false);
});
test('communications relay requires stabilized life support',()=>{
 const auxiliary=activateCircuit(emptyEngineering(),'auxiliary',true).state;
 const result=activateCircuit(auxiliary,'relay',true);
 assert.equal(result.ok,false);
 assert.equal(result.state.relay,false);
});
test('three ordered steps complete the engineering restoration',()=>{
 let state=emptyEngineering();
 state=activateCircuit(state,'auxiliary',true).state;
 assert.equal(engineeringObjective(state),'Stabilize the life-support regulator.');
 state=activateCircuit(state,'lifeSupport',true).state;
 assert.equal(engineeringObjective(state),'Bring the communications relay online.');
 state=activateCircuit(state,'relay',true).state;
 assert.equal(engineeringComplete(state),true);
});
test('restored save data is sanitized and legacy completed saves migrate',()=>{
 assert.deepEqual(restoreEngineering({auxiliary:true,lifeSupport:false,relay:true}),{auxiliary:true,lifeSupport:false,relay:false});
 assert.deepEqual(restoreEngineering(null,true),{auxiliary:true,lifeSupport:true,relay:true});
});
