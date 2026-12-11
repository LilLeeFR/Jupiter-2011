import type {EngineeringState,FaultState} from './EngineeringSystem.ts';
export type FinalReviewFacts={evidenceComplete:boolean;chronologyComplete:boolean;debriefComplete:boolean;galleryPowerComplete:boolean;postgameFragmentsRecovered:number;postgameFragmentsRequired:number;};
export type IncidentBeatFacts={reviewed:readonly string[];firstContactReview?:{completed:readonly string[]}};
export type MissionFacts={terminalRead:boolean;evidenceRecovered:boolean;recordingsRecovered:number;recordingsRequired:number;podRecordRecovered:boolean;incidentArchiveAccessed:boolean;incidentBeats?:IncidentBeatFacts;firstContactReview?:{completed:readonly string[]};engineering:EngineeringState;faults:FaultState;finalReview?:FinalReviewFacts;};
export type MissionStage={id:'diagnostics'|'evidence'|'fuse'|'auxiliary'|'coolant'|'life-support'|'relay'|'transmissions'|'pod-record'|'incident-archive'|'first-contact'|'ambush'|'survival'|'investigation'|'complete';title:string;objective:string;progress:number;total:number;complete:boolean;};
const incidentSequence=['first-contact','ambush','survival'] as const;
const firstContactPasses=['location-anchor','subject-reference','time-uncertainty'] as const;
function boundedCount(value:number,maximum:number,fallback=0):number{return Number.isFinite(value)?Math.max(0,Math.min(Math.max(0,maximum),Math.floor(value))):fallback;}
function contiguousProgress<T extends string>(raw:unknown,sequence:readonly T[]):T[]{
 if(!Array.isArray(raw))return [];
 const supplied=new Set(raw.filter((value):value is T=>typeof value==='string'&&(sequence as readonly string[]).includes(value)));
 const completed:T[]=[];
 for(const id of sequence){if(!supplied.has(id))break;completed.push(id);}
 return completed;
}
function incidentObjective(facts:MissionFacts):MissionStage|null{
 const reviewed=contiguousProgress(facts?.incidentBeats?.reviewed,incidentSequence);
 const next=incidentSequence[reviewed.length];
 if(!next)return null;
 if(next==='first-contact'){
  const completed=contiguousProgress(facts?.firstContactReview?.completed,firstContactPasses);
  if(completed.length<firstContactPasses.length){
   const names={ 'location-anchor':'LOCATION ANCHOR','subject-reference':'SUBJECT REFERENCE','time-uncertainty':'TIME & SEQUENCE LIMIT' } as const;
   const instructions={
    'location-anchor':'At the gallery analysis bench, verify the dossier’s Camera Room location reference. Preserve the stated location relation only.',
    'subject-reference':'Verify Darren Watkins Jr.’s named identity and listed crew role. Do not infer what he did or saw.',
    'time-uncertainty':'Mark the incident time and complete sequence as unresolved; the selected dossier does not supply either.'
   } as const;
   const pass=firstContactPasses[completed.length];
   return {id:'first-contact',title:'FIRST CONTACT // '+names[pass],objective:instructions[pass],progress:completed.length,total:firstContactPasses.length+1,complete:false};
  }
 }
 const labels={
  'first-contact':['FIRST CONTACT // CAMERA ROOM RECORD','The three ordered analysis passes are complete. Proceed to the First Contact archive station and review the source-qualified reconstruction. The selected dossier places Darren outside the Camera Room but does not supply a complete sequence.'],
  ambush:['AMBUSH // SIGNAL INTERRUPTION RECORD','Proceed to the Signal Lab and review the Ambush reconstruction. The selected dossier records Joseph and seven Keis, followed by a communications loss; exact actions and timing remain unresolved.'],
  survival:['SURVIVAL // ARMORY AND ESCAPE POD RECORD','Proceed to the Armory and review the Survival reconstruction. The selected dossier places Case near the armory and records an escape-pod departure.']
 } as const;
 const [title,objective]=labels[next];
 const progress=next==='first-contact'?firstContactPasses.length:reviewed.length;
 const total=next==='first-contact'?firstContactPasses.length+1:incidentSequence.length;
 return {id:next,title,objective,progress,total,complete:false};
}
export function missionStage(facts:MissionFacts):MissionStage{
 // Four crew transmissions are a fixed campaign requirement. Missing, malformed or undersized legacy-save values must never erase this objective.
 const required=Math.max(4,boundedCount(facts?.recordingsRequired,100,4));
 const recordings=boundedCount(facts?.recordingsRecovered,required);
 if(facts?.terminalRead!==true)return {id:'diagnostics',title:'RECOVERY // DIAGNOSTICS',objective:'Investigate the communications terminal and read the local diagnostics.',progress:0,total:1,complete:false};
 if(facts?.evidenceRecovered!==true)return {id:'evidence',title:'INVESTIGATION // MAINTENANCE CASE',objective:'Recover the sealed maintenance case and inspect its evidence.',progress:0,total:1,complete:false};
 if(facts?.faults?.fuseInstalled!==true)return {id:'fuse',title:'ENGINEERING // AUXILIARY BUS',objective:'Locate the failed auxiliary fuse and install a replacement.',progress:0,total:1,complete:false};
 if(facts?.engineering?.auxiliary!==true)return {id:'auxiliary',title:'ENGINEERING // AUXILIARY BUS',objective:'Restore auxiliary distribution in engineering.',progress:0,total:1,complete:false};
 if(facts?.faults?.coolantFlow!==true)return {id:'coolant',title:'ENGINEERING // COOLANT',objective:'Open the coolant bypass valve and restore flow.',progress:0,total:1,complete:false};
 if(facts?.engineering?.lifeSupport!==true)return {id:'life-support',title:'LIFE SUPPORT // REGULATOR',objective:'Stabilize the life-support regulator.',progress:0,total:1,complete:false};
 if(facts?.engineering?.relay!==true)return {id:'relay',title:'COMMUNICATIONS // RELAY',objective:'Bring the outbound communications relay online.',progress:0,total:1,complete:false};
 if(recordings<required)return {id:'transmissions',title:'INVESTIGATION // CREW TRANSMISSIONS',objective:'Recover the remaining crew transmissions and reconstruct the final hours.',progress:recordings,total:required,complete:false};
 if(facts?.podRecordRecovered!==true)return {id:'pod-record',title:'LOWER DECK // ESCAPE POD RECORD',objective:'Take the elevator to the lower deck and preserve the escape-pod launch checklist fragment in the Escape Pod Bay.',progress:0,total:1,complete:false};
 if(facts?.incidentArchiveAccessed!==true)return {id:'incident-archive',title:'INCIDENT REVIEW // ARCHIVE TERMINAL',objective:'Proceed to the forward observation gallery and activate the incident reconstruction terminal. Review the source-qualified chronology from the physical archive station.',progress:0,total:1,complete:false};
 const incidentStage=incidentObjective(facts);
 if(incidentStage)return incidentStage;
 const review=facts?.finalReview;
 const safeReview=review??{evidenceComplete:false,chronologyComplete:false,debriefComplete:false,galleryPowerComplete:false,postgameFragmentsRecovered:0,postgameFragmentsRequired:4};
 const fragmentRequired=Math.max(4,boundedCount(safeReview.postgameFragmentsRequired,100,4));
 const fragmentRecovered=boundedCount(safeReview.postgameFragmentsRecovered,fragmentRequired);
 const gates=[safeReview.evidenceComplete===true,safeReview.chronologyComplete===true,safeReview.debriefComplete===true,safeReview.galleryPowerComplete===true];
 const progress=gates.filter(Boolean).length+fragmentRecovered,total=gates.length+fragmentRequired;
 if(!gates.every(Boolean)||fragmentRecovered<fragmentRequired)return {id:'investigation',title:'INVESTIGATION // FINAL REVIEW',objective:'Complete the evidence review, examine all 11 chronology entries, seal the final debrief, restore the observation array and preserve every post-incident archive fragment.',progress,total,complete:false};
 return {id:'complete',title:'INVESTIGATION // RECOVERY COMPLETE',objective:'The final debrief is sealed and all post-incident archive fragments are preserved. The recovery record is complete.',progress:required,total:required,complete:true};
}
export function missionProgress(facts:MissionFacts){const stage=missionStage(facts);return stage.total?Math.min(1,stage.progress/stage.total):0;}
