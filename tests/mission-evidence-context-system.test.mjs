import test from 'node:test';
import assert from 'node:assert/strict';
import {recordings} from '../src/game/RecordingSystem.ts';
import {resolvePreIncidentEvidenceContext} from '../src/game/MissionEvidenceContextSystem.ts';

test('incident recording context lists all four earlier recovered crew records',()=>{
 const context=resolvePreIncidentEvidenceContext('incident-recording',recordings);
 assert.ok(context);
 assert.equal(context.records.length,4);
 assert.deepEqual(context.records.map(record=>record.id),['quarters-01','navigation-01','medical-01','signal-01']);
});

test('context labels the records as earlier anomaly reports rather than proof',()=>{
 const context=resolvePreIncidentEvidenceContext('incident-recording',recordings);
 assert.ok(context);
 assert.match(context.heading,/BEFORE INCIDENT RECORDING/);
 assert.match(context.description,/timestamps earlier/);
 assert.match(context.caveat,/do not establish a shared cause/);
 assert.match(context.caveat,/do not establish.*sequence/);
});

test('a later or equal timestamp is not included as pre-incident evidence',()=>{
 const later={...recordings[0],id:'quarters-01',timestamp:'2011-08-29 // 07:30:00'};
 const after={...recordings[1],id:'navigation-01',timestamp:'2011-08-29 // 08:00:00'};
 const context=resolvePreIncidentEvidenceContext('incident-recording',[...recordings,later,after]);
 assert.ok(context);
 assert.equal(context.records.length,4);
});

test('invalid timestamps are excluded without breaking the context',()=>{
 const malformed={...recordings[0],timestamp:'unknown'};
 const context=resolvePreIncidentEvidenceContext('incident-recording',[malformed,...recordings.slice(1)]);
 assert.ok(context);
 assert.equal(context.records.length,3);
});

test('records are sorted by their own timestamps, not input order',()=>{
 const reversed=[...recordings].reverse();
 const context=resolvePreIncidentEvidenceContext('incident-recording',reversed);
 assert.ok(context);
 assert.deepEqual(context.records.map(record=>record.id),['quarters-01','navigation-01','medical-01','signal-01']);
});

test('other chronology entries do not receive unsupported evidence links',()=>{
 assert.equal(resolvePreIncidentEvidenceContext('first-contact',recordings),null);
 assert.equal(resolvePreIncidentEvidenceContext('ambush',recordings),null);
});

test('no context is rendered when there are no earlier records',()=>{
 assert.equal(resolvePreIncidentEvidenceContext('incident-recording',[]),null);
});

test('the resolver does not mutate the recovered recording catalog',()=>{
 const before=recordings.map(record=>record.id);
 resolvePreIncidentEvidenceContext('incident-recording',recordings);
 assert.deepEqual(recordings.map(record=>record.id),before);
});

test('chronology context reveals only the records supplied as recovered',()=>{
 const recovered=[recordings[2],recordings[0]];
 const context=resolvePreIncidentEvidenceContext('incident-recording',recovered);
 assert.ok(context);
 assert.deepEqual(context.records.map(record=>record.id),['quarters-01','medical-01']);
 assert.match(context.description,/2 recovered crew records/);
 assert.doesNotMatch(context.description,/all four/);
});

test('a single recovered record uses singular context wording',()=>{
 const context=resolvePreIncidentEvidenceContext('incident-recording',[recordings[3]]);
 assert.ok(context);
 assert.equal(context.records.length,1);
 assert.match(context.description,/One recovered crew record/);
});

test('unrecovered records are not implicitly loaded by the resolver',()=>{
 assert.equal(resolvePreIncidentEvidenceContext('incident-recording',[]),null);
});
