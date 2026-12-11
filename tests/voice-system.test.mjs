import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanSpokenText,parseVoiceLog,voiceProfile,voiceProfiles,voiceSpeakerLabel} from '../src/game/VoiceSystem.ts';
import {crewRoster} from '../src/game/CrewSystem.ts';
import {recordings} from '../src/game/RecordingSystem.ts';
test('voice profiles give every crew member a distinct original delivery profile',()=>{
 const profiles=Object.values(voiceProfiles);
 assert.equal(profiles.length,6);
 assert.equal(new Set(profiles.map(p=>p.pitch)).size,6);
 assert.ok(profiles.every(p=>p.rate>0&&p.rate<=2&&p.pitch>0&&p.pitch<=2));
});
test('voice logs split dialogue by the named character and skip recorder cues',()=>{
 const lines=parseVoiceLog('[RECORDER ACTIVATED]\nWALDRON: Flight checks are done.\n[PAUSE]\nWALDRON: I will flag it tomorrow.\n[RECORDER ENDS]', 'case');
 assert.deepEqual(lines,[{speaker:'forrest',text:'Flight checks are done.'},{speaker:'forrest',text:'I will flag it tomorrow.'}]);
});
test('each named crew speaker maps to the correct character voice',()=>{
 const lines=parseVoiceLog('ALGO: Track drift is small.\nBARTOLOZZI: Keep cameras recording.\nWATKINS: Someone is on the return channel.','case');
 assert.deepEqual(lines.map(x=>x.speaker),['mateo','joseph','darren']);
});
test('unknown speaker labels use the supplied recording owner as fallback',()=>{
 assert.deepEqual(parseVoiceLog('UNKNOWN CREW: Check the relay.','nicholas'),[{speaker:'nicholas',text:'Check the relay.'}]);
});
test('non-dialogue transcript and adaptation notes are not spoken',()=>{
 assert.deepEqual(parseVoiceLog('[SYSTEM LOG]\nORIGINAL ADAPTATION DIALOGUE — not verbatim.','forrest'),[]);
});
test('spoken text removes bracketed stage cues and normalizes whitespace',()=>{
 assert.equal(cleanSpokenText('[STATIC BURST]  Hello\n  crew.  '),'Hello crew.');
});

test('every currently authored recoverable recording contains spoken dialogue segments',()=>{
 const owners=['forrest','mateo','joseph','darren'];
 for(let i=0;i<recordings.length;i++){
  const lines=parseVoiceLog(recordings[i].transcript,owners[i]);
  assert.ok(lines.length>=2,recordings[i].id+' should contain at least two spoken lines');
  assert.ok(lines.every(line=>line.text.length>0));
 }
});
test('recording transcripts never turn stage directions or adaptation disclaimers into spoken lines',()=>{
 for(const recording of recordings){
  const lines=parseVoiceLog(recording.transcript,'case');
  assert.ok(lines.every(line=>!line.text.startsWith('[')));
  assert.ok(lines.every(line=>!line.text.includes('ORIGINAL ADAPTATION')));
 }
});

import {voiceDelivery} from '../src/game/VoiceSystem.ts';
test('radio-linked characters receive a restrained radio delivery profile',()=>{
 assert.equal(voiceDelivery('nicholas').radio,true);
 assert.equal(voiceDelivery('joseph').radio,true);
 assert.ok(voiceDelivery('nicholas').volume<voiceDelivery('case').volume);
});
test('direct onboard crew dialogue does not receive radio lead-in',()=>{
 for(const id of ['case','forrest','mateo','darren']){const d=voiceDelivery(id);assert.equal(d.radio,false);assert.equal(d.preRollMs,0);}
});
test('radio dialogue uses a longer interline pause than direct crew dialogue',()=>{
 assert.ok(voiceDelivery('nicholas').interlinePauseMs>voiceDelivery('case').interlinePauseMs);
});
test('every voice delivery has bounded timing and gain',()=>{
 for(const id of Object.keys(voiceProfiles)){const d=voiceDelivery(id);assert.ok(d.preRollMs>=0&&d.preRollMs<=500);assert.ok(d.interlinePauseMs>=150&&d.interlinePauseMs<=600);assert.ok(d.volume>0&&d.volume<=1);}
});
test('voice delivery resolution is stable and independent of call order',()=>{
 assert.deepEqual(voiceDelivery('joseph'),voiceDelivery('joseph'));
 assert.notDeepEqual(voiceDelivery('joseph'),voiceDelivery('mateo'));
});


