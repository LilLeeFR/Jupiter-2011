import {isCutsceneId,type CutsceneId} from './CinematicDirectorSystem.ts';
export function restoreCutsceneHistory(value:unknown):CutsceneId[]{if(!Array.isArray(value))return [];return [...new Set(value.filter(isCutsceneId))];}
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
  ['incident-reconstruction',facts.incidentReviewReady===true],
  ['final-archive-ending',facts.postgameArchiveComplete===true]
 ];
 return eligible.find(([id,ready])=>ready&&!seen.includes(id))?.[0]??null;
}
