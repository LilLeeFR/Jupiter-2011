import test from 'node:test';
import assert from 'node:assert/strict';
import {restoreCutsceneHistory,hasSeenCutscene,markCutsceneSeen,recordCutsceneCompletion,resolvePendingCutscene,resolveResumableCutscene} from '../src/game/CinematicHistorySystem.ts';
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
 assert.deepEqual(restoreCutsceneHistory(['incident-reconstruction','unknown']),['incident-reconstruction','first-contact-reconstruction','ambush-reconstruction','survival-reconstruction']);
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

test('interrupted opening cinematic is selected again when a saved session resumes',()=>{
 assert.equal(resolvePendingCutscene([],{
  started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true
 }),'mission-planning');
});
test('pending cinematic resolver selects the earliest eligible unseen story beat',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true};
 assert.equal(resolvePendingCutscene([],facts),'mission-planning');
 assert.equal(resolvePendingCutscene(['mission-planning'],facts),'crew-announcement');
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement'],facts),'launch-and-orbit');
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement','launch-and-orbit'],facts),'recovery-opening');
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening'],facts),'maintenance-case-review');
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable'],facts),'relay-return');
});
test('archive reconstruction waits for both all crew transmissions and the mandatory lower-deck checklist',()=>{const base={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:false,incidentReviewReady:false};const prior=['recovery-opening','maintenance-case-review','life-support-stable','relay-return'];assert.equal(resolvePendingCutscene(prior,base),null);assert.equal(resolvePendingCutscene(prior,{...base,podRecordRecovered:true}),null);assert.equal(resolvePendingCutscene(prior,{...base,podRecordRecovered:true,incidentReviewReady:true}),'archive-reconstruction');assert.equal(resolvePendingCutscene(prior,{...base,allRecordingsRecovered:false,podRecordRecovered:true}),null);});
test('pending cinematic resolver respects story progression gates',()=>{
 const facts={started:true,maintenanceCaseRecovered:false,lifeSupportStable:false,relayOnline:false,allRecordingsRecovered:false,podRecordRecovered:false,incidentReviewReady:false};
 assert.equal(resolvePendingCutscene([],facts),'mission-planning');
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening'],facts),null);
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening'],{...facts,allRecordingsRecovered:true,podRecordRecovered:false}),null);
 assert.equal(resolvePendingCutscene(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return'],{...facts,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true}),'archive-reconstruction');
});
test('pending cinematic resolver waits for a started session and validates saved history',()=>{
 const facts={started:false,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true};
 assert.equal(resolvePendingCutscene([],facts),null);
 assert.equal(resolvePendingCutscene(['unknown','recovery-opening'],{...facts,started:true}),'maintenance-case-review');
});

test('pending cutscenes drain in story order after each completed cinematic',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,postgameArchiveComplete:true,debriefComplete:true};
 let history=[];
 const sequence=[];
 for(let i=0;i<12;i++){
  const next=resolvePendingCutscene(history,facts);
  if(!next)break;
  sequence.push(next);
  history=recordCutsceneCompletion(history,next,true);
 }
 assert.deepEqual(sequence,['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return','archive-reconstruction','final-archive-ending']);
 assert.equal(resolvePendingCutscene(history,facts),null);
});
test('pending cinematic chain waits for later story facts rather than skipping ahead',()=>{
 const history=['recovery-opening','maintenance-case-review'];
 const early={started:true,maintenanceCaseRecovered:true,lifeSupportStable:false,relayOnline:false,allRecordingsRecovered:false,podRecordRecovered:false,incidentReviewReady:false};
 assert.equal(resolvePendingCutscene(history,early),null);
 assert.equal(resolvePendingCutscene(history,{...early,lifeSupportStable:true}),'life-support-stable');
});

import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

