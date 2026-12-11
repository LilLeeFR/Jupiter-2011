import test from 'node:test';
import assert from 'node:assert/strict';
import {missionStage,missionProgress} from '../src/game/MissionProgressionSystem.ts';
import {emptyEngineering,emptyFaults} from '../src/game/EngineeringSystem.ts';
const base=()=>({terminalRead:false,evidenceRecovered:true,recordingsRecovered:0,recordingsRequired:4,podRecordRecovered:false,incidentArchiveAccessed:true,engineering:emptyEngineering(),faults:emptyFaults()});
test('diagnostics are the first mandatory mission stage',()=>assert.equal(missionStage(base()).id,'diagnostics'));
test('maintenance evidence is required before engineering',()=>{const f=base();f.terminalRead=true;f.evidenceRecovered=false;assert.equal(missionStage(f).id,'evidence');});
test('fuse repair gates auxiliary distribution',()=>{const f=base();f.terminalRead=true;assert.equal(missionStage(f).id,'fuse');});
test('auxiliary bus must be restored after fuse installation',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;assert.equal(missionStage(f).id,'auxiliary');});
test('coolant bypass follows auxiliary power',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;assert.equal(missionStage(f).id,'coolant');});
test('life support regulator follows coolant restoration',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;assert.equal(missionStage(f).id,'life-support');});
test('communications relay follows life support',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;assert.equal(missionStage(f).id,'relay');});
test('all transmissions unlock the mandatory lower-deck escape-pod record objective',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;f.engineering.relay=true;f.recordingsRecovered=4;assert.equal(missionStage(f).id,'pod-record');assert.equal(missionStage(f).complete,false);});
test('the lower-deck objective cannot be bypassed by truthy malformed inspection state',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;f.engineering.relay=true;f.recordingsRecovered=4;f.podRecordRecovered='yes';assert.equal(missionStage(f).id,'pod-record');});
test('the lower-deck record unlocks First Contact only after all four crew transmissions',()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;f.engineering.relay=true;f.recordingsRecovered=3;f.podRecordRecovered=true;assert.equal(missionStage(f).id,'transmissions');f.recordingsRecovered=4;f.incidentArchiveAccessed=true;f.finalReview={evidenceComplete:false,chronologyComplete:false,debriefComplete:false,galleryPowerComplete:false,postgameFragmentsRecovered:0,postgameFragmentsRequired:4};assert.equal(missionStage(f).id,'first-contact');});
test('recovery cannot complete until incident beats and every final-review gate are proven',()=>{const f=completedSystems();assert.equal(missionStage(f).id,'complete');f.incidentBeats={reviewed:['first-contact','ambush']};assert.equal(missionStage(f).id,'survival');});
test('recording progress is clamped to required count',()=>{const f=completedSystems();f.recordingsRecovered=99;const stage=missionStage(f);assert.equal(stage.id,'complete');assert.equal(stage.progress,4);});
test('mission progress remains finite and bounded',()=>{assert.equal(missionProgress(base()),0);const f=base();f.recordingsRecovered=Infinity;assert.equal(missionProgress(f),0);});


test('truthy but non-boolean terminal values cannot bypass the opening objective',()=>{
 const f=base();f.terminalRead='true';
 assert.equal(missionStage(f).id,'diagnostics');
});

test('truthy but non-boolean evidence values cannot unlock engineering',()=>{
 const f=base();f.terminalRead=true;f.evidenceRecovered='yes';
 assert.equal(missionStage(f).id,'evidence');
});

test('malformed engineering and fault containers fail closed at the first unavailable gate',()=>{
 const f=base();f.terminalRead=true;
 f.faults=null;
 assert.equal(missionStage(f).id,'fuse');
 const g=base();g.terminalRead=true;g.faults.fuseInstalled=true;g.engineering=null;
 assert.equal(missionStage(g).id,'auxiliary');
});

test('recording progress never exceeds the normalized required count',()=>{
 const f=completedSystems();f.recordingsRequired=4;f.recordingsRecovered=400;
 const stage=missionStage(f);
 assert.equal(stage.id,'complete');
 assert.equal(stage.progress,4);
 assert.equal(stage.total,4);
 assert.equal(missionProgress(f),1);
});

