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

export function advanceCrewEvasion(current:{x:number;z:number},target:CrewEvasion,delta:number):{x:number;z:number;weight:number}{
 if(![current.x,current.z,delta,target.offsetX,target.offsetZ].every(Number.isFinite)||delta<0)return {x:0,z:0,weight:0};
 const dx=target.offsetX-current.x,dz=target.offsetZ-current.z,distance=Math.hypot(dx,dz),step=2.4*Math.min(delta,.05);
 const scale=distance<=step||distance<.0001?1:step/distance;
 const x=current.x+dx*scale,z=current.z+dz*scale,length=Math.hypot(x,z);
 const bounded=length>.72?.72/length:1;
 const bx=x*bounded,bz=z*bounded;
 return {x:bx,z:bz,weight:Math.min(1,Math.hypot(bx,bz)/.72)};
}
