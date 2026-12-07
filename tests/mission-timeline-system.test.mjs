import test from 'node:test';
import assert from 'node:assert/strict';
import {missionTimeline,timelineEventsForArchive} from '../src/game/MissionTimelineSystem.ts';

test('chronology details remain sealed while the five-file evidence archive is incomplete',()=>{
 assert.deepEqual(timelineEventsForArchive(false),[]);
});

test('the complete evidence archive reveals the existing chronology without rewriting it',()=>{
 const visible=timelineEventsForArchive(true);
 assert.deepEqual(visible,missionTimeline);
 assert.equal(visible.length,11);
 assert.equal(visible[4].id,'incident-recording');
});

test('archive visibility does not mutate the canonical chronology',()=>{
 const before=missionTimeline.map(event=>event.id);
 timelineEventsForArchive(false);
 timelineEventsForArchive(true);
 assert.deepEqual(missionTimeline.map(event=>event.id),before);
});
