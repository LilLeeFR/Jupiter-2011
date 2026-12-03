export type NoiseKind='door'|'terminal'|'repair'|'machinery'|'evidence';
export type NoiseEvent={x:number;z:number;intensity:number;age:number;kind:NoiseKind};
export type NoiseState={events:NoiseEvent[];alarmElapsed:number;alarmActive:boolean};
export type AudibleNoise={x:number;z:number;intensity:number;range:number};
export type AcousticDoor={side:-1|1;z:number;open:boolean};

/** Estimate transmission through the two side-room bulkhead boundaries. */
export function acousticTransmission(fromX:number,fromZ:number,toX:number,toZ:number,doors?:AcousticDoor[]):number{
 if(![fromX,fromZ,toX,toZ].every(Number.isFinite))return 0;
 if(!doors?.length)return 1;
 let transmission=1;
 for(const side of [-1,1] as const){
  const boundary=side*5.2,delta=toX-fromX;
  if(Math.abs(delta)<1e-8)continue;
  const t=(boundary-fromX)/delta;
  if(t<=0||t>=1)continue;
  const crossingZ=fromZ+(toZ-fromZ)*t;
  const doorway=doors.find(door=>door.side===side&&Math.abs(door.z-crossingZ)<=1.8);
  transmission*=doorway?(doorway.open ? .88 : .22):.1;
 }
 return transmission;
}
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
export function strongestAudibleNoise(state:NoiseState,x:number,z:number,doors?:AcousticDoor[],preferred?:{x:number;z:number}):AudibleNoise|null{
 let strongest:AudibleNoise|null=null,score=0,preferredNoise:AudibleNoise|null=null,preferredScore=0;
 for(const event of state.events){
  const distance=Math.hypot(x-event.x,z-event.z);
  const baseRange=event.kind==='machinery'?7:event.kind==='door'?5.5:event.kind==='repair'?4.8:event.kind==='terminal'?4.2:3.8;
  const range=baseRange+event.intensity*(event.kind==='machinery'?17:13),transmission=acousticTransmission(x,z,event.x,event.z,doors);
  if(event.age>=3.2||distance>range)continue;
  const strength=event.intensity*transmission*(1-event.age/3.2)*(1-distance/range);
  const candidate={x:event.x,z:event.z,intensity:Math.max(0,Math.min(1,event.intensity*transmission*(1-event.age/3.2))),range};
  if(strength>score){score=strength;strongest=candidate;}
  if(preferred&&Math.hypot(event.x-preferred.x,event.z-preferred.z)<=1.2&&strength>preferredScore){preferredScore=strength;preferredNoise=candidate;}
 }
 if(preferredNoise&&preferredScore>=.12&&preferredScore>=score*.72)return preferredNoise;
 return strongest&&score>=.12?strongest:null;
}
