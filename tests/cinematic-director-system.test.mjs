import test from 'node:test';
import assert from 'node:assert/strict';
import {cutsceneCatalog,getCutscene,isCutsceneId,sampleCutscene} from '../src/game/CinematicDirectorSystem.ts';
test('cinematic catalog has unique IDs, ordered keyframes and cues within duration',()=>{
 assert.equal(new Set(cutsceneCatalog.map(x=>x.id)).size,cutsceneCatalog.length);
 for(const scene of cutsceneCatalog){
  assert.ok(scene.duration>0);
  assert.ok(scene.keyframes.length>=2);
  assert.ok(scene.keyframes.every((frame,i)=>i===0||frame.at>=scene.keyframes[i-1].at));
  assert.ok(scene.cues.every(cue=>cue.at>=0&&cue.at<=scene.duration));
 }
});
test('cutscene lookup rejects unknown identifiers',()=>assert.equal(isCutsceneId('invented-scene'),false));
test('camera sample starts at first keyframe and ends at final keyframe',()=>{
 const scene=getCutscene('recovery-opening');
 const start=sampleCutscene(scene.id,0),end=sampleCutscene(scene.id,scene.duration);
 assert.deepEqual(start.position,{x:0,y:1.6,z:1.2});
 assert.equal(end.position.x,0);assert.equal(end.position.y,0);assert.equal(end.position.z,0);
 assert.equal(end.progress,1);
});
test('cutscene camera interpolation remains finite and bounded for malformed time',()=>{
 const start=sampleCutscene('relay-return',Number.NaN);
 const end=sampleCutscene('relay-return',Infinity);
 assert.ok(Object.values(start.position).every(Number.isFinite));
 assert.equal(start.progress,0);
 assert.equal(end.progress,0);
 const after=sampleCutscene('archive-reconstruction',999);
 assert.equal(after.progress,1);
 assert.ok(Object.values(after.lookAt).every(Number.isFinite));
});
test('dialogue cue selection follows the cinematic timeline',()=>{
 const early=sampleCutscene('relay-return',1);
 const late=sampleCutscene('relay-return',7);
 assert.equal(early.cue?.speaker,'joseph');
 assert.equal(late.cue?.speaker,'joseph');
 assert.notEqual(early.cueIndex,late.cueIndex);
});
test('cinematic catalog contains the opening, relay and archive narrative transitions',()=>{
 assert.deepEqual(cutsceneCatalog.map(x=>x.id),['mission-planning','crew-announcement','launch-and-orbit','recovery-opening','maintenance-case-review','life-support-stable','relay-return','incident-reconstruction','first-contact-reconstruction','ambush-reconstruction','survival-reconstruction','archive-reconstruction','final-archive-ending']);
});

test('incident reconstruction preserves the selected dossier beats and uncertainty',()=>{
 const scene=getCutscene('incident-reconstruction');
 assert.equal(scene.duration,12);
 assert.equal(scene.cues.length,4);
 assert.match(scene.cues[0].text,/Darren Watkins Jr\..*Camera Room/);
 assert.match(scene.cues[1].text,/group of seven Keis.*loss of communications/);
 assert.match(scene.cues[2].text,/Case D\. Baker.*escape-pod departure/);
 assert.match(scene.cues[3].text,/presumed dead.*missing.*disputed/);
 assert.ok(scene.cues.every(cue=>cue.speaker==='nicholas'));
 assert.equal(sampleCutscene('incident-reconstruction',10).cue?.title,'RECORD LIMIT // UNRESOLVED');
});

test('final archive ending has a dedicated ten-second payoff and preserves the single selected outcome',()=>{
 const scene=getCutscene('final-archive-ending');
 assert.equal(scene.duration,10);assert.equal(scene.cues.length,4);
 assert.match(scene.cues[0].text,/All four post-incident fragments are preserved/);
 assert.match(scene.cues[1].text,/Case D\. Baker escaping in the pod/);
 assert.match(scene.cues[1].text,/does not create alternate survivor outcomes/);
 assert.match(scene.cues[2].text,/origin remains|unauthenticated|Do not answer/);
 assert.match(scene.cues[3].text,/no unsupported explanation/);
 assert.equal(sampleCutscene('final-archive-ending',10).progress,1);
});

test('prelaunch prologue preserves the selected dossier dates and source limitations',()=>{
 const planning=getCutscene('mission-planning'),crew=getCutscene('crew-announcement'),launch=getCutscene('launch-and-orbit');
 assert.equal(planning.duration,8);assert.equal(crew.duration,8);assert.equal(launch.duration,9);
 assert.match(planning.cues[0].title,/2009-02-04/);assert.match(crew.cues[0].title,/2010-11-29/);assert.match(launch.cues[0].title,/2011-03-23/);assert.match(launch.cues[1].title,/2011-03-26/);
 assert.match(planning.cues[0].text,/fan-created dossier.*not an independently verified mission record/);
 assert.match(crew.cues[1].text,/original adaptation dialogue, not source audio/);
 assert.match(launch.cues[2].text,/no supplied exact times/);
 for(const scene of [planning,crew,launch])assert.ok(scene.cues.every(cue=>cue.text.length>20));
});

test('incident beat cinematics preserve the selected dossier order without inventing missing actions or times',()=>{
 const first=getCutscene('first-contact-reconstruction'),ambush=getCutscene('ambush-reconstruction'),survival=getCutscene('survival-reconstruction');
 assert.ok(first.duration>=7&&ambush.duration>=8&&survival.duration>=8);
 assert.match(first.label,/FIRST CONTACT.*TIME NOT GIVEN/);
 assert.match(first.cues[0].text,/Darren Watkins Jr\..*outside the Camera Room/);
 assert.match(first.cues[1].text,/does not invent/);
 assert.match(ambush.cues[0].text,/Joseph J\. Bartolozzi.*group of seven Keis/);
 assert.match(ambush.cues[1].text,/loss of communications/);
 assert.match(survival.cues[0].text,/Case D\. Baker.*near the armory.*escape-pod departure/);
 assert.match(survival.cues[2].text,/presumed dead.*missing.*disputed/);
 assert.ok([first,ambush,survival].every(scene=>scene.cues.every(cue=>cue.speaker==='nicholas'||cue.speaker==='case')));
});
