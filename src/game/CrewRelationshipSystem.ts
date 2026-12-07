export type CrewRelationshipSpeaker='case'|'forrest'|'mateo'|'darren'|'joseph'|'nicholas';
export type CrewRelationshipLine={speaker:CrewRelationshipSpeaker;text:string};
export type CrewRelationshipBeat={id:string;pair:string;stage:'recognized'|'trusted';lines:readonly [CrewRelationshipLine,CrewRelationshipLine]};
type PairDefinition={id:string;signals:readonly string[];beats:readonly CrewRelationshipBeat[]};
const pairs:readonly PairDefinition[]=[
 {id:'case-darren',signals:['exchange:case-darren-checkback','scene:maintenance-packet-chain','scene:fuse-team-check','scene:auxiliary-load-check','scene:coolant-sequence-review','task:maintenance-case-recovered','task:fuse-restored','task:auxiliary-online','task:coolant-restored'],beats:[
  {id:'case-darren-recognized',pair:'case-darren',stage:'recognized',lines:[{speaker:'case',text:'You always ask for the raw reading before you call a repair stable.'},{speaker:'darren',text:'Because you always ask me to prove it. I know that is not the same as doubting me.'}]},
  {id:'case-darren-trusted',pair:'case-darren',stage:'trusted',lines:[{speaker:'case',text:'I used to think your checklists slowed us down.'},{speaker:'darren',text:'And I thought you only trusted the paperwork. Turns out we both want the next shift to know the truth.'}]}
 ]},
 {id:'forrest-joseph',signals:['exchange:forrest-joseph-raw-trace','scene:first-transmission-review','scene:relay-navigation-check','scene:signal-record-chain','task:first-transmission-recovered','task:relay-online','task:signal-recording'],beats:[
  {id:'forrest-joseph-recognized',pair:'forrest-joseph',stage:'recognized',lines:[{speaker:'forrest',text:'You kept the unfiltered trace. I knew you would.'},{speaker:'joseph',text:'And you kept the original heading. Now we can compare them without guessing.'}]},
  {id:'forrest-joseph-trusted',pair:'forrest-joseph',stage:'trusted',lines:[{speaker:'forrest',text:'If the display changes again, I want your raw capture before I touch the route.'},{speaker:'joseph',text:'You will have it. I would rather we disagree over the evidence than agree over a bad filter.'}]}
 ]},
 {id:'case-nicholas',signals:['scene:diagnostics-channel-check','task:diagnostics-read'],beats:[
  {id:'case-nicholas-recognized',pair:'case-nicholas',stage:'recognized',lines:[{speaker:'case',text:'You kept the first receipt separate from the ship snapshot. That gives us two records to compare.'},{speaker:'nicholas',text:'And neither one gets to stand in for the other. I will keep the ground-side channel log intact.'}]},
  {id:'case-nicholas-trusted',pair:'case-nicholas',stage:'trusted',lines:[{speaker:'nicholas',text:'If the channel goes quiet again, I will tell you exactly what reached Mission Control and what did not.'},{speaker:'case',text:'That is all I need. No clean version, no assumed reply. Just the record we can prove.'}]}
 ]},
 {id:'darren-mateo',signals:['scene:life-support-engineering-handoff','task:coolant-restored','task:life-support-online'],beats:[
  {id:'darren-mateo-recognized',pair:'darren-mateo',stage:'recognized',lines:[{speaker:'darren',text:'You check the medical samples against every pressure cycle. I appreciate having someone question the readings before I sign them off.'},{speaker:'mateo',text:'I would rather delay a conclusion than make a clean chart out of a bad measurement.'}]},
  {id:'darren-mateo-trusted',pair:'darren-mateo',stage:'trusted',lines:[{speaker:'mateo',text:'The regulator is stable under this load, but the earlier sample still does not line up.'},{speaker:'darren',text:'Then I will keep the fault open in the maintenance log. We can trust the repair without pretending it explains the original failure.'}]}
 ]},
 {id:'mateo-case',signals:['exchange:mateo-case-evidence-chain','scene:life-support-handoff','task:life-support-online'],beats:[
  {id:'mateo-case-recognized',pair:'mateo-case',stage:'recognized',lines:[{speaker:'mateo',text:'You left the sample record open instead of filling in a conclusion.'},{speaker:'case',text:'You asked me not to. I am trying to listen before I decide.'}]},
  {id:'mateo-case-trusted',pair:'mateo-case',stage:'trusted',lines:[{speaker:'mateo',text:'I know the crew wants an answer. I still cannot give them one from these readings.'},{speaker:'case',text:'Then I will tell them what we know, what we do not, and why we are waiting.'}]}
 ]},
 {id:'nicholas-forrest',signals:['exchange:nicholas-forrest-heading'],beats:[
  {id:'nicholas-forrest-recognized',pair:'nicholas-forrest',stage:'recognized',lines:[{speaker:'nicholas',text:'Forrest, your raw heading reached us. I can finally compare what the ship sent with what we received.'},{speaker:'forrest',text:'Then we have a real chain to follow. Do not let the relay call an acknowledgment a conversation.'}]}
 ]}
];
const validSignals=new Set(pairs.flatMap(pair=>pair.signals));
const validBeats=new Set(pairs.flatMap(pair=>pair.beats.map(beat=>beat.id)));
export type CrewRelationshipState={signals:string[];seenBeats:string[]};
export type CrewRelationshipResult={state:CrewRelationshipState;beats:CrewRelationshipBeat[];changed:boolean};
export const crewRelationshipCatalog=pairs;
export const initialCrewRelationships=():CrewRelationshipState=>({signals:[],seenBeats:[]});
export function restoreCrewRelationships(value:unknown):CrewRelationshipState{
 if(!value||typeof value!=='object')return initialCrewRelationships();
 const raw=value as {signals?:unknown;seenBeats?:unknown};
 const signals=Array.isArray(raw.signals)?[...new Set(raw.signals.filter((v):v is string=>typeof v==='string'&&validSignals.has(v)))]:[];
 const savedBeats=Array.isArray(raw.seenBeats)?[...new Set(raw.seenBeats.filter((v):v is string=>typeof v==='string'&&validBeats.has(v)))]:[];
 const signalSet=new Set(signals);
 const seenBeats=savedBeats.filter(id=>{const pair=pairs.find(candidate=>candidate.beats.some(beat=>beat.id===id));const beat=pair?.beats.find(candidate=>candidate.id===id);if(!pair||!beat)return false;const score=pair.signals.filter(signal=>signalSet.has(signal)).length;return score>=(beat.stage==='recognized'?1:2);});
 return {signals,seenBeats};
}
export function resolveCrewRelationships(value:unknown,newSignals:unknown):CrewRelationshipResult{
 const state=restoreCrewRelationships(value);
 const incoming=Array.isArray(newSignals)?newSignals.filter((v):v is string=>typeof v==='string'&&validSignals.has(v)):[];
 const signals=[...new Set([...state.signals,...incoming])];
 const seen=new Set(state.seenBeats);
 const beats:CrewRelationshipBeat[]=[];
 for(const pair of pairs){
  const score=pair.signals.filter(signal=>signals.includes(signal)).length;
  for(const beat of pair.beats){
   if(score>= (beat.stage==='recognized'?1:2)&&!seen.has(beat.id)){beats.push(beat);seen.add(beat.id);}
  }
 }
 const next={signals,seenBeats:[...seen]};
 return {state:next,beats,changed:signals.length!==state.signals.length||next.seenBeats.length!==state.seenBeats.length};
}
export function crewRelationshipProgress(value:unknown):number{
 const state=restoreCrewRelationships(value);
 const total=pairs.reduce((sum,pair)=>sum+pair.beats.length,0);
 return total?state.seenBeats.length/total:0;
}
