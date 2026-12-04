type CrewPresenceId='case-echo'|'forrest-echo'|'mateo-echo'|'darren-echo'|'nicholas-echo'|'joseph-echo';
const validPresenceIds=new Set<CrewPresenceId>(['case-echo','forrest-echo','mateo-echo','darren-echo','nicholas-echo','joseph-echo']);
const isCrewPresenceId=(value:unknown):value is CrewPresenceId=>typeof value==='string'&&validPresenceIds.has(value as CrewPresenceId);
export type CrewExchangeLine={speaker:'case'|'forrest'|'mateo'|'darren'|'joseph'|'nicholas';text:string};
export type CrewExchange={id:string;members:readonly [CrewPresenceId,CrewPresenceId];lines:readonly [CrewExchangeLine,CrewExchangeLine]};
export const crewExchanges:readonly CrewExchange[]=[
 {id:'case-darren-checkback',members:['case-echo','darren-echo'],lines:[
  {speaker:'case',text:'Engineering, confirm the bypass is holding. Keep the pressure reading on the raw gauge.'},
  {speaker:'darren',text:'Confirmed for now. The line is still unstable, so keep the passage clear.'}
 ]},
 {id:'forrest-joseph-raw-trace',members:['forrest-echo','joseph-echo'],lines:[
  {speaker:'forrest',text:'Signal lab, are you seeing that return on the unfiltered feed?'},
  {speaker:'joseph',text:'I am. Preserve the raw trace. The filtered channel is leaving something out.'}
 ]},
 {id:'mateo-case-evidence-chain',members:['mateo-echo','case-echo'],lines:[
  {speaker:'mateo',text:'Commander, I need the original measurements preserved with the sample record.'},
  {speaker:'case',text:'Understood. Keep the readings together. Do not replace them with the summary.'}
 ]},
 {id:'nicholas-forrest-heading',members:['nicholas-echo','forrest-echo'],lines:[
  {speaker:'nicholas',text:'Forrest, Mission Control needs the uncorrected heading on the crew channel.'},
  {speaker:'forrest',text:'Sending the raw trace now. The corrected display may not match it.'}
 ]}
];
const valid=new Set(crewExchanges.map(x=>x.id));
export function restoreCrewExchanges(value:unknown):string[]{
 if(!Array.isArray(value))return [];
 return [...new Set(value.filter((v):v is string=>typeof v==='string'&&valid.has(v)))];
}
export function resolveCrewExchanges(encountered:readonly string[],played:unknown,newlyEncountered:unknown):{played:string[];exchanges:CrewExchange[]}{
 const safePlayed=restoreCrewExchanges(played);
 if(!isCrewPresenceId(newlyEncountered)||!encountered.includes(newlyEncountered))return {played:safePlayed,exchanges:[]};
 const available=crewExchanges.filter(item=>!safePlayed.includes(item.id)&&item.members.includes(newlyEncountered)&&item.members.every(id=>encountered.includes(id)));
 if(!available.length)return {played:safePlayed,exchanges:[]};
 return {played:[...safePlayed,...available.map(item=>item.id)],exchanges:available};
}
export function crewExchangeProgress(value:unknown):number{return restoreCrewExchanges(value).length/crewExchanges.length;}
