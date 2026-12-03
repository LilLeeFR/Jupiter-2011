import test from 'node:test';
import assert from 'node:assert/strict';
import {recordings,getRecording,isRecordingId} from '../src/game/RecordingSystem.ts';

test('four recoverable crew transmissions have stable unique IDs',()=>{
  assert.equal(recordings.length,4);
  assert.equal(new Set(recordings.map(r=>r.id)).size,4);
});
test('every recording has attribution, timestamp, location and transcript',()=>{
  for(const r of recordings){
    assert.ok(r.speaker.length>0);
    assert.ok(r.timestamp.includes('2011'));
    assert.ok(r.location.length>0);
    assert.ok(r.transcript.length>80);
    assert.match(r.transcript,/ORIGINAL ADAPTATION DIALOGUE/);
  }
});
test('recording lookup rejects unknown identifiers',()=>{
  assert.equal(getRecording('medical-01').location,'MEDICAL BAY');
  assert.equal(isRecordingId('quarters-01'),true);
  assert.equal(isRecordingId('made-up-id'),false);
});
