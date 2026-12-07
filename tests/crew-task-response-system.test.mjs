import test from 'node:test';
import assert from 'node:assert/strict';
import {crewTaskResponses,restoreCrewTaskEvents,restoreCrewTaskResponses,resolveCrewTaskResponses} from '../src/game/CrewTaskResponseSystem.ts';
test('every authored task event has one distinct crew response',()=>assert.equal(new Set(crewTaskResponses.map(x=>x.event)).size,crewTaskResponses.length));
test('task response remains silent until its crew echo is encountered',()=>{const r=resolveCrewTaskResponses([],[],[],'fuse-restored');assert.equal(r.responses.length,0);assert.deepEqual(r.events,['fuse-restored']);});
test('encountered responsible crew member can respond to task completion',()=>{const r=resolveCrewTaskResponses(['darren-echo'],[],[],'fuse-restored');assert.equal(r.responses[0]?.crew,'darren');assert.deepEqual(r.played,['fuse-restored']);});
test('responses are one-time and idempotent',()=>{const a=resolveCrewTaskResponses(['darren-echo'],[],[],'fuse-restored');const b=resolveCrewTaskResponses(['darren-echo'],a.events,a.played);assert.equal(b.responses.length,0);assert.deepEqual(b.played,a.played);});
test('unknown events cannot trigger dialogue',()=>assert.equal(resolveCrewTaskResponses(['darren-echo'],[],[],'invented').responses.length,0));
test('invalid event types cannot trigger dialogue',()=>assert.equal(resolveCrewTaskResponses(['darren-echo'],[],[],null).responses.length,0));
test('invalid completion save restores empty',()=>assert.deepEqual(restoreCrewTaskEvents({completed:['relay-online']}),[]));
test('unknown and duplicate saved events are sanitized',()=>assert.deepEqual(restoreCrewTaskEvents(['relay-online','bogus','relay-online',4]),['relay-online']));
test('every response has nonempty original text',()=>{for(const x of crewTaskResponses)assert.ok(x.text.length>30);});
test('crew task response speakers are from onboard echo roster',()=>{for(const x of crewTaskResponses)assert.ok(['case','forrest','mateo','darren','joseph'].includes(x.crew));});
test('completed task is retained until its responsible echo is discovered',()=>{const a=resolveCrewTaskResponses([],[],[],'relay-online');const b=resolveCrewTaskResponses(['joseph-echo'],a.events,[]);assert.equal(b.responses[0]?.crew,'joseph');assert.deepEqual(b.events,['relay-online']);});
test('unknown played IDs never block a valid event',()=>{const r=resolveCrewTaskResponses(['joseph-echo'],[],['unknown'],'relay-online');assert.equal(r.responses[0]?.crew,'joseph');});
test('distinct engineering milestones map to distinct responders',()=>{const events=['fuse-restored','coolant-restored','auxiliary-online','life-support-online','relay-online'];const speakers=events.map(e=>crewTaskResponses.find(x=>x.event===e)?.crew);assert.equal(new Set(speakers).size,4);assert.equal(speakers[0],'darren');assert.equal(speakers[2],'darren');});
test('signal recording response belongs to navigation echo',()=>assert.equal(crewTaskResponses.find(x=>x.event==='signal-recording')?.crew,'forrest'));
test('multiple pending tasks unlock together when an echo is discovered',()=>{const a=resolveCrewTaskResponses([],[],[],'fuse-restored');const b=resolveCrewTaskResponses([],a.events,[],'relay-online');const c=resolveCrewTaskResponses(['darren-echo','joseph-echo'],b.events,[]);assert.deepEqual(c.responses.map(x=>x.event),['fuse-restored','relay-online']);});
test('completion history remains bounded to catalog events',()=>assert.equal(restoreCrewTaskResponses([...crewTaskResponses.map(x=>x.event),'extra']).length,crewTaskResponses.length));
test('malformed saved values do not throw',()=>assert.doesNotThrow(()=>resolveCrewTaskResponses(['darren-echo'],{events:['fuse-restored']},{played:['fuse-restored']})));
test('all task responses use unique event identifiers',()=>assert.equal(new Set(crewTaskResponses.map(x=>x.event)).size,crewTaskResponses.length));
test('event response is independent of encounter ordering',()=>{const r=resolveCrewTaskResponses(['mateo-echo','case-echo'],[],[],'life-support-online');assert.equal(r.responses[0]?.crew,'mateo');});
test('task response text uses remote channel language rather than physical blocking',()=>{for(const x of crewTaskResponses)assert.ok(!/walks over|stands beside|comes running/i.test(x.text));});

test('all pending responses unlock in stable catalog order',()=>{const a=resolveCrewTaskResponses([],[],[],'relay-online');const b=resolveCrewTaskResponses([],a.events,a.played,'fuse-restored');const c=resolveCrewTaskResponses(['darren-echo','joseph-echo'],b.events,[]);assert.deepEqual(c.responses.map(x=>x.event),['fuse-restored','relay-online']);});
test('played response history survives a later task completion',()=>{const a=resolveCrewTaskResponses(['darren-echo'],[],[],'fuse-restored');const b=resolveCrewTaskResponses(['darren-echo','joseph-echo'],a.events,a.played,'relay-online');assert.deepEqual(b.played,['fuse-restored','relay-online']);});
test('unknown discovered echo IDs cannot unlock responses',()=>{const a=resolveCrewTaskResponses(['invented-echo'],[],[],'fuse-restored');assert.equal(a.responses.length,0);assert.deepEqual(a.events,['fuse-restored']);});
test('restoring task history is deterministic across duplicate and malformed entries',()=>assert.deepEqual(restoreCrewTaskResponses(['life-support-online','life-support-online',null,'relay-online']),['life-support-online','relay-online']));

test('early evidence events retain their crew responses until the relevant echo is encountered',()=>{
 const packet=resolveCrewTaskResponses([],[],[],'maintenance-case-recovered');
 assert.deepEqual(packet.events,['maintenance-case-recovered']);assert.equal(packet.responses.length,0);
 const packetReply=resolveCrewTaskResponses(['darren-echo'],packet.events,[]);
 assert.equal(packetReply.responses[0]?.crew,'darren');
 const first=resolveCrewTaskResponses([],[],[],'first-transmission-recovered');
 const firstReply=resolveCrewTaskResponses(['joseph-echo'],first.events,[]);
 assert.equal(firstReply.responses[0]?.crew,'joseph');
});

test('Chapter 1 diagnostics response is queued until Case is encountered',()=>{
 const pending=resolveCrewTaskResponses([],[],[],'diagnostics-read');
 assert.deepEqual(pending.events,['diagnostics-read']);assert.equal(pending.responses.length,0);
 const delivered=resolveCrewTaskResponses(['case-echo'],pending.events,[]);
 assert.equal(delivered.responses[0]?.crew,'case');
 assert.match(delivered.responses[0].text,/diagnostic snapshot/);
});
