export type EnemyPose={bodyPitch:number;legSwing:number;armSwing:number;headPitch:number;bodyBob:number};
export function enemyPose(inVent:boolean,time:number,moving:boolean,attacking:boolean):EnemyPose{
 const phase=Number.isFinite(time)?time:0;
 if(inVent){
  const crawl=moving?Math.sin(phase*5.2)*.34:0;
  return {bodyPitch:-Math.PI/2,legSwing:crawl,armSwing:moving?Math.sin(phase*5.2+Math.PI)*.48:0,headPitch:-.12,bodyBob:moving?Math.abs(Math.sin(phase*5.2))*.025:0};
 }
 const gait=moving?Math.sin(phase*4.8)*.62:0;
 return {bodyPitch:0,legSwing:gait,armSwing:attacking?-1.25:moving?-gait*.68:0,headPitch:attacking?.24:0,bodyBob:moving?Math.abs(Math.sin(phase*4.8))*.035:0};
}
