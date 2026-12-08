type CutsceneId='mission-planning'|'crew-announcement'|'launch-and-orbit'|'recovery-opening'|'maintenance-case-review'|'life-support-stable'|'relay-return'|'archive-reconstruction'|'incident-reconstruction'|'first-contact-reconstruction'|'ambush-reconstruction'|'survival-reconstruction'|'final-archive-ending';
const cutsceneIds=new Set<string>(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return','archive-reconstruction','incident-reconstruction','first-contact-reconstruction','ambush-reconstruction','survival-reconstruction','final-archive-ending']);
export type CinematicResumeSnapshot={id:CutsceneId;elapsed:number;origin:{x:number;y:number;z:number};yaw:number};
export function restoreCinematicResume(value:unknown):CinematicResumeSnapshot|null{
 if(!value||typeof value!=='object'||Array.isArray(value))return null;
 const v=value as Record<string,unknown>,origin=v.origin;
 if(typeof v.id!=='string'||!cutsceneIds.has(v.id)||typeof v.elapsed!=='number'||!Number.isFinite(v.elapsed)||v.elapsed<0||v.elapsed>12||typeof v.yaw!=='number'||!Number.isFinite(v.yaw)||Math.abs(v.yaw)>1_000_000||!origin||typeof origin!=='object')return null;
 const point=origin as Record<string,unknown>;
 if(!Number.isFinite(point.x)||!Number.isFinite(point.y)||!Number.isFinite(point.z)||Math.abs(point.x as number)>300||Math.abs(point.y as number)>100||Math.abs(point.z as number)>300)return null;
 return {id:v.id as CutsceneId,elapsed:v.elapsed,origin:{x:point.x as number,y:point.y as number,z:point.z as number},yaw:v.yaw};
}
export function advanceCinematicElapsed(elapsed:number,dt:number,speechPending:boolean,duration=12):number{
 const safeDuration=Number.isFinite(duration)?Math.max(0,duration):12;
 const safeElapsed=Number.isFinite(elapsed)?Math.max(0,Math.min(safeDuration,elapsed)):0;
 if(speechPending===true)return safeElapsed;
 const safeDt=Number.isFinite(dt)?Math.max(0,Math.min(.05,dt)):0;
 return Math.min(safeDuration,safeElapsed+safeDt);
}
