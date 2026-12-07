export type CrewEraObjectiveId='planning-record'|'crew-announcement'|'launch-orbit-record';
export type CrewEraMissionState={completed:CrewEraObjectiveId[]};
export type CrewEraPosition={x:number;z:number};
export type CrewEraGuidance={chapterTitle:string;objective:string;destination:string;instruction:string;target:CrewEraPosition;distance:number;direction:string};
export const crewEraSequence:readonly CrewEraObjectiveId[]=['planning-record','crew-announcement','launch-orbit-record'];
const validIds=new Set<string>(crewEraSequence);
const objectives:Record<CrewEraObjectiveId,{title:string;destination:string;instruction:string;record:string;source:string;target:CrewEraPosition}>={
 'planning-record':{title:'MISSION PLANNING // 2009-02-04',destination:'NAVIGATION // PLANNING RECORD',instruction:'Travel to Navigation and inspect the planning record dated 2009-02-04. The selected dossier supplies the date, not the decisions made that day.',record:'The selected dossier dates mission planning to February 4, 2009. Its surviving summary provides the date only. It does not name the decisions, crew actions, destination adjustments or technical checks performed during that planning session. This checkpoint preserves the dated entry and leaves the rest unknown.',source:'SELECTED FANON DOSSIER SUMMARY // DATE-ONLY ENTRY',target:{x:13.15,z:-14.6}},
 'crew-announcement':{title:'CREW ANNOUNCEMENT // 2010-11-29',destination:'CREW QUARTERS // ROSTER DISPLAY',instruction:'Review the 2010-11-29 crew announcement. Preserve the five flight-crew names and Nicholas Stewart’s ground-side CAPCOM / Flight Director role.',record:'The selected dossier lists five flight crew: Case D. Baker (Commander), Forrest Waldron (Pilot), Mateo O. Algo (Mission Specialist), Joseph J. Bartolozzi (Science Officer) and Darren Watkins Jr. (Flight Engineer). Nicholas Stewart is listed ground-side as CAPCOM / Flight Director. These identities and roles belong to this fan-created continuity, not universal canon.',source:'SELECTED FANON DOSSIER SUMMARY // CREW ROSTER',target:{x:-13.15,z:-14.6}},
 'launch-orbit-record':{title:'LAUNCH & JUPITER ORBIT // 2011',destination:'COMMAND DECK // FLIGHT CHRONOLOGY',instruction:'Review the dossier dates: launch on 2011-03-23 and Jupiter orbit on 2011-03-26. No undocumented transit events are added.',record:'The selected dossier dates launch to March 23, 2011 and arrival in Jupiter orbit to March 26, 2011. Its summary does not provide a complete transit chronology. This checkpoint records those two dates only; it adds no maneuvers, dialogue or intervening events.',source:'SELECTED FANON DOSSIER SUMMARY // LAUNCH & ORBIT DATES',target:{x:0,z:-75.2}}
};
export function isCrewEraObjectiveId(value:unknown):value is CrewEraObjectiveId{return typeof value==='string'&&validIds.has(value);}
export function initialCrewEraMission():CrewEraMissionState{return {completed:[]};}
export function completeCrewEraMission():CrewEraMissionState{return {completed:[...crewEraSequence]};}
export function restoreCrewEraMission(value:unknown):CrewEraMissionState{if(!value||typeof value!=='object')return initialCrewEraMission();const raw=(value as {completed?:unknown}).completed;if(!Array.isArray(raw))return initialCrewEraMission();const supplied=raw.filter(isCrewEraObjectiveId),completed:CrewEraObjectiveId[]=[];for(let index=0;index<crewEraSequence.length;index++){const id=crewEraSequence[index];if(supplied[index]!==id)break;completed.push(id);}return {completed};}
export function nextCrewEraObjective(state:unknown):CrewEraObjectiveId|null{return crewEraSequence[restoreCrewEraMission(state).completed.length]??null;}
export function crewEraMissionComplete(state:unknown):boolean{return nextCrewEraObjective(state)===null;}
export function canCompleteCrewEraObjective(state:unknown,id:unknown):id is CrewEraObjectiveId{return isCrewEraObjectiveId(id)&&nextCrewEraObjective(state)===id;}
export function completeCrewEraObjective(state:unknown,id:unknown):CrewEraMissionState{const safe=restoreCrewEraMission(state);return canCompleteCrewEraObjective(safe,id)?{completed:[...safe.completed,id]}:safe;}
export function crewEraObjectiveDetails(id:unknown){return isCrewEraObjectiveId(id)?objectives[id]:null;}
export function resolveCrewEraGuidance(state:unknown,position:CrewEraPosition,yaw=0):CrewEraGuidance|null{
 const id=nextCrewEraObjective(state);if(!id)return null;
 const item=objectives[id],x=Number.isFinite(position?.x)?position.x:0,z=Number.isFinite(position?.z)?position.z:0,dx=item.target.x-x,dz=item.target.z-z,distance=Math.hypot(dx,dz),safeYaw=Number.isFinite(yaw)?yaw:0,bearing=((Math.atan2(dx,-dz)-safeYaw)*180/Math.PI+360)%360;
 const direction=bearing<22.5||bearing>=337.5?'AHEAD':bearing<67.5?'AHEAD / STARBOARD':bearing<112.5?'STARBOARD':bearing<157.5?'AFT / STARBOARD':bearing<202.5?'AFT':bearing<247.5?'AFT / PORT':bearing<292.5?'PORT':'AHEAD / PORT';
 return {chapterTitle:'PRE-LAUNCH & DEPARTURE',objective:item.title,destination:item.destination,instruction:item.instruction,target:item.target,distance,direction};
}
