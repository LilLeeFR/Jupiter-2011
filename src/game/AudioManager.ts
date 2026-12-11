import {createAudioNodeCleanup} from './AudioNodeCleanupSystem.ts';
import type {VoiceLine,VoiceProfile} from './VoiceSystem.ts';
import {voiceDelivery,cleanSpokenText,expandVoiceLines,selectSpeechVoice,speechWatchdogMs} from './VoiceSystem.ts';
import {ambientProfile,type AmbientRoom} from './RoomAudioSystem.ts';
import {resolveAudioMix} from './AudioMixSystem.ts';
import {resolveSoundCaption,mergeSoundCaptions,soundCaptionDuration} from './SoundCaptionSystem.ts';
export class AudioManager{
 onSpeechLine:((line:VoiceLine|null)=>void)|null=null;
 onSoundCaption:((text:string|null)=>void)|null=null;
 private activeSoundCaption:string|null=null;
 private captionTimer:ReturnType<typeof setTimeout>|null=null;
 private emitSoundCaption(cue:unknown,pan=0){const caption=resolveSoundCaption(cue,pan);if(!caption)return;this.activeSoundCaption=mergeSoundCaptions(this.activeSoundCaption,caption);this.onSoundCaption?.(this.activeSoundCaption);if(this.captionTimer!==null)clearTimeout(this.captionTimer);this.captionTimer=setTimeout(()=>{this.captionTimer=null;this.activeSoundCaption=null;this.onSoundCaption?.(null);},soundCaptionDuration(this.activeSoundCaption));}
 private clearSoundCaption(){if(this.captionTimer!==null){clearTimeout(this.captionTimer);this.captionTimer=null;}this.activeSoundCaption=null;this.onSoundCaption?.(null);}
 private context:AudioContext|null=null;
 private master:GainNode|null=null;
 private noise:AudioBuffer|null=null;
 private active:(AudioScheduledSourceNode)[]=[];
 private enabled=true;
 private speechToken=0;
 private speechTimer:ReturnType<typeof setTimeout>|null=null;
 private coolantSource:AudioBufferSourceNode|null=null;
 private elevatorMotor:OscillatorNode|null=null;
 private elevatorMotorGain:GainNode|null=null;
 private coolantGain:GainNode|null=null;
 private roomTone:OscillatorNode|null=null;
 private roomHarmonic:OscillatorNode|null=null;
 private roomHarmonicGain:GainNode|null=null;
 private roomHarmonicFilter:BiquadFilterNode|null=null;
 private roomHarmonicTarget=0;
 private roomToneGain:GainNode|null=null;
 private roomNoiseGain:GainNode|null=null;
 private roomNoiseFilter:BiquadFilterNode|null=null;
 private roomToneFilter:BiquadFilterNode|null=null;
 private activeRoom:AmbientRoom|null=null;
 private activeRoomDanger=-1;
 private roomToneTarget=0;
 private roomNoiseTarget=0;
 private dialogueDucking=false;
 start():boolean{
  if(!this.enabled||typeof window==='undefined'||typeof window.AudioContext==='undefined')return false;
  try{
   if(!this.context){
    const context=new AudioContext();this.context=context;
    const master=context.createGain();master.gain.value=.58;master.connect(context.destination);this.master=master;
    const low=context.createOscillator(),lowGain=context.createGain();low.type='sine';low.frequency.value=47;lowGain.gain.value=.018;low.connect(lowGain).connect(master);low.start();this.active.push(low);
    const sub=context.createOscillator(),subGain=context.createGain();sub.type='triangle';sub.frequency.value=71;subGain.gain.value=.004;sub.connect(subGain).connect(master);sub.start();this.active.push(sub);
    const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.24;this.noise=buffer;
    const source=context.createBufferSource(),filter=context.createBiquadFilter(),noiseGain=context.createGain();source.buffer=buffer;source.loop=true;filter.type='lowpass';filter.frequency.value=420;noiseGain.gain.value=.008;source.connect(filter).connect(noiseGain).connect(master);source.start();this.active.push(source);
   }
   void this.context.resume();return true;
  }catch{return false;}
 }
 setEnabled(enabled:boolean){this.enabled=enabled;if(!enabled){this.setElevatorTravel(false);this.clearSoundCaption();this.stopSpeech();this.setCoolantLeak(false);if(this.context&&this.master)this.master.gain.setTargetAtTime(0,this.context.currentTime,.035);return;}this.start();if(this.context&&this.master)this.master.gain.setTargetAtTime(.58,this.context.currentTime,.035);}
 setRoomAmbience(room:AmbientRoom,danger=0){
  if(!this.enabled)return;
  if(!this.context&&!this.start())return;
  const c=this.context;if(!c||!this.master||!this.noise)return;
  const level=Number.isFinite(danger)?Math.max(0,Math.min(1,danger)):0;
  if(this.activeRoom===room&&Math.abs(this.activeRoomDanger-level)<.08)return;
  const profile=ambientProfile(room,level),now=c.currentTime;
  if(!this.roomTone){
   const tone=c.createOscillator(),toneFilter=c.createBiquadFilter(),toneGain=c.createGain();
   tone.type='sine';tone.frequency.value=profile.toneHz;toneFilter.type='lowpass';toneFilter.frequency.value=profile.lowpassHz;
   toneGain.gain.value=.0001;tone.connect(toneFilter).connect(toneGain).connect(this.master);tone.start();
   const source=c.createBufferSource(),noiseFilter=c.createBiquadFilter(),noiseGain=c.createGain();
   source.buffer=this.noise;source.loop=true;noiseFilter.type='bandpass';noiseFilter.Q.value=.55;noiseFilter.frequency.value=profile.noiseHz;
   noiseGain.gain.value=.0001;source.connect(noiseFilter).connect(noiseGain).connect(this.master);source.start();
   const harmonic=c.createOscillator(),harmonicFilter=c.createBiquadFilter(),harmonicGain=c.createGain();harmonic.type='triangle';harmonic.frequency.value=profile.harmonicHz;harmonicFilter.type='lowpass';harmonicFilter.frequency.value=Math.min(900,profile.lowpassHz*1.4);harmonicGain.gain.value=.0001;harmonic.connect(harmonicFilter).connect(harmonicGain).connect(this.master);harmonic.start();
   this.roomHarmonic=harmonic;this.roomHarmonicFilter=harmonicFilter;this.roomHarmonicGain=harmonicGain;
   this.roomTone=tone;this.roomToneFilter=toneFilter;this.roomToneGain=toneGain;this.roomNoiseFilter=noiseFilter;this.roomNoiseGain=noiseGain;
   this.active.push(tone,source,harmonic);
  }
  this.roomTone!.frequency.setTargetAtTime(profile.toneHz,now,.65);
  this.roomHarmonic!.frequency.setTargetAtTime(profile.harmonicHz,now,.65);
  this.roomHarmonicFilter!.frequency.setTargetAtTime(Math.min(900,profile.lowpassHz*1.4),now,.65);
  this.roomToneFilter!.frequency.setTargetAtTime(profile.lowpassHz,now,.65);
  this.roomToneTarget=profile.toneGain*(1-level*.08);this.roomNoiseTarget=profile.noiseGain*(1-level*.08);this.roomHarmonicTarget=profile.harmonicGain*(1-level*.08);
  const mix=resolveAudioMix({dialogueActive:this.dialogueDucking,danger:level,roomTone:this.roomToneTarget,roomNoise:this.roomNoiseTarget});
  this.roomToneGain!.gain.setTargetAtTime(mix.tone,now,1.1);
  this.roomNoiseFilter!.frequency.setTargetAtTime(profile.noiseHz,now,.65);
  this.roomNoiseGain!.gain.setTargetAtTime(mix.noise,now,1.1);
  this.roomHarmonicGain!.gain.setTargetAtTime(this.roomHarmonicTarget*(this.dialogueDucking?.28:1),now,1.1);
  this.activeRoom=room;this.activeRoomDanger=level;
 }
 setElevatorTravel(active:boolean){if(!active){const c=this.context;if(c&&this.elevatorMotor&&this.elevatorMotorGain){const now=c.currentTime;this.elevatorMotorGain.gain.setTargetAtTime(.0001,now,.08);try{this.elevatorMotor.stop(now+.42);}catch{}this.elevatorMotor=null;this.elevatorMotorGain=null;}return;}if(!this.enabled||(!this.context&&!this.start())||this.elevatorMotor)return;const c=this.context;if(!c||!this.master)return;const osc=c.createOscillator(),filter=c.createBiquadFilter(),gain=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(46,c.currentTime);osc.frequency.linearRampToValueAtTime(54,c.currentTime+1.2);filter.type='lowpass';filter.frequency.value=150;filter.Q.value=.7;gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.linearRampToValueAtTime(.012,c.currentTime+.35);osc.connect(filter).connect(gain).connect(this.master);osc.start();this.elevatorMotor=osc;this.elevatorMotorGain=gain;this.active.push(osc);}
 setElevatorTravelSpeed(speed:number){if(!this.context||!this.elevatorMotor||!this.elevatorMotorGain)return;const velocity=Number.isFinite(speed)?Math.max(0,Math.min(2.7,speed)):0;const now=this.context.currentTime;this.elevatorMotor.frequency.setTargetAtTime(43+velocity*5.2,now,.16);this.elevatorMotorGain.gain.setTargetAtTime(.0035+velocity*.0034,now,.2);}
 setCoolantLeak(active:boolean){const c=this.context;if(!c||!this.master||!this.noise)return;if(!active&&this.coolantSource){this.coolantGain?.gain.setTargetAtTime(.0001,c.currentTime,.08);try{this.coolantSource.stop(c.currentTime+.4);}catch{}this.coolantSource=null;this.coolantGain=null;return;}if(active&&this.enabled&&!this.coolantSource){const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=this.noise;source.loop=true;filter.type='bandpass';filter.frequency.value=620;filter.Q.value=.42;gain.gain.value=.0001;source.connect(filter).connect(gain).connect(this.master);source.start();gain.gain.setTargetAtTime(.026,c.currentTime,.18);this.coolantSource=source;this.coolantGain=gain;}}
 setDialogueDucking(active:boolean){this.dialogueDucking=active;if(!this.context)return;const now=this.context.currentTime,mix=resolveAudioMix({dialogueActive:active,danger:this.activeRoomDanger<0?0:this.activeRoomDanger,roomTone:this.roomToneTarget,roomNoise:this.roomNoiseTarget});this.roomToneGain?.gain.setTargetAtTime(mix.tone,now,.18);this.roomNoiseGain?.gain.setTargetAtTime(mix.noise,now,.18);this.roomHarmonicGain?.gain.setTargetAtTime(this.roomHarmonicTarget*(active?.28:1),now,.18);}
 private speechCompletion:((delivered:boolean)=>void)|null=null;
 private finishSpeech(delivered:boolean){const complete=this.speechCompletion;this.speechCompletion=null;this.speechTimer=null;this.onSpeechLine?.(null);this.setDialogueDucking(false);complete?.(delivered);}
 stopSpeech(){const complete=this.speechCompletion;this.speechCompletion=null;this.onSpeechLine?.(null);this.speechToken++;if(this.speechTimer!==null){clearTimeout(this.speechTimer);this.speechTimer=null;}if(typeof window!=='undefined'&&'speechSynthesis'in window){try{window.speechSynthesis.cancel();}catch{}}this.setDialogueDucking(false);complete?.(false);}
 speakLines(lines:readonly VoiceLine[],profileFor:(id:VoiceLine['speaker'])=>VoiceProfile,onComplete?:(delivered:boolean)=>void):boolean{
  if(!lines.length||!this.enabled||typeof window==='undefined'||!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined')return false;
  this.stopSpeech();const token=this.speechToken,synth=window.speechSynthesis,queue=expandVoiceLines(lines);this.speechCompletion=onComplete??null;this.setDialogueDucking(true);let failed=false;
  const speakAt=(index:number)=>{
   if(token!==this.speechToken||!this.enabled)return;
   if(index>=queue.length){this.finishSpeech(!failed);return;}
   const line=queue[index],text=cleanSpokenText(line.text);
   if(!text){speakAt(index+1);return;}
   const profile=profileFor(line.speaker),delivery=voiceDelivery(line.speaker);
   const begin=()=>{
    this.speechTimer=null;if(token!==this.speechToken||!this.enabled)return;
    if(delivery.radio)this.staticBurst();
    this.onSpeechLine?.(line);
    const utterance=new SpeechSynthesisUtterance(text),voice=selectSpeechVoice(profile,synth.getVoices());
    utterance.voice=voice as SpeechSynthesisVoice|null;utterance.lang=voice?.lang??'en-US';
    utterance.pitch=profile.pitch;utterance.rate=profile.rate;utterance.volume=delivery.volume;
    let advanced=false;
    const advance=()=>{
     if(advanced||token!==this.speechToken)return;advanced=true;this.onSpeechLine?.(null);
     if(this.speechTimer!==null){clearTimeout(this.speechTimer);this.speechTimer=null;}
     this.speechTimer=setTimeout(()=>{this.speechTimer=null;speakAt(index+1);},delivery.interlinePauseMs);
    };
    utterance.onend=advance;utterance.onerror=()=>{failed=true;advance();};
    this.speechTimer=setTimeout(()=>{if(token!==this.speechToken||advanced)return;failed=true;try{synth.cancel();}catch{}advance();},speechWatchdogMs(text,profile.rate));
    try{synth.speak(utterance);}catch{failed=true;advance();}
   };
   if(delivery.preRollMs>0)this.speechTimer=setTimeout(begin,delivery.preRollMs);else begin();
  };
  speakAt(0);return true;
 }
 staticBurst(){const c=this.context;if(!c||!this.master||!this.noise||!this.enabled)return;this.emitSoundCaption('radio');const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=this.noise;filter.type='bandpass';filter.frequency.value=1450;filter.Q.value=.7;gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(.055,c.currentTime+.025);gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.32);source.connect(filter).connect(gain).connect(this.master);source.start();source.stop(c.currentTime+.34);}
 door(opening:boolean){const c=this.context;if(!c||!this.master||!this.enabled)return;this.emitSoundCaption(opening?'door-open':'door-close');const osc=c.createOscillator(),gain=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(opening?92:68,c.currentTime);osc.frequency.exponentialRampToValueAtTime(opening?38:31,c.currentTime+.42);gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(.045,c.currentTime+.035);gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.46);osc.connect(gain).connect(this.master);osc.start();osc.stop(c.currentTime+.48);}
 footstep(sprinting=false,crouching=false){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter();osc.type='triangle';osc.frequency.setValueAtTime(crouching?74:sprinting?112:88,now);osc.frequency.exponentialRampToValueAtTime(42,now+.085);filter.type='lowpass';filter.frequency.value=crouching?180:sprinting?420:280;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(sprinting?.075:crouching?.025:.045,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+.12);osc.connect(filter).connect(gain).connect(this.master);osc.start(now);osc.stop(now+.13);}
 ventCrawl(){const c=this.context;if(!c||!this.master||!this.enabled)return;this.emitSoundCaption('vent');const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain();osc.type='square';osc.frequency.setValueAtTime(210,now);osc.frequency.exponentialRampToValueAtTime(92,now+.09);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.018,now+.01);gain.gain.exponentialRampToValueAtTime(.0001,now+.11);osc.connect(gain).connect(this.master);osc.start(now);osc.stop(now+.12);}
 pickup(){const c=this.context;if(!c||!this.master||!this.enabled)return;this.emitSoundCaption('pickup');const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(680,now);osc.frequency.exponentialRampToValueAtTime(980,now+.09);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.025,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.16);osc.connect(gain).connect(this.master);osc.start(now);osc.stop(now+.18);}
 repair(){const c=this.context;if(!c||!this.master||!this.enabled)return;this.emitSoundCaption('repair');const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter();osc.type='sawtooth';osc.frequency.setValueAtTime(155,now);osc.frequency.exponentialRampToValueAtTime(62,now+.32);filter.type='lowpass';filter.frequency.value=520;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.032,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.36);osc.connect(filter).connect(gain).connect(this.master);osc.start(now);osc.stop(now+.38);}
 injury(){const c=this.context;if(!c||!this.master||!this.noise||!this.enabled)return;this.emitSoundCaption('injury');const now=c.currentTime,source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=this.noise;filter.type='bandpass';filter.frequency.value=430;filter.Q.value=.8;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.065,now+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+.22);source.connect(filter).connect(gain).connect(this.master);source.start(now);source.stop(now+.24);}
 enemyVocal(intensity=1){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),filter=c.createBiquadFilter(),gain=c.createGain(),lfo=c.createOscillator(),mod=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(54,now);osc.frequency.exponentialRampToValueAtTime(31,now+.52);filter.type='lowpass';filter.frequency.setValueAtTime(260,now);filter.frequency.exponentialRampToValueAtTime(115,now+.5);lfo.frequency.value=8;mod.gain.value=9;lfo.connect(mod).connect(osc.frequency);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.045*Math.max(.2,Math.min(1,intensity)),now+.07);gain.gain.exponentialRampToValueAtTime(.0001,now+.56);osc.connect(filter).connect(gain).connect(this.master);osc.start(now);lfo.start(now);osc.stop(now+.58);lfo.stop(now+.58);}
 enemyCue(cue:'step'|'vent'|'search'|'pursuit'|'windup'|'impact'|'breath',volume=1,attackType:'slash'|'lunge'|null=null,occluded=false,pan=0){
  const c=this.context;if(!c||!this.master||!this.enabled)return;this.emitSoundCaption(cue==='step'?'enemy-step':cue==='vent'?'enemy-vent':cue==='search'?'enemy-search':cue==='pursuit'?'enemy-pursuit':cue==='windup'?'enemy-windup':cue==='impact'?'enemy-impact':'enemy-breath',pan);
  const now=c.currentTime,gain=c.createGain(),filter=c.createBiquadFilter(),osc=c.createOscillator(),panner=typeof c.createStereoPanner==='function'?c.createStereoPanner():null;
  if(panner){panner.pan.setValueAtTime(Math.max(-1,Math.min(1,Number.isFinite(pan)?pan:0)),now);panner.connect(this.master);}
  const cleanupNodes:AudioNode[]=[osc,filter,gain];if(panner)cleanupNodes.push(panner);
  gain.gain.setValueAtTime(.0001,now);const level=Math.max(0,Math.min(1,Number.isFinite(volume)?volume:0));let duration=.28;
  filter.type='lowpass';filter.frequency.value=(cue==='vent'?850:cue==='step'?260:cue==='impact'?420:cue==='windup'?1800:cue==='search'?520:cue==='pursuit'?680:360)*(occluded?.38:1);
  osc.type=cue==='windup'?'sawtooth':cue==='search'?'triangle':'sine';
  const frequencies:Record<typeof cue,number>={step:68,vent:145,search:72,pursuit:48,windup:attackType==='lunge'?185:125,impact:attackType==='lunge'?42:64,breath:38};
  osc.frequency.setValueAtTime(frequencies[cue],now);
  if(cue==='windup')osc.frequency.exponentialRampToValueAtTime(attackType==='lunge'?520:270,now+.24);else if(cue==='impact')osc.frequency.exponentialRampToValueAtTime(attackType==='lunge'?24:36,now+.16);else if(cue==='pursuit')osc.frequency.exponentialRampToValueAtTime(29,now+.42);else if(cue==='search')osc.frequency.exponentialRampToValueAtTime(46,now+.36);else osc.frequency.exponentialRampToValueAtTime(Math.max(18,frequencies[cue]*.55),now+.12);
  duration=cue==='windup'?.28:cue==='impact'?.2:cue==='pursuit'?.46:cue==='search'?.4:cue==='breath'?.55:cue==='vent'?.2:.14;
  const peak=(cue==='impact'?.09:cue==='windup'?.035:cue==='step'?.055:cue==='vent'?.025:cue==='breath'?.018:.032)*level;
  gain.gain.exponentialRampToValueAtTime(Math.max(.0001,peak),now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  osc.connect(filter).connect(gain);if(panner)gain.connect(panner);else gain.connect(this.master);
  let noise:AudioBufferSourceNode|null=null;
  if((cue==='step'||cue==='vent'||cue==='impact')&&this.noise){
   noise=c.createBufferSource();noise.buffer=this.noise;noise.playbackRate.value=cue==='vent'?.7:cue==='impact'?.48:.62;
   const ng=c.createGain(),nf=c.createBiquadFilter();nf.type='bandpass';nf.frequency.value=cue==='vent'?1250:cue==='impact'?190:240;
   ng.gain.setValueAtTime(.0001,now);ng.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*.52),now+.008);ng.gain.exponentialRampToValueAtTime(.0001,now+duration*.72);
   noise.connect(nf).connect(ng);if(panner)ng.connect(panner);else ng.connect(this.master);
   cleanupNodes.push(noise,nf,ng);
  }
  const cleanup=createAudioNodeCleanup(cleanupNodes,noise?2:1);osc.onended=cleanup;if(noise)noise.onended=cleanup;
  osc.start(now);osc.stop(now+duration+.02);if(noise){noise.start(now);noise.stop(now+duration);}
 }
 alarmPulse(){const c=this.context;if(!c||!this.master||!this.enabled)return;this.emitSoundCaption('alarm');const now=c.currentTime;for(const [frequency,offset] of [[740,0],[560,.22]] as const){const osc=c.createOscillator(),gain=c.createGain();osc.type='square';osc.frequency.setValueAtTime(frequency,now+offset);gain.gain.setValueAtTime(.0001,now+offset);gain.gain.exponentialRampToValueAtTime(.018,now+offset+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+offset+.16);osc.connect(gain).connect(this.master);osc.start(now+offset);osc.stop(now+offset+.18);}}
 confirm(){const c=this.context;if(!c||!this.master||!this.enabled)return;const osc=c.createOscillator(),gain=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(520,c.currentTime);osc.frequency.exponentialRampToValueAtTime(780,c.currentTime+.12);gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(.025,c.currentTime+.012);gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.2);osc.connect(gain).connect(this.master);osc.start();osc.stop(c.currentTime+.22);}
 dispose(){this.clearSoundCaption();this.stopSpeech();for(const node of this.active){try{node.stop();}catch{}}this.active=[];if(this.speechTimer!==null){clearTimeout(this.speechTimer);this.speechTimer=null;}if(this.context){void this.context.close();this.context=null;}this.master=null;this.noise=null;this.coolantSource=null;this.coolantGain=null;this.elevatorMotor=null;this.elevatorMotorGain=null;this.roomTone=null;this.roomHarmonic=null;this.roomHarmonicGain=null;this.roomHarmonicFilter=null;this.roomHarmonicTarget=0;this.roomToneGain=null;this.roomNoiseGain=null;this.roomNoiseFilter=null;this.roomToneFilter=null;this.activeRoom=null;this.activeRoomDanger=-1;this.roomToneTarget=0;this.roomNoiseTarget=0;this.dialogueDucking=false;}
}
