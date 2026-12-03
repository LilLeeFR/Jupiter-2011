export type Circuit='auxiliary'|'lifeSupport'|'relay';
export type EngineeringState={auxiliary:boolean;lifeSupport:boolean;relay:boolean};
export type EngineeringResult={ok:boolean;state:EngineeringState;reason?:string};
export const emptyEngineering=():EngineeringState=>({auxiliary:false,lifeSupport:false,relay:false});
export function restoreEngineering(value:unknown,legacyPower=false):EngineeringState{
 if(!value||typeof value!=='object')return legacyPower?{auxiliary:true,lifeSupport:true,relay:true}:emptyEngineering();
 const raw=value as Partial<EngineeringState>;
 const auxiliary=raw.auxiliary===true;
 const lifeSupport=auxiliary&&raw.lifeSupport===true;
 const relay=lifeSupport&&raw.relay===true;
 return {auxiliary,lifeSupport,relay};
}
export function activateCircuit(state:EngineeringState,circuit:Circuit,terminalRead:boolean):EngineeringResult{
 if(!terminalRead)return {ok:false,state,reason:'READ THE COMMUNICATIONS DIAGNOSTICS FIRST.'};
 if(circuit==='auxiliary')return {ok:true,state:{...state,auxiliary:true}};
 if(circuit==='lifeSupport'&&!state.auxiliary)return {ok:false,state,reason:'AUXILIARY DISTRIBUTION MUST BE RESTORED FIRST.'};
 if(circuit==='relay'&&!state.lifeSupport)return {ok:false,state,reason:'LIFE SUPPORT MUST BE STABILIZED FIRST.'};
 return {ok:true,state:{...state,[circuit]:true}};
}
export function engineeringComplete(state:EngineeringState){return state.auxiliary&&state.lifeSupport&&state.relay;}
export function engineeringObjective(state:EngineeringState){
 if(!state.auxiliary)return 'Restore auxiliary distribution in engineering.';
 if(!state.lifeSupport)return 'Stabilize the life-support regulator.';
 if(!state.relay)return 'Bring the communications relay online.';
 return 'Inspect the vessel and recover the remaining transmissions.';
}
