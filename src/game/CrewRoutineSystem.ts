export type CrewRoutineInput={age:number;delta:number;playerX:number;playerZ:number;originX:number;originZ:number;phase:number;crew:string};
export type CrewRoutinePose={active:boolean;offsetX:number;offsetZ:number;yaw:number;walk:number;work:number;react:number;opacity:number;task:'manifest'|'navigation'|'medical'|'engineering'|'signal'|'none'};
const DURATION=10.8;
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
const smooth=(v:number)=>{const t=clamp(v,0,1);return t*t*(3-2*t);};
const tasks:Record<string,CrewRoutinePose['task']>={case:'manifest',forrest:'navigation',mateo:'medical',darren:'engineering',joseph:'signal'};
export function crewRoutine(input:CrewRoutineInput):CrewRoutinePose{
 const valid=[input.age,input.delta,input.playerX,input.playerZ,input.originX,input.originZ,input.phase].every(Number.isFinite)&&input.age>=0&&input.delta>=0;
 const age=valid?input.age:DURATION;
 const active=valid&&age<DURATION;
 const walk=smooth((age-1.05)/2.15)*(1-smooth((age-3.2)/.42));
 const work=smooth((age-3.35)/.45)*(1-smooth((age-7.35)/.5));
 const react=smooth((age-7.25)/.5)*(1-smooth((age-9.45)/.35));
 const side=input.originX<0?1:-1;
 const route:Record<string,[number,number]>={case:[side*.92,.12],forrest:[side*.78,.28],mateo:[side*.82,-.18],darren:[side*.72,.24],joseph:[side*.88,-.22]};
 const [dx,dz]=route[input.crew]??[side*.65,0];
 const px=input.originX+dx*walk,pz=input.originZ+dz*walk;
 const toPlayerX=input.playerX-px,toPlayerZ=input.playerZ-pz;
 const playerYaw=Math.hypot(toPlayerX,toPlayerZ)>.001?Math.atan2(toPlayerX,toPlayerZ):0;
 const walkYaw=Math.atan2(dx,dz);
 const yaw=walk>0.05&&react<.1?walkYaw:playerYaw;
 const fade=1-smooth((age-9.65)/1.15);
 return {active,offsetX:active?dx*walk:0,offsetZ:active?dz*walk:0,yaw:active?yaw:0,walk:active?walk:0,work:active?work:0,react:active?react:0,opacity:active?.32*smooth(age/.48)*fade:0,task:tasks[input.crew]??'none'};
}
export const crewRoutineDuration=DURATION;
