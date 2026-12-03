export type EnemyPose={bodyPitch:number;legSwing:number;armSwing:number;headPitch:number;bodyBob:number;elbowBend:number;shoulderRoll:number;headYaw:number;bodyLean:number};
export function enemyPose(inVent:boolean,time:number,moving:boolean,attacking:boolean,searching=false):EnemyPose{
 const phase=Number.isFinite(time)?time:0;
 if(inVent){
  const cycle=phase*5.2,crawl=moving?Math.sin(cycle)*.34:0;
  return {bodyPitch:-Math.PI/2,legSwing:crawl,armSwing:moving?Math.sin(cycle+Math.PI)*.48:0,headPitch:-.12,bodyBob:moving?Math.abs(Math.sin(cycle))*.025:0,elbowBend:.42+(moving?Math.sin(cycle+Math.PI)*.2:0),shoulderRoll:.12,headYaw:Math.sin(phase*1.7)*.055,bodyLean:0};
 }
 const gait=moving?Math.sin(phase*4.8)*.62:0;
 return {bodyPitch:0,legSwing:gait,armSwing:attacking?-1.25:moving?-gait*.68:0,headPitch:attacking?.24:0,bodyBob:moving?Math.abs(Math.sin(phase*4.8))*.035:0,elbowBend:attacking?.82:Math.max(0,gait)*.12,shoulderRoll:attacking?.22:0,headYaw:searching?Math.sin(phase*3.1)*.12:Math.sin(phase*1.7)*.055,bodyLean:attacking?.12:0};
}
