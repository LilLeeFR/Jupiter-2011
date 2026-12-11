import test from 'node:test';
import assert from 'node:assert/strict';
import {crewSceneCatalog,initialCrewSceneState,restoreCrewSceneState,resolveCrewScenes,crewSceneProgress,requeueUndeliveredCrewScenes} from '../src/game/CrewSceneSystem.ts';
test('scene catalog uses distinct speakers and known onboard crew',()=>{for(const s of crewSceneCatalog){assert.notEqual(s.lines[0].speaker,s.lines[1].speaker);assert.equal(s.members.length,2);if(s.id!=='diagnostics-channel-check')assert.ok(!s.members.includes('nicholas-echo'));}});
test('scene waits for both echoes and its mission event',()=>{const r=resolveCrewScenes(['case-echo'],initialCrewSceneState(),'fuse-restored');assert.equal(r.scenes.length,0);});
test('scene unlocks when second participant is discovered after event',()=>{let r=resolveCrewScenes(['case-echo'],initialCrewSceneState(),'fuse-restored');r=resolveCrewScenes(['case-echo','darren-echo'],r.state);assert.equal(r.scenes[0]?.id,'fuse-team-check');});
test('scene unlocks when event occurs after both participants',()=>{const r=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'fuse-restored');assert.equal(r.scenes[0]?.id,'fuse-team-check');});
test('each scene is delivered once',()=>{let r=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'fuse-restored');r=resolveCrewScenes(['case-echo','darren-echo'],r.state,'fuse-restored');assert.equal(r.scenes.length,0);});
test('mission event history preserves first-completion order',()=>{let r=resolveCrewScenes([],initialCrewSceneState(),'auxiliary-online');r=resolveCrewScenes([],r.state,'coolant-restored');assert.deepEqual(r.state.events,['auxiliary-online','coolant-restored']);});
test('auxiliary-first repair order selects its contextual scene variant',()=>{let r=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'auxiliary-online');r=resolveCrewScenes(['case-echo','darren-echo'],r.state,'coolant-restored');assert.equal(r.scenes[0]?.variant,'auxiliary-first');});
test('coolant-first repair order is represented without rewriting history',()=>{let r=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'coolant-restored');assert.equal(r.scenes[0]?.variant,'coolant-first');r=resolveCrewScenes(['case-echo','darren-echo'],r.state,'auxiliary-online');assert.deepEqual(r.state.events,['coolant-restored','auxiliary-online']);});
test('life-support-first order is reflected in relay scene',()=>{let r=resolveCrewScenes(['mateo-echo','case-echo','joseph-echo','forrest-echo'],initialCrewSceneState(),'life-support-online');r=resolveCrewScenes(['mateo-echo','case-echo','joseph-echo','forrest-echo'],r.state,'relay-online');assert.equal(r.scenes.find(x=>x.event==='relay-online')?.variant,'life-support-first');});
test('relay-first order is reflected in life-support scene',()=>{let r=resolveCrewScenes(['mateo-echo','case-echo','joseph-echo','forrest-echo'],initialCrewSceneState(),'relay-online');r=resolveCrewScenes(['mateo-echo','case-echo','joseph-echo','forrest-echo'],r.state,'life-support-online');assert.equal(r.scenes.find(x=>x.event==='life-support-online')?.variant,'relay-first');});
test('independent crew pairs unlock only their own scenes',()=>{const r=resolveCrewScenes(['forrest-echo','joseph-echo'],initialCrewSceneState(),'relay-online');assert.deepEqual(r.scenes.map(x=>x.id),['relay-navigation-check']);});
test('pending events release all eligible scenes in stable catalog order',()=>{let r=resolveCrewScenes([],initialCrewSceneState(),'fuse-restored');r=resolveCrewScenes(['case-echo','darren-echo'],r.state);assert.deepEqual(r.scenes.map(x=>x.id),['fuse-team-check']);});
test('unrelated event cannot unlock another pair',()=>{const r=resolveCrewScenes(['case-echo','darren-echo'],'bad','signal-recording');assert.equal(r.scenes.length,0);});
test('malformed state is sanitized',()=>{assert.deepEqual(restoreCrewSceneState({events:['fuse-restored','bad','fuse-restored'],played:['fuse-team-check','bad']}),{events:['fuse-restored'],played:['fuse-team-check']});});
test('malformed state restores empty',()=>assert.deepEqual(restoreCrewSceneState(null),initialCrewSceneState()));
test('unknown event cannot be persisted',()=>{const r=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'invented');assert.deepEqual(r.state.events,[]);assert.equal(r.scenes.length,0);});
test('unknown crew cannot satisfy scene requirements',()=>{const r=resolveCrewScenes(['case-echo','unknown'],initialCrewSceneState(),'fuse-restored');assert.equal(r.scenes.length,0);});
test('progress remains bounded and catalog-backed',()=>{assert.equal(crewSceneProgress({events:[],played:crewSceneCatalog.map(x=>x.id).concat('fake')}),1);});
test('scene lines are substantive original archival dialogue',()=>{for(const s of crewSceneCatalog)for(const line of s.lines)assert.ok(line.text.length>35);});
test('duplicate event observations do not alter order',()=>{let r=resolveCrewScenes([],initialCrewSceneState(),'auxiliary-online');r=resolveCrewScenes([],r.state,'coolant-restored');r=resolveCrewScenes([],r.state,'auxiliary-online');assert.deepEqual(r.state.events,['auxiliary-online','coolant-restored']);});
test('scene unlock requires event and both exact members',()=>{const r=resolveCrewScenes(['case-echo','mateo-echo'],initialCrewSceneState(),'auxiliary-online');assert.equal(r.scenes.length,0);});
test('all scene IDs are unique',()=>assert.equal(new Set(crewSceneCatalog.map(x=>x.id)).size,crewSceneCatalog.length));
test('scene state round-trips deterministically',()=>{const a=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'fuse-restored');const b=resolveCrewScenes(['case-echo','darren-echo'],JSON.parse(JSON.stringify(a.state)));assert.deepEqual(b.scenes,[]);assert.deepEqual(b.state,a.state);});
test('progress counts only actually delivered scenes',()=>{assert.equal(crewSceneProgress({events:['fuse-restored'],played:[]}),0);assert.equal(crewSceneProgress({events:[],played:crewSceneCatalog.map(x=>x.id)}),1);});

