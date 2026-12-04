export type CrewAlarmLevel='none'|'warning'|'distress';
export type CrewAlarmInput={crew:string;coolantLeak:boolean;hostilePursuit:boolean;age:number;phase:number;};
export type CrewAlarmPose={level:CrewAlarmLevel;weight:number;brace:number;leftArm:number;rightArm:number;torsoLean:number;headYaw:number;headPitch:number;voiceCue:CrewAlarmLevel;};
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
const smooth=(v:number)=>{const t=clamp(v,0,1);return t*t*(3-2*t);};
const rolePose:Record<string,{left:number;right:number;lean:number;yaw:number;pitch:number}>={
 case:{left:-.72,right:-.42,lean:.08,yaw:.28,pitch:-.12},
 forrest:{left:-.2,right:-.78,lean:-.02,yaw:-.34,pitch:-.08},
 mateo:{left:-.58,right:-.58,lean:.12,yaw:.08,pitch:-.18},
 darren:{left:-.82,right:-.82,lean:.16,yaw:.16,pitch:-.2},
 joseph:{left:-.18,right:-.68,lean:-.04,yaw:-.42,pitch:-.14}
};
export function crewAlarmResponse(input:CrewAlarmInput):CrewAlarmPose{
 const valid=Number.isFinite(input.age)&&input.age>=0&&Number.isFinite(input.phase)&&typeof input.coolantLeak==='boolean'&&typeof input.hostilePursuit==='boolean';
 if(!valid||(!input.coolantLeak&&!input.hostilePursuit))return {level:'none',weight:0,brace:0,leftArm:0,rightArm:0,torsoLean:0,headYaw:0,headPitch:0,voiceCue:'none'};
 const level:CrewAlarmLevel=input.hostilePursuit?'distress':'warning';
 const onset=smooth((input.age-.18)/.48);
 const severity=input.hostilePursuit?1:.68;
 const pulse=.94+.06*Math.sin(input.age*5.2+input.phase);
 const weight=clamp(onset*severity*pulse,0,1);
 const role=rolePose[input.crew]??rolePose.case;
 return {level,weight,brace:weight,leftArm:role.left*weight,rightArm:role.right*weight,torsoLean:role.lean*weight,headYaw:role.yaw*weight,headPitch:role.pitch*weight,voiceCue:level};
}
export function advanceCrewAlarm(current:number,target:number,delta:number):number{
 if(![current,target,delta].every(Number.isFinite)||delta<0)return 0;
 const safeCurrent=clamp(current,0,1),safeTarget=clamp(target,0,1);
 const rate=safeTarget>safeCurrent?3.8:2.6;
 const amount=rate*Math.min(delta,.05);
 if(Math.abs(safeTarget-safeCurrent)<=amount)return safeTarget;
 return safeCurrent+Math.sign(safeTarget-safeCurrent)*amount;
}
export function crewAlarmLine(crew:string,level:CrewAlarmLevel):string{
 if(level==='none')return '';
 const lines:Record<string,{warning:string;distress:string}>={
  case:{warning:'Crew, brace for a pressure alarm. Keep the passage clear.',distress:'Evacuate the compartment. Move away from the pressure doors.'},
  forrest:{warning:'Navigation is unstable. Check the route markers and stay clear.',distress:'The route is compromised. Get behind the next bulkhead.'},
  mateo:{warning:'Medical bay, secure loose equipment and clear the treatment area.',distress:'Get out of the bay. Do not wait for another reading.'},
  darren:{warning:'Pressure is climbing. Keep clear of the coolant line.',distress:'Clear the engineering compartment. The line is not holding.'},
  joseph:{warning:'Signal lab, preserve the raw capture and stand clear of the console.',distress:'Leave the receiver. The return is no longer stable.'}
 };
 const linesForCrew=lines[crew]??lines.case;
 return level==='distress'?linesForCrew.distress:linesForCrew.warning;
}