test('main cinematic continuation delegates to the pending resolver instead of recursing',async()=>{
 const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 const start=source.indexOf('function startNextPendingCutscene(){');
 const bodyStart=source.indexOf('{',start);
 const end=source.indexOf('function startCutscene(',bodyStart);
 const helper=start>=0&&bodyStart>=start&&end>bodyStart?source.slice(bodyStart+1,end):'';
 assert.ok(helper,'pending cinematic continuation helper must exist');
 assert.match(helper,/resolvePendingCutscene\(cutscenesSeen/);
 assert.match(helper,/incidentReviewReady:debriefState\.step==='assessment'&&incidentReconstructionComplete\(incidentReconstruction\)/);
 assert.match(helper,/debriefComplete:debriefIsComplete\(debriefState\)/);
 assert.match(helper,/if\(pending\)startCutscene\(pending\)/);
 assert.doesNotMatch(helper,/startNextPendingCutscene\(\)/);
 assert.match(source,/startNextPendingCutscene\(\);/,'fresh and saved-session starts must use the same resolver helper');
 assert.match(source,/if\(finished&&completed\)startNextPendingCutscene\(\);/,'completed and skipped cinematic playback must request the next eligible beat only after completion');
 assert.match(source,/if\(\['recording','exploration-panel'\]\.includes\(b\.dataset\.close!\)\)startNextPendingCutscene\(\);/,'closing either the recording or inspection journal must request the newly eligible archive cinematic');
 assert.doesNotMatch(source,/if\(foundRecordings\.size===recordings\.length\)startNextPendingCutscene\(\);/,'the final transmission must not start a cinematic over the open recording panel');
 assert.doesNotMatch(source,/startCutscene\('archive-reconstruction'\)/,'the archive cinematic must only be selected through the progression-gated resolver');
 assert.match(source,/if\(e\.code==='Escape'\)\{[\s\S]*startNextPendingCutscene\(\);\}/,'closing panels with Escape must also resume an eligible pending cinematic');
});

test('cinematic voice playback holds the camera timeline until each cue finishes',async()=>{
 const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.match(source,/speechPending:boolean/,'playback state must track whether a spoken cue is still active');
 assert.match(source,/advanceCinematicElapsed\(state\.elapsed,dt,state\.speechPending,12\)/,'camera time must pause while spoken dialogue is pending');
 assert.match(source,/audio\.speakLines\(\[\{speaker:sample\.cue\.speaker,text:sample\.cue\.text\}\],voiceProfile,\(\)=>\{if\(activeCutscene===state\)state\.speechPending=false;\}\)/,'speech completion must release only its own active cinematic');
 assert.match(source,/cinematic-skip'\)\.addEventListener\('click',\(\)=>finishCutscene\(\)\)/,'skip must still terminate the current sequence and its pending speech');
});
test('final ending cinematic stays locked until the complete postgame archive is preserved',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,postgameArchiveComplete:false,debriefComplete:false};
 const prior=['recovery-opening','maintenance-case-review','life-support-stable','relay-return','archive-reconstruction','first-contact-reconstruction','ambush-reconstruction','survival-reconstruction'];
 assert.equal(resolvePendingCutscene(prior,facts),null);
 assert.equal(resolvePendingCutscene(prior,{...facts,postgameArchiveComplete:true}),null);
 assert.equal(resolvePendingCutscene(prior,{...facts,debriefComplete:true,postgameArchiveComplete:true}),'final-archive-ending');
 assert.equal(resolvePendingCutscene([...prior,'final-archive-ending'],{...facts,debriefComplete:true,postgameArchiveComplete:true}),null);
});

test('legacy saves that already completed the 2016 opening do not replay the new prelaunch prologue',()=>{
 const history=['recovery-opening'];const facts={started:true,maintenanceCaseRecovered:false,lifeSupportStable:false,relayOnline:false,allRecordingsRecovered:false,podRecordRecovered:false,incidentReviewReady:false};
 assert.equal(resolvePendingCutscene(history,facts),null);
 assert.equal(resolvePendingCutscene([...history,'maintenance-case-review'],facts),null);
});
test('fresh-session cinematic entry uses the ordered resolver instead of bypassing the prologue',async()=>{
 const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.match(source,/startNextPendingCutscene\(\);/);
 assert.doesNotMatch(source,/if\(fresh\)startCutscene\('recovery-opening'\)/);
});

test('legacy completed incident reconstruction migrates to the three expanded beats without replay',()=>{
 const history=restoreCutsceneHistory(['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return','archive-reconstruction','incident-reconstruction']);
 assert.equal(hasSeenCutscene(history,'first-contact-reconstruction'),true);
 assert.equal(hasSeenCutscene(history,'ambush-reconstruction'),true);
 assert.equal(hasSeenCutscene(history,'survival-reconstruction'),true);
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,postgameArchiveComplete:false};
 assert.equal(resolvePendingCutscene(history,facts),null);
});
test('incident beat cinematics require explicit physical station interaction instead of auto-playing',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true};
 const history=['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return','archive-reconstruction'];
 assert.equal(resolvePendingCutscene(history,facts),null);
});

