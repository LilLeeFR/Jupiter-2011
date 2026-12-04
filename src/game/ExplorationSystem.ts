export const explorationEntries = [
 {id:'transit-spine',name:'Transit Spine',source:'ENVIRONMENTAL SURVEY // CENTRAL SPINE',note:'The vessel’s main passage carries the same low vibration from end to end. Repeated access panels show signs of hurried maintenance, but the corridor itself offers no explanation for the interruption.'},
 {id:'crew-quarters',name:'Crew Quarters',source:'ENVIRONMENTAL SURVEY // HABITATION',note:'Personal bunks and storage make the compartment feel recently occupied. Small signs of routine remain, but the room does not establish who left or when.'},
 {id:'navigation',name:'Navigation',source:'ENVIRONMENTAL SURVEY // FLIGHT OPERATIONS',note:'The navigation stations retain their local displays while the ship-wide relay remains unavailable. A clean console is not proof that its last operator completed a handover.'},
 {id:'medical-bay',name:'Medical Bay',source:'ENVIRONMENTAL SURVEY // MEDICAL',note:'The treatment area is orderly in places and interrupted in others. Supplies are limited; the room records an operational condition, not a diagnosis of what happened to the crew.'},
 {id:'engineering',name:'Engineering',source:'ENVIRONMENTAL SURVEY // POWER & COOLANT',note:'The auxiliary distribution hardware and coolant bypass are physically separated. Their faults can be repaired in sequence, but the damage alone does not identify its cause.'},
 {id:'storage',name:'Storage',source:'ENVIRONMENTAL SURVEY // STORES',note:'Secured containers and spare equipment remain in their assigned racks. The inventory is incomplete, and no missing item can be tied to a particular person from this room alone.'},
 {id:'signal-lab',name:'Signal Lab',source:'ENVIRONMENTAL SURVEY // SIGNAL ANALYSIS',note:'The signal workstations preserve fragments of an interrupted analysis. The surviving equipment cannot distinguish a deliberate transmission from noise without corroborating evidence.'},
 {id:'command-deck',name:'Command Deck',source:'ENVIRONMENTAL SURVEY // FLIGHT CONTROL',note:'The forward control stations overlook the observation line. Local controls remain accessible, but the missing ship-wide response leaves the final command sequence uncertain.'},
 {id:'observation-gallery',name:'Forward Observation Gallery',source:'ENVIRONMENTAL SURVEY // FORWARD GALLERY',note:'The observation window frames the planet beyond the vessel. The gallery archive contains personal impressions and cached signal material; these are supplementary discoveries, not proof of a single explanation.'}
] as const;
export type ExplorationId=typeof explorationEntries[number]['id'];
export type ExplorationState={discovered:ExplorationId[]};
const ids=new Set<string>(explorationEntries.map(entry=>entry.id));
export const initialExploration=():ExplorationState=>({discovered:[]});
export function isExplorationId(value:unknown):value is ExplorationId{return typeof value==='string'&&ids.has(value);}
export function restoreExploration(value:unknown):ExplorationState{
 if(!value||typeof value!=='object')return initialExploration();
 const raw=(value as {discovered?:unknown}).discovered;
 if(!Array.isArray(raw))return initialExploration();
 return {discovered:[...new Set(raw.filter(isExplorationId))]};
}
export function discoverExploration(state:ExplorationState,id:unknown):ExplorationState{
 if(!isExplorationId(id)||state.discovered.includes(id))return state;
 const safe=restoreExploration(state);
 if(safe.discovered.includes(id))return state;
 return {discovered:[...safe.discovered,id]};
}
export function explorationProgress(state:ExplorationState):number{return restoreExploration(state).discovered.length/explorationEntries.length;}
export function explorationComplete(state:ExplorationState):boolean{return restoreExploration(state).discovered.length===explorationEntries.length;}
export function getExplorationEntry(id:unknown){return isExplorationId(id)?explorationEntries.find(entry=>entry.id===id)??null:null;}
