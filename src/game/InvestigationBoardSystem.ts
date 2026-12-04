import type {RecordingId} from './RecordingSystem.ts';
export type EvidenceId='maintenance-case'|RecordingId;
export type EvidenceItem={id:EvidenceId;title:string;source:string;summary:string;};
export const investigationEvidence:EvidenceItem[]=[
 {id:'maintenance-case',title:'SEALED MAINTENANCE CASE',source:'Crew quarters · physical evidence',summary:'A recovered maintenance packet documents an unexplained sensor discrepancy and a request to preserve raw system values.'},
 {id:'quarters-01',title:'FORREST WALDRON — PRIVATE NOTE',source:'Crew quarters · 2011-08-28 22:14',summary:'A second confirmation tone repeats after the cabin becomes quiet; the pilot initially suspects a relay echo.'},
 {id:'navigation-01',title:'MATEO ALGO — NAVIGATION NOTE',source:'Navigation · 2011-08-29 00:31',summary:'The star tracker returns an unrequested position. The feed is isolated and raw values are saved separately.'},
 {id:'medical-01',title:'JOSEPH BARTOLOZZI — MEDICAL REPORT',source:'Medical bay · 2011-08-29 02:08',summary:'A pressure sensor reports an opening while the door log reports a sealed door. Internal cameras are ordered to remain active.'},
 {id:'signal-01',title:'DARREN WATKINS — UNSENT TRANSMISSION',source:'Signal lab · 2011-08-29 03:42',summary:'The relay answers before a test pulse is complete, even with the local bus disconnected.'}
];
export type TheoryId='instrumentation'|'intrusion'|'signal';
export type Theory={id:TheoryId;title:string;summary:string;support:EvidenceId[];counter:EvidenceId[];};
export const investigationTheories:Theory[]=[
 {id:'instrumentation',title:'CASCADING INSTRUMENT FAILURE',summary:'Multiple independent faults may have produced a misleading pattern that the crew interpreted as a single event.',support:['maintenance-case','quarters-01','navigation-01','medical-01'],counter:['signal-01']},
 {id:'intrusion',title:'PHYSICAL COMPARTMENT BREACH',summary:'Conflicting pressure and door records could indicate an unrecorded physical access event aboard the vessel.',support:['maintenance-case','medical-01'],counter:['navigation-01','signal-01']},
 {id:'signal',title:'ANOMALOUS RETURN SIGNAL',summary:'The repeated tone, impossible navigation reference and premature relay response may share an external or unknown signal source.',support:['quarters-01','navigation-01','signal-01'],counter:[]}
];
export type EvidenceState={maintenanceCase:boolean;recordings:readonly RecordingId[];};
export function collectedEvidence(state:EvidenceState):EvidenceId[]{const ids:EvidenceId[]=[];if(state.maintenanceCase)ids.push('maintenance-case');for(const item of investigationEvidence)if(item.id!=='maintenance-case'&&state.recordings.includes(item.id as RecordingId))ids.push(item.id);return ids;}
export function theoryAssessment(theoryId:TheoryId,state:EvidenceState){const theory=investigationTheories.find(item=>item.id===theoryId)??investigationTheories[0],found=new Set(collectedEvidence(state));const support=theory.support.filter(id=>found.has(id)).length,counter=theory.counter.filter(id=>found.has(id)).length,missing=theory.support.length-support;return {support,counter,missing,available:found.size,complete:missing===0,confidence:support+counter===0?'NO EVIDENCE':counter>0?'CONTESTED':missing===0?'SUPPORTED BY RECOVERED FILES':'INCOMPLETE'};}
export function investigationComplete(state:EvidenceState){return collectedEvidence(state).length===investigationEvidence.length;}
export function evidenceProgress(state:EvidenceState){return collectedEvidence(state).length/investigationEvidence.length;}
