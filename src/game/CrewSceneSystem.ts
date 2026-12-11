import type {CrewTaskEvent} from './CrewTaskResponseSystem.ts';
type CrewEchoId='case-echo'|'nicholas-echo'|'forrest-echo'|'mateo-echo'|'darren-echo'|'joseph-echo';
export type CrewSceneLine={speaker:'case'|'nicholas'|'forrest'|'mateo'|'darren'|'joseph';text:string};
export type CrewScene={id:string;event:CrewTaskEvent;members:readonly [CrewEchoId,CrewEchoId];lines:readonly [CrewSceneLine,CrewSceneLine];variant:'standard'|'auxiliary-first'|'coolant-first'|'life-support-first'|'relay-first'};
export type CrewSceneState={events:CrewTaskEvent[];played:string[]};
const events:CrewTaskEvent[]=['diagnostics-read','maintenance-case-recovered','first-transmission-recovered','fuse-restored','auxiliary-online','coolant-restored','life-support-online','relay-online','signal-recording'];
const validEvents=new Set<string>(events);
const validIds=new Set<string>(['case-echo','nicholas-echo','forrest-echo','mateo-echo','darren-echo','joseph-echo']);
const catalog:readonly CrewScene[]=[
{id:'diagnostics-channel-check',event:'diagnostics-read',members:['case-echo','nicholas-echo'],variant:'standard',lines:[{speaker:'case',text:'The first snapshot is ugly, but it is our baseline. Do not clean it up just because the numbers look wrong.'},{speaker:'nicholas',text:'Copy that. I am keeping Mission Control's receipt on a separate channel. Until the relay is back, I cannot tell you whether silence means no reply or no path for it to reach us.'}]},
{id:'maintenance-packet-chain',event:'maintenance-case-recovered',members:['case-echo','darren-echo'],variant:'standard',lines:[{speaker:'case',text:'The packet says the original values survived. Keep every repair note beside them. I do not want a neat report that hides a bad day.'},{speaker:'darren',text:'Got it. Raw fault record stays untouched; work log gets its own page. If we have to retrace this later, the order will still be there.'}]},
{id:'first-transmission-review',event:'first-transmission-recovered',members:['forrest-echo','mateo-echo'],variant:'standard',lines:[{speaker:'forrest',text:'One voice record. No full reply. That is not enough to call it a lost contact, not yet.'},{speaker:'mateo',text:'I'll line up the timestamp with the nav sample. It may give us a direction, Forrest, but it cannot tell the whole story.'}]},
{id:'fuse-team-check',event:'fuse-restored',members:['case-echo','darren-echo'],variant:'standard',lines:[{speaker:'case',text:'Darren, keep the replacement record beside the original fault reading. I want the change trace intact.'},{speaker:'darren',text:'Already logged. I will watch the bus before we put the next load on it.'}]},
{id:'auxiliary-load-check',event:'auxiliary-online',members:['case-echo','darren-echo'],variant:'standard',lines:[{speaker:'case',text:'Auxiliary is carrying the load. Tell me the maintenance trace agrees before we move on.'},{speaker:'darren',text:'It agrees so far. Current is steady; coolant is still a question mark. I am not signing off early.'}]},
{id:'coolant-sequence-review',event:'coolant-restored',members:['darren-echo','case-echo'],variant:'auxiliary-first',lines:[{speaker:'darren',text:'Auxiliary is online and coolant flow is back. I am checking the pressure under load before I sign off.'},{speaker:'case',text:'Keep both readings together. The order of those repairs matters to the record.'}]},
{id:'life-support-handoff',event:'life-support-online',members:['mateo-echo','case-echo'],variant:'life-support-first',lines:[{speaker:'mateo',text:'Life support is responding. The regulator numbers still need to match the medical samples; I want both before I call this stable.'},{speaker:'case',text:'Keep the original values. A restored system does not tell us what happened to the crew.'}]},
{id:'life-support-engineering-handoff',event:'life-support-online',members:['darren-echo','mateo-echo'],variant:'standard',lines:[{speaker:'darren',text:'Regulator is taking the load. Give me one more pressure cycle. I have seen a line look fine right up until it isn't.'},{speaker:'mateo',text:'I will compare that cycle with the medical sample timestamps. If the readings disagree, we keep both records instead of smoothing them into one result.'}]},
{id:'relay-navigation-check',event:'relay-online',members:['joseph-echo','forrest-echo'],variant:'relay-first',lines:[{speaker:'joseph',text:'Relay is live. The return is isolated from our outbound test; I want to know what came back, not what we sent.'},{speaker:'forrest',text:'Good. I will use the raw heading. The filtered display has been too eager to tell us what it thinks we should see.'}]},
{id:'signal-record-chain',event:'signal-recording',members:['forrest-echo','joseph-echo'],variant:'standard',lines:[{speaker:'forrest',text:'The recording timestamp lines up with the navigation trace. That still does not establish where the return came from.'},{speaker:'joseph',text:'Agreed. Preserve the original file and leave the source unresolved.'}]}
];
export const crewSceneCatalog=catalog;
export const initialCrewSceneState=():CrewSceneState=>({events:[],played:[]});
export function restoreCrewSceneState(value:unknown):CrewSceneState{
 if(!value||typeof value!=='object')return initialCrewSceneState();
 const raw=value as {events?:unknown;played?:unknown};
 const safeEvents=Array.isArray(raw.events)?raw.events.filter((v):v is CrewTaskEvent=>typeof v==='string'&&validEvents.has(v)): [];
 const safePlayed=Array.isArray(raw.played)?raw.played.filter((v):v is string=>typeof v==='string'&&catalog.some(x=>x.id===v)):[];
 return {events:[...new Set(safeEvents)],played:[...new Set(safePlayed)]};
}
function chooseVariant(scene:CrewScene,ordered:CrewTaskEvent[]):CrewScene['variant']{
 if(scene.event==='coolant-restored')return ordered.indexOf('auxiliary-online')>=0&&ordered.indexOf('auxiliary-online')<ordered.indexOf('coolant-restored')?'auxiliary-first':'coolant-first';
 if(scene.event==='life-support-online')return ordered.indexOf('relay-online')>=0&&ordered.indexOf('relay-online')<ordered.indexOf('life-support-online')?'relay-first':'life-support-first';
 if(scene.event==='relay-online')return ordered.indexOf('life-support-online')>=0&&ordered.indexOf('life-support-online')<ordered.indexOf('relay-online')?'life-support-first':'relay-first';
 return 'standard';
}
function contextualLines(scene:CrewScene,variant:CrewScene['variant']):CrewScene['lines']{
 if(scene.event==='coolant-restored'&&variant==='coolant-first')return [
  {speaker:'darren',text:'Coolant flow returned before the auxiliary load check. I am keeping the pressure trace separate until the bus test is complete.'},
  {speaker:'case',text:'Then the record needs that order exactly. We will compare the regulator response again after the auxiliary bus is carrying load.'}
 ];
 if(scene.event==='life-support-online'&&variant==='relay-first')return [
  {speaker:'mateo',text:'The relay return was already moving before the regulator stabilized. I have kept those readings in separate files.'},
  {speaker:'case',text:'Good. Life support is responding now, but the earlier signal remains unexplained. Do not merge the two records.'}
 ];
 if(scene.event==='relay-online'&&variant==='life-support-first')return [
  {speaker:'joseph',text:'Life support was stabilized before this relay test. I have marked the sequence so the return trace cannot be mistaken for a regulator fault.'},
  {speaker:'forrest',text:'I will compare the raw return against the uncorrected heading and keep the earlier system readings attached.'}
 ];
 return scene.lines;
}
export function resolveCrewScenes(encountered:readonly string[],value:unknown,newEvent?:unknown):{state:CrewSceneState;scenes:CrewScene[]}{
 const state=restoreCrewSceneState(value);
 if(typeof newEvent==='string'&&validEvents.has(newEvent)&&!state.events.includes(newEvent as CrewTaskEvent))state.events.push(newEvent as CrewTaskEvent);
 const available=catalog.filter(scene=>state.events.includes(scene.event)&&!state.played.includes(scene.id)&&scene.members.every(id=>validIds.has(id)&&encountered.includes(id)));
 const scenes=available.map(scene=>{const variant=chooseVariant(scene,state.events);return {...scene,variant,lines:contextualLines(scene,variant)};});
 state.played.push(...scenes.map(scene=>scene.id));
 return {state,scenes};
}
export function requeueUndeliveredCrewScenes(value:unknown,playedBefore:unknown):CrewSceneState{
 const current=restoreCrewSceneState(value);
 const previous=restoreCrewSceneState({events:current.events,played:playedBefore});
 return {events:current.events,played:previous.played};
}
export function crewSceneProgress(value:unknown):number{return restoreCrewSceneState(value).played.length/catalog.length;}
