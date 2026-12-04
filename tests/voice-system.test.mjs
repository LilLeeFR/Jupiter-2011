import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanSpokenText,parseVoiceLog,voiceProfile,voiceProfiles} from '../src/game/VoiceSystem.ts';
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
