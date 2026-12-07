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

export type PendingCutsceneFacts={started:boolean;maintenanceCaseRecovered:boolean;lifeSupportStable:boolean;relayOnline:boolean;allRecordingsRecovered:boolean;podRecordRecovered?:boolean;incidentReviewReady:boolean;postgameArchiveComplete?:boolean};
export function resolvePendingCutscene(history:unknown,facts:PendingCutsceneFacts):CutsceneId|null{
 if(facts?.started!==true)return null;
 const seen=restoreCutsceneHistory(history);
 const prelaunchEligible=!seen.includes('recovery-opening');
 const eligible:readonly [CutsceneId,boolean][]=[
  ['mission-planning',prelaunchEligible],
  ['crew-announcement',prelaunchEligible],
  ['launch-and-orbit',prelaunchEligible],
  ['recovery-opening',true],
  ['maintenance-case-review',facts.maintenanceCaseRecovered===true],
  ['life-support-stable',facts.lifeSupportStable===true],
  ['relay-return',facts.relayOnline===true],
  ['archive-reconstruction',facts.allRecordingsRecovered===true&&facts.podRecordRecovered===true],
  ['first-contact-reconstruction',facts.incidentReviewReady===true],
  ['ambush-reconstruction',facts.incidentReviewReady===true],
  ['survival-reconstruction',facts.incidentReviewReady===true],
  ['final-archive-ending',facts.postgameArchiveComplete===true]
 ];
 return eligible.find(([id,ready])=>ready&&!seen.includes(id))?.[0]??null;
}
