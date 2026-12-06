export type Circuit='auxiliary'|'lifeSupport'|'relay';
export type EngineeringState={auxiliary:boolean;lifeSupport:boolean;relay:boolean};
export type FaultState={fuseInstalled:boolean;coolantFlow:boolean};
export type EngineeringResult={ok:boolean;state:EngineeringState;reason?:string};
export type FaultResult={ok:boolean;state:FaultState;reason?:string};
export function repairFault(state:FaultState,fault:'fuse'|'coolant',engineering:EngineeringState,evidenceRecovered:boolean):FaultResult{
 if(evidenceRecovered!==true)return {ok:false,state,reason:'RECOVER THE SEALED MAINTENANCE CASE BEFORE ENGINEERING REPAIRS.'};
 if(fault==='fuse'){if(state.fuseInstalled)return {ok:false,state,reason:'REPLACEMENT FUSE IS ALREADY INSTALLED.'};return {ok:true,state:{...state,fuseInstalled:true}};}
 if(state.coolantFlow)return {ok:false,state,reason:'COOLANT BYPASS IS ALREADY OPEN.'};
 if(!engineering.auxiliary)return {ok:false,state,reason:'RESTORE AUXILIARY DISTRIBUTION BEFORE OPENING THE COOLANT BYPASS.'};
 return {ok:true,state:{...state,coolantFlow:true}};
}
export const emptyEngineering=():EngineeringState=>({auxiliary:false,lifeSupport:false,relay:false});
export const emptyFaults=():FaultState=>({fuseInstalled:false,coolantFlow:false});
export function restoreFaults(value:unknown,legacyEngineering?:unknown):FaultState{
 const raw=value&&typeof value==='object'?value as Partial<FaultState>:{};
 const old=legacyEngineering&&typeof legacyEngineering==='object'?legacyEngineering as Partial<EngineeringState>:{};
 return {fuseInstalled:raw.fuseInstalled===true||old.auxiliary===true,coolantFlow:raw.coolantFlow===true||old.lifeSupport===true};
}
export function restoreEngineering(value:unknown,legacyPower=false):EngineeringState{
 if(!value||typeof value!=='object')return legacyPower?{auxiliary:true,lifeSupport:true,relay:true}:emptyEngineering();
 const raw=value as Partial<EngineeringState>;
 const auxiliary=raw.auxiliary===true;
 const lifeSupport=auxiliary&&raw.lifeSupport===true;
 const relay=lifeSupport&&raw.relay===true;
 return {auxiliary,lifeSupport,relay};
}
export function activateCircuit(state:EngineeringState,circuit:Circuit,terminalRead:boolean,faults:FaultState,evidenceRecovered:boolean):EngineeringResult{
 if(!terminalRead)return {ok:false,state,reason:'READ THE COMMUNICATIONS DIAGNOSTICS FIRST.'};
 if(evidenceRecovered!==true)return {ok:false,state,reason:'RECOVER THE SEALED MAINTENANCE CASE BEFORE RESTORING ENGINEERING SYSTEMS.'};
 if(circuit==='auxiliary'&&!faults.fuseInstalled)return {ok:false,state,reason:'ISOLATE THE FAILED AUXILIARY FUSE AND INSTALL A REPLACEMENT.'};
 if(circuit==='lifeSupport'&&!state.auxiliary)return {ok:false,state,reason:'AUXILIARY DISTRIBUTION MUST BE RESTORED FIRST.'};
 if(circuit==='lifeSupport'&&!faults.coolantFlow)return {ok:false,state,reason:'RESTORE COOLANT FLOW BEFORE STABILIZING THE REGULATOR.'};
 if(circuit==='relay'&&!state.lifeSupport)return {ok:false,state,reason:'LIFE SUPPORT MUST BE STABILIZED FIRST.'};
 if(state[circuit])return {ok:false,state,reason:'CIRCUIT IS ALREADY STABLE.'};
 return {ok:true,state:{...state,[circuit]:true}};
}
export function engineeringComplete(state:EngineeringState){return state.auxiliary&&state.lifeSupport&&state.relay;}
export function engineeringObjective(state:EngineeringState,faults:FaultState=emptyFaults()){
 if(!state.auxiliary&&!faults.fuseInstalled)return 'Locate the failed auxiliary fuse and install a replacement.';
 if(!state.auxiliary)return 'Restore auxiliary distribution in engineering.';
 if(!state.lifeSupport&&!faults.coolantFlow)return 'Open the coolant bypass valve and restore flow.';
 if(!state.lifeSupport)return 'Stabilize the life-support regulator.';
 if(!state.relay)return 'Bring the communications relay online.';
 return 'Inspect the vessel and recover the remaining transmissions.';
}