export type EnemyPose={bodyPitch:number;legSwing:number;armSwing:number;headPitch:number;bodyBob:number;elbowBend:number;shoulderRoll:number;headYaw:number;bodyLean:number;jawOpen:number;torsoTwist:number;wristSnap:number;kneeBend:number;anklePitch:number;breath:number};
export type EnemyAttackPose='slash'|'lunge'|null;
export type EnemyMotion={moving:boolean;speed:number};
export type EnemyNeckPose={yaw:number;pitch:number};

/** Lets the neck follow the head's lead without making the head and torso one rigid pivot. */
export function enemyNeckPose(headYaw:number,headPitch:number):EnemyNeckPose{
 const yaw=Number.isFinite(headYaw)?Math.max(-.5,Math.min(.5,headYaw)):0;
 const pitch=Number.isFinite(headPitch)?Math.max(-.5,Math.min(.5,headPitch)):0;
 return {yaw:yaw*.34,pitch:pitch*.42};
}

/** Measures animation drive from collision-resolved displacement, not AI intent. */
export function enemyMotionFromDelta(previous:{x:number;z:number},current:{x:number;z:number},dt:number,maxSpeed=1.65):EnemyMotion{
 if(![previous.x,previous.z,current.x,current.z,dt,maxSpeed].every(Number.isFinite)||dt<=0||maxSpeed<=0)return {moving:false,speed:0};
 const speed=Math.min(1,Math.hypot(current.x-previous.x,current.z-previous.z)/dt/maxSpeed);
 return {moving:speed>.05,speed};
}
export function enemyPose(inVent:boolean,time:number,moving:boolean,attacking:boolean,searching=false,attackType:EnemyAttackPose=null,windupRemaining=0,movementSpeed=1,attackRecoveryRemaining=0):EnemyPose{
 const phase=Number.isFinite(time)?time:0,speed=Number.isFinite(movementSpeed)?Math.max(0,Math.min(1,movementSpeed)):0;
 if(inVent){
  const cycle=phase*5.2*(.55+speed*.45),crawl=moving?Math.sin(cycle)*.34*speed:0;
  return {bodyPitch:-Math.PI/2,legSwing:crawl,armSwing:moving?Math.sin(cycle+Math.PI)*.48*speed:0,headPitch:-.12,bodyBob:moving?Math.abs(Math.sin(cycle))*.025*speed:0,elbowBend:.42+(moving?Math.sin(cycle+Math.PI)*.2:0),shoulderRoll:.12,headYaw:Math.sin(phase*1.7)*.055,bodyLean:moving?Math.sin(cycle*2)*.026*speed:0,jawOpen:.025+Math.max(0,Math.sin(phase*2.3))*.025,torsoTwist:moving?-Math.sin(cycle)*.045*speed:Math.sin(phase*1.1)*.012,wristSnap:0,kneeBend:moving?.18+Math.max(0,Math.sin(cycle))*.32*speed:0,anklePitch:moving?-Math.max(0,Math.sin(cycle+Math.PI*.5))*.16*speed:0,breath:.012+(Math.sin(phase*1.1)*.5+.5)*.018};
 }
 const gaitPhase=phase*4.8*(.55+speed*.45),gait=moving?Math.sin(gaitPhase)*.62*speed:0;
 const duration=attackType==='lunge'?.6:.35;
 // A malformed saved/runtime timer must not inject NaN into every animated joint.
 // Treat an invalid timer as a fresh windup so the hostile never skips its telegraph.
 const safeWindupRemaining=Number.isFinite(windupRemaining)?Math.max(0,Math.min(duration,windupRemaining)):duration;
 const progress=attacking?1-safeWindupRemaining/duration:0;
 const windup=attacking?Math.sin(progress*Math.PI):0;
 const strike=attacking?progress*progress:0;
 const slash=attackType==='slash';
 const recoveryDuration=slash?.32:.55;
 const recovery=attacking&&Number.isFinite(attackRecoveryRemaining)?Math.max(0,Math.min(1,attackRecoveryRemaining/recoveryDuration)):0;
 const recoil=recovery*(1-recovery*.12);
 return {
  bodyPitch:recoil>0?-(slash?.12:.2)*recoil:0,
  legSwing:attacking?gait*.35:gait,
  armSwing:attacking?(slash?-1.15- .85*windup-.45*strike:-.72- .5*windup)*(recovery>0?.28+.72*recoil:1):moving?-gait*.68:0,
  headPitch:attacking?.12+.2*windup+.14*recoil:searching?Math.sin(phase*1.4)*.035:0,
  bodyBob:attacking?(slash?-.025:.055*windup):moving?Math.abs(Math.sin(phase*4.8*(.55+speed*.45)))*.035*speed:0,
  elbowBend:attacking?(slash?.38+.62*windup:.82+.24*windup):Math.max(0,gait)*.12,
  shoulderRoll:attacking?(slash?.18+.42*windup:.12+.18*windup):0,
  headYaw:attacking?(slash?.16:0):searching?Math.sin(phase*3.1)*.12:Math.sin(phase*1.7)*.055,
  bodyLean:attacking?(slash?-.04-.22*windup+.16*recoil:.08+.24*windup-.2*recoil):moving?Math.sin(gaitPhase*2)*.022*speed:0,
  jawOpen:attacking?.16+.22*windup:searching?.035:.012+Math.max(0,Math.sin(phase*2.3))*.018,
  torsoTwist:attacking?(slash?.5*windup-.2*recoil:.12*windup-.12*recoil):moving?-Math.sin(gaitPhase)*.04*speed:Math.sin(phase*1.1)*.012,
  wristSnap:attacking?strike*(slash?-.75:.25)*(recovery>0?.35+.65*recoil:1):0,
  kneeBend:attacking?(slash?.18:.38+.12*windup):moving?Math.max(0,Math.sin(gaitPhase))*.5*speed:0,
  anklePitch:attacking?-.12:moving?-Math.max(0,Math.sin(gaitPhase+Math.PI*.5))*.22*speed:0,
  breath:attacking?.03+windup*.025:.008+(Math.sin(phase*1.35)*.5+.5)*.018
 };
}


