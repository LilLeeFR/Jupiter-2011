import {isCutsceneId,type CutsceneId} from './CinematicDirectorSystem.ts';
const legacyIncidentSequence:readonly CutsceneId[]=['first-contact-reconstruction','ambush-reconstruction','survival-reconstruction'];
export function restoreCutsceneHistory(value:unknown):CutsceneId[]{
 if(!Array.isArray(value))return [];
 const restored=new Set<CutsceneId>(value.filter(isCutsceneId));
 // Saves that completed the original combined incident reconstruction have already
 // completed this narrative beat. Do not replay the expanded sequence on those saves.
 if(restored.has('incident-reconstruction'))for(const id of legacyIncidentSequence)restored.add(id);
 return [...restored];
}
export function hasSeenCutscene(history:unknown,id:CutsceneId):boolean{return restoreCutsceneHistory(history).includes(id);}
export function markCutsceneSeen(history:unknown,id:CutsceneId):CutsceneId[]{const safe=restoreCutsceneHistory(history);return safe.includes(id)?safe:[...safe,id];}

export function recordCutsceneCompletion(history:unknown,id:CutsceneId,completed:boolean):CutsceneId[]{return completed?markCutsceneSeen(history,id):restoreCutsceneHistory(history);}

export type PendingCutsceneFacts={started:boolean;maintenanceCaseRecovered:boolean;lifeSupportStable:boolean;relayOnline:boolean;allRecordingsRecovered:boolean;podRecordRecovered?:boolean;incidentReviewReady:boolean;postgameArchiveComplete?:boolean;debriefComplete?:boolean;crewEraComplete?:boolean};
export function resolvePendingCutscene(history:unknown,facts:PendingCutsceneFacts):CutsceneId|null{
 if(facts?.started!==true)return null;
 const seen=restoreCutsceneHistory(history);
 const prelaunchEligible=!seen.includes('recovery-opening');
 const recoveryOpeningSeen=seen.includes('recovery-opening');
 const maintenanceReviewSeen=seen.includes('maintenance-case-review');
 const lifeSupportSceneSeen=seen.includes('life-support-stable');
 const relaySceneSeen=seen.includes('relay-return');
 const archiveSceneSeen=seen.includes('archive-reconstruction');
 const eligible:readonly [CutsceneId,boolean][]=[
  ['mission-planning',prelaunchEligible],
  ['crew-announcement',prelaunchEligible],
  ['launch-and-orbit',prelaunchEligible],
  ['recovery-opening',facts.crewEraComplete!==false],
  ['maintenance-case-review',recoveryOpeningSeen&&facts.maintenanceCaseRecovered===true],
  ['life-support-stable',maintenanceReviewSeen&&facts.lifeSupportStable===true],
  ['relay-return',lifeSupportSceneSeen&&facts.relayOnline===true],
  ['archive-reconstruction',relaySceneSeen&&facts.allRecordingsRecovered===true&&facts.podRecordRecovered===true&&facts.incidentReviewReady===true],
  ['final-archive-ending',archiveSceneSeen&&facts.debriefComplete===true&&facts.postgameArchiveComplete===true]
 ];
 return eligible.find(([id,ready])=>ready&&!seen.includes(id))?.[0]??null;
}

/** Resume only the scene that campaign prerequisites currently identify as next. */
export function resolveResumableCutscene(history:unknown,facts:PendingCutsceneFacts,resumeId:unknown):CutsceneId|null{
 if(!isCutsceneId(resumeId))return null;
 const pending=resolvePendingCutscene(history,facts);
 return pending===resumeId?resumeId:null;
}
