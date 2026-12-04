export type CrewTaskEvent='fuse-restored'|'coolant-restored'|'auxiliary-online'|'life-support-online'|'relay-online'|'signal-recording';
export type CrewTaskResponse={event:CrewTaskEvent;crew:'case'|'forrest'|'mateo'|'darren'|'joseph';text:string};
export const crewTaskResponses:readonly CrewTaskResponse[]=[
 {event:'fuse-restored',crew:'darren',text:'Engineering confirms the replacement fuse is seated. Watch the bus current before loading the next circuit.'},
 {event:'coolant-restored',crew:'case',text:'Copy, engineering. Keep the pressure trace with the maintenance record; a stable reading is not the same as a cleared fault.'},
 {event:'auxiliary-online',crew:'darren',text:'Auxiliary bus is carrying load. I am watching the coolant motor draw before we bring the next system up.'},
 {event:'life-support-online',crew:'mateo',text:'Life-support flow is returning. Keep monitoring the medical bay readings; do not mark the crew condition resolved yet.'},
 {event:'relay-online',crew:'joseph',text:'The relay is transmitting. Preserve the raw return alongside the outbound test so we can compare both ends.'},
 {event:'signal-recording',crew:'forrest',text:'I have the signal record. Keep its original timestamp and compare it with the navigation trace before drawing a conclusion.'}
];
const validEvents=new Set<CrewTaskEvent>(crewTaskResponses.map(item=>item.event));
const validIds=new Set(['case-echo','forrest-echo','mateo-echo','darren-echo','joseph-echo']);
export function restoreCrewTaskResponses(value:unknown):CrewTaskEvent[]{if(!Array.isArray(value))return [];return [...new Set(value.filter((v):v is CrewTaskEvent=>typeof v==='string'&&validEvents.has(v as CrewTaskEvent)))];}
export function resolveCrewTaskResponse(encountered:readonly string[],completed:unknown,event:unknown):{completed:CrewTaskEvent[];response:CrewTaskResponse|null}{
 const safe=restoreCrewTaskResponses(completed);
 if(typeof event!=='string'||!validEvents.has(event as CrewTaskEvent)||safe.includes(event as CrewTaskEvent))return {completed:safe,response:null};
 const response=crewTaskResponses.find(item=>item.event===event)??null;
 if(!response||!validIds.has(response.crew+'-echo')||!encountered.includes(response.crew+'-echo'))return {completed:safe,response:null};
 return {completed:[...safe,response.event],response};
}
