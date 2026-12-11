export type SoundCaptionCue='door-open'|'door-close'|'repair'|'pickup'|'injury'|'alarm'|'radio'|'vent'|'enemy-step'|'enemy-vent'|'enemy-search'|'enemy-pursuit'|'enemy-windup'|'enemy-impact'|'enemy-breath';
export function mergeSoundCaptions(current:string|null,next:string,maxItems=3):string{
 const limit=Number.isFinite(maxItems)?Math.max(1,Math.min(5,Math.floor(maxItems))):3;
 const entries=(current??'').split(' · ').map(value=>value.trim()).filter(Boolean);
 const normalized=next.trim();
 if(normalized&&!entries.includes(normalized))entries.push(normalized);
 return entries.slice(-limit).join(' · ');
}
export function soundCaptionDuration(text:string):number{
 const length=typeof text==='string'?text.length:0;
 return Math.max(1800,Math.min(4200,1800+Math.max(0,length-24)*34));
}
export function resolveSoundCaption(cue:unknown,pan=0):string|null{
 switch(cue){
  case 'door-open':return 'PRESSURE DOOR OPENING';
  case 'door-close':return 'PRESSURE DOOR CLOSING';
  case 'repair':return 'ENGINEERING SYSTEM REPAIR';
  case 'pickup':return 'ITEM OR EVIDENCE RECOVERED';
  case 'injury':return 'INJURY IMPACT';
  case 'alarm':return 'WARNING ALARM';
  case 'radio':return 'RADIO STATIC';
  case 'vent':case 'enemy-vent':return 'SCRAPING INSIDE THE VENT';
  case 'enemy-step':return Number.isFinite(pan)&&pan<-.3?'HOSTILE FOOTSTEPS — LEFT':Number.isFinite(pan)&&pan>.3?'HOSTILE FOOTSTEPS — RIGHT':'HOSTILE FOOTSTEPS';
  case 'enemy-search':return 'HOSTILE SEARCHING NEARBY';
  case 'enemy-pursuit':return 'HOSTILE PURSUIT';
  case 'enemy-windup':return 'HOSTILE ATTACK WINDUP';
  case 'enemy-impact':return 'HOSTILE STRIKE';
  case 'enemy-breath':return 'HOSTILE BREATHING';
  default:return null;
 }
}
