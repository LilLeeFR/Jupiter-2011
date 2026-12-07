export type PlayerCheckpoint={x:number;z:number;yaw:number;deck:'upper'|'lower'};
const MIN_X=-14.03,MAX_X=14.03,MIN_Z=-180.48,MAX_Z=9.28;
export function createPlayerCheckpoint(position:unknown,yaw:unknown,deck:unknown='upper'):PlayerCheckpoint|null{
 if(!position||typeof position!=='object'||!Number.isFinite((position as {x?:unknown}).x)||!Number.isFinite((position as {z?:unknown}).z)||typeof yaw!=='number'||!Number.isFinite(yaw)||Math.abs(yaw)>1_000_000)return null;
 const x=(position as {x:number}).x,z=(position as {z:number}).z;
 if(x<MIN_X||x>MAX_X||z<MIN_Z||z>MAX_Z)return null;
 if(deck!=='upper'&&deck!=='lower')return null;
 return {x,z,yaw:Math.atan2(Math.sin(yaw),Math.cos(yaw)),deck};
}
export function restorePlayerCheckpoint(value:unknown):PlayerCheckpoint|null{
 if(!value||typeof value!=='object')return null;
 const checkpoint=value as Partial<PlayerCheckpoint>;
 return createPlayerCheckpoint({x:checkpoint.x,z:checkpoint.z},checkpoint.yaw,checkpoint.deck===undefined?'upper':checkpoint.deck);
}