test('coolant-first order changes the spoken scene, not only its metadata',()=>{const r=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'coolant-restored');assert.equal(r.scenes[0]?.variant,'coolant-first');assert.match(r.scenes[0].lines[0].text,/before the auxiliary load check/);});
test('relay-first order changes the life-support handoff dialogue',()=>{let r=resolveCrewScenes(['mateo-echo','case-echo'],initialCrewSceneState(),'relay-online');r=resolveCrewScenes(['mateo-echo','case-echo'],r.state,'life-support-online');const scene=r.scenes.find(x=>x.event==='life-support-online');assert.equal(scene?.variant,'relay-first');assert.match(scene.lines[0].text,/relay return was already moving/);});
test('life-support-first order changes the relay scene dialogue',()=>{let r=resolveCrewScenes(['joseph-echo','forrest-echo'],initialCrewSceneState(),'life-support-online');r=resolveCrewScenes(['joseph-echo','forrest-echo'],r.state,'relay-online');const scene=r.scenes.find(x=>x.event==='relay-online');assert.equal(scene?.variant,'life-support-first');assert.match(scene.lines[0].text,/Life support was stabilized before this relay test/);});

test('undelivered scenes are requeued without discarding newly recorded mission events',()=>{const resolved=resolveCrewScenes(['case-echo','darren-echo'],initialCrewSceneState(),'fuse-restored');assert.deepEqual(resolved.state.played,['fuse-team-check']);const deferred=requeueUndeliveredCrewScenes(resolved.state,[]);assert.deepEqual(deferred,{events:['fuse-restored'],played:[]});const retry=resolveCrewScenes(['case-echo','darren-echo'],deferred);assert.equal(retry.scenes[0]?.id,'fuse-team-check');});
test('delivery rollback preserves previously delivered scenes',()=>{const state={events:['fuse-restored','auxiliary-online'],played:['fuse-team-check','auxiliary-load-check']};assert.deepEqual(requeueUndeliveredCrewScenes(state,['fuse-team-check']),{events:state.events,played:['fuse-team-check']});});

