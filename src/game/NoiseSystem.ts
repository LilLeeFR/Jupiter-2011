export type NoiseKind='door'|'terminal'|'repair'|'machinery'|'evidence';
export type NoiseEvent={x:number;z:number;intensity:number;age:number;kind:NoiseKind};
export type NoiseState={events:NoiseEvent[]};
export type AudibleNoise={x:number;z:number;intensity:number};
const finite=(n:number)=>Number.isFinite(n)?n:0;
export const initialNoiseState=():NoiseState=>({events:[]});
export function emitNoise(state:NoiseState,x:number,z:number,intensity:number,kind:NoiseKind):NoiseState{
 const event:NoiseEvent={x:finite(x),z:finite(z),intensity:Math.max(0,Math.min(1,finite(intensity))),age:0,kind};
 if(event.intensity<.2)return state;
 return {events:[...state.events,event].slice(-10)};
}
export function advanceNoise(state:NoiseState,dt:number):NoiseState{
 const step=Math.max(0,Math.min(.25,finite(dt)));
 return {events:state.events.map(event=>({...event,age:event.age+step})).filter(event=>event.age<3.2)};
}
export function strongestAudibleNoise(state:NoiseState,x:number,z:number):AudibleNoise|null{
 let strongest:AudibleNoise|null=null,score=0;
 for(const event of state.events){
  const distance=Math.hypot(x-event.x,z-event.z),range=4+event.intensity*13;
  if(event.age>=3.2||distance>range)continue;
  const strength=event.intensity*(1-event.age/3.2)*(1-distance/range);
  if(strength>score){score=strength;strongest={x:event.x,z:event.z,intensity:Math.max(0,Math.min(1,event.intensity*(1-event.age/3.2)))};}
 }
 return strongest&&score>=.12?strongest:null;
}
