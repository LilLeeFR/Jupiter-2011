export type CrewVoiceId='case'|'forrest'|'mateo'|'joseph'|'darren'|'nicholas';
export type VoiceProfile={id:CrewVoiceId;label:string;pitch:number;rate:number;preferredVoice:string[];};
export type VoiceLine={speaker:CrewVoiceId;text:string;};
export const voiceProfiles:Record<CrewVoiceId,VoiceProfile>={
 case:{id:'case',label:'Commander — steady, grounded',pitch:.88,rate:.94,preferredVoice:['david','guy','daniel']},
 forrest:{id:'forrest',label:'Pilot — measured, low-key',pitch:.78,rate:.91,preferredVoice:['alex','daniel','david']},
 mateo:{id:'mateo',label:'Mission specialist — analytical, alert',pitch:1.02,rate:1.01,preferredVoice:['aaron','james','guy']},
 joseph:{id:'joseph',label:'Science officer — precise, tense',pitch:1.12,rate:.96,preferredVoice:['fred','tom','lee']},
 darren:{id:'darren',label:'Flight engineer — energetic, urgent',pitch:1.18,rate:1.06,preferredVoice:['sam','aaron','alex']},
 nicholas:{id:'nicholas',label:'CAPCOM — calm, radio-formal',pitch:.96,rate:.92,preferredVoice:['daniel','david','alex']}
};
const speakerAliases:Record<string,CrewVoiceId>={
 'WALDRON':'forrest','FORREST WALDRON':'forrest',
 'ALGO':'mateo','MATEO O. ALGO':'mateo',
 'BARTOLOZZI':'joseph','JOSEPH J. BARTOLOZZI':'joseph',
 'WATKINS':'darren','DARREN WATKINS JR.':'darren',
 'CASE D. BAKER':'case','BAKER':'case',
 'NICHOLAS STEWART':'nicholas','STEWART':'nicholas'
};
export function parseVoiceLog(transcript:string,fallback:CrewVoiceId):VoiceLine[]{
 if(typeof transcript!=='string')return [];
 const lines:VoiceLine[]=[];
 for(const raw of transcript.split(/\r?\n/)){
  const match=raw.trim().match(/^([A-Z][A-Z .'-]{1,48}):\s*(.+)$/);
  if(!match)continue;
  const speaker=speakerAliases[match[1].trim()]??fallback;
  const text=match[2].trim();
  if(text)lines.push({speaker,text});
 }
 return lines;
}
export function voiceProfile(id:CrewVoiceId):VoiceProfile{return voiceProfiles[id]??voiceProfiles.case;}
export function cleanSpokenText(value:string):string{
 return value.replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim();
}
