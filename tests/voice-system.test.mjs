import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanSpokenText,parseVoiceLog,voiceProfile,voiceProfiles} from '../src/game/VoiceSystem.ts';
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
