import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveStoryGuidance} from '../src/game/StoryCampaignSystem.ts';

test('story guidance maps every playable mission stage to a destination or archive action',()=>{
 for(const stage of ['diagnostics','evidence','fuse','auxiliary','coolant','life-support','relay','transmissions','pod-record','incident-archive','first-contact','ambush','survival','investigation','complete']){
  const result=resolveStoryGuidance(stage,{x:0,z:0});
  assert.ok(result.chapter>=1&&result.chapter<=5);
  assert.ok(result.chapterTitle.length>0);
  assert.ok(result.destination.length>0);
  assert.ok(result.instruction.length>0);
  assert.ok(result.direction.length>0);
 }
});
test('lower-deck campaign guidance targets the physical Escape Pod Bay checklist station',()=>{const result=resolveStoryGuidance('pod-record',{x:0,z:-113});assert.equal(result.chapter,4);assert.equal(result.chapterTitle,'CREW RECORDS');assert.equal(result.destination,'ESCAPE POD LAUNCH CHECKLIST');assert.deepEqual(result.target,{x:-12.25,z:-172.65});assert.match(result.instruction,/elevator.*lower deck/i);});
test('guidance reports the communications terminal as the opening destination',()=>{
 const result=resolveStoryGuidance('diagnostics',{x:0,z:0});
 assert.equal(result.destination,'COMMUNICATIONS TERMINAL');
 assert.equal(result.chapterTitle,'RECOVERY SIGNAL');
 assert.equal(result.direction,'AHEAD / PORT');
});
test('recording guidance chooses the nearest unrecovered recorder',()=>{
 const result=resolveStoryGuidance('transmissions',{x:0,z:-10},['quarters-01']);
 assert.equal(result.destination,'NAVIGATION MAINTENANCE NOTE');
 assert.equal(result.direction,'STARBOARD');
});
test('recording guidance advances when additional recordings are recovered',()=>{
 const result=resolveStoryGuidance('transmissions',{x:0,z:-10},['quarters-01','navigation-01','medical-01']);
 assert.equal(result.destination,'UNSENT ENGINEERING TRANSMISSION');
});
test('completed objectives guide the player to the archive instead of inventing a physical waypoint',()=>{
 const result=resolveStoryGuidance('complete',{x:4,z:-20});
 assert.equal(result.destination,'INCIDENT TIMELINE / CREW ARCHIVE');
 assert.equal(result.target,null);
 assert.equal(result.distance,null);
});
test('distance and direction remain finite for valid player positions',()=>{
 const result=resolveStoryGuidance('coolant',{x:10,z:-35});
 assert.ok(Number.isFinite(result.distance));
 assert.equal(result.direction,'AHEAD / STARBOARD');
});

test('direction guidance rotates with the player camera heading',()=>{
 const targetBearing=Math.atan2(-3.9,3);
 const facingTarget=resolveStoryGuidance('diagnostics',{x:0,z:0},[],targetBearing);
 const facingAway=resolveStoryGuidance('diagnostics',{x:0,z:0},[],targetBearing+Math.PI);
 assert.equal(facingTarget.direction,'AHEAD');
 assert.equal(facingAway.direction,'BEHIND');
});
test('invalid player coordinates and yaw fail safely without NaN guidance',()=>{
 const result=resolveStoryGuidance('transmissions',{x:Number.NaN,z:Number.POSITIVE_INFINITY},[],Number.NaN);
 assert.ok(Number.isFinite(result.distance));
 assert.ok(Number.isFinite(result.target.x));
 assert.ok(Number.isFinite(result.target.z));
 assert.ok(result.direction.length>0);
});


test('fixed mission waypoints sanitize non-finite player coordinates before measuring distance',()=>{
 for(const stage of ['diagnostics','evidence','fuse','auxiliary','coolant','life-support','relay']){
  const result=resolveStoryGuidance(stage,{x:Number.NaN,z:Number.POSITIVE_INFINITY},[],Number.NaN);
  assert.ok(Number.isFinite(result.distance),stage+' distance must remain finite');
  assert.ok(Number.isFinite(result.target?.x),stage+' target x must remain finite');
  assert.ok(Number.isFinite(result.target?.z),stage+' target z must remain finite');
  assert.ok(result.direction.length>0,stage+' direction must remain readable');
 }
});

