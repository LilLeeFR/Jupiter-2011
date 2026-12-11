import {getCrewRecord} from './CrewSystem.ts';
export type CrewVoiceId='case'|'forrest'|'mateo'|'joseph'|'darren'|'nicholas';
export type VoiceProfile={id:CrewVoiceId;label:string;pitch:number;rate:number;preferredVoice:string[];radio:boolean;};
export type VoiceLine={speaker:CrewVoiceId;text:string;};
export function voiceSpeakerLabel(id:CrewVoiceId):string{return getCrewRecord(id).name.toUpperCase();}
export function isCrewVoiceId(value:unknown):value is CrewVoiceId{return typeof value==='string'&&Object.prototype.hasOwnProperty.call(voiceProfiles,value);}
export const voiceProfiles:Record<CrewVoiceId,VoiceProfile>={
 case:{id:'case',label:'Commander — steady, grounded',pitch:.88,rate:.94,preferredVoice:['david','guy','daniel'],radio:false},
 forrest:{id:'forrest',label:'Pilot — measured, low-key',pitch:.78,rate:.91,preferredVoice:['alex','daniel','david'],radio:false},
 mateo:{id:'mateo',label:'Mission specialist — analytical, alert',pitch:1.02,rate:1.01,preferredVoice:['aaron','james','guy'],radio:false},
 joseph:{id:'joseph',label:'Science officer — precise, tense',pitch:1.12,rate:.96,preferredVoice:['fred','tom','lee'],radio:true},
 darren:{id:'darren',label:'Flight engineer — energetic, urgent',pitch:1.18,rate:1.06,preferredVoice:['sam','aaron','alex'],radio:false},
 nicholas:{id:'nicholas',label:'CAPCOM — calm, radio-formal',pitch:.96,rate:.92,preferredVoice:['daniel','david','alex'],radio:true}
};
const speakerAliases:Record<string,CrewVoiceId>={
 'WALDRON':'forrest','FORREST WALDRON':'forrest',
 'ALGO':'mateo','MATEO O. ALGO':'mateo',
 'BARTOLOZZI':'joseph','JOSEPH J. BARTOLOZZI':'joseph',
 'WATKINS':'darren','DARREN WATKINS JR.':'darren',
 'CASE D. BAKER':'case','BAKER':'case',
 'NICHOLAS STEWART':'nicholas','STEWART':'nicholas'
};
function normalizeSpeakerLabel(label:string):string{return label.toUpperCase().replace(/[^A-Z0-9]/g,'');}
const normalizedSpeakerAliases:Record<string,CrewVoiceId>=Object.fromEntries(Object.entries(speakerAliases).map(([label,id])=>[normalizeSpeakerLabel(label),id]));
export function parseVoiceLog(transcript:string,fallback:CrewVoiceId):VoiceLine[]{
 if(typeof transcript!=='string')return [];
 const lines:VoiceLine[]=[];
 for(const raw of transcript.split(/\r?\n/)){
  const match=raw.trim().match(/^([A-Z][A-Z .'-]{1,48}):\s*(.+)$/);
  if(!match)continue;
  const speaker=normalizedSpeakerAliases[normalizeSpeakerLabel(match[1])]??fallback;
  const text=match[2].trim();
  if(text)lines.push({speaker,text});
 }
 return lines;
}
export function voiceProfile(id:CrewVoiceId):VoiceProfile{return voiceProfiles[id]??voiceProfiles.case;}
export function cleanSpokenText(value:string):string{
 if(typeof value!=='string')return '';
 return value.replace(/\[[^\]]*\]/g,' ').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,' ').replace(/\s+/g,' ').replace(/\s+([,.;:!?])/g,'$1').trim();
}
export type SpeechVoiceCandidate={name:string;lang:string;};
export function selectSpeechVoice(profile:VoiceProfile,voices:readonly SpeechVoiceCandidate[]):SpeechVoiceCandidate|null{
 const english=voices.filter(v=>typeof v?.name==='string'&&typeof v?.lang==='string'&&/^en([_-]|$)/i.test(v.lang));
 return profile.preferredVoice.map(name=>english.find(v=>v.name.toLowerCase().includes(name))).find((voice):voice is SpeechVoiceCandidate=>Boolean(voice))??english[0]??null;
}
export function splitSpeechText(value:string,maxChars=220):string[]{
 const text=cleanSpokenText(value);if(!text)return [];
 const limit=Number.isFinite(maxChars)?Math.max(80,Math.min(400,Math.floor(maxChars))):220;
 // Keep sentence endings together whenever possible; this gives speech synthesis
 // natural breathing points instead of cutting a thought at an arbitrary word count.
 const sentences=text.match(/[^.!?]+(?:[.!?]+[\\"'”’)]*)?|[.!?]+/g)?.map(part=>part.trim()).filter(Boolean)??[text];
 const chunks:string[]=[];let current='';
 const flush=()=>{if(current){chunks.push(current);current='';}};
 const addWords=(sentence:string)=>{
  for(const word of sentence.split(' ')){
   if(word.length>limit){
    flush();
    for(let i=0;i<word.length;i+=limit)chunks.push(word.slice(i,i+limit));
    continue;
   }
   const next=current?current+' '+word:word;
   if(next.length>limit){flush();current=word;}else current=next;
  }
 };
 for(const sentence of sentences){
  if(sentence.length>limit){
   flush();
   addWords(sentence);
   flush();
   continue;
  }
  const next=current?current+' '+sentence:sentence;
  if(next.length>limit)flush();
  current=current?current+' '+sentence:sentence;
 }
 flush();
 return chunks;
}
export function expandVoiceLines(lines:readonly VoiceLine[],maxChars=220):VoiceLine[]{
 const expanded:VoiceLine[]=[];
 for(const line of lines){for(const text of splitSpeechText(line.text,maxChars))expanded.push({speaker:line.speaker,text});}
 return expanded;
}
export function speechWatchdogMs(text:string,rate:number):number{
 const safeRate=Number.isFinite(rate)?Math.max(.5,Math.min(2,rate)):1;
 const estimate=7000+cleanSpokenText(text).length*115/safeRate;
 return Math.max(7000,Math.min(90000,Math.ceil(estimate)));
}

export type VoiceDelivery={radio:boolean;preRollMs:number;interlinePauseMs:number;volume:number;};
export function voiceDelivery(id:CrewVoiceId):VoiceDelivery{
 const profile=voiceProfile(id);
 const cadence:Record<CrewVoiceId,number>={case:320,forrest:390,mateo:285,joseph:455,darren:225,nicholas:485};
 return profile.radio
  ?{radio:true,preRollMs:380,interlinePauseMs:cadence[id],volume:.78}
  :{radio:false,preRollMs:0,interlinePauseMs:cadence[id],volume:.92};
}
