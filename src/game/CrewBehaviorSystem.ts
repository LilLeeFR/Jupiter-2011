export type CrewBehaviorInput={age:number;delta:number;playerX:number;playerZ:number;originX:number;originZ:number;phase:number;crew:string};
export type CrewBehaviorPose={active:boolean;offsetX:number;offsetZ:number;yaw:number;bob:number;breath:number;torsoLean:number;torsoTwist:number;headYaw:number;headPitch:number;leftArm:number;rightArm:number;leftArmRoll:number;rightArmRoll:number;leftLeg:number;rightLeg:number;opacity:number;gesture:'approach'|'acknowledge'|'point'|'inspect'|'brace'|'radio'|'signal'|'fade'};
const DURATION=10.8;
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
const smooth=(v:number)=>{const t=clamp(v,0,1);return t*t*(3-2*t);};
const gestureByCrew:Record<string,CrewBehaviorPose['gesture']>={case:'acknowledge',forrest:'point',mateo:'inspect',darren:'brace',nicholas:'radio',joseph:'signal'};
export function crewBehavior(input:CrewBehaviorInput):CrewBehaviorPose{
 const age=Number.isFinite(input.age)?Math.max(0,input.age):DURATION;
 const delta=Number.isFinite(input.delta)?clamp(input.delta,0,.1):0;
 const valid=[input.playerX,input.playerZ,input.originX,input.originZ,input.phase].every(Number.isFinite)&&Number.isFinite(delta)&&input.delta>=0;
 const active=valid&&age<DURATION;
 const dx=input.playerX-input.originX,dz=input.playerZ-input.originZ;
 const distance=Math.hypot(dx,dz);
 const yaw=distance>.001?Math.atan2(dx,dz):0;
 const approach=smooth(age/1.15),reveal=smooth(age/.42),fade=1-smooth((age-4.85)/1.55);
 const stride=(1-approach)*Math.sin(age*8.5+input.phase);
 const gesture=age<1.05?'approach':age>9.65?'fade':gestureByCrew[input.crew]??'acknowledge';
 const pose: CrewBehaviorPose={
  active,offsetX:clamp(dx/(distance||1),-.75,.75)*.34*approach,
  offsetZ:clamp(dz/(distance||1),-.75,.75)*.34*approach,
  yaw,bob:Math.sin(age*2.15+input.phase)*.035+Math.abs(stride)*.018,
  breath:Math.sin(age*2.05+input.phase)*.0035,
  torsoLean:age<1.05?-.09*(1-approach):.025*Math.sin(age*1.7+input.phase),
  torsoTwist:Math.sin(age*1.1+input.phase)*.035,
  headYaw:clamp(yaw,-.72,.72)*.62+Math.sin(age*1.4+input.phase)*.045,
  headPitch:-.06+Math.sin(age*1.8+input.phase)*.035,
  leftArm:stride*.16,rightArm:-stride*.16,leftArmRoll:0,rightArmRoll:0,
  leftLeg:stride*.32,rightLeg:-stride*.32,
  opacity:active?.32*reveal*fade:0,gesture
 };
 if(active&&age>=1.05){
  const pulse=smooth((age-1.05)/.38);
  switch(gesture){
   case'acknowledge':pose.leftArm=-.82*pulse;pose.leftArmRoll=-.18*pulse;pose.rightArm=.08;break;
   case'point':pose.rightArm=-1.08*pulse;pose.rightArmRoll=-.12*pulse;pose.torsoTwist=.11*pulse;break;
   case'inspect':pose.leftArm=-.48*pulse;pose.rightArm=-.58*pulse;pose.headPitch=-.22*pulse;break;
   case'brace':pose.leftArm=-.62*pulse;pose.rightArm=-.62*pulse;pose.torsoLean=.1*pulse;break;
   case'radio':pose.leftArm=-.9*pulse;pose.leftArmRoll=.2*pulse;pose.headYaw+=.16*pulse;break;
   case'signal':pose.rightArm=-1.22*pulse;pose.rightArmRoll=.12*pulse;break;
  }
 }
 if(age>9.65){const release=1-fade;pose.leftArm*=fade;pose.rightArm*=fade;pose.leftLeg*=fade;pose.rightLeg*=fade;pose.torsoLean+=release*.12;}
 return {...pose,bob:active?pose.bob:0,breath:active?pose.breath:0,opacity:clamp(pose.opacity,0,.32),offsetX:active?pose.offsetX:0,offsetZ:active?pose.offsetZ:0,yaw:active?yaw:0};
}
export const crewBehaviorDuration= DURATION;
