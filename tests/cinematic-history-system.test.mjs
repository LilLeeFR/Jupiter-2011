import test from 'node:test';
import assert from 'node:assert/strict';
import {restoreCutsceneHistory,hasSeenCutscene,markCutsceneSeen,recordCutsceneCompletion} from '../src/game/CinematicHistorySystem.ts';
test('cutscene history restores only known IDs and removes duplicates',()=>{
 assert.deepEqual(restoreCutsceneHistory(['recovery-opening','unknown','relay-return','recovery-opening',null]),['recovery-opening','relay-return']);
 assert.deepEqual(restoreCutsceneHistory(null),[]);
});
test('marking a cutscene seen is idempotent and does not reorder prior history',()=>{
 const first=markCutsceneSeen(['recovery-opening'],'relay-return');
 assert.deepEqual(first,['recovery-opening','relay-return']);
 assert.deepEqual(markCutsceneSeen(first,'relay-return'),first);
 assert.equal(hasSeenCutscene(first,'relay-return'),true);
 assert.equal(hasSeenCutscene(first,'archive-reconstruction'),false);
});
test('corrupt history never makes an unknown cutscene appear played',()=>{
 assert.equal(hasSeenCutscene(['bad',{},'archive-reconstruction'],'maintenance-case-review'),false);
 assert.deepEqual(markCutsceneSeen(['bad'],'maintenance-case-review'),['maintenance-case-review']);
});

test('incident reconstruction cinematic is recognized by persistent history',()=>{
 const seen=markCutsceneSeen([],'incident-reconstruction');
 assert.equal(hasSeenCutscene(seen,'incident-reconstruction'),true);
 assert.deepEqual(restoreCutsceneHistory(['incident-reconstruction','unknown']),['incident-reconstruction']);
});

test('an interrupted cutscene is not recorded as seen',()=>{
 const history=['recovery-opening'];
 assert.deepEqual(recordCutsceneCompletion(history,'relay-return',false),['recovery-opening']);
 assert.equal(hasSeenCutscene(recordCutsceneCompletion(history,'relay-return',false),'relay-return'),false);
});
test('a naturally completed or deliberately skipped cutscene is recorded once',()=>{
 const completed=recordCutsceneCompletion(['recovery-opening'],'relay-return',true);
 assert.deepEqual(completed,['recovery-opening','relay-return']);
 assert.deepEqual(recordCutsceneCompletion(completed,'relay-return',true),completed);
});
