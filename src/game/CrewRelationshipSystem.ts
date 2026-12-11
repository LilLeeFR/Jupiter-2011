export type CrewRelationshipSpeaker='case'|'forrest'|'mateo'|'darren'|'joseph'|'nicholas';
export type CrewRelationshipLine={speaker:CrewRelationshipSpeaker;text:string};
export type CrewRelationshipBeat={id:string;pair:string;stage:'recognized'|'trusted';lines:readonly [CrewRelationshipLine,CrewRelationshipLine]};
type PairDefinition={id:string;signals:readonly string[];beats:readonly CrewRelationshipBeat[]};
const pairs:readonly PairDefinition[]=[
 {id:'case-darren',signals:['exchange:case-darren-checkback','scene:maintenance-packet-chain','scene:fuse-team-check','scene:auxiliary-load-check','scene:coolant-sequence-review','task:maintenance-case-recovered','task:fuse-restored','task:auxiliary-online','task:coolant-restored'],beats:[
  {id:'case-darren-recognized',pair:'case-darren',stage:'recognized',lines:[{speaker:'case',text:'You never let me call a repair finished until the raw reading agrees.'},{speaker:'darren',text:'Because you make me prove it. Took me a while to understand that is not the same as doubting me.'}]},
  {id:'case-darren-trusted',pair:'case-darren',stage:'trusted',lines:[{speaker:'case',text:'I used to think your checklists were slowing the whole ship down.'},{speaker:'darren',text:'And I thought you trusted paper more than people. Turns out we both just want the next shift to know what really happened.'}]}
 ]},
 {id:'forrest-joseph',signals:['exchange:forrest-joseph-raw-trace','scene:first-transmission-review','scene:relay-navigation-check','scene:signal-record-chain','task:first-transmission-recovered','task:relay-online','task:signal-recording'],beats:[
  {id:'forrest-joseph-recognized',pair:'forrest-joseph',stage:'recognized',lines:[{speaker:'forrest',text:'You kept the ugly trace. Knew you would not let the filter make the call for us.'},{speaker:'joseph',text:'And you kept the heading before correction. Now we can argue about the same numbers.'}]},
  {id:'forrest-joseph-trusted',pair:'forrest-joseph',stage:'trusted',lines:[{speaker:'forrest',text:'If that display shifts again, send me the raw capture first. I am not steering off a pretty lie.'},{speaker:'joseph',text:'You’ll have it. I’d rather spend an hour arguing over the real trace than one second trusting a bad filter.'}]}
 ]},
 {id:'case-nicholas',signals:['scene:diagnostics-channel-check','task:diagnostics-read'],beats:[
  {id:'case-nicholas-recognized',pair:'case-nicholas',stage:'recognized',lines:[{speaker:'case',text:'You kept Mission Control’s receipt separate from the ship snapshot. Finally, two ends of the same conversation.'},{speaker:'nicholas',text:'And neither gets to speak for the other. I will keep our ground log intact, even if it makes the picture messier.'}]},
  {id:'case-nicholas-trusted',pair:'case-nicholas',stage:'trusted',lines:[{speaker:'nicholas',text:'If the channel drops again, I will tell you what reached us. No guessing from this end.'},{speaker:'case',text:'Good. Give me the truth as it arrives, not the version that makes us feel better.'}]}
 ]},
 {id:'darren-mateo',signals:['scene:life-support-engineering-handoff','task:coolant-restored','task:life-support-online'],beats:[
  {id:'darren-mateo-recognized',pair:'darren-mateo',stage:'recognized',lines:[{speaker:'darren',text:'You keep checking my pressure cycles against those medical samples. It is annoying. It is also why I trust your read.'},{speaker:'mateo',text:'A clean chart is useless if the measurement is wrong. I’d rather be late and right about what we actually saw.'}]},
  {id:'darren-mateo-trusted',pair:'darren-mateo',stage:'trusted',lines:[{speaker:'mateo',text:'Regulator is holding. That earlier sample still bothers me; the numbers do not line up.'},{speaker:'darren',text:'Then the fault stays open in my log. We can trust the repair without pretending we understand what broke first.'}]}
 ]},
 {id:'mateo-case',signals:['exchange:mateo-case-evidence-chain','scene:life-support-handoff','task:life-support-online'],beats:[
  {id:'mateo-case-recognized',pair:'mateo-case',stage:'recognized',lines:[{speaker:'mateo',text:'You left the sample record blank where the conclusion should go. Most people would have filled it in.'},{speaker:'case',text:'You asked me not to. I’m trying to get better at listening before I decide what it means.'}]},
  {id:'mateo-case-trusted',pair:'mateo-case',stage:'trusted',lines:[{speaker:'mateo',text:'I know everyone wants me to name the cause. These readings do not let me do that.'},{speaker:'case',text:'Then that is what I will tell them. They deserve the uncertainty, too.'}]}
 ]},
 {id:'nicholas-forrest',signals:['exchange:nicholas-forrest-heading'],beats:[
  {id:'nicholas-forrest-recognized',pair:'nicholas-forrest',stage:'recognized',lines:[{speaker:'nicholas',text:'Forrest, your uncorrected heading made it through. Now I can compare what you sent with what we actually received.'},{speaker:'forrest',text:'Then we have a chain, not a guess. Just do not let the relay turn an automatic acknowledgment into a conversation.'}]}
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