import {expandVoiceLines,selectSpeechVoice,speechWatchdogMs,splitSpeechText} from '../src/game/VoiceSystem.ts';
test('speaker alias normalization tolerates periods and extra spacing',()=>{
 assert.equal(parseVoiceLog('MATEO O. ALGO: Check the readings.','case')[0].speaker,'mateo');
});
test('spoken text strips control characters without joining adjacent words',()=>{
 assert.equal(cleanSpokenText('Ready\u0000 now\u0007.'),'Ready now.');
});
test('empty and cue-only transcript lines do not create speech',()=>{
 assert.deepEqual(parseVoiceLog('[STATIC]\n[PAUSE]\n   ','case'),[]);
});
test('long speech is split into bounded word-preserving chunks',()=>{
 const chunks=splitSpeechText(('The crew checks the relay before returning to the flight deck. ').repeat(8),100);
 assert.ok(chunks.length>1);assert.ok(chunks.every(chunk=>chunk.length<=100));
 assert.ok(chunks.join(' ').startsWith('The crew checks'));
});
test('single oversized tokens are safely split instead of overflowing utterance limits',()=>{
 const chunks=splitSpeechText('A'.repeat(500),90);
 assert.ok(chunks.length>1);assert.ok(chunks.every(chunk=>chunk.length<=90));
 assert.equal(chunks.join('').length,500);
});
test('speech chunk limits are clamped to safe minimum and maximum',()=>{
 assert.ok(splitSpeechText('x '.repeat(300),1).every(chunk=>chunk.length<=80));
 assert.ok(splitSpeechText('x '.repeat(500),9999).every(chunk=>chunk.length<=400));
});
test('expanded voice lines retain the original speaker on every segment',()=>{
 const expanded=expandVoiceLines([{speaker:'joseph',text:('Signal is unstable. ').repeat(30)}],90);
 assert.ok(expanded.length>1);assert.ok(expanded.every(line=>line.speaker==='joseph'));
});
test('speech voice selection prefers the character hint among English voices',()=>{
 const voices=[{name:'Samantha',lang:'en-US'},{name:'Daniel',lang:'en-GB'},{name:'Alex',lang:'en-US'}];
 assert.equal(selectSpeechVoice(voiceProfile('forrest'),voices)?.name,'Alex');
});
test('speech voice selection falls back to English and excludes non-English voices',()=>{
 const voices=[{name:'Daniel',lang:'fr-FR'},{name:'System Voice',lang:'en-AU'}];
 assert.equal(selectSpeechVoice(voiceProfile('case'),voices)?.name,'System Voice');
 assert.equal(selectSpeechVoice(voiceProfile('case'),[{name:'Voice',lang:'fr-FR'}]),null);
});
test('speech watchdog scales with length and remains bounded for malformed rates',()=>{
 const short=speechWatchdogMs('Hello.',1),long=speechWatchdogMs('A long message. '.repeat(40),1);
 assert.ok(long>short);assert.ok(speechWatchdogMs('x',0)>=7000);assert.ok(speechWatchdogMs('x'.repeat(10000),2)<=90000);
});


test('voice matching safely ignores incomplete browser voice entries',()=>{
 const voices=[null,{name:'No language'},{lang:'en-US'},{name:'Daniel',lang:'en-GB'}];
 assert.equal(selectSpeechVoice(voiceProfile('case'),voices)?.name,'Daniel');
});

test('voice speaker labels are sourced from the canonical crew roster',()=>{
 assert.equal(crewRoster.length,Object.keys(voiceProfiles).length);
 for(const member of crewRoster)assert.equal(voiceSpeakerLabel(member.id),member.name.toUpperCase());
});

test('speech chunks preserve complete sentence endings whenever the length limit allows',()=>{
 const source='The relay is quiet. Keep the channel open. We need the raw return.';
 const chunks=splitSpeechText(source,100);
 assert.deepEqual(chunks,[source]);
});
test('long dialogue prefers sentence boundaries instead of cutting between short sentences',()=>{
 const source='The relay is quiet. '.repeat(9)+'Keep the channel open.';
 const chunks=splitSpeechText(source,100);
 assert.ok(chunks.length>1);
 assert.ok(chunks.every(chunk=>chunk.length<=100));
 assert.ok(chunks.slice(0,-1).every(chunk=>/[.!?]$/.test(chunk)));
 assert.equal(chunks.join(' '),source.trim());
});
test('sentence-aware speech splitting retains punctuation and all original words',()=>{
 const source='Wait—listen. Something answered before the test pulse finished. Check the return channel!';
 const chunks=splitSpeechText(source,90);
 assert.equal(chunks.join(' '),source);
 assert.ok(chunks.every(chunk=>chunk.length<=90));
});

test('each crew voice has its own measured conversational pause',()=>{
 const pauses=Object.keys(voiceProfiles).map(id=>voiceDelivery(id).interlinePauseMs);
 assert.equal(new Set(pauses).size,pauses.length);
 assert.ok(voiceDelivery('darren').interlinePauseMs<voiceDelivery('forrest').interlinePauseMs);
 assert.ok(voiceDelivery('joseph').interlinePauseMs>voiceDelivery('mateo').interlinePauseMs);
});
test('radio pre-roll lets the static burst lead the spoken transmission',()=>{
 assert.ok(voiceDelivery('nicholas').preRollMs>=320);
 assert.ok(voiceDelivery('joseph').preRollMs>=320);
 assert.equal(voiceDelivery('case').preRollMs,0);
});
