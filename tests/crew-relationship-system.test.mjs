import test from 'node:test';
import assert from 'node:assert/strict';
import {crewRelationshipCatalog,initialCrewRelationships,restoreCrewRelationships,resolveCrewRelationships,crewRelationshipProgress} from '../src/game/CrewRelationshipSystem.ts';
test('relationship catalog gives every defined pair distinct milestone dialogue',()=>{for(const pair of crewRelationshipCatalog){assert.ok(pair.beats.length>=1);assert.equal(new Set(pair.beats.map(x=>x.id)).size,pair.beats.length);for(const beat of pair.beats){assert.equal(beat.lines.length,2);assert.notEqual(beat.lines[0].speaker,beat.lines[1].speaker);assert.ok(beat.lines.every(line=>line.text.length>30));}}});
test('first shared signal unlocks only the matching pair recognition beat',()=>{const r=resolveCrewRelationships(initialCrewRelationships(),['exchange:case-darren-checkback']);assert.deepEqual(r.beats.map(x=>x.id),['case-darren-recognized']);});
test('second distinct shared signal unlocks the trust milestone',()=>{let r=resolveCrewRelationships(null,['exchange:case-darren-checkback']);r=resolveCrewRelationships(r.state,['scene:fuse-team-check']);assert.deepEqual(r.beats.map(x=>x.id),['case-darren-trusted']);});
test('duplicate signals do not increase relationship progress',()=>{const r=resolveCrewRelationships(null,['exchange:case-darren-checkback','exchange:case-darren-checkback']);assert.equal(r.beats.length,1);assert.equal(r.state.signals.length,1);});
test('relationship dialogue is delivered only once',()=>{let r=resolveCrewRelationships(null,['exchange:forrest-joseph-raw-trace']);r=resolveCrewRelationships(r.state,['exchange:forrest-joseph-raw-trace']);assert.equal(r.beats.length,0);assert.equal(r.changed,false);});
test('signals can arrive before a character pair is encountered and unlock later',()=>{let r=resolveCrewRelationships(null,['scene:life-support-handoff']);assert.equal(r.beats[0]?.id,'mateo-case-recognized');r=resolveCrewRelationships(r.state,['exchange:mateo-case-evidence-chain']);assert.equal(r.beats[0]?.id,'mateo-case-trusted');});
test('multiple eligible signals unlock milestones in stable catalog order',()=>{const r=resolveCrewRelationships(null,['exchange:case-darren-checkback','scene:fuse-team-check','exchange:forrest-joseph-raw-trace','scene:relay-navigation-check']);assert.deepEqual(r.beats.map(x=>x.id),['case-darren-recognized','case-darren-trusted','forrest-joseph-recognized','forrest-joseph-trusted']);});
test('unknown signals cannot create relationship progress',()=>{const r=resolveCrewRelationships(null,['made-up-event']);assert.deepEqual(r.state,initialCrewRelationships());assert.equal(r.beats.length,0);});
test('malformed relationship state restores safely',()=>{assert.deepEqual(restoreCrewRelationships({signals:['exchange:case-darren-checkback','bad'],seenBeats:['case-darren-recognized','bad']}),{signals:['exchange:case-darren-checkback'],seenBeats:['case-darren-recognized']});});
test('non-object state restores empty',()=>assert.deepEqual(restoreCrewRelationships(null),initialCrewRelationships()));
test('non-array incoming signals do not alter state',()=>{const prior={signals:['exchange:case-darren-checkback'],seenBeats:['case-darren-recognized']};const r=resolveCrewRelationships(prior,'scene:fuse-team-check');assert.equal(r.beats.length,0);assert.deepEqual(r.state,prior);assert.equal(r.changed,false);});
test('all pair members are represented in authored relationship dialogue',()=>{const speakers=new Set(crewRelationshipCatalog.flatMap(pair=>pair.beats.flatMap(beat=>beat.lines.map(line=>line.speaker))));for(const id of ['case','forrest','mateo','darren','joseph','nicholas'])assert.ok(speakers.has(id));});
test('Nicholas and Forrest receive a remote-channel-specific relationship beat',()=>{const r=resolveCrewRelationships(null,['exchange:nicholas-forrest-heading']);assert.equal(r.beats[0]?.id,'nicholas-forrest-recognized');assert.ok(r.beats[0].lines.some(line=>line.speaker==='nicholas'));});
test('progress counts only earned delivered milestones and stays bounded',()=>{const signals=crewRelationshipCatalog.flatMap(pair=>pair.signals);const all=crewRelationshipCatalog.flatMap(pair=>pair.beats.map(beat=>beat.id));assert.equal(crewRelationshipProgress({signals,seenBeats:all.concat('unknown')}),1);});
test('empty relationship progress is zero',()=>assert.equal(crewRelationshipProgress(null),0));
test('signals and milestones survive a JSON save round trip',()=>{let r=resolveCrewRelationships(null,['exchange:case-darren-checkback','scene:fuse-team-check']);const restored=restoreCrewRelationships(JSON.parse(JSON.stringify(r.state)));assert.deepEqual(restored,r.state);assert.equal(resolveCrewRelationships(restored,[]).beats.length,0);});
test('each relationship milestone is backed by at least one known shared event',()=>{for(const pair of crewRelationshipCatalog){assert.ok(pair.signals.length>=2||pair.beats.length===1);}});

