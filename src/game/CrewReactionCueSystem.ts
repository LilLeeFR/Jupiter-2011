export type CrewCueLevel='warning'|'distress';
export type CrewCueState=Record<string,CrewCueLevel>;
export function requestCrewCue(state:CrewCueState,crewId:string,level:CrewCueLevel):{state:CrewCueState;play:boolean}{
 if(typeof crewId!=='string'||!crewId.trim())return {state,play:false};
 const previous=state[crewId];
 if(previous==='distress'||previous===level)return {state,play:false};
 if(previous==='warning'&&level==='warning')return {state,play:false};
 return {state:{...state,[crewId]:level},play:true};
}
export function restoreCrewCueState(value:unknown):CrewCueState{
 if(!value||typeof value!=='object'||Array.isArray(value))return {};
 const out:CrewCueState={};
 for(const [key,level] of Object.entries(value as Record<string,unknown>)){if(key.length>0&&key.length<80&&(level==='warning'||level==='distress'))out[key]=level;}
 return out;
}
