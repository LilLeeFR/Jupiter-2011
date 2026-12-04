export const crewEchoReplayIds=['case-echo','forrest-echo','mateo-echo','darren-echo','joseph-echo'] as const;
export type CrewEchoReplayId=typeof crewEchoReplayIds[number];
export type CrewEchoReplayState={lastTask:Partial<Record<CrewEchoReplayId,string>>;seenTasks:Partial<Record<CrewEchoReplayId,string[]>>};
export type CrewEchoReplayResult={state:CrewEchoReplayState;replay:boolean;changed:boolean};
const ids=new Set<string>(crewEchoReplayIds);
const validTask=(v:unknown):v is string=>typeof v==='string'&&v.length>0&&v.length<=48&&/^[a-z0-9-]+$/.test(v);
export const initialCrewEchoReplay=():CrewEchoReplayState=>({lastTask:{},seenTasks:{}});
export function restoreCrewEchoReplay(value:unknown):CrewEchoReplayState{
 if(!value||typeof value!=='object')return initialCrewEchoReplay();
 const raw=value as {lastTask?:unknown;seenTasks?:unknown};
 const lastTask: CrewEchoReplayState['lastTask']={},seenTasks:CrewEchoReplayState['seenTasks']={};
 if(raw.lastTask&&typeof raw.lastTask==='object')for(const [id,task] of Object.entries(raw.lastTask))if(ids.has(id)&&validTask(task))lastTask[id as CrewEchoReplayId]=task;
 if(raw.seenTasks&&typeof raw.seenTasks==='object')for(const [id,tasks] of Object.entries(raw.seenTasks))if(ids.has(id)&&Array.isArray(tasks))seenTasks[id as CrewEchoReplayId]=[...new Set(tasks.filter(validTask))].slice(0,32);
 return {lastTask,seenTasks};
}
export function observeCrewEchoTask(state:CrewEchoReplayState,id:unknown,task:unknown,encountered:boolean,active:boolean):CrewEchoReplayResult{
 const current=restoreCrewEchoReplay(state);
 if(!ids.has(String(id))||!validTask(task)||!encountered)return {state:current,replay:false,changed:false};
 const crew=id as CrewEchoReplayId,seen=current.seenTasks[crew]??[],previous=current.lastTask[crew];
 if(previous===task)return {state:current,replay:false,changed:false};
 const replay=previous!==undefined&&!active&&!seen.includes(task);
 const nextSeen=[...new Set([...seen,task])].slice(-32);
 return {state:{lastTask:{...current.lastTask,[crew]:task},seenTasks:{...current.seenTasks,[crew]:nextSeen}},replay,changed:true};
}
