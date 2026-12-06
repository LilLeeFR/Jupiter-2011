import type {EngineeringState,FaultState} from './EngineeringSystem.ts';
export type MissionFacts={terminalRead:boolean;evidenceRecovered:boolean;recordingsRecovered:number;recordingsRequired:number;engineering:EngineeringState;faults:FaultState;};
export type MissionStage={id:'diagnostics'|'evidence'|'fuse'|'auxiliary'|'coolant'|'life-support'|'relay'|'transmissions'|'complete';title:string;objective:string;progress:number;total:number;complete:boolean;};
export function missionStage(facts:MissionFacts):MissionStage{
 const count=(v:number,max:number)=>Number.isFinite(v)?Math.max(0,Math.min(Math.max(0,max),Math.floor(v))):0;
 const required=count(facts?.recordingsRequired,100),recordings=count(facts?.recordingsRecovered,required);
 if(facts?.terminalRead!==true)return {id:'diagnostics',title:'RECOVERY // DIAGNOSTICS',objective:'Investigate the communications terminal and read the local diagnostics.',progress:0,total:1,complete:false};
 if(facts?.evidenceRecovered!==true)return {id:'evidence',title:'INVESTIGATION // MAINTENANCE CASE',objective:'Recover the sealed maintenance case and inspect its evidence.',progress:0,total:1,complete:false};
 if(facts?.faults?.fuseInstalled!==true)return {id:'fuse',title:'ENGINEERING // AUXILIARY BUS',objective:'Locate the failed auxiliary fuse and install a replacement.',progress:0,total:1,complete:false};
 if(facts?.engineering?.auxiliary!==true)return {id:'auxiliary',title:'ENGINEERING // AUXILIARY BUS',objective:'Restore auxiliary distribution in engineering.',progress:0,total:1,complete:false};
 if(facts?.faults?.coolantFlow!==true)return {id:'coolant',title:'ENGINEERING // COOLANT',objective:'Open the coolant bypass valve and restore flow.',progress:0,total:1,complete:false};
 if(facts?.engineering?.lifeSupport!==true)return {id:'life-support',title:'LIFE SUPPORT // REGULATOR',objective:'Stabilize the life-support regulator.',progress:0,total:1,complete:false};
 if(facts?.engineering?.relay!==true)return {id:'relay',title:'COMMUNICATIONS // RELAY',objective:'Bring the outbound communications relay online.',progress:0,total:1,complete:false};
 if(recordings<required)return {id:'transmissions',title:'INVESTIGATION // CREW TRANSMISSIONS',objective:'Recover the remaining crew transmissions and reconstruct the final hours.',progress:recordings,total:required,complete:false};
 return {id:'complete',title:'INVESTIGATION // RECOVERY COMPLETE',objective:'All available transmissions recovered. Review the crew archive and incident timeline.',progress:required,total:required,complete:true};
}
export function missionProgress(facts:MissionFacts){const s=missionStage(facts);return s.total?Math.min(1,s.progress/s.total):0;}
