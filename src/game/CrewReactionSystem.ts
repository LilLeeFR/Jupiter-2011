export type CrewReactionInput={playerDistance:number;enemyDistance:number;playerSpeed:number;flashlight:boolean;crouching:boolean;health:number;age:number;crew:string};
export type CrewReaction={attention:number;startle:number;fear:number;lookAway:number;voiceCue:'none'|'warning'|'distress';armLift:number;lean:number;opacity:number};
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
const smooth=(v:number)=>{const t=clamp(v,0,1);return t*t*(3-2*t);};
const threatLine:Record<string,string>={case:'Keep your voice down. Something is moving beyond the doors.',forrest:'Do not use the corridor lights as your only reference. Watch the motion returns.',mateo:'Stay back. I cannot tell whether the readings are coming from the patient or the room.',darren:'Get clear of the pressure line. Now.',joseph:'That signal is answering before we transmit. Step away from the receiver.'};
export function crewReaction(input:CrewReactionInput):CrewReaction{
 const valid=[input.playerDistance,input.enemyDistance,input.playerSpeed,input.health,input.age].every(Number.isFinite)&&input.playerDistance>=0&&input.enemyDistance>=0&&input.playerSpeed>=0&&input.age>=0;
 if(!valid)return {attention:0,startle:0,fear:0,lookAway:0,voiceCue:'none',armLift:0,lean:0,opacity:0};
 const close=smooth((5.2-input.playerDistance)/3.1);
 const attention=close*(input.crouching?.72:1);
 const sprint=smooth(input.playerSpeed/3.2);
 const enemyThreat=1-smooth((input.enemyDistance-2.2)/8.8);
 const injury=1-smooth((input.health-18)/32);
 const startle=Math.max(enemyThreat*.92,injury*.78,sprint*close*.58);
 const fear=Math.max(enemyThreat,injury*.82);
 const lookAway=input.flashlight?close*.82:0;
 const voiceCue=startle>.68?'distress':fear>.32?'warning':'none';
 const armLift=startle*.78+lookAway*.18;
 const lean=-startle*.16+lookAway*.06;
 return {attention,startle,fear,lookAway,voiceCue,armLift,lean,opacity:clamp(1-fear*.28,.55,1)};
}
export function crewReactionLine(crew:string){return threatLine[crew]??'Stay back. Something is wrong.';}
