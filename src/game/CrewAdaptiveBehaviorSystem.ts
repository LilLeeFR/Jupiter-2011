export type CrewAdaptiveFacts={coolantStable:boolean;auxiliaryOnline:boolean;lifeSupportOnline:boolean;relayOnline:boolean;hostilePursuit:boolean};
export type CrewAdaptiveInput={crew:string;age:number;phase:number;facts:CrewAdaptiveFacts};
export type CrewAdaptiveBehavior={task:'manifest'|'navigation'|'medical'|'engineering'|'signal'|'none'|'secure-records'|'verify-route'|'triage-readings'|'contain-coolant'|'preserve-signal'|'audit-maintenance'|'monitor-coolant'|'monitor-life-support'|'monitor-relay'|'monitor-return';interrupted:boolean;workScale:number;focus:number;offsetX:number;offsetZ:number;torsoLean:number;headYaw:number;urgency:number};
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
const profiles:Record<string,{base:CrewAdaptiveBehavior['task'];emergency:CrewAdaptiveBehavior['task'];restored:CrewAdaptiveBehavior['task'];focus:number;side:number}>={
 case:{base:'manifest',emergency:'secure-records',restored:'audit-maintenance',focus:.2,side:1},
 forrest:{base:'navigation',emergency:'verify-route',restored:'monitor-return',focus:-.34,side:-1},
 mateo:{base:'medical',emergency:'triage-readings',restored:'monitor-life-support',focus:.08,side:1},
 darren:{base:'engineering',emergency:'contain-coolant',restored:'monitor-coolant',focus:.16,side:-1},
 joseph:{base:'signal',emergency:'preserve-signal',restored:'monitor-relay',focus:-.42,side:1}
};
export function crewAdaptiveBehavior(input:CrewAdaptiveInput):CrewAdaptiveBehavior{
 const valid=Number.isFinite(input.age)&&input.age>=0&&Number.isFinite(input.phase)&&!!input.facts&&Object.values(input.facts).every(v=>typeof v==='boolean');
 const p=profiles[input.crew];
 if(!valid||!p)return {task:'none',interrupted:false,workScale:0,focus:0,offsetX:0,offsetZ:0,torsoLean:0,headYaw:0,urgency:0};
 const {facts}=input;
 const emergency=!facts.coolantStable;
 const task=emergency?p.emergency:(input.crew==='case'&&facts.auxiliaryOnline||input.crew==='darren'&&facts.auxiliaryOnline||input.crew==='mateo'&&facts.lifeSupportOnline||input.crew==='joseph'&&facts.relayOnline||input.crew==='forrest'&&facts.relayOnline)?p.restored:p.base;
 const interrupted=emergency;
 const urgency=emergency?clamp(.62+.08*Math.sin(input.age*3+input.phase),.5,.72):facts.hostilePursuit?.9:0;
 const workScale=emergency?.18:task===p.restored?.78:1;
 const focus=emergency?p.focus*1.45:p.focus;
 const offsetX=emergency?p.side*.12:task===p.restored?p.side*.055:0;
 const offsetZ=emergency?-.08:task===p.restored?-.035:0;
 return {task,interrupted,workScale,focus,offsetX,offsetZ,torsoLean:urgency*(input.crew==='darren'?.13:.07),headYaw:focus*urgency,urgency};
}
export function crewAdaptiveTaskLabel(task:CrewAdaptiveBehavior['task']):string{
 const labels:Record<CrewAdaptiveBehavior['task'],string>={manifest:'CREW MANIFEST',navigation:'NAVIGATION TRACE',medical:'MEDICAL REVIEW',engineering:'ENGINEERING CHECK',signal:'SIGNAL ANALYSIS',none:'UNASSIGNED', 'secure-records':'SECURING RECORDS','verify-route':'VERIFYING ROUTE','triage-readings':'CHECKING LIFE-SUPPORT READINGS','contain-coolant':'CONTAINING COOLANT FAULT','preserve-signal':'PRESERVING RAW SIGNAL','audit-maintenance':'AUDITING MAINTENANCE','monitor-coolant':'MONITORING COOLANT LOAD','monitor-life-support':'MONITORING LIFE SUPPORT','monitor-relay':'MONITORING RELAY','monitor-return':'MONITORING RETURN TRACE'};
 return labels[task];
}