test('null or malformed mission facts safely return the opening objective',()=>{
 assert.equal(missionStage(null).id,'diagnostics');
 assert.equal(missionStage({}).id,'diagnostics');
});

const completedSystems=()=>{const f=base();f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;f.engineering.relay=true;f.recordingsRecovered=4;f.podRecordRecovered=true;f.incidentArchiveAccessed=true;f.incidentBeats={reviewed:['first-contact','ambush','survival']};f.finalReview={evidenceComplete:true,chronologyComplete:true,debriefComplete:true,galleryPowerComplete:true,postgameFragmentsRecovered:4,postgameFragmentsRequired:4};return f;};
const finalReview=(overrides={})=>({evidenceComplete:false,chronologyComplete:false,debriefComplete:false,galleryPowerComplete:false,postgameFragmentsRecovered:0,postgameFragmentsRequired:4,...overrides});
test('all transmissions recovered do not falsely complete the campaign before final review',()=>{
 const f=completedSystems();f.finalReview=finalReview();
 const stage=missionStage(f);
 assert.equal(stage.id,'investigation');assert.equal(stage.complete,false);assert.equal(stage.progress,0);assert.equal(stage.total,8);
});
test('final investigation progress counts evidence, chronology, debrief, gallery power and archive fragments',()=>{
 const f=completedSystems();f.finalReview=finalReview({evidenceComplete:true,chronologyComplete:true,postgameFragmentsRecovered:2});
 const stage=missionStage(f);
 assert.equal(stage.id,'investigation');assert.equal(stage.progress,4);assert.equal(stage.total,8);assert.equal(missionProgress(f),0.5);
});
test('campaign completion requires every final-review gate and all required fragments',()=>{
 const f=completedSystems();f.finalReview=finalReview({evidenceComplete:true,chronologyComplete:true,debriefComplete:true,galleryPowerComplete:true,postgameFragmentsRecovered:4});
 assert.equal(missionStage(f).id,'complete');assert.equal(missionStage(f).complete,true);assert.equal(missionProgress(f),1);
});
test('missing final-review gates keep the final objective active even with every fragment count claimed',()=>{
 const f=completedSystems();f.finalReview=finalReview({postgameFragmentsRecovered:4});
 assert.equal(missionStage(f).id,'investigation');assert.equal(missionStage(f).complete,false);
});
test('final-review fragment counts are finite and bounded',()=>{
 const f=completedSystems();f.finalReview=finalReview({evidenceComplete:true,chronologyComplete:true,debriefComplete:true,galleryPowerComplete:true,postgameFragmentsRecovered:999,postgameFragmentsRequired:4});
 assert.equal(missionStage(f).id,'complete');
 const g=completedSystems();g.finalReview=finalReview({postgameFragmentsRecovered:Infinity});
 assert.equal(missionStage(g).progress,0);
});

test('the physical gallery archive must be activated before the First Contact sequence begins',()=>{const f=completedSystems();f.incidentArchiveAccessed=false;assert.equal(missionStage(f).id,'incident-archive');f.incidentArchiveAccessed=true;f.incidentBeats={reviewed:[]};assert.equal(missionStage(f).id,'first-contact');});

test('three source-qualified incident reconstruction beats become mandatory after the physical archive terminal',()=>{const f=completedSystems();f.incidentArchiveAccessed=true;f.finalReview=finalReview();f.incidentBeats={reviewed:[]};assert.equal(missionStage(f).id,'first-contact');f.incidentBeats={reviewed:['first-contact']};assert.equal(missionStage(f).id,'ambush');f.incidentBeats={reviewed:['first-contact','ambush']};assert.equal(missionStage(f).id,'survival');f.incidentBeats={reviewed:['first-contact','ambush','survival']};assert.equal(missionStage(f).id,'investigation');});

