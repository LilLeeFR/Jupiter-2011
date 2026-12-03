import test from 'node:test';
import assert from 'node:assert/strict';
import {activateCircuit,emptyEngineering,emptyFaults,engineeringComplete,engineeringObjective,repairFault,restoreEngineering,restoreFaults} from '../src/game/EngineeringSystem.ts';

test('engineering circuits cannot bypass the communications diagnostic gate',()=>{
 const state=emptyEngineering(),faults={fuseInstalled:true,coolantFlow:true};
 assert.equal(activateCircuit(state,'auxiliary',false,faults).ok,false);
 assert.equal(engineeringComplete(state),false);
});
test('auxiliary distribution requires an installed replacement fuse',()=>{
 const result=activateCircuit(emptyEngineering(),'auxiliary',true,emptyFaults());
 assert.equal(result.ok,false);
 assert.match(result.reason,/fuse/i);
});
test('life support requires auxiliary distribution and restored coolant flow',()=>{
 const auxiliary=activateCircuit(emptyEngineering(),'auxiliary',true,{fuseInstalled:true,coolantFlow:false}).state;
 assert.equal(activateCircuit(auxiliary,'lifeSupport',true,emptyFaults()).ok,false);
 assert.equal(activateCircuit(auxiliary,'lifeSupport',true,{fuseInstalled:true,coolantFlow:true}).ok,true);
});
test('communications relay requires stabilized life support',()=>{
 const faults={fuseInstalled:true,coolantFlow:true};
 const auxiliary=activateCircuit(emptyEngineering(),'auxiliary',true,faults).state;
 const result=activateCircuit(auxiliary,'relay',true,faults);
 assert.equal(result.ok,false);
 assert.equal(result.state.relay,false);
});
test('complete fault isolation and three-step restoration unlocks relay',()=>{
 const faults={fuseInstalled:true,coolantFlow:true};let state=emptyEngineering();
 state=activateCircuit(state,'auxiliary',true,faults).state;
 assert.equal(engineeringObjective(state,faults),'Stabilize the life-support regulator.');
 state=activateCircuit(state,'lifeSupport',true,faults).state;
 state=activateCircuit(state,'relay',true,faults).state;
 assert.equal(engineeringComplete(state),true);
});
test('restored save data is sanitized and legacy progress migrates',()=>{
 assert.deepEqual(restoreEngineering({auxiliary:true,lifeSupport:false,relay:true}),{auxiliary:true,lifeSupport:false,relay:false});
 assert.deepEqual(restoreEngineering(null,true),{auxiliary:true,lifeSupport:true,relay:true});
 assert.deepEqual(restoreFaults(null,{auxiliary:true,lifeSupport:true}),{fuseInstalled:true,coolantFlow:true});
});

test('coolant bypass cannot be opened until auxiliary distribution is online',()=>{
 const faults={fuseInstalled:true,coolantFlow:false};
 const blocked=repairFault(faults,'coolant',emptyEngineering());
 assert.equal(blocked.ok,false);
 const auxiliary=activateCircuit(emptyEngineering(),'auxiliary',true,faults).state;
 const repaired=repairFault(faults,'coolant',auxiliary);
 assert.equal(repaired.ok,true);
 assert.equal(repaired.state.coolantFlow,true);
});
