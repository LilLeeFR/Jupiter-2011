export type CrewTaskEvent='diagnostics-read'|'maintenance-case-recovered'|'first-transmission-recovered'|'fuse-restored'|'coolant-restored'|'auxiliary-online'|'life-support-online'|'relay-online'|'signal-recording';
export type CrewTaskResponse={event:CrewTaskEvent;crew:'case'|'forrest'|'mateo'|'darren'|'joseph';text:string};
export const crewTaskResponses:readonly CrewTaskResponse[]=[
 {event:'diagnostics-read',crew:'case',text:'The terminal confirms the recovery channel is unstable. Keep the first diagnostic snapshot untouched so later system changes can be compared against it.'},
 {event:'maintenance-case-recovered',crew:'darren',text:'I have the maintenance packet reference. Keep the original fault values untouched; the repair notes belong in a separate record.'},
 {event:'first-transmission-recovered',crew:'joseph',text:'One recovered transmission is a lead, not a timeline. Keep its original timestamp and wait until the other recordings can be compared.'},
 {event:'fuse-restored',crew:'darren',text:'Engineering confirms the replacement fuse is seated. Watch the bus current before loading the next circuit.'},
 {event:'coolant-restored',crew:'case',text:'Copy, engineering. Keep the pressure trace with the maintenance record; a stable reading is not the same as a cleared fault.'},
 {event:'auxiliary-online',crew:'darren',text:'Auxiliary bus is carrying load. I am watching the coolant motor draw before we bring the next system up.'},
 {event:'life-support-online',crew:'mateo',text:'Life-support flow is returning. Keep monitoring the medical bay readings; do not mark the crew condition resolved yet.'},
 {event:'relay-online',crew:'joseph',text:'The relay is transmitting. Preserve the raw return alongside the outbound test so we can compare both ends.'},
 {event:'signal-recording',crew:'forrest',text:'I have the signal record. Keep its original timestamp and compare it with the navigation trace before drawing a conclusion.'}
];
const validEvents=new Set<CrewTaskEvent>(crewTaskResponses.map(item=>item.event));
const validIds=new Set(['case-echo','forrest-echo','mateo-echo','darren-echo','joseph-echo']);
export function restoreCrewTaskEvents(value:unknown):CrewTaskEvent[]{if(!Array.isArray(value))return [];return [...new Set(value.filter((v):v is CrewTaskEvent=>typeof v==='string'&&validEvents.has(v as CrewTaskEvent)))];}
export function restoreCrewTaskResponses(value:unknown):CrewTaskEvent[]{return restoreCrewTaskEvents(value);}
export function resolveCrewTaskResponses(encountered:readonly string[],events:unknown,played:unknown,newEvent?:unknown):{events:CrewTaskEvent[];played:CrewTaskEvent[];responses:CrewTaskResponse[]}{
 const safeEvents=restoreCrewTaskEvents(events),safePlayed=restoreCrewTaskResponses(played);
 const nextEvents=typeof newEvent==='string'&&validEvents.has(newEvent as CrewTaskEvent)&&!safeEvents.includes(newEvent as CrewTaskEvent)?[...safeEvents,newEvent as CrewTaskEvent]:safeEvents;
 const responses=crewTaskResponses.filter(item=>nextEvents.includes(item.event)&&!safePlayed.includes(item.event)&&validIds.has(item.crew+'-echo')&&encountered.includes(item.crew+'-echo'));
 return {events:nextEvents,played:[...safePlayed,...responses.map(x=>x.event)],responses};
}
