export type HazardWarningLevel='clear'|'caution'|'danger'|'exposure';
export type HazardWarningState={level:HazardWarningLevel;insideSince:number;cooldown:number};
export type HazardWarningResult={state:HazardWarningState;level:HazardWarningLevel;entered:boolean;exited:boolean;message:string|null};
export const initialHazardWarning=():HazardWarningState=>({level:'clear',insideSince:0,cooldown:0});
const finite=(n:number)=>Number.isFinite(n)?n:0;
/** Lightweight proximity warning for the engineering coolant leak. Uses squared distance and transition-only messaging. */
export function advanceHazardWarning(state:HazardWarningState,x:number,z:number,dt:number,leakActive:boolean):HazardWarningResult{
 const step=Math.max(0,Math.min(.25,finite(dt))),cooldown=Math.max(0,finite(state.cooldown)-step);
 if(!leakActive||!Number.isFinite(x)||!Number.isFinite(z)){
  const exited=state.level!=='clear';
  return {state:{level:'clear',insideSince:0,cooldown},level:'clear',entered:false,exited,message:exited?'COOLANT EXPOSURE CLEARED.':null};
 }
 const dx=x-12.1,dz=z+37.5,d2=dx*dx+dz*dz;
 const previous=state.level;
 // Hysteresis prevents rapid warning flicker at the boundary.
 let level:HazardWarningLevel;
 if(previous==='exposure'&&d2<=2.65*2.65)level='exposure';
 else if(d2<=2.15*2.15)level='exposure';
 else if(previous==='danger'&&d2<=5.4*5.4)level='danger';
 else if(d2<=4.8*4.8)level='danger';
 else if(previous==='caution'&&d2<=9.6*9.6)level='caution';
 else if(d2<=9*9)level='caution';
 else level='clear';
 const entered=previous==='clear'&&level!=='clear',exited=previous!=='clear'&&level==='clear';
 const insideSince=level==='clear'?0:Math.max(0,finite(state.insideSince))+step;
 const rank:Record<HazardWarningLevel,number>={clear:0,caution:1,danger:2,exposure:3};const escalated=rank[level]>rank[previous];const message=escalated?(level==='exposure'?'COOLANT LEAK — IMMEDIATE EXPOSURE. LEAVE THE AREA.':level==='danger'?'COOLANT LEAK DETECTED — KEEP CLEAR OF ENGINEERING.':'ENGINEERING ATMOSPHERE UNSTABLE — COOLANT LEAK NEARBY.'):exited?'COOLANT EXPOSURE CLEARED.':null;
 return {state:{level,insideSince,cooldown},level,entered,exited,message};
}
