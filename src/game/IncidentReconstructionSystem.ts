import {missionTimeline} from './MissionTimelineSystem.ts';

export type IncidentReconstructionState={reviewed:string[]};
const eventIds=new Set<string>(missionTimeline.map(event=>event.id));
export const initialIncidentReconstruction=():IncidentReconstructionState=>({reviewed:[]});
export function restoreIncidentReconstruction(value:unknown):IncidentReconstructionState{
 if(!value||typeof value!=='object')return initialIncidentReconstruction();
 const raw=(value as {reviewed?:unknown}).reviewed;
 if(!Array.isArray(raw))return initialIncidentReconstruction();
 const reviewed=new Set(raw.filter((id):id is string=>typeof id==='string'&&eventIds.has(id)));
 return {reviewed:missionTimeline.filter(event=>reviewed.has(event.id)).map(event=>event.id)};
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
