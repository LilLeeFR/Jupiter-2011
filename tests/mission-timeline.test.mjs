import test from 'node:test';
import assert from 'node:assert/strict';
import {missionTimeline,getTimelineEvent} from '../src/game/MissionTimelineSystem.ts';

test('working dossier timeline is ordered from planning through recorder recovery',()=>{
 assert.equal(missionTimeline[0].date,'2009-02-04');
 assert.equal(missionTimeline.at(-1)?.date,'2016');
 assert.ok(missionTimeline.every(event=>event.source==='Selected Fanon dossier summary'));
});
test('incident events preserve version-dependent uncertainty',()=>{
 const incident=getTimelineEvent('incident-recording');
 assert.equal(incident?.certainty,'version-dependent');
 assert.match(incident?.detail??'',/not fully established/);
});
test('timeline lookup rejects unknown event IDs',()=>{
 assert.equal(getTimelineEvent('not-a-real-event'),null);
});

test('incident beat order is preserved without inventing exact timestamps',()=>{
 const beats=missionTimeline.filter(event=>['first-contact','ambush','survival'].includes(event.id));
 assert.deepEqual(beats.map(event=>event.id),['first-contact','ambush','survival']);
 assert.ok(beats.every(event=>event.date.includes('TIME NOT GIVEN')&&event.certainty==='version-dependent'));
});