test('maintenance packet scene waits for both Case and Darren echoes and then plays once',()=>{
 let r=resolveCrewScenes(['case-echo'],initialCrewSceneState(),'maintenance-case-recovered');
 assert.equal(r.scenes.length,0);assert.deepEqual(r.state.events,['maintenance-case-recovered']);
 r=resolveCrewScenes(['case-echo','darren-echo'],r.state);
 assert.equal(r.scenes[0]?.id,'maintenance-packet-chain');assert.match(r.scenes[0].lines[1].text,/Raw fault record stays untouched/);
 assert.deepEqual(resolveCrewScenes(['case-echo','darren-echo'],r.state).scenes,[]);
});
test('first transmission scene requires Forrest and Mateo and preserves the original event order',()=>{
 let r=resolveCrewScenes(['forrest-echo'],initialCrewSceneState(),'first-transmission-recovered');
 assert.equal(r.scenes.length,0);
 r=resolveCrewScenes(['forrest-echo','mateo-echo'],r.state);
 assert.equal(r.scenes[0]?.id,'first-transmission-review');assert.match(r.scenes[0].lines[0].text,/No full reply/);
});

test('Chapter 1 diagnostics event queues a CAPCOM scene until Case and Nicholas echoes are known',()=>{
 let r=resolveCrewScenes(['case-echo'],initialCrewSceneState(),'diagnostics-read');
 assert.equal(r.scenes.length,0);assert.deepEqual(r.state.events,['diagnostics-read']);
 r=resolveCrewScenes(['case-echo','nicholas-echo'],r.state);
 assert.equal(r.scenes[0]?.id,'diagnostics-channel-check');
 assert.match(r.scenes[0].lines[1].text,/Mission Control’s receipt/);
 assert.deepEqual(resolveCrewScenes(['case-echo','nicholas-echo'],r.state).scenes,[]);
});
test('Chapter 2 life-support event can deliver both medical and engineering perspectives',()=>{
 const r=resolveCrewScenes(['mateo-echo','case-echo','darren-echo'],initialCrewSceneState(),'life-support-online');
 assert.deepEqual(r.scenes.map(scene=>scene.id),['life-support-handoff','life-support-engineering-handoff']);
 assert.match(r.scenes[1].lines[0].text,/pressure cycle/);
});

test('crew exchanges retain distinct natural voices instead of repeating generic evidence wording',()=>{
 const lines=crewSceneCatalog.flatMap(scene=>scene.lines.map(line=>({scene:scene.id,...line})));
 const text=lines.map(line=>line.text);
 assert.equal(new Set(text).size,text.length);
 assert.ok(lines.some(line=>line.speaker==='case'&&/do not clean it up/i.test(line.text)));
 assert.ok(lines.some(line=>line.speaker==='nicholas'&&/Mission Control/i.test(line.text)));
 assert.ok(lines.some(line=>line.speaker==='darren'&&/pressure cycle/i.test(line.text)));
 assert.ok(lines.some(line=>line.speaker==='mateo'&&/medical samples/i.test(line.text)));
 assert.ok(lines.some(line=>line.speaker==='forrest'&&/raw heading/i.test(line.text)));
 assert.ok(lines.some(line=>line.speaker==='joseph'&&/return is isolated/i.test(line.text)));
});
