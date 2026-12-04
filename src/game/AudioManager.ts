import type {VoiceLine,VoiceProfile} from './VoiceSystem.ts';
export class AudioManager{
 private context:AudioContext|null=null;
 private master:GainNode|null=null;
 private noise:AudioBuffer|null=null;
 private active:(AudioScheduledSourceNode)[]=[];
 private enabled=true;
 private speechToken=0;
 private coolantActive=false;
 private coolantSource:AudioBufferSourceNode|null=null;
 private coolantGain:GainNode|null=null;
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
 setEnabled(enabled:boolean){this.enabled=enabled;if(!enabled){this.stopSpeech();this.setCoolantLeak(false);if(this.context&&this.master)this.master.gain.setTargetAtTime(0,this.context.currentTime,.035);return;}this.start();if(this.context&&this.master)this.master.gain.setTargetAtTime(.58,this.context.currentTime,.035);}
 setCoolantLeak(active:boolean){this.coolantActive=active;const c=this.context;if(!c||!this.master||!this.noise)return;if(!active&&this.coolantSource){this.coolantGain?.gain.setTargetAtTime(.0001,c.currentTime,.08);try{this.coolantSource.stop(c.currentTime+.4);}catch{}this.coolantSource=null;this.coolantGain=null;return;}if(active&&this.enabled&&!this.coolantSource){const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=this.noise;source.loop=true;filter.type='bandpass';filter.frequency.value=620;filter.Q.value=.42;gain.gain.value=.0001;source.connect(filter).connect(gain).connect(this.master);source.start();gain.gain.setTargetAtTime(.026,c.currentTime,.18);this.coolantSource=source;this.coolantGain=gain;}}
 stopSpeech(){this.speechToken++;if(typeof window!=='undefined'&&'speechSynthesis'in window){try{window.speechSynthesis.cancel();}catch{}}}
 speakLines(lines:readonly VoiceLine[],profileFor:(id:VoiceLine['speaker'])=>VoiceProfile):boolean{
  if(!this.enabled||typeof window==='undefined'||!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined')return false;
  this.stopSpeech();const token=this.speechToken,synth=window.speechSynthesis;
  const speakAt=(index:number)=>{if(token!==this.speechToken||!this.enabled||index>=lines.length)return;const line=lines[index];const text=line.text.replace(/\\s+/g,' ').trim();if(!text){speakAt(index+1);return;}
   const profile=profileFor(line.speaker),utterance=new SpeechSynthesisUtterance(text),voices=synth.getVoices();
   const english=voices.filter(v=>/^en([_-]|$)/i.test(v.lang));
   const preferred=english.find(v=>profile.preferredVoice.some(name=>v.name.toLowerCase().includes(name)));
   utterance.voice=preferred??english[0]??null;utterance.lang=preferred?.lang??'en-US';utterance.pitch=profile.pitch;utterance.rate=profile.rate;utterance.volume=.92;
   utterance.onend=()=>speakAt(index+1);utterance.onerror=()=>speakAt(index+1);
   try{synth.speak(utterance);}catch{speakAt(index+1);}
  };
  if(lines.length===0)return false;speakAt(0);return true;
 }
 staticBurst(){const c=this.context;if(!c||!this.master||!this.noise||!this.enabled)return;const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=this.noise;filter.type='bandpass';filter.frequency.value=1450;filter.Q.value=.7;gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(.055,c.currentTime+.025);gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.32);source.connect(filter).connect(gain).connect(this.master);source.start();source.stop(c.currentTime+.34);}
 door(opening:boolean){const c=this.context;if(!c||!this.master||!this.enabled)return;const osc=c.createOscillator(),gain=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(opening?92:68,c.currentTime);osc.frequency.exponentialRampToValueAtTime(opening?38:31,c.currentTime+.42);gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(.045,c.currentTime+.035);gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.46);osc.connect(gain).connect(this.master);osc.start();osc.stop(c.currentTime+.48);}
 footstep(sprinting=false,crouching=false){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter();osc.type='triangle';osc.frequency.setValueAtTime(crouching?74:sprinting?112:88,now);osc.frequency.exponentialRampToValueAtTime(42,now+.085);filter.type='lowpass';filter.frequency.value=crouching?180:sprinting?420:280;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(sprinting?.075:crouching?.025:.045,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+.12);osc.connect(filter).connect(gain).connect(this.master);osc.start(now);osc.stop(now+.13);}
 ventCrawl(){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain();osc.type='square';osc.frequency.setValueAtTime(210,now);osc.frequency.exponentialRampToValueAtTime(92,now+.09);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.018,now+.01);gain.gain.exponentialRampToValueAtTime(.0001,now+.11);osc.connect(gain).connect(this.master);osc.start(now);osc.stop(now+.12);}
 pickup(){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(680,now);osc.frequency.exponentialRampToValueAtTime(980,now+.09);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.025,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.16);osc.connect(gain).connect(this.master);osc.start(now);osc.stop(now+.18);}
 repair(){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter();osc.type='sawtooth';osc.frequency.setValueAtTime(155,now);osc.frequency.exponentialRampToValueAtTime(62,now+.32);filter.type='lowpass';filter.frequency.value=520;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.032,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.36);osc.connect(filter).connect(gain).connect(this.master);osc.start(now);osc.stop(now+.38);}
 injury(){const c=this.context;if(!c||!this.master||!this.noise||!this.enabled)return;const now=c.currentTime,source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=this.noise;filter.type='bandpass';filter.frequency.value=430;filter.Q.value=.8;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.065,now+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+.22);source.connect(filter).connect(gain).connect(this.master);source.start(now);source.stop(now+.24);}
 enemyVocal(intensity=1){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime,osc=c.createOscillator(),filter=c.createBiquadFilter(),gain=c.createGain(),lfo=c.createOscillator(),mod=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(54,now);osc.frequency.exponentialRampToValueAtTime(31,now+.52);filter.type='lowpass';filter.frequency.setValueAtTime(260,now);filter.frequency.exponentialRampToValueAtTime(115,now+.5);lfo.frequency.value=8;mod.gain.value=9;lfo.connect(mod).connect(osc.frequency);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.045*Math.max(.2,Math.min(1,intensity)),now+.07);gain.gain.exponentialRampToValueAtTime(.0001,now+.56);osc.connect(filter).connect(gain).connect(this.master);osc.start(now);lfo.start(now);osc.stop(now+.58);lfo.stop(now+.58);}
 alarmPulse(){const c=this.context;if(!c||!this.master||!this.enabled)return;const now=c.currentTime;for(const [frequency,offset] of [[740,0],[560,.22]] as const){const osc=c.createOscillator(),gain=c.createGain();osc.type='square';osc.frequency.setValueAtTime(frequency,now+offset);gain.gain.setValueAtTime(.0001,now+offset);gain.gain.exponentialRampToValueAtTime(.018,now+offset+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+offset+.16);osc.connect(gain).connect(this.master);osc.start(now+offset);osc.stop(now+offset+.18);}}
 confirm(){const c=this.context;if(!c||!this.master||!this.enabled)return;const osc=c.createOscillator(),gain=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(520,c.currentTime);osc.frequency.exponentialRampToValueAtTime(780,c.currentTime+.12);gain.gain.setValueAtTime(.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(.025,c.currentTime+.012);gain.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.2);osc.connect(gain).connect(this.master);osc.start();osc.stop(c.currentTime+.22);}
 dispose(){this.stopSpeech();for(const node of this.active){try{node.stop();}catch{}}this.active=[];if(this.context){void this.context.close();this.context=null;}this.master=null;this.noise=null;this.coolantSource=null;this.coolantGain=null;}
}
