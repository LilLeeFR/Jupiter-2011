import type {TheoryId} from './InvestigationBoardSystem.ts';
export type DebriefStep='evidence'|'chronology'|'assessment'|'closing';
export type DebriefState={step:DebriefStep;visited:DebriefStep[];closed:boolean;};
export const debriefSteps:DebriefStep[]=['evidence','chronology','assessment','closing'];
export function initialDebrief():DebriefState{return {step:'evidence',visited:[],closed:false};}
export function isValidDebriefRecord(value:unknown):value is DebriefState{
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 const v=value as Partial<DebriefState>;
 if(!Array.isArray(v.visited)||v.visited.some(step=>typeof step!=='string'||!debriefSteps.includes(step as DebriefStep)))return false;
 const visited=v.visited as DebriefStep[];
 if(new Set(visited).size!==visited.length||visited.some((step,index)=>debriefSteps[index]!==step))return false;
 const expectedStep=debriefSteps[Math.min(visited.length,debriefSteps.length-1)]!;
 const expectedClosed=visited.length===debriefSteps.length;
 return v.step===expectedStep&&v.closed===expectedClosed;
}
export function restoreDebrief(value:unknown):DebriefState{
 if(!isValidDebriefRecord(value))return initialDebrief();
 return {step:value.step,visited:[...value.visited],closed:value.closed};
}
export function advanceDebrief(state:DebriefState,archiveComplete:boolean,chronologyComplete=false):DebriefState{if(state.closed||!archiveComplete||(state.step==='chronology'&&!chronologyComplete))return state;const visited=state.visited.includes(state.step)?state.visited:[...state.visited,state.step],index=debriefSteps.indexOf(state.step);if(index<0)return initialDebrief();if(index===debriefSteps.length-1)return {...state,visited,closed:true};return {...state,visited,step:debriefSteps[index+1]};}
export function debriefProgress(state:DebriefState){return (state.visited.length+(state.closed&&!state.visited.includes('closing')?1:0))/debriefSteps.length;}
export type DebriefReport={title:string;finding:string;counterpoint:string;closing:string;};
const reports:Record<TheoryId,DebriefReport>={
 instrumentation:{title:'CASCADING INSTRUMENT FAILURE',finding:'The recovered files document several independent discrepancies across cabin confirmation, navigation and pressure monitoring. A chain of instrumentation faults remains a plausible explanation for the crew’s growing uncertainty.',counterpoint:'The relay response described by Darren is not explained by the available sensor discrepancies. The archive does not establish that the signal was generated aboard the spacecraft.',closing:'CASE STATUS: UNRESOLVED. Preserve the raw telemetry and retain the conflicting signal record for independent review.'},
 intrusion:{title:'PHYSICAL COMPARTMENT BREACH',finding:'The medical report records a disagreement between pressure telemetry and the door log. A physical access event is one possible interpretation of that contradiction.',counterpoint:'The recovered material does not provide a verified breach trace, a confirmed entry point or a complete chain of custody for the sensor data.',closing:'CASE STATUS: UNRESOLVED. Do not classify a breach as confirmed without corroborating physical evidence.'},
 signal:{title:'ANOMALOUS RETURN SIGNAL',finding:'The private note, navigation report and unsent relay transmission each describe an unexpected signal-related behavior. Taken together, they justify preserving the possibility of a shared anomalous source.',counterpoint:'The records are partial, were produced by different systems and do not establish a common origin, intent or external intelligence.',closing:'CASE STATUS: UNRESOLVED. Preserve the waveform, raw navigation values and relay diagnostics for further analysis.'}
};
export function debriefReport(theory:TheoryId):DebriefReport{return reports[theory]??reports.signal;}
export function debriefIsComplete(state:DebriefState){return state.closed&&debriefSteps.every(s=>state.visited.includes(s));}