test('incident beat reconstructions are no longer auto-played by the pending cinematic queue',()=>{const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,postgameArchiveComplete:false};const history=['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return','archive-reconstruction'];assert.equal(resolvePendingCutscene(history,facts),null);});

test('the recovery-frame opening waits until the playable pre-launch checkpoints are complete',()=>{
 const history=['mission-planning','crew-announcement','launch-and-orbit'];
 const facts={started:true,maintenanceCaseRecovered:false,lifeSupportStable:false,relayOnline:false,allRecordingsRecovered:false,podRecordRecovered:false,incidentReviewReady:false,crewEraComplete:false};
 assert.equal(resolvePendingCutscene(history,facts),null);
 assert.equal(resolvePendingCutscene(history,{...facts,crewEraComplete:true}),'recovery-opening');
});

test('later recovery cinematics cannot overtake an incomplete prelaunch and recovery-opening sequence',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,crewEraComplete:false};
 const history=['mission-planning','crew-announcement','launch-and-orbit'];
 assert.equal(resolvePendingCutscene(history,facts),null);
 assert.equal(resolvePendingCutscene(history,{...facts,crewEraComplete:true}),'recovery-opening');
 assert.equal(resolvePendingCutscene([...history,'recovery-opening'],facts),'maintenance-case-review');
});
test('engineering and archive cinematics wait for their immediately preceding completed story scene',()=>{
 const base={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,crewEraComplete:true,postgameArchiveComplete:true,debriefComplete:true};
 const opening=['mission-planning','crew-announcement','launch-and-orbit','recovery-opening'];
 assert.equal(resolvePendingCutscene(opening,base),'maintenance-case-review');
 assert.equal(resolvePendingCutscene([...opening,'maintenance-case-review'],base),'life-support-stable');
 assert.equal(resolvePendingCutscene([...opening,'maintenance-case-review','life-support-stable'],base),'relay-return');
 assert.equal(resolvePendingCutscene([...opening,'maintenance-case-review','life-support-stable','relay-return'],base),'archive-reconstruction');
 assert.equal(resolvePendingCutscene([...opening,'maintenance-case-review','life-support-stable','relay-return','archive-reconstruction'],base),'final-archive-ending');
});
test('a restored save with later systems already complete cannot skip the missing recovery-opening scene',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,crewEraComplete:false,postgameArchiveComplete:true};
 const history=['mission-planning','crew-announcement','launch-and-orbit'];
 assert.equal(resolvePendingCutscene(history,facts),null);
 assert.equal(resolvePendingCutscene([...history,'recovery-opening'],facts),'maintenance-case-review');
});

test('a saved cinematic resumes only when it is the next eligible scene in campaign order',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true};
 assert.equal(resolveResumableCutscene([],facts,'mission-planning'),'mission-planning');
 assert.equal(resolveResumableCutscene([],facts,'relay-return'),null);
 assert.equal(resolveResumableCutscene(['mission-planning'],facts,'mission-planning'),null);
 assert.equal(resolveResumableCutscene(['mission-planning'],facts,'crew-announcement'),'crew-announcement');
 assert.equal(resolveResumableCutscene([],facts,'unknown-scene'),null);
});
test('a resumed cinematic cannot bypass an unfinished prelaunch or recovery prerequisite',()=>{
 const facts={started:true,maintenanceCaseRecovered:true,lifeSupportStable:true,relayOnline:true,allRecordingsRecovered:true,podRecordRecovered:true,incidentReviewReady:true,crewEraComplete:false};
 const history=['mission-planning','crew-announcement','launch-and-orbit'];
 assert.equal(resolveResumableCutscene(history,facts,'recovery-opening'),null);
 assert.equal(resolveResumableCutscene(history,facts,'maintenance-case-review'),null);
 assert.equal(resolveResumableCutscene([...history,'recovery-opening'],facts,'maintenance-case-review'),'maintenance-case-review');
});
