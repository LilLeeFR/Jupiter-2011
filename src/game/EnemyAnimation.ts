export type EnemyPose={bodyPitch:number;legSwing:number;armSwing:number;headPitch:number;bodyBob:number;elbowBend:number;shoulderRoll:number;headYaw:number;bodyLean:number;jawOpen:number;torsoTwist:number;wristSnap:number};
export type EnemyAttackPose='slash'|'lunge'|null;
export function enemyPose(inVent:boolean,time:number,moving:boolean,attacking:boolean,searching=false,attackType:EnemyAttackPose=null,windupRemaining=0):EnemyPose{
 const phase=Number.isFinite(time)?time:0;
 if(inVent){
  const cycle=phase*5.2,crawl=moving?Math.sin(cycle)*.34:0;
  return {bodyPitch:-Math.PI/2,legSwing:crawl,armSwing:moving?Math.sin(cycle+Math.PI)*.48:0,headPitch:-.12,bodyBob:moving?Math.abs(Math.sin(cycle))*.025:0,elbowBend:.42+(moving?Math.sin(cycle+Math.PI)*.2:0),shoulderRoll:.12,headYaw:Math.sin(phase*1.7)*.055,bodyLean:0,jawOpen:.025+Math.max(0,Math.sin(phase*2.3))*.025,torsoTwist:Math.sin(cycle)*.025,wristSnap:0};
 }
 const gait=moving?Math.sin(phase*4.8)*.62:0;
 const duration=attackType==='lunge'?.6:.35;
 const progress=attacking?Math.max(0,Math.min(1,1-Math.max(0,windupRemaining)/duration)):0;
 const windup=attacking?Math.sin(progress*Math.PI):0;
 const strike=attacking?progress*progress:0;
 const slash=attackType==='slash';
 return {
  bodyPitch:0,
  legSwing:attacking?gait*.35:gait,
  armSwing:attacking?(slash?-1.15- .85*windup-.45*strike:-.72- .5*windup):moving?-gait*.68:0,
  headPitch:attacking?.12+.2*windup:searching?Math.sin(phase*1.4)*.035:0,
  bodyBob:attacking?(slash?-.025:.055*windup):moving?Math.abs(Math.sin(phase*4.8))*.035:0,
  elbowBend:attacking?(slash?.38+.62*windup:.82+.24*windup):Math.max(0,gait)*.12,
  shoulderRoll:attacking?(slash?.18+.42*windup:.12+.18*windup):0,
  headYaw:attacking?(slash?.16:0):searching?Math.sin(phase*3.1)*.12:Math.sin(phase*1.7)*.055,
  bodyLean:attacking?(slash?-.04-.22*windup:.08+.24*windup):0,
  jawOpen:attacking?.16+.22*windup:searching?.035:.012+Math.max(0,Math.sin(phase*2.3))*.018,
  torsoTwist:attacking?(slash?.5*windup:.12*windup):Math.sin(phase*1.1)*.018,
  wristSnap:attacking?strike*(slash?-.75:.25):0
 };
}
