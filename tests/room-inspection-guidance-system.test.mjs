import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveRoomInspectionWaypoint,inspectionSurveyVisible,inspectionSurveySummary} from '../src/game/RoomInspectionGuidanceSystem.ts';
import {initialRoomInspection,inspectRoomEvidence,roomInspectionEntries} from '../src/game/RoomInspectionSystem.ts';
test('lower-deck survey guidance is hidden until the powered aft deck is entered',()=>{
 assert.equal(inspectionSurveyVisible({x:0,z:-109},true),false);
 assert.equal(inspectionSurveyVisible({x:0,z:-120},false),false);
 assert.equal(inspectionSurveyVisible({x:0,z:-120},true),true);
 assert.equal(inspectionSurveyVisible({x:0,z:-181},true),false);
});
test('waypoint resolver chooses the nearest uninspected physical station',()=>{
 const state=initialRoomInspection();
 const target=resolveRoomInspectionWaypoint(state,{x:-12.25,z:-128.65},0);
 assert.equal(target?.id,'armory-rack-audit');
 assert.equal(target?.distance,0);
 assert.equal(target?.direction,'AT LOCATION');
});
test('waypoint resolver advances after each inspection and skips completed rooms',()=>{
 let state=initialRoomInspection();
 state=inspectRoomEvidence(state,'armory-rack-audit');
 const target=resolveRoomInspectionWaypoint(state,{x:-12.25,z:-128.65},0);
 assert.equal(target?.id,'security-buffer-audit');
 assert.equal(target?.room,'SECURITY');
});
test('waypoint selection remains stable for invalid player coordinates and heading',()=>{
 const target=resolveRoomInspectionWaypoint(initialRoomInspection(),{x:NaN,z:Infinity},NaN);
 assert.equal(target?.id,'armory-rack-audit');
 assert.ok(Number.isFinite(target?.distance));
 assert.ok(typeof target?.direction==='string');
});
test('survey summary reports exact completion without changing the inspection state',()=>{
 let state=initialRoomInspection();
 for(const item of roomInspectionEntries)state=inspectRoomEvidence(state,item.id);
 assert.deepEqual(inspectionSurveySummary(state),{inspected:6,total:6,complete:true,label:'LOWER-DECK SURVEY COMPLETE'});
 assert.equal(state.inspected.length,6);
});
test('remaining inspection waypoint is null only after all six rooms are inspected',()=>{
 let state=initialRoomInspection();
 for(const item of roomInspectionEntries)state=inspectRoomEvidence(state,item.id);
 assert.equal(resolveRoomInspectionWaypoint(state,{x:0,z:-140},0),null);
});
