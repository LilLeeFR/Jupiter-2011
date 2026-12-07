import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDialogueSubtitle} from '../src/game/DialogueSubtitleSystem.ts';

test('subtitle retains the speaker identity in a readable label',()=>{assert.deepEqual(resolveDialogueSubtitle({speaker:'case',text:'We need to move.'}),{speaker:'CASE D. BAKER',text:'We need to move.'});});
test('subtitle formats compound speaker identifiers without changing words',()=>{assert.equal(resolveDialogueSubtitle({speaker:'joseph-j-bartolozzi',text:'The signal is repeating.'})?.speaker,'JOSEPH J BARTOLOZZI');});
test('subtitle uses the same spoken-text sanitizer as voice playback',()=>{assert.equal(resolveDialogueSubtitle({speaker:'mateo',text:'[RADIO STATIC]  Check   the readings.'})?.text,'Check the readings.');});
test('subtitle removes control characters safely',()=>{assert.equal(resolveDialogueSubtitle({speaker:'forrest',text:'Keep\u0000 the channel open.'})?.text,'Keep the channel open.');});
test('empty or cue-only lines do not create a caption',()=>{assert.equal(resolveDialogueSubtitle({speaker:'case',text:'[DOOR SLAMS]'}),null);assert.equal(resolveDialogueSubtitle({speaker:'case',text:'   '}),null);});
test('invalid speaker or missing line fails closed',()=>{assert.equal(resolveDialogueSubtitle(null),null);assert.equal(resolveDialogueSubtitle(undefined),null);assert.equal(resolveDialogueSubtitle({speaker:'',text:'Hello'}),null);});
test('caption text is plain text and never interpreted as markup',()=>{const line=resolveDialogueSubtitle({speaker:'darren',text:'<b>Do not open it.</b>'});assert.ok(line);assert.equal(line.text,'<b>Do not open it.</b>');});

test('every known subtitle speaker uses the canonical full name from the crew roster',()=>{
 const cases=[['case','CASE D. BAKER'],['forrest','FORREST WALDRON'],['mateo','MATEO O. ALGO'],['joseph','JOSEPH J. BARTOLOZZI'],['darren','DARREN WATKINS JR.'],['nicholas','NICHOLAS STEWART']];
 for(const [speaker,label] of cases)assert.equal(resolveDialogueSubtitle({speaker,text:'Check the record.'})?.speaker,label);
});