/** Smooths pose changes across locomotion, attacks, searching and vent transitions. */
export function blendEnemyPose(previous:EnemyPose|null,next:EnemyPose,dt:number,response=18):EnemyPose{
 if(!Number.isFinite(dt)||dt<=0||!Number.isFinite(response)||response<=0)return previous??next;
 if(!previous)return {...next};
 const blend=1-Math.exp(-Math.min(dt,.1)*response);
 const result={} as EnemyPose;
 for(const key of Object.keys(next) as (keyof EnemyPose)[]){
  const from=previous[key],to=next[key];
  result[key]=Number.isFinite(from)&&Number.isFinite(to)?from+(to-from)*blend:to;
 }
 return result;
}


/** Adds damped secondary neck motion so the neck trails head turns instead of tracking instantly. */
export function blendEnemyNeckPose(previous:EnemyNeckPose|null,headYaw:number,headPitch:number,dt:number,response=10):EnemyNeckPose{
 const target=enemyNeckPose(headYaw,headPitch);
 if(!previous)return target;
 if(!Number.isFinite(dt)||dt<=0||!Number.isFinite(response)||response<=0)return {...previous};
 const blend=1-Math.exp(-Math.min(dt,.1)*response);
 return {yaw:previous.yaw+(target.yaw-previous.yaw)*blend,pitch:previous.pitch+(target.pitch-previous.pitch)*blend};
}


export type EnemyFootPlacement={lift:number;anklePitch:number};

/** Alternates swing clearance while counter-rotating each foot to keep its sole level. */
export function enemyFootPlacements(gaitPhase:number,legSwing:number,kneeBend:number,speed:number):[EnemyFootPlacement,EnemyFootPlacement]{
 const phase=Number.isFinite(gaitPhase)?gaitPhase:0;
 const swing=Number.isFinite(legSwing)?legSwing:0;
 const knee=Number.isFinite(kneeBend)?kneeBend:0;
 const pace=Number.isFinite(speed)?Math.max(0,Math.min(1,speed)):0;
 return [0,1].map(index=>{
  const side=index===0?1:-1;
  const footPhase=phase+(index===0?0:Math.PI);
  const lift=Math.max(0,Math.sin(footPhase))*.11*pace;
  return {lift,anklePitch:-(swing+knee)*side};
 }) as [EnemyFootPlacement,EnemyFootPlacement];
}
