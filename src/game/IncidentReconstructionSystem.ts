import {missionTimeline} from './MissionTimelineSystem.ts';

export type IncidentReconstructionState={reviewed:string[]};
const eventIds=new Set<string>(missionTimeline.map(event=>event.id));
export const initialIncidentReconstruction=():IncidentReconstructionState=>({reviewed:[]});
export function isValidIncidentReconstructionRecord(value:unknown):value is IncidentReconstructionState{
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 const raw=(value as {reviewed?:unknown}).reviewed;
 if(!Array.isArray(raw)||raw.some(id=>typeof id!=='string'||!eventIds.has(id)))return false;
 if(new Set(raw).size!==raw.length)return false;
 const canonical=missionTimeline.filter(event=>raw.includes(event.id)).map(event=>event.id);
 return canonical.length===raw.length&&canonical.every((id,index)=>id===raw[index]);
}
export function restoreIncidentReconstruction(value:unknown):IncidentReconstructionState{
 if(!isValidIncidentReconstructionRecord(value))return initialIncidentReconstruction();
 return {reviewed:[...value.reviewed]};
}
export function reviewIncidentEvent(state:IncidentReconstructionState,id:unknown,archiveComplete:boolean):IncidentReconstructionState{
 if(!archiveComplete||typeof id!=='string'||!eventIds.has(id))return state;
 const safe=restoreIncidentReconstruction(state);
 if(safe.reviewed.includes(id))return state;
 return {reviewed:missionTimeline.filter(event=>safe.reviewed.includes(event.id)||event.id===id).map(event=>event.id)};
}
export function incidentReconstructionProgress(state:IncidentReconstructionState):number{
 return restoreIncidentReconstruction(state).reviewed.length/missionTimeline.length;
}
export function incidentReconstructionComplete(state:IncidentReconstructionState):boolean{
 return restoreIncidentReconstruction(state).reviewed.length===missionTimeline.length;
}