test('missing incident-beat proof fails closed at First Contact',()=>{const f=completedSystems();delete f.incidentBeats;assert.equal(missionStage(f).id,'first-contact');});
test('out-of-order later incident beats cannot skip First Contact or Ambush',()=>{const f=completedSystems();f.incidentBeats={reviewed:['ambush','survival']};assert.equal(missionStage(f).id,'first-contact');f.incidentBeats={reviewed:['first-contact','survival']};assert.equal(missionStage(f).id,'ambush');});
test('First Contact fieldwork accepts only a contiguous ordered prefix',()=>{const f=completedSystems();f.incidentBeats={reviewed:[]};f.firstContactReview={completed:['location-anchor','time-uncertainty']};const stage=missionStage(f);assert.equal(stage.id,'first-contact');assert.equal(stage.progress,1);assert.match(stage.title,/SUBJECT REFERENCE/);});
test('missing final-review facts cannot silently complete a fully reviewed incident',()=>{const f=completedSystems();delete f.finalReview;const stage=missionStage(f);assert.equal(stage.id,'investigation');assert.equal(stage.complete,false);assert.equal(stage.progress,0);assert.equal(stage.total,8);});
test('missing fragment requirement defaults to the four required archive fragments',()=>{const f=completedSystems();f.finalReview={evidenceComplete:true,chronologyComplete:true,debriefComplete:true,galleryPowerComplete:true,postgameFragmentsRecovered:4};assert.equal(missionStage(f).id,'complete');f.finalReview.postgameFragmentsRecovered=3;assert.equal(missionStage(f).id,'investigation');});


test('missing or malformed legacy recording requirements cannot skip the four mandatory transmissions',()=>{
 for(const invalid of [undefined,null,'four',NaN]){
  const f=completedSystems();f.recordingsRecovered=3;
  if(invalid===undefined)delete f.recordingsRequired;else f.recordingsRequired=invalid;
  const stage=missionStage(f);
  assert.equal(stage.id,'transmissions');
  assert.equal(stage.progress,3);
  assert.equal(stage.total,4);
 }
});

test('legacy saves cannot reduce the mandatory crew transmission count below four',()=>{
 for(const undersized of [0,1,2,3]){
  const f=completedSystems();f.recordingsRecovered=undersized;f.recordingsRequired=undersized;
  const stage=missionStage(f);
  assert.equal(stage.id,'transmissions');
  assert.equal(stage.progress,undersized);
  assert.equal(stage.total,4);
 }
});

test('all four transmissions remain the exact completion threshold when the requirement field is absent',()=>{
 const f=completedSystems();delete f.recordingsRequired;
 f.podRecordRecovered=false;
 f.recordingsRecovered=3;
 assert.equal(missionStage(f).id,'transmissions');
 f.recordingsRecovered=4;
 assert.equal(missionStage(f).id,'pod-record');
});


test('First Contact progress includes all three analysis passes and the physical archive review',()=>{
 const f=base();
 f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;f.engineering.relay=true;
 f.recordingsRecovered=4;f.podRecordRecovered=true;f.incidentArchiveAccessed=true;
 f.incidentBeats={reviewed:[]};
 const passes=['location-anchor','subject-reference','time-uncertainty'];
 for(let count=0;count<=passes.length;count++){
  f.firstContactReview={completed:passes.slice(0,count)};
  const stage=missionStage(f);
  assert.equal(stage.id,'first-contact');
  assert.equal(stage.progress,count);
  assert.equal(stage.total,4);
  assert.equal(stage.complete,false);
 }
});

test('incident reconstruction progress advances from First Contact to Ambush to Survival without resetting',()=>{
 const f=base();
 f.terminalRead=true;f.faults.fuseInstalled=true;f.engineering.auxiliary=true;f.faults.coolantFlow=true;f.engineering.lifeSupport=true;f.engineering.relay=true;
 f.recordingsRecovered=4;f.podRecordRecovered=true;f.incidentArchiveAccessed=true;
 f.firstContactReview={completed:['location-anchor','subject-reference','time-uncertainty']};
 f.incidentBeats={reviewed:['first-contact']};
 let stage=missionStage(f);
 assert.equal(stage.id,'ambush');assert.equal(stage.progress,1);assert.equal(stage.total,3);
 f.incidentBeats={reviewed:['first-contact','ambush']};
 stage=missionStage(f);
 assert.equal(stage.id,'survival');assert.equal(stage.progress,2);assert.equal(stage.total,3);
});
