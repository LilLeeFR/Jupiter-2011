export type AudioMixInput={dialogueActive:boolean;danger:number;roomTone:number;roomNoise:number;};
export type AudioMixOutput={tone:number;noise:number;voice:number;};
const clamp=(value:number)=>Number.isFinite(value)?Math.max(0,Math.min(1,value)):0;
export function resolveAudioMix(input:AudioMixInput):AudioMixOutput{
 const danger=clamp(input.danger),tone=clamp(input.roomTone),noise=clamp(input.roomNoise);
 const duck=input.dialogueActive?.28:1;
 const dangerLift=1-danger*.08;
 return {tone:tone*duck*dangerLift,noise:noise*duck*dangerLift,voice:input.dialogueActive?.96:.0};
}
export function normalizeVoiceGain(value:number):number{return clamp(value);}
