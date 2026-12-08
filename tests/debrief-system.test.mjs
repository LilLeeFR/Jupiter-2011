import test from 'node:test';
import assert from 'node:assert/strict';
import {initialDebrief,isValidDebriefRecord,restoreDebrief,advanceDebrief,debriefProgress,debriefReport,debriefIsComplete} from '../src/game/DebriefSystem.ts';
test('debrief starts at evidence review',()=>assert.equal(initialDebrief().step,'evidence'));
test('archive gate prevents entering debrief before all files are recovered',()=>assert.deepEqual(advanceDebrief(initialDebrief(),false),initialDebrief()));
test('evidence review advances to chronology',()=>assert.equal(advanceDebrief(initialDebrief(),true).step,'chronology'));
test('chronology advances to investigator assessment',()=>{let s=initialDebrief();s=advanceDebrief(s,true);s=advanceDebrief(s,true,true);assert.equal(s.step,'assessment');});
test('assessment advances to closing statement',()=>{let s=initialDebrief();for(let i=0;i<3;i++)s=advanceDebrief(s,true,i>=1);assert.equal(s.step,'closing');});
test('closing step seals a complete debrief',()=>{let s=initialDebrief();for(let i=0;i<4;i++)s=advanceDebrief(s,true,true);assert.equal(s.closed,true);assert.equal(debriefIsComplete(s),true);});
test('closed debrief cannot advance again',()=>{let s=initialDebrief();for(let i=0;i<5;i++)s=advanceDebrief(s,true,true);assert.equal(s.visited.length,4);assert.equal(s.closed,true);});
test('restoration resets records containing unknown steps or visited values',()=>assert.deepEqual(restoreDebrief({step:'hack',visited:['evidence','bogus'],closed:true}),initialDebrief()));
test('progress is bounded and increases across the four stages',()=>{let s=initialDebrief();assert.equal(debriefProgress(s),0);for(let i=0;i<4;i++)s=advanceDebrief(s,true,true);assert.equal(debriefProgress(s),1);});
test('each investigator theory receives a distinct cautious conclusion',()=>{const a=debriefReport('signal'),b=debriefReport('intrusion'),c=debriefReport('instrumentation');assert.notEqual(a.finding,b.finding);assert.notEqual(b.finding,c.finding);for(const r of [a,b,c])assert.match(r.closing,/UNRESOLVED/);});
test('unknown theory safely falls back to signal assessment',()=>assert.deepEqual(debriefReport('unknown'),debriefReport('signal')));

test('chronology proof is fail-closed when omitted',()=>{let s=initialDebrief();s=advanceDebrief(s,true);assert.equal(s.step,'chronology');assert.deepEqual(advanceDebrief(s,true),s);});
test('chronology review is required before advancing the chronology debrief section',()=>{
 let s=initialDebrief();
 s=advanceDebrief(s,true);
 assert.equal(s.step,'chronology');
 assert.deepEqual(advanceDebrief(s,true,false),s);
 assert.equal(advanceDebrief(s,true,true).step,'assessment');
});

test('restoration rejects a debrief that skips the chronology step',()=>{
 assert.deepEqual(restoreDebrief({step:'closing',visited:['evidence','assessment','closing'],closed:true}),initialDebrief());
});
test('restoration rejects a closing milestone without its prerequisites',()=>{
 assert.deepEqual(restoreDebrief({step:'closing',visited:['closing'],closed:true}),initialDebrief());
});
test('restoration preserves a legitimately completed debrief',()=>{
 let state=initialDebrief();
 for(let i=0;i<4;i++)state=advanceDebrief(state,true,true);
 assert.deepEqual(restoreDebrief(JSON.parse(JSON.stringify(state))),state);
});
test('malformed array save roots cannot restore a sealed debrief',()=>{
 assert.deepEqual(restoreDebrief(['evidence','chronology','assessment','closing']),initialDebrief());
});
test('a complete visited sequence with a stale step or unsealed flag is rejected',()=>{
 const visited=['evidence','chronology','assessment','closing'];
 assert.deepEqual(restoreDebrief({step:'evidence',visited,closed:false}),initialDebrief());
 assert.deepEqual(restoreDebrief({step:'closing',visited,closed:false}),initialDebrief());
 assert.deepEqual(restoreDebrief({step:'assessment',visited,closed:true}),initialDebrief());
});
test('valid-looking partial debrief records cannot claim a future step or closing flag',()=>{
 assert.deepEqual(restoreDebrief({step:'closing',visited:['evidence'],closed:false}),initialDebrief());
 assert.deepEqual(restoreDebrief({step:'chronology',visited:['evidence'],closed:true}),initialDebrief());
 assert.deepEqual(restoreDebrief({step:'assessment',visited:['evidence','chronology','chronology'],closed:false}),initialDebrief());
 assert.deepEqual(restoreDebrief({step:'assessment',visited:['evidence','chronology','assessment'],closed:true}),initialDebrief());
});
test('every legitimate partial debrief checkpoint survives a JSON round trip',()=>{
 let state=initialDebrief();
 for(let index=0;index<4;index++){
  assert.deepEqual(restoreDebrief(JSON.parse(JSON.stringify(state))),state);
  state=advanceDebrief(state,true,true);
 }
 assert.deepEqual(restoreDebrief(JSON.parse(JSON.stringify(state))),state);
});


test('debrief validator distinguishes malformed JSON values from legitimate persisted checkpoints',()=>{
 assert.equal(isValidDebriefRecord(null),false);
 assert.equal(isValidDebriefRecord([]),false);
 assert.equal(isValidDebriefRecord({step:'evidence',visited:[],closed:false}),true);
 assert.equal(isValidDebriefRecord({step:'chronology',visited:['evidence'],closed:false}),true);
 assert.equal(isValidDebriefRecord({step:'assessment',visited:['evidence','chronology'],closed:false}),true);
 assert.equal(isValidDebriefRecord({step:'closing',visited:['evidence','chronology','assessment'],closed:false}),true);
 assert.equal(isValidDebriefRecord({step:'closing',visited:['evidence','chronology','assessment','closing'],closed:true}),true);
 for(const invalid of [
  {step:'closing',visited:['evidence'],closed:false},
  {step:'assessment',visited:['evidence','chronology','chronology'],closed:false},
  {step:'assessment',visited:['evidence','chronology','assessment'],closed:true},
  {step:'evidence',visited:[],closed:true},
  {step:'unknown',visited:[],closed:false}
 ])assert.equal(isValidDebriefRecord(invalid),false);
});