test('fixed waypoint guidance uses the same sanitized position for distance and direction',()=>{
 const invalid=resolveStoryGuidance('diagnostics',{x:Number.NaN,z:Number.NEGATIVE_INFINITY},[],0);
 const origin=resolveStoryGuidance('diagnostics',{x:0,z:0},[],0);
 assert.equal(invalid.distance,origin.distance);
 assert.equal(invalid.direction,origin.direction);
});

test('chapter five directs a debrief-complete player to restore the observation array',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:-70},[],0,{unlocked:true,galleryPowerComplete:false,recovered:[]});
 assert.equal(result.destination,'OBSERVATION ARRAY POWER CONSOLE');
 assert.equal(result.target.x,-3.25);
 assert.equal(result.target.z,-97);
});
test('postgame guidance advances through the remaining archive in authored story order',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:-97},[],0,{unlocked:true,galleryPowerComplete:true,recovered:['window-log']});
 assert.equal(result.destination,'FORWARD FLIGHT RECORDER');
 assert.match(result.instruction,/Preserve the remaining post-incident archive fragment/);
});
test('postgame signal trace remains in the sequence and final archive closes only after all fragments',()=>{
 const partial=resolveStoryGuidance('complete',{x:0,z:-90},[],0,{unlocked:true,galleryPowerComplete:true,recovered:['window-log','flight-recorder','crew-memorial']});
 assert.equal(partial.destination,'CACHED RETURN-PULSE TRACE');
 const done=resolveStoryGuidance('complete',{x:0,z:-99},[],0,{unlocked:true,galleryPowerComplete:true,recovered:['window-log','flight-recorder','crew-memorial','signal-echo']});
 assert.equal(done.destination,'FINAL RECOVERY ARCHIVE');
 assert.equal(done.target,null);
 assert.equal(done.distance,null);
});
test('postgame guidance remains sealed until the debrief unlocks it',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:-70},[],0,{unlocked:false,galleryPowerComplete:false,recovered:[],evidenceComplete:true,chronologyComplete:true,debriefStep:'closing',debriefComplete:false});
 assert.equal(result.destination,'FINAL DEBRIEF // SEAL REPORT');
 assert.equal(result.target,null);
});

test('final review guidance directs the player to the chronology until all dossier entries are reviewed',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:-70},[],0,{unlocked:false,galleryPowerComplete:false,recovered:[],evidenceComplete:true,chronologyComplete:false,debriefStep:'evidence'});
 assert.equal(result.destination,'MISSION CHRONOLOGY ARCHIVE');
 assert.equal(result.direction,'11 ENTRIES REQUIRED');
 assert.match(result.instruction,/11 source-qualified entries/);
});
test('final review guidance directs a chronology-complete player into evidence preservation debrief',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:-70},[],0,{unlocked:false,galleryPowerComplete:false,recovered:[],evidenceComplete:true,chronologyComplete:true,debriefStep:'evidence'});
 assert.equal(result.destination,'FINAL DEBRIEF // EVIDENCE PRESERVATION');
 assert.equal(result.direction,'DEBRIEF STEP 1 / 4');
});
test('final debrief guidance advances through chronology assessment and closing statement',()=>{
 const base={unlocked:false,galleryPowerComplete:false,recovered:[],evidenceComplete:true,chronologyComplete:true};
 assert.equal(resolveStoryGuidance('complete',{x:0,z:0},[],0,{...base,debriefStep:'chronology'}).destination,'FINAL DEBRIEF // RECONSTRUCTED CHRONOLOGY');
 assert.equal(resolveStoryGuidance('complete',{x:0,z:0},[],0,{...base,debriefStep:'assessment'}).destination,'FINAL DEBRIEF // INVESTIGATOR ASSESSMENT');
 assert.equal(resolveStoryGuidance('complete',{x:0,z:0},[],0,{...base,debriefStep:'closing'}).destination,'FINAL DEBRIEF // SEAL REPORT');
});
test('legacy guidance callers without final-review state retain the archive handoff',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:-70});
 assert.equal(result.destination,'INCIDENT TIMELINE / CREW ARCHIVE');
});
test('final review guidance prioritizes the evidence board if primary evidence is incomplete',()=>{
 const result=resolveStoryGuidance('complete',{x:0,z:0},[],0,{unlocked:false,galleryPowerComplete:false,recovered:[],evidenceComplete:false,chronologyComplete:false,debriefStep:'evidence'});
 assert.equal(result.destination,'INVESTIGATION EVIDENCE BOARD');
 assert.equal(result.direction,'REVIEW REQUIRED');
});