test('restore removes a trusted milestone when only one qualifying shared signal survives',()=>{assert.deepEqual(restoreCrewRelationships({signals:['exchange:case-darren-checkback'],seenBeats:['case-darren-recognized','case-darren-trusted']}),{signals:['exchange:case-darren-checkback'],seenBeats:['case-darren-recognized']});});
test('restore preserves a trusted milestone only when two distinct pair signals survive',()=>{assert.deepEqual(restoreCrewRelationships({signals:['exchange:case-darren-checkback','scene:fuse-team-check'],seenBeats:['case-darren-recognized','case-darren-trusted']}),{signals:['exchange:case-darren-checkback','scene:fuse-team-check'],seenBeats:['case-darren-recognized','case-darren-trusted']});});
test('a saved milestone cannot borrow signals from a different crew pair',()=>{assert.deepEqual(restoreCrewRelationships({signals:['exchange:forrest-joseph-raw-trace'],seenBeats:['case-darren-recognized','forrest-joseph-recognized']}),{signals:['exchange:forrest-joseph-raw-trace'],seenBeats:['forrest-joseph-recognized']});});
test('unknown and duplicate signals cannot satisfy relationship milestone thresholds',()=>{assert.deepEqual(restoreCrewRelationships({signals:['exchange:case-darren-checkback','unknown','exchange:case-darren-checkback'],seenBeats:['case-darren-recognized','case-darren-trusted']}),{signals:['exchange:case-darren-checkback'],seenBeats:['case-darren-recognized']});});
test('relationship resolver cannot redeliver a milestone removed as unearned during restoration',()=>{const restored=restoreCrewRelationships({signals:['exchange:case-darren-checkback'],seenBeats:['case-darren-trusted']});const result=resolveCrewRelationships(restored,[]);assert.deepEqual(result.beats.map(beat=>beat.id),['case-darren-recognized']);assert.deepEqual(result.state.seenBeats,['case-darren-recognized']);});

test('early evidence scenes contribute distinct relationship milestones for their crew pairs',()=>{
 const packet=resolveCrewRelationships(null,['scene:maintenance-packet-chain']);
 assert.equal(packet.beats[0]?.id,'case-darren-recognized');
 const first=resolveCrewRelationships(null,['scene:first-transmission-review']);
 assert.equal(first.beats[0]?.id,'forrest-joseph-recognized');
});

test('Chapter 1 CAPCOM exchange and Chapter 2 engineering handoff advance their own relationship arcs',()=>{
 const a=resolveCrewRelationships(null,['scene:diagnostics-channel-check']);
 assert.equal(a.beats[0]?.id,'case-nicholas-recognized');
 const b=resolveCrewRelationships(null,['scene:life-support-engineering-handoff']);
 assert.equal(b.beats[0]?.id,'darren-mateo-recognized');
});
