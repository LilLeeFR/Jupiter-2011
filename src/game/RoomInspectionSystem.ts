export const roomInspectionEntries=[
 {id:'armory-rack-audit',room:'ARMORY',title:'Rack seal audit',note:'Two rack seals retain matching inspection punches, but the adjacent issue ledger is incomplete. The physical seals establish that the mounts were checked; they do not establish whether equipment was removed before or during the incident.'},
 {id:'cargo-restraint-audit',room:'CARGO BAY',title:'Restraint rail inspection',note:'The restraint rail is locked at an intermediate position and its floor marks show repeated loading contact. The marks are consistent with handling, but without a signed manifest they cannot identify the container or operator.'},
 {id:'security-buffer-audit',room:'SECURITY',title:'Console buffer inspection',note:'The local security console retains a partial buffer while the central event index is unavailable. Its missing interval is a limit of the surviving record, not proof that no access event occurred.'},
 {id:'airlock-seal-audit',room:'AIRLOCK',title:'Inner seal inspection',note:'The inner hatch seal is intact in the present state, while the cycle recorder preserves an incomplete pressure transition. Current seal condition cannot reconstruct the earlier pressure boundary or identify a passage.'},
 {id:'escape-pod-checklist',room:'ESCAPE POD BAY',title:'Launch checklist fragment',note:'A checklist sleeve remains clipped to the selected pod station. Its surviving checks document preparation, but the sleeve is not a second launch record and does not change the established single-survivor outcome.'},
 {id:'auxiliary-bus-audit',room:'AUXILIARY POWER',title:'Distribution bus inspection',note:'The isolated bus carries later maintenance marks around its restored feed. Those marks describe repair work after the fault was found; they cannot establish the exact power state during the original interruption.'}
] as const;
export type RoomInspectionId=typeof roomInspectionEntries[number]['id'];
export type RoomInspectionState={inspected:RoomInspectionId[]};
const inspectionIds=new Set<string>(roomInspectionEntries.map(entry=>entry.id));
export const initialRoomInspection=():RoomInspectionState=>({inspected:[]});
export function restoreRoomInspection(value:unknown):RoomInspectionState{
 if(!value||typeof value!=='object')return initialRoomInspection();
 const raw=(value as {inspected?:unknown}).inspected;
 if(!Array.isArray(raw))return initialRoomInspection();
 return {inspected:[...new Set(raw.filter((id):id is RoomInspectionId=>typeof id==='string'&&inspectionIds.has(id)))]};
}
export function inspectRoomEvidence(state:RoomInspectionState,id:unknown):RoomInspectionState{
 if(typeof id!=='string'||!inspectionIds.has(id))return state;
 const safe=restoreRoomInspection(state);
 if(safe.inspected.includes(id as RoomInspectionId))return state;
 return {inspected:[...safe.inspected,id as RoomInspectionId]};
}
export function getRoomInspection(id:unknown){
 return typeof id==='string'?roomInspectionEntries.find(entry=>entry.id===id)??null:null;
}
export function roomInspectionProgress(state:RoomInspectionState):number{return restoreRoomInspection(state).inspected.length/roomInspectionEntries.length;}
export function roomInspectionComplete(state:RoomInspectionState):boolean{return restoreRoomInspection(state).inspected.length===roomInspectionEntries.length;}
