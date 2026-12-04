import type {CrewId} from './CrewSystem';
export const crewMemoryEntries=[
{id:'case-memory',crew:'case',name:'Case D. Baker',role:'COMMAND // PERSONAL RECORD',location:'Crew Quarters',title:'The Quiet Before Roll Call',text:'I keep checking the roster even though I know every name by heart. Six of us signed the same launch sheet. If this recording survives, it means I did not get to make the last roll call in person. I do not know what happened beyond this compartment. I only know the ship sounds different when everyone stops answering.'},
{id:'forrest-memory',crew:'forrest',name:'Forrest Waldron',role:'FLIGHT OPERATIONS // PRIVATE NOTE',location:'Navigation',title:'A Course That Would Not Settle',text:'The plotted course keeps returning a small correction after I clear it. It is not enough to call it a fault, and the inertial reference is stable. I asked for a second check rather than overwrite the log. If the next shift sees this, compare the raw track before accepting the display.'},
{id:'mateo-memory',crew:'mateo',name:'Mateo O. Algo',role:'MISSION SPECIALIST // LAB NOTE',location:'Medical Bay',title:'Symptoms Without a Pattern',text:'I have been asked to put a name to a set of symptoms that do not form a reliable pattern. I will not turn a handful of observations into a diagnosis. The readings need independent confirmation, and the medical record should stay open until someone can repeat the measurements.'},
{id:'joseph-memory',crew:'joseph',name:'Joseph J. Bartolozzi',role:'SCIENCE // RESEARCH MEMO',location:'Signal Lab',title:'The Return Is Not an Answer',text:'There is a repeated component in the return signal, but repetition is not intention. We have not ruled out reflection, equipment feedback, or a timing artefact. I want the unfiltered capture preserved beside every processed version. Do not let a compelling pattern become the conclusion.'},
{id:'darren-memory',crew:'darren',name:'Darren Watkins Jr.',role:'ENGINEERING // MAINTENANCE NOTE',location:'Engineering',title:'The Bypass Under Load',text:'The coolant bypass is sticking when the auxiliary bus takes load. I can get it to move, but I do not trust the actuator to hold without a second check. Mark the valve position by hand before cycling power. If the pressure rises again, leave the panel and clear the compartment.'},
{id:'nicholas-memory',crew:'nicholas',name:'Nicholas Stewart',role:'MISSION CONTROL // DELAYED MESSAGE',location:'Storage',title:'A Message Held in Queue',text:'This message was queued for the crew channel but never confirmed as delivered. I am keeping the wording short because the relay may be recording only fragments. Verify the recipient list before forwarding anything. A transmission marked sent is not necessarily a transmission received.'}
] as const;
export type CrewMemoryId=typeof crewMemoryEntries[number]['id'];
export type CrewMemoryState={recovered:CrewMemoryId[]};
const ids=new Set<string>(crewMemoryEntries.map(x=>x.id));
export const initialCrewMemory=():CrewMemoryState=>({recovered:[]});
export function isCrewMemoryId(value:unknown):value is CrewMemoryId{return typeof value==='string'&&ids.has(value);}
export function restoreCrewMemory(value:unknown):CrewMemoryState{
 if(!value||typeof value!=='object')return initialCrewMemory();
 const raw=(value as {recovered?:unknown}).recovered;
 if(!Array.isArray(raw))return initialCrewMemory();
 return {recovered:[...new Set(raw.filter(isCrewMemoryId))]};
}
export function recoverCrewMemory(state:CrewMemoryState,id:unknown):CrewMemoryState{
 if(!isCrewMemoryId(id)||state.recovered.includes(id))return state;
 const safe=restoreCrewMemory(state);
 if(safe.recovered.includes(id))return state;
 return {recovered:[...safe.recovered,id]};
}
export function getCrewMemory(id:unknown){return isCrewMemoryId(id)?crewMemoryEntries.find(x=>x.id===id)??null:null;}
export function crewMemoryProgress(state:CrewMemoryState){return restoreCrewMemory(state).recovered.length/crewMemoryEntries.length;}
export function crewMemoryComplete(state:CrewMemoryState){return restoreCrewMemory(state).recovered.length===crewMemoryEntries.length;}
export function crewMemoryVoice(id:unknown):CrewId|null{return getCrewMemory(id)?.crew??null;}
