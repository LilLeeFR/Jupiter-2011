export const postgameFragments=[{id:'window-log',title:'THE WINDOW LOG',source:'OBSERVATION GALLERY // PERSONAL JOURNAL',body:'The final observation log contains no reliable explanation for the return signal. It records only a brief change in the star tracker, followed by a manual note: “The stars were right. The position was not.” The entry ends before the next scheduled check-in.',detail:'A quiet record of the last ordinary watch.'},{id:'flight-recorder',title:'RECORDER BUFFER 07',source:'FORWARD FLIGHT RECORDER // RECOVERED CACHE',body:'The buffer contains an incomplete sequence of relay handshakes and a short interval of missing telemetry. The missing interval is not reconstructed. No voice, identity or external origin can be authenticated from the surviving data.',detail:'An incomplete machine record with no verified sender.'},{id:'crew-memorial',title:'UNSENT CREW MEMORIAL',source:'OBSERVATION GALLERY // UNSENT DRAFT',body:'A draft memorial lists the crew by role rather than by outcome. The author left every final-status field blank. A final line asks that the archive remain open until every account can be heard.',detail:'A personal note that refuses to turn uncertainty into certainty.'},{id:'signal-echo',title:'THE RETURN PULSE',source:'OBSERVATION GALLERY // AUXILIARY ARRAY CACHE',body:'Once the gallery array receives stable power, a cached trace can be read. The return pulse is present in the buffer, but the surviving metadata cannot establish whether it originated aboard the ship, from an external source, or from a fault in the array itself. Its shape repeats once, then ends.',detail:'A signal trace recovered only after the observation array is stabilized.'}] as const;
export type PostgameFragmentId=typeof postgameFragments[number]['id'];
export type PostgameState={unlocked:boolean;recovered:PostgameFragmentId[]};
export function initialPostgame():PostgameState{return {unlocked:false,recovered:[]};}
export function isValidPostgameRecord(value:unknown,debriefComplete:boolean,galleryPowerComplete:boolean):value is PostgameState{
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 const v=value as Partial<PostgameState>;
 if(typeof v.unlocked!=='boolean'||!Array.isArray(v.recovered))return false;
 if(v.recovered.some(id=>!isPostgameFragmentId(id))||new Set(v.recovered).size!==v.recovered.length)return false;
 if(v.unlocked!==true&&v.recovered.length!==0)return false;
 if(v.unlocked===true&&debriefComplete!==true)return false;
 if(v.recovered.includes('signal-echo')&&galleryPowerComplete!==true)return false;
 return true;
}
export function restorePostgame(value:unknown,debriefComplete:boolean,galleryPowerComplete=false):PostgameState{
 if(!isValidPostgameRecord(value,debriefComplete,galleryPowerComplete))return initialPostgame();
 const v=value as PostgameState;
 return {unlocked:v.unlocked,recovered:[...v.recovered]};
}
export function unlockPostgame(state:PostgameState,debriefComplete:boolean):PostgameState{return debriefComplete===true?{...state,unlocked:true}:initialPostgame();}
export function isPostgameFragmentAvailable(id:unknown,debriefComplete:boolean,galleryPowerComplete:boolean):id is PostgameFragmentId{return debriefComplete===true&&isPostgameFragmentId(id)&&(id!=='signal-echo'||galleryPowerComplete===true);}
export function recoverPostgameFragment(state:PostgameState,id:PostgameFragmentId,debriefComplete:boolean,galleryPowerComplete=false):PostgameState{if(!state.unlocked||!isPostgameFragmentAvailable(id,debriefComplete,galleryPowerComplete)||state.recovered.includes(id))return state;return {...state,recovered:[...state.recovered,id]};}
export function postgameProgress(state:PostgameState):number{return state.recovered.length/postgameFragments.length;}
export function postgameComplete(state:PostgameState):boolean{return state.unlocked&&postgameFragments.every(f=>state.recovered.includes(f.id));}
export function getPostgameFragment(id:PostgameFragmentId){return postgameFragments.find(f=>f.id===id)!;}

export function isPostgameFragmentId(value:unknown):value is PostgameFragmentId{return typeof value==='string'&&postgameFragments.some(fragment=>fragment.id===value);}

export type ArchiveEpilogue={title:string;body:string;annotation:string;};
const archiveEpilogue:ArchiveEpilogue={
 title:'THE RECORD REMAINS OPEN',
 body:'The 2016 recovery closes this archive, not the incident. The selected campaign has one ending: Case D. Baker escapes in the pod. The remaining crew statuses are preserved exactly as the selected dossier records them: Forrest and Darren are presumed dead, Mateo is missing, Joseph remains disputed, and Nicholas remains ground-side. The surviving files cannot establish the origin of the return pulse. This report closes the record without creating alternate outcomes.',
 annotation:'FINAL ARCHIVE ANNOTATION // If the return pulse is heard again, preserve the recording. Do not answer it.'
};
export function getArchiveEpilogue(state:PostgameState,debriefComplete:boolean):ArchiveEpilogue|null{return debriefComplete===true&&postgameComplete(state)?{...archiveEpilogue}:null;}
