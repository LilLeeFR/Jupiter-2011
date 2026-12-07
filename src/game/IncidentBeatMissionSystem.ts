export type IncidentBeatId='first-contact'|'ambush'|'survival';
export type IncidentBeatState={reviewed:IncidentBeatId[]};
export const incidentBeatSequence:readonly IncidentBeatId[]=['first-contact','ambush','survival'];
const validIds=new Set<string>(incidentBeatSequence);
export function isIncidentBeatId(value:unknown):value is IncidentBeatId{return typeof value==='string'&&validIds.has(value);}
export function initialIncidentBeatState():IncidentBeatState{return {reviewed:[]};}
export function restoreIncidentBeatState(value:unknown):IncidentBeatState{if(!value||typeof value!=='object')return initialIncidentBeatState();const raw=(value as {reviewed?:unknown}).reviewed;if(!Array.isArray(raw))return initialIncidentBeatState();const supplied=new Set(raw.filter(isIncidentBeatId)),reviewed:IncidentBeatId[]=[];for(const id of incidentBeatSequence){if(!supplied.has(id))break;reviewed.push(id);}return {reviewed};}
export function nextIncidentBeat(state:unknown):IncidentBeatId|null{return incidentBeatSequence[restoreIncidentBeatState(state).reviewed.length]??null;}
export function canBeginIncidentBeat(state:unknown,id:unknown):id is IncidentBeatId{return isIncidentBeatId(id)&&nextIncidentBeat(state)===id;}
export function completeIncidentBeat(state:unknown,id:unknown):IncidentBeatState{if(!canBeginIncidentBeat(state,id))return restoreIncidentBeatState(state);return {reviewed:[...restoreIncidentBeatState(state).reviewed,id]};}
export function incidentBeatForCutscene(id:unknown):IncidentBeatId|null{if(id==='first-contact-reconstruction')return 'first-contact';if(id==='ambush-reconstruction')return 'ambush';if(id==='survival-reconstruction')return 'survival';return null;}

/** Physical station activation repeats every prerequisite check; HUD guidance alone is not an authorization gate. */
export function canActivateIncidentBeat(state:unknown,id:unknown,archiveAccessed:unknown,firstContactReviewComplete:unknown):boolean{
 if(archiveAccessed!==true)return false;
 if(id==='first-contact'&&firstContactReviewComplete!==true)return false;
 return canBeginIncidentBeat(state,id);
}
