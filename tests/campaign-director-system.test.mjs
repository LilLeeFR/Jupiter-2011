import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignChapters,campaignChapterForStage,campaignChapterProgress} from '../src/game/CampaignDirectorSystem.ts';
test('campaign has five ordered chapters and covers every playable story stage',()=>{
 assert.deepEqual(campaignChapters.map(x=>x.number),[1,2,3,4,5]);
 const stages=campaignChapters.flatMap(x=>x.stages);
 assert.deepEqual(stages,['diagnostics','evidence','fuse','auxiliary','coolant','life-support','relay','transmissions','pod-record','incident-archive','first-contact','ambush','survival','investigation','complete']);
 assert.equal(new Set(stages).size,stages.length);
});
test('chapter resolver keeps restoration and relay milestones in separate chapters',()=>{
 assert.equal(campaignChapterForStage('coolant').id,'restoration');
 assert.equal(campaignChapterForStage('relay').id,'channel');
 assert.equal(campaignChapterForStage('incident-archive').id,'reconstruction');
 assert.equal(campaignChapterForStage('investigation').id,'reconstruction');
 assert.equal(campaignChapterForStage('complete').id,'reconstruction');
});
test('Chapter 4 archive cinematic follows the mandatory lower-deck checklist',()=>{const chapter=campaignChapters.find(item=>item.id==='records');assert.ok(chapter);assert.match(chapter.storyTrigger,/lower-deck checklist.*mandatory.*Once it is preserved.*archive-reconstruction/i);assert.match(chapter.conclusion,/transmissions, lower-deck checklist and archive-reconstruction cinematic/);});
test('chapter objective and summary are populated and stable',()=>{
 const result=campaignChapterProgress('transmissions');
 assert.equal(result.chapter,4);
 assert.equal(result.count,5);
 assert.match(result.archiveGoal,/all four crew transmissions/i);
 assert.ok(result.summary.length>30);
});

test('every chapter contains playable narrative direction and provenance',()=>{
 for(const chapter of campaignChapters){
  assert.ok(chapter.location.length>5);
  assert.ok(chapter.narrativePurpose.length>30);
  assert.ok(chapter.objective.length>20);
  assert.ok(chapter.interactions.length>=1);
  assert.ok(chapter.discoveries.length>=1);
  assert.ok(chapter.storyTrigger.length>10);
  assert.ok(chapter.conclusion.length>20);
  assert.ok(chapter.transition.length>10);
  assert.ok(chapter.sourceBasis.length>20);
 }
});
test('chapter progress exposes a detached narrative briefing',()=>{
 const progress=campaignChapterProgress('fuse');
 assert.equal(progress.location,'Engineering and the life-support service area');
 assert.ok(progress.narrativePurpose.includes('recovery operator'));
 assert.ok(progress.interactions.includes('Auxiliary fuse rack'));
 assert.ok(progress.sourceBasis.includes('gameplay-authored'));
 assert.notEqual(progress.interactions,campaignChapters[1].interactions);
});

test('Chapter 1 begins with the source-qualified prelaunch chronology before the 2016 recovery frame',()=>{
 const chapter=campaignChapters.find(item=>item.id==='recovery');assert.ok(chapter);
 assert.match(chapter.narrativePurpose,/mission planning.*crew announcement.*launch.*Jupiter orbit.*2016 recovery operator/i);
 assert.match(chapter.storyTrigger,/2009-02-04.*2010-11-29.*2011-03-23.*2011-03-26.*before the 2016 recovery-record opening/);
 assert.match(chapter.sourceBasis,/adaptation/);
});

test('Chapter 1 narrative records the playable pre-launch segment and its source boundary',()=>{const chapter=campaignChapters.find(item=>item.id==='recovery');assert.match(chapter.narrativePurpose,/first-person pre-launch\/departure exploration segment/i);assert.match(chapter.storyTrigger,/three physical, ordered dossier checkpoints/i);assert.match(chapter.storyTrigger,/not claims about undocumented crew actions/i);});
