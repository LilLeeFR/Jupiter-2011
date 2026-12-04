export type CrewEvasionInput={crewX:number;crewZ:number;enemyX:number;enemyZ:number;fear:number;delta:number;};
export type CrewEvasion={offsetX:number;offsetZ:number;yaw:number;weight:number;};
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
export function crewEvasion(input:CrewEvasionInput):CrewEvasion{
 const valid=[input.crewX,input.crewZ,input.enemyX,input.enemyZ,input.fear,input.delta].every(Number.isFinite)&&input.fear>=0&&input.delta>=0;
 if(!valid)return {offsetX:0,offsetZ:0,yaw:0,weight:0};
 const dx=input.crewX-input.enemyX,dz=input.crewZ-input.enemyZ,distance=Math.hypot(dx,dz);
 if(distance<.001||distance>11||input.fear<.08)return {offsetX:0,offsetZ:0,yaw:0,weight:0};
 const weight=clamp(input.fear,0,1)*clamp((11-distance)/8,0,1);
 const length=.72*weight;
 const nx=dx/distance,nz=dz/distance;
 return {offsetX:nx*length,offsetZ:nz*length,yaw:Math.atan2(nx,nz),weight};
}
