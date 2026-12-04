export const crewPresenceCatalog=[
{id:'case-echo',crew:'case',name:'Case D. Baker',x:-11.8,z:-9.2,triggerRadius:4.2,appearance:'visual',line:'Roll call is not complete. I can still hear the others answering from somewhere beyond the bulkhead. I am going to check the roster again.'},
{id:'forrest-echo',crew:'forrest',name:'Forrest Waldron',x:11.7,z:-15.2,triggerRadius:4.2,appearance:'visual',line:'The heading keeps shifting after I clear the correction. If you are seeing this, compare the raw navigation trace. Do not trust the clean display.'},
{id:'mateo-echo',crew:'mateo',name:'Mateo O. Algo',x:-11.7,z:-31.2,triggerRadius:4.2,appearance:'visual',line:'I cannot make the readings agree. I need another sample before I can tell anyone what this means. Please keep the original measurements.'},
{id:'darren-echo',crew:'darren',name:'Darren Watkins Jr.',x:11.7,z:-36.8,triggerRadius:4.2,appearance:'visual',line:'That valve should have seated. It is holding for now, but do not stand near the line when the pressure cycles.'},
{id:'nicholas-echo',crew:'nicholas',name:'Nicholas Stewart',x:-11.7,z:-53.2,triggerRadius:4.2,appearance:'radio',line:'Mission Control is still trying to raise the crew channel. I do not know if this is getting through. Check the relay before you answer.'},
{id:'joseph-echo',crew:'joseph',name:'Joseph J. Bartolozzi',x:11.7,z:-58.8,triggerRadius:4.2,appearance:'visual',line:'The return is repeating, but that does not make it a message. Preserve the unfiltered recording. We need to know what the equipment added.'}
] as const;
export type CrewPresenceId=typeof crewPresenceCatalog[number]['id'];
export type CrewPresenceState={encountered:CrewPresenceId[]};
export const initialCrewPresence=():CrewPresenceState=>({encountered:[]});
const valid=new Set<string>(crewPresenceCatalog.map(x=>x.id));
export function isCrewPresenceId(v:unknown):v is CrewPresenceId{return typeof v==='string'&&valid.has(v);}
export function restoreCrewPresence(v:unknown):CrewPresenceState{if(!v||typeof v!=='object'||!Array.isArray((v as {encountered?:unknown}).encountered))return initialCrewPresence();return {encountered:[...new Set((v as {encountered:unknown[]}).encountered.filter(isCrewPresenceId))]};}
export function encounterCrewPresence(state:CrewPresenceState,id:unknown):CrewPresenceState{if(!isCrewPresenceId(id)||state.encountered.includes(id))return state;return {encountered:[...restoreCrewPresence(state).encountered,id]};}
export function crewPresenceAt(state:CrewPresenceState,x:number,z:number){if(!Number.isFinite(x)||!Number.isFinite(z))return null;return crewPresenceCatalog.find(item=>!state.encountered.includes(item.id)&&Math.hypot(x-item.x,z-item.z)<=item.triggerRadius)??null;}
export function crewPresenceProgress(state:CrewPresenceState){return restoreCrewPresence(state).encountered.length/crewPresenceCatalog.length;}
