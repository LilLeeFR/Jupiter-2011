import type {Recording} from './RecordingSystem.ts';
import {getTimelineEvent} from './MissionTimelineSystem.ts';

export type PreIncidentEvidenceContext={
 heading:string;
 description:string;
 caveat:string;
 records:Recording[];
};

function timestampValue(value:string):number|null{
 const parts=value.trim().replace(' // ',' ').replace(' · ',' ').split(/\s+/);
 if(parts.length<2||!/^\d{4}-\d{2}-\d{2}$/.test(parts[0])||! /^\d{2}:\d{2}(?::\d{2})?$/.test(parts[1]))return null;
 const time=parts[1].length===5?parts[1]+':00':parts[1];
 const parsed=Date.parse(parts[0]+'T'+time+'Z');
 return Number.isFinite(parsed)?parsed:null;
}

/**
 * Shows recovered recorder notes that predate the dossier's incident recording.
 * This is a temporal comparison only; it does not claim that the notes prove,
 * explain, or directly document the incident event.
 */
export function resolvePreIncidentEvidenceContext(
 eventId:string,
 recovered:readonly Recording[]
):PreIncidentEvidenceContext|null{
 if(eventId!=='incident-recording')return null;
 const event=getTimelineEvent(eventId);
 if(!event)return null;
 const eventTime=timestampValue(event.date);
 if(eventTime===null)return null;
 const records=recovered
  .filter(record=>{
   const value=timestampValue(record.timestamp);
   return value!==null&&value<eventTime;
  })
  .slice()
  .sort((a,b)=>(timestampValue(a.timestamp)??0)-(timestampValue(b.timestamp)??0));
 if(!records.length)return null;
 return {
  heading:'RECOVERED ANOMALY REPORTS // BEFORE INCIDENT RECORDING',
  description:records.length===1?'One recovered crew record carries a timestamp earlier than the dossier’s 07:30 incident recording. It preserves a separate observation from one ship system.':records.length+' recovered crew records carry timestamps earlier than the dossier’s 07:30 incident recording. They preserve separate observations from different ship systems.',
  caveat:'TEMPORAL CONTEXT ONLY: these records do not establish a shared cause, prove the incident sequence, or verify what happened during the recording. Their device timestamps and source limitations remain independent.',
  records
 };
}
