import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignChapters,campaignChapterForStage,campaignChapterProgress} from '../src/game/CampaignDirectorSystem.ts';
test('campaign has five ordered chapters and covers every playable story stage',()=>{
 assert.deepEqual(campaignChapters.map(x=>x.number),[1,2,3,4,5]);
 const stages=campaignChapters.flatMap(x=>x.stages);
 assert.deepEqual(stages,['diagnostics','evidence','fuse','auxiliary','coolant','life-support','relay','transmissions','complete']);
 assert.equal(new Set(stages).size,stages.length);
});
test('chapter resolver keeps restoration and relay milestones in separate chapters',()=>{
 assert.equal(campaignChapterForStage('coolant').id,'restoration');
 assert.equal(campaignChapterForStage('relay').id,'channel');
 assert.equal(campaignChapterForStage('complete').id,'reconstruction');
});
test('chapter objective and summary are populated and stable',()=>{
 const result=campaignChapterProgress('transmissions');
 assert.equal(result.chapter,4);
 assert.equal(result.count,5);
 assert.match(result.archiveGoal,/all listed crew transmissions/i);
 assert.ok(result.summary.length>30);
});
