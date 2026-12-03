export type NoiseKind='door'|'terminal'|'repair'|'machinery'|'evidence';
export type NoiseEvent={x:number;z:number;intensity:number;age:number;kind:NoiseKind};
export type NoiseState={events:NoiseEvent[];alarmElapsed:number;alarmActive:boolean};
export type AudibleNoise={x:number;z:number;intensity:number;range:number};
const finite=(n:number)=>Number.isFinite(n)?n:0;
export const initialNoiseState=():NoiseState=>({events:[],alarmElapsed:0,alarmActive:false});
export function emitNoise(state:NoiseState,x:number,z:number,intensity:number,kind:NoiseKind):NoiseState{
 const event:NoiseEvent={x:finite(x),z:finite(z),intensity:Math.max(0,Math.min(1,finite(intensity))),age:0,kind};
 if(event.intensity<.2)return state;
 return {...state,events:[...state.events,event].slice(-10)};
}
export function advanceNoise(state:NoiseState,dt:number,alarmActive=false,alarmX=12.1,alarmZ=-37.5):NoiseState{
 const step=Math.max(0,Math.min(.25,finite(dt)));
 const events=state.events.map(event=>({...event,age:event.age+step})).filter(event=>event.age<3.2);
 let elapsed=alarmActive?(state.alarmActive?state.alarmElapsed+step:4.5):0;
 let next:NoiseState={events,alarmElapsed:elapsed,alarmActive};
 if(alarmActive&&elapsed>=4.5){next=emitNoise(next,alarmX,alarmZ,.76,'machinery');next.alarmElapsed=elapsed-4.5;}
 return next;
}
export function strongestAudibleNoise(state:NoiseState,x:number,z:number):AudibleNoise|null{
 let strongest:AudibleNoise|null=null,score=0;
 for(const event of state.events){
  const distance=Math.hypot(x-event.x,z-event.z);
  const baseRange=event.kind==='machinery'?7:event.kind==='door'?5.5:event.kind==='repair'?4.8:event.kind==='terminal'?4.2:3.8;
  const range=baseRange+event.intensity*(event.kind==='machinery'?17:13);
  if(event.age>=3.2||distance>range)continue;
  const strength=event.intensity*(1-event.age/3.2)*(1-distance/range);
  if(strength>score){score=strength;strongest={x:event.x,z:event.z,intensity:Math.max(0,Math.min(1,event.intensity*(1-event.age/3.2))),range};}
 }
 return strongest&&score>=.12?strongest:null;
}
