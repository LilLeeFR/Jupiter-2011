import test from 'node:test';
import assert from 'node:assert/strict';
import {getRoomInspection,initialRoomInspection,inspectRoomEvidence,restoreRoomInspection,roomInspectionComplete,roomInspectionEntries,roomInspectionProgress} from '../src/game/RoomInspectionSystem.ts';
test('six lower-deck rooms have distinct environmental inspection records',()=>{
 assert.equal(roomInspectionEntries.length,6);
 assert.equal(new Set(roomInspectionEntries.map(x=>x.id)).size,6);
 assert.equal(new Set(roomInspectionEntries.map(x=>x.room)).size,6);
 for(const entry of roomInspectionEntries){assert.ok(entry.note.length>100);assert.ok(entry.title.length>5);}
});
test('inspection records persist once and do not mutate prior state',()=>{
 const state=initialRoomInspection();
 const next=inspectRoomEvidence(state,'armory-rack-audit');
 assert.deepEqual(state.inspected,[]);
 assert.deepEqual(next.inspected,['armory-rack-audit']);
 assert.equal(inspectRoomEvidence(next,'armory-rack-audit'),next);
});
test('invalid and unknown inspection identifiers cannot change progress',()=>{
 const state=initialRoomInspection();
 assert.equal(inspectRoomEvidence(state,'not-real'),state);
 assert.equal(inspectRoomEvidence(state,null),state);
 assert.equal(roomInspectionProgress(state),0);
});
test('restoration filters invalid and duplicate inspection records',()=>{
 assert.deepEqual(restoreRoomInspection({inspected:['airlock-seal-audit','bad','airlock-seal-audit']}),{inspected:['airlock-seal-audit']});
 assert.deepEqual(restoreRoomInspection({inspected:3}),{inspected:[]});
});
test('all six records are required for inspection completion',()=>{
 let state=initialRoomInspection();
 for(const item of roomInspectionEntries.slice(0,-1))state=inspectRoomEvidence(state,item.id);
 assert.equal(roomInspectionProgress(state),5/6);
 assert.equal(roomInspectionComplete(state),false);
 state=inspectRoomEvidence(state,roomInspectionEntries.at(-1).id);
 assert.equal(roomInspectionComplete(state),true);
});
test('room lookup safely returns null for unknown identifiers',()=>{
 assert.equal(getRoomInspection('security-buffer-audit').room,'SECURITY');
 assert.equal(getRoomInspection('bad'),null);
});
test('room observations preserve the canonical single escape-pod outcome',()=>{
 const escape=getRoomInspection('escape-pod-checklist');
 assert.ok(escape.note.includes('single-survivor outcome'));
});
