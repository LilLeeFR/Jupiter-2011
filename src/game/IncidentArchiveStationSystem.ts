export type IncidentArchiveStationState={accessed:boolean};
export function initialIncidentArchiveStation():IncidentArchiveStationState{return {accessed:false};}
export function restoreIncidentArchiveStation(value:unknown):IncidentArchiveStationState{
 if(!value||typeof value!=='object')return initialIncidentArchiveStation();
 return (value as {accessed?:unknown}).accessed===true?{accessed:true}:initialIncidentArchiveStation();
}
/** The physical archive terminal can only be commissioned after all five primary records are preserved. */
export function activateIncidentArchiveStation(state:IncidentArchiveStationState,archiveComplete:boolean):IncidentArchiveStationState{
 const safe=restoreIncidentArchiveStation(state);
 if(safe.accessed||archiveComplete!==true)return safe;
 return {accessed:true};
}