test('the investigation stage remains inside Chapter 5 and uses archive guidance',()=>{
 const result=resolveStoryGuidance('investigation',{x:0,z:0},[],0,{unlocked:false,galleryPowerComplete:false,recovered:[],evidenceComplete:false,chronologyComplete:false,debriefStep:'evidence'});
 assert.equal(result.chapter,5);assert.equal(result.chapterTitle,'INCIDENT RECONSTRUCTION');assert.equal(result.destination,'INVESTIGATION EVIDENCE BOARD');
});

test('incident archive guidance points to the physical forward observation terminal',()=>{const result=resolveStoryGuidance('incident-archive',{x:0,z:-90});assert.equal(result.chapter,5);assert.equal(result.chapterTitle,'INCIDENT RECONSTRUCTION');assert.equal(result.destination,'INCIDENT RECONSTRUCTION TERMINAL');assert.deepEqual(result.target,{x:0,z:-104});assert.match(result.instruction,/all 11 source-qualified chronology entries/i);});

test('incident beat guidance points to the physical reconstruction stations in ordered campaign spaces',()=>{const first=resolveStoryGuidance('first-contact',{x:0,z:-104});assert.equal(first.destination,'FIRST CONTACT ANALYSIS BENCH');assert.deepEqual(first.target,{x:0,z:-96.1});const ambush=resolveStoryGuidance('ambush',{x:0,z:-54});assert.equal(ambush.destination,'AMBUSH / SIGNAL INTERRUPTION STATION');assert.deepEqual(ambush.target,{x:11.2,z:-54});const survival=resolveStoryGuidance('survival',{x:0,z:-123});assert.equal(survival.destination,'SURVIVAL / ARMORY ARCHIVE STATION');assert.deepEqual(survival.target,{x:-11.2,z:-123});});

test('First Contact waypoint advances from analysis bench to archive station after all review passes',()=>{const bench=resolveStoryGuidance('first-contact',{x:0,z:-96});assert.equal(bench.destination,'FIRST CONTACT ANALYSIS BENCH');assert.deepEqual(bench.target,{x:0,z:-96.1});const station=resolveStoryGuidance('first-contact',{x:0,z:-96},[],0,undefined,true);assert.equal(station.destination,'FIRST CONTACT ARCHIVE STATION');assert.deepEqual(station.target,{x:3.15,z:-101.2});assert.match(station.instruction,/exact time and complete sequence remain unknown/i);});

test('crew recorder guidance explains the evidence purpose and reports preserved progress',()=>{
 const first=resolveStoryGuidance('transmissions',{x:0,z:-10},[]);
 assert.equal(first.destination,'CREW QUARTERS VOICE NOTE');
 assert.match(first.instruction,/Preserve it as a separate crew account/i);
 assert.match(first.instruction,/partial files as one confirmed sequence/i);
 assert.match(first.instruction,/0 of 4 listed transmissions are already preserved/i);
 const next=resolveStoryGuidance('transmissions',{x:0,z:-10},['quarters-01','navigation-01']);
 assert.equal(next.destination,'MEDICAL BAY INCIDENT REPORT');
 assert.match(next.instruction,/2 of 4 listed transmissions are already preserved/i);
});
