import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {recordings} from '../src/game/RecordingSystem.ts';
import {resolveStoryGuidance} from '../src/game/StoryCampaignSystem.ts';

const readSource=(path)=>readFile(fileURLToPath(new URL(path,import.meta.url)),'utf8');
const near=(actual,expected)=>Math.abs(actual-expected)<0.01;

test('every fixed campaign waypoint matches a real world interaction target',async()=>{
 const [world,story]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/game/StoryCampaignSystem.ts')]);
 const cases=[
  ['diagnostics','terminal',-3.9,-3,'createInteractionHitbox(scene,-3.9,.3,-3'],
  ['evidence','evidence',-2.8,-17,'createInteractionHitbox(scene,-2.8,-.2,-17'],
  ['fuse','repair',11.5,-31.5,'createInteractionHitbox(scene,11.5,-.1,-31.5'],
  ['auxiliary','system',13.8,-34,'createInteractionHitbox(scene,13.8,.3,-34'],
  ['coolant','repair',12.1,-37.5,'createInteractionHitbox(scene,12.1,.2,-37.5'],
  ['life-support','system',13.8,-34,'createInteractionHitbox(scene,13.8,.3,-34'],
  ['relay','system',13.8,-34,'createInteractionHitbox(scene,13.8,.3,-34']
 ];
 for(const [stage,action,x,z,worldAnchor] of cases){
  const guidance=resolveStoryGuidance(stage,{x:0,z:0});
  assert.ok(guidance.target,stage+' must have a physical waypoint');
  assert.ok(near(guidance.target.x,x)&&near(guidance.target.z,z),stage+' guidance coordinates must match its authored target');
  assert.ok(story.includes('x:'+x+',z:'+z),stage+' target coordinates must remain represented in story guidance source');
  assert.ok(world.includes(worldAnchor),stage+' target coordinates must exist in the playable world');
  const start=world.indexOf(worldAnchor);
  assert.ok(world.slice(start,start+400).includes("action:'"+action+"'"),stage+' physical target must have the expected interaction action');
 }
});

test('the mandatory lower-deck campaign waypoint matches the physical escape-pod checklist station',async()=>{const [world,story]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/game/StoryCampaignSystem.ts')]);const guidance=resolveStoryGuidance('pod-record',{x:0,z:-113});assert.deepEqual(guidance.target,{x:-12.25,z:-172.65});assert.ok(story.includes("x:-12.25,z:-172.65"));assert.ok(world.includes("[-1,-168,'ESCAPE POD BAY','escape']"));assert.ok(world.includes("kind==='escape'?'escape-pod-checklist'"));assert.ok(world.includes('const ix=side*12.25,iz=z-4.65'));assert.ok(world.includes("action:'inspection',name:'Room inspection // '+name"));});
test('each story transmission has a physical recorder at the guidance catalog position',async()=>{
 const [world,story]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/game/StoryCampaignSystem.ts')]);
 const positions={
  'quarters-01':[-8,-9],
  'navigation-01':[8,-9],
  'medical-01':[-8,-31],
  'signal-01':[8,-53]
 };
 for(const recording of recordings){
  const [x,z]=positions[recording.id];
  assert.ok(world.includes("recorder('"+recording.id+"'"),recording.id+' must have a physical recorder');
  assert.ok(story.includes("id:'"+recording.id+"'"),recording.id+' must have a guidance catalog entry');
  assert.ok(world.includes("recorder('"+recording.id+"'")&&world.includes("',"+x+","+z+");"),recording.id+' world placement must match the story catalog');
  const others=recordings.filter(item=>item.id!==recording.id).map(item=>item.id);
  const guidance=resolveStoryGuidance('transmissions',{x,z},others);
  assert.ok(guidance.target,recording.id+' must produce a guidance target');
  assert.ok(near(guidance.target.x,x)&&near(guidance.target.z,z),recording.id+' guidance must lead to its actual recorder');
 }
});

test('maintenance evidence prerequisite is wired through the runtime objective and interaction handlers',async()=>{
 const main=await readSource('../src/main.ts');
 assert.ok(main.includes('evidenceRecovered:logFound'),'mission-stage resolution must use the recovered maintenance case');
 assert.ok(main.includes('repairFault(faults,id,engineering,logFound)'),'physical fuse and coolant repair must receive the evidence prerequisite');
 assert.ok(main.includes('activateCircuit(engineering,circuit,terminalRead,faults,logFound)'),'every circuit activation must receive the evidence prerequisite');
 assert.ok(main.includes("if(!logFound){toast('ACCESS DENIED — RECOVER THE SEALED MAINTENANCE CASE BEFORE ENGINEERING.')"),'the physical engineering panel must explain the blocked story gate');
});

test('runtime mission completion is gated by the full Chapter 5 investigation and post-game archive',async()=>{
 const main=await readSource('../src/main.ts');
 const calls=[...main.matchAll(/missionStage\(\{[^}]*finalReview:\{/g)];
 assert.equal(calls.length,2,'both mission HUD resolvers must use the final-review state');
 for(const fact of ['evidenceComplete:investigationComplete','chronologyComplete:incidentReconstructionComplete','debriefComplete:debriefIsComplete','galleryPowerComplete:galleryPower.complete','postgameFragmentsRecovered:postgameState.recovered.length','postgameFragmentsRequired:postgameFragments.length']){
  assert.ok(main.includes(fact),fact+' must feed the campaign completion gate');
 }
 assert.ok(main.includes("stage.id==='investigation'||stage.id==='complete'"),'Chapter 5 must use the dynamic archive guidance');
});

test('final fragment collection triggers the single-ending cinematic only after all four archive fragments',async()=>{
 const main=await readSource('../src/main.ts');
 const history=await readSource('../src/game/CinematicHistorySystem.ts');
 const start=main.indexOf("$('postgame-collect').addEventListener");
 const end=main.indexOf('function savePostgame()',start);
 const handler=start>=0&&end>start?main.slice(start,end):'';
 assert.ok(handler.includes('postgameComplete(postgameState)'),'fourth fragment must be the completion trigger');
 assert.ok(handler.includes('startNextPendingCutscene()'),'final fragment must request pending ending cinematic playback');
 assert.ok(main.includes('postgameArchiveComplete:postgameComplete(postgameState)'),'runtime resolver must receive the complete archive fact');
 assert.ok(history.includes("['final-archive-ending',archiveSceneSeen&&facts.debriefComplete===true&&facts.postgameArchiveComplete===true]"),'ending cinematic must require both sealed debrief and complete archive state');
 assert.ok(history.includes("facts.incidentReviewReady===true"),'archive reconstruction must wait for completed chronology review');
 assert.ok(main.includes('debriefComplete:debriefIsComplete(debriefState)'),'runtime cinematic facts must independently prove the debrief is sealed');
});

import {missionTimeline} from '../src/game/MissionTimelineSystem.ts';
import {incidentReconstructionComplete,initialIncidentReconstruction,reviewIncidentEvent} from '../src/game/IncidentReconstructionSystem.ts';
import {campaignChapters} from '../src/game/CampaignDirectorSystem.ts';
import {cutsceneCatalog} from '../src/game/CinematicDirectorSystem.ts';

test('full campaign narrative acceptance has five chapters, eleven chronology entries and twelve active cinematic beats plus one legacy definition',()=>{
 assert.deepEqual(campaignChapters.map(chapter=>chapter.number),[1,2,3,4,5]);
 assert.equal(missionTimeline.length,11);
 assert.equal(new Set(missionTimeline.map(event=>event.id)).size,11);
 assert.deepEqual(cutsceneCatalog.slice(0,4).map(scene=>scene.id),['mission-planning','crew-announcement','launch-and-orbit','recovery-opening']);
 assert.equal(cutsceneCatalog.length,13);
 assert.equal(cutsceneCatalog.filter(scene=>scene.id!=='incident-reconstruction').length,12);
 assert.ok(cutsceneCatalog.some(scene=>scene.id==='incident-reconstruction'),'legacy combined scene remains available for save-history migration');
 assert.ok(campaignChapters.every(chapter=>chapter.sourceBasis.length>20));
 assert.ok(missionTimeline.every(event=>event.source.length>0&&['dossier','version-dependent','contradictory'].includes(event.certainty)));
});
test('incident reconstruction cannot advance as complete until all eleven entries are reviewed',()=>{
 let state=initialIncidentReconstruction();
 assert.equal(incidentReconstructionComplete(state),false);
 for(const event of missionTimeline.slice(0,-1))state=reviewIncidentEvent(state,event.id,true);
 assert.equal(state.reviewed.length,10);
 assert.equal(incidentReconstructionComplete(state),false);
 state=reviewIncidentEvent(state,missionTimeline.at(-1).id,true);
 assert.equal(state.reviewed.length,11);
 assert.equal(incidentReconstructionComplete(state),true);
});

test('early campaign physical evidence and first transmission trigger their own contextual crew scenes',async()=>{
 const main=await readSource('../src/main.ts');
 const dialogue=await readSource('../src/game/CrewDialogueSystem.ts');
 const scenes=await readSource('../src/game/CrewSceneSystem.ts');
 assert.ok(main.includes("crewMessage('case-maintenance-case','maintenance-case-recovered')"));
 assert.ok(main.includes("crewMessage('forrest-first-transmission','first-transmission-recovered')"));
 assert.ok(dialogue.includes("id:'case-maintenance-case'")&&dialogue.includes("id:'forrest-first-transmission'"));
 assert.ok(scenes.includes("id:'maintenance-packet-chain'")&&scenes.includes("id:'first-transmission-review'"));
});

test('Chapter 1 terminal read and Chapter 2 life-support event are wired to contextual crew scenes',async()=>{
 const main=await readSource('../src/main.ts');
 const scenes=await readSource('../src/game/CrewSceneSystem.ts');
 const relationships=await readSource('../src/game/CrewRelationshipSystem.ts');
 assert.ok(main.includes("crewMessage('capcom-standby','diagnostics-read')"));
 assert.ok(scenes.includes("id:'diagnostics-channel-check'")&&scenes.includes("id:'life-support-engineering-handoff'"));
 assert.ok(relationships.includes("id:'case-nicholas'")&&relationships.includes("id:'darren-mateo'"));
});

test('physical forensic evidence unlocks paired cross-reference reviews through the exploration journal',async()=>{
 const main=await readSource('../src/main.ts');
 const cross=await readSource('../src/game/ForensicCrossReferenceSystem.ts');
 const html=await readSource('../index.html');
 assert.ok(main.includes("localStorage.getItem('jupiter2011-forensic-crossrefs-v1')"));
 assert.ok(main.includes("localStorage.setItem('jupiter2011-forensic-crossrefs-v1'"));
 assert.ok(main.includes("availableForensicCrossReferences(forensicState.recovered)"));
 assert.ok(main.includes("reviewForensicCrossReference(forensicCrossReferenceState,id,forensicState.recovered)"));
 assert.ok(main.includes("data-cross-reference"));
 assert.equal((cross.match(/id:'[^']+'/g)||[]).length>=6,true);
 assert.ok(html.includes('Six evidence cross-references unlock only after both original records are recovered'));
});

test('runtime environmental survey maps every physical aft room to its own catalog entry',async()=>{
 const [main,world,exploration]=await Promise.all([
  readSource('../src/main.ts'),readSource('../src/game/WorldBuilder.ts'),readSource('../src/game/ExplorationSystem.ts')
 ]);
 assert.ok(main.includes('explorationIdForRoom(room?.name,player.position.z,ventState.active)'));
 for(const [room,id] of [['ARMORY','armory'],['CARGO BAY','cargo-bay'],['SECURITY','security'],['AIRLOCK','airlock'],['ESCAPE POD BAY','escape-pod-bay'],['AUXILIARY POWER','auxiliary-power']]){
  assert.ok(world.includes("'"+room+"'"),room+' must exist as a physical room');
  assert.ok(exploration.includes("'"+room+"':'"+id+"'"),room+' must map to its unique survey record');
 }
});

test('six lower-deck room inspection stations are interactive and journal-backed',async()=>{
 const [world,main,inspection]=await Promise.all([
  readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts'),readSource('../src/game/RoomInspectionSystem.ts')
 ]);
 assert.ok(world.includes("action:'inspection'"));
 assert.ok(world.includes("inspectionId"));
 assert.ok(main.includes("nearby.action==='inspection'&&nearby.inspectionId"));
 assert.ok(main.includes("jupiter2011-room-inspections-v1"));
 assert.ok(main.includes("LOWER-DECK ENVIRONMENTAL INSPECTIONS"));
 for(const [kind,id] of [['armory','armory-rack-audit'],['cargo','cargo-restraint-audit'],['security','security-buffer-audit'],['airlock','airlock-seal-audit'],['escape','escape-pod-checklist'],['power','auxiliary-bus-audit']]){
  assert.ok(world.includes("kind==='"+kind+"'?'"+id+"'"),kind+' inspection station is placed');
  assert.ok(inspection.includes("id:'"+id+"'"),id+' journal entry exists');
 }
});

test('optional lower-deck survey guidance is connected to the live mission HUD',async()=>{
 const [main,html,css,guidance]=await Promise.all([
  readSource('../src/main.ts'),readSource('../index.html'),readSource('../src/style.css'),readSource('../src/game/RoomInspectionGuidanceSystem.ts')
 ]);
 assert.ok(main.includes('resolveRoomInspectionWaypoint'));
 assert.ok(main.includes('inspectionSurveyVisible'));
 assert.ok(main.includes("OPTIONAL LOWER-DECK SURVEY // "));
 assert.ok(main.includes("surveyWaypoint.title.toUpperCase()"));
 assert.ok(main.includes("$('survey-destination').textContent=surveyLine"));
 assert.ok(html.includes('id="survey-objective"'));
 assert.ok(html.includes('id="survey-destination"'));
 assert.ok(css.includes('.survey-objective'));
 assert.ok(guidance.includes("x:-12.25,z:-128.65"));
 assert.ok(guidance.includes("x:12.25,z:-172.65"));
});

test('the aft compartments are physically grouped below the command deck and served by a real elevator cabin',async()=>{const [world,main]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts')]);assert.ok(world.includes("lowerDeckRoot.position.y=-8"));assert.ok(world.includes("vertical-deck-elevator-shaft"));assert.ok(world.includes("vertical-deck-elevator-cabin"));assert.ok(world.includes("upper-elevator-landing-gate"));assert.ok(world.includes("lower-elevator-landing-gate"));assert.ok(world.includes("elevatorUpperGateCollider.active=true" )===false);assert.ok(world.includes("aftRooms.some(room=>room[2]===item.name)"));assert.ok(world.includes("action:'elevator'"));assert.ok(world.includes("elevatorCabin,lowerDeckRoot,elevatorShaft"));assert.ok(main.includes("nearby.action==='elevator'&&nearby.elevatorDeck"));assert.ok(main.includes('elevatorCabin.position.y=ELEVATOR_CABIN_BASE_Y+liftOffset'));assert.ok(main.includes('upperGate.position.x=upperOpen?4.6:0'));assert.ok(main.includes('elevatorLowerGateCollider.active=!lowerOpen'));assert.ok(main.includes('updateWorldChunkVisibility(world.worldChunks,player.position.x,player.position.z,worldDoorStates,player.position.y'));});


test('the source-qualified incident chronology requires an in-world observation-gallery archive station',async()=>{const [world,main,station,story]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts'),readSource('../src/game/IncidentArchiveStationSystem.ts'),readSource('../src/game/StoryCampaignSystem.ts')]);assert.ok(world.includes("action:'incident-archive'"));assert.ok(world.includes('Incident reconstruction terminal'));assert.ok(main.includes("nearby.action==='incident-archive'"));assert.ok(main.includes("jupiter2011-incident-archive-station-v1"));assert.ok(main.includes('activateIncidentArchiveStation(incidentArchiveState,archiveComplete)'));assert.ok(station.includes('archiveComplete!==true'));assert.ok(story.includes("name:'INCIDENT RECONSTRUCTION TERMINAL'"));});

test('three ordered incident reconstruction objectives each resolve to a physical station in an existing render chunk',async()=>{const [world,main]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts')]);const cases=[['first-contact',0,-96.1,"group:galleryGroup"],['ambush',11.2,-54,"room.name==='SIGNAL LAB'"],['survival',-11.2,-123,"room.name==='ARMORY'"]];for(const [id,x,z,anchor] of cases){const guidance=resolveStoryGuidance(id,{x:0,z:0});assert.deepEqual(guidance.target,{x,z});assert.ok(world.includes(anchor),id+' station must attach to its existing room chunk');}assert.ok(world.includes('firstContactBench'),'First Contact analysis consoles must be part of the existing gallery chunk');assert.ok(main.includes("if(nearby.action==='incident-fieldwork'&&nearby.firstContactPassId)"));assert.ok(main.includes("if(nearby.action==='incident-beat'&&nearby.incidentBeatId)"));assert.ok(main.includes('completeIncidentBeat(incidentBeatState,beat)'));});

test('the playable pre-launch route has ordered physical checkpoints in Navigation, Crew Quarters and Command Deck',async()=>{
 const [world,main,module]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts'),readSource('../src/game/CrewEraMissionSystem.ts')]);
 const cases=[['planning-record',13.15,-14.6,"room.name==='NAVIGATION'"],['crew-announcement',-13.15,-14.6,"room.name==='CREW QUARTERS'"],['launch-orbit-record',0,-75.2,"group:deckGroup"]];
 for(const [id,x,z,anchor] of cases){assert.ok(world.includes(anchor),id+' station must attach to its room/deck chunk');assert.ok(world.includes("id:'"+id+"'"),id+' station must exist');assert.ok(module.includes("target:{x:"+x+",z:"+z+"}"),id+' waypoint must match its physical station');}
 assert.ok(main.includes("nearby.action==='crew-era'&&nearby.crewEraId"));assert.ok(main.includes("$('crew-era-preserve').addEventListener"));assert.ok(main.includes("pendingCrewEraObjective=id"));
 assert.ok(main.includes("crewEraComplete:crewEraMissionComplete(crewEraState)"));
 assert.ok(main.includes("crewEraMissionComplete(crewEraState)"));
});


test('recovering a crew transmission refreshes the objective and directional destination together',async()=>{
 const main=await readSource('../src/main.ts');
 const start=main.indexOf("if(nearby.action==='recording'&&nearby.recordingId)");
 const end=main.indexOf("window.addEventListener('keydown'",start);
 assert.ok(start>=0&&end>start,'physical recorder interaction handler must exist');
 const handler=main.slice(start,end);
 assert.ok(handler.includes("foundRecordings.add(id)"),'pickup must preserve the recovered recorder id');
 assert.ok(handler.includes("$('objective').textContent=currentMissionObjective()"),'pickup must refresh the objective instruction');
 assert.ok(handler.includes('updateStoryGuidanceUI()'),'pickup must immediately refresh destination, waypoint and direction from the same recovered evidence state');
 assert.ok(handler.indexOf("foundRecordings.add(id)")<handler.indexOf('updateStoryGuidanceUI()'),'guidance must resolve after the recording is added');
});


test('every major campaign transition refreshes objective and destination guidance immediately',async()=>{
 const main=await readSource('../src/main.ts');
 const terminal=main.slice(main.indexOf("if(nearby.action==='terminal')"),main.indexOf("if(nearby.action==='repair'"));
 assert.ok(terminal.includes("terminalRead=true"));
 assert.ok(terminal.includes('updateStoryGuidanceUI()'),'reading diagnostics must refresh the next objective destination');
 const evidence=main.slice(main.indexOf("if(nearby.action==='evidence')"),main.indexOf("if(nearby.action==='crew-era'"));
 assert.ok(evidence.includes("logFound=true"));
 assert.ok(evidence.includes('updateStoryGuidanceUI()'),'maintenance case recovery must refresh the engineering destination');
 const repair=main.slice(main.indexOf("function activateRepair"),main.indexOf("function activateEngineering"));
 assert.ok(repair.includes('updateStoryGuidanceUI()'),'fuse and coolant repair transitions must refresh destination guidance');
 const engineering=main.slice(main.indexOf("function activateEngineering"),main.indexOf("function renderCalibration"));
 assert.ok(engineering.includes('updateStoryGuidanceUI()'),'auxiliary, life-support and relay transitions must refresh destination guidance');
 const archive=main.slice(main.indexOf("if(nearby.action==='incident-archive')"),main.indexOf("if(nearby.action==='postgame-console')"));
 assert.ok(archive.includes('updateStoryGuidanceUI()'),'archive activation must refresh the First Contact objective and destination');
});


test('final investigation transitions refresh guidance immediately after chronology and debrief state changes',async()=>{
 const main=await readSource('../src/main.ts');
 const debrief=main.slice(main.indexOf("$('debrief-next').addEventListener"),main.indexOf("$('timeline-events').addEventListener"));
 assert.ok(debrief.includes('advanceDebrief('));
 assert.ok(debrief.includes('persistPostgameUnlock()'));
 assert.ok(debrief.includes('renderDebrief();updateStoryGuidanceUI()'),'debrief step changes must refresh the current objective and next destination');
 assert.ok(debrief.includes('startNextPendingCutscene()'),'entering the assessment step must immediately request the newly eligible archive reconstruction cinematic');
 const chronology=main.slice(main.indexOf("$('timeline-events').addEventListener"),main.indexOf("$('investigation-open-inventory').addEventListener"));
 assert.ok(chronology.includes('saveIncidentReconstruction()'));
 assert.ok(chronology.includes('renderTimeline();updateStoryGuidanceUI()'),'each chronology review, especially the final entry, must refresh guidance');
});

test('observation array power completion refreshes the next archive destination',async()=>{
 const main=await readSource('../src/main.ts');
 const handler=main.slice(main.indexOf('function applyGalleryCircuit'),main.indexOf('function renderTimeline'));
 assert.ok(handler.includes('saveGalleryPower()'));
 assert.ok(handler.includes('renderGalleryConsole();updateStoryGuidanceUI()'),'array completion must move guidance from the power console to the next archive fragment immediately');
});

test('post-incident fragment recovery refreshes the next destination and epilogue progression',async()=>{
 const main=await readSource('../src/main.ts');
 const collect=main.slice(main.indexOf("$('postgame-collect').addEventListener"),main.indexOf('function savePostgame'));
 assert.ok(collect.includes('recoverPostgameFragment('));
 assert.ok(collect.includes('savePostgame()'));
 assert.ok(collect.includes('renderPostgame(id);updateStoryGuidanceUI()'),'fragment recovery must immediately select the next uncollected destination');
 assert.ok(collect.includes('if(postgameComplete(postgameState))startNextPendingCutscene()'),'the final archive fragment must preserve pending ending progression');
 const consoleAction=main.slice(main.indexOf("if(nearby.action==='postgame-console')"),main.indexOf("if(nearby.action==='postgame'"));
 assert.ok(consoleAction.includes('persistPostgameUnlock();updateStoryGuidanceUI()'),'opening the unlocked archive must refresh the objective from the new archive state');
});


test('startup warns when separately persisted chronology or debrief JSON is damaged instead of silently resetting it',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {fileURLToPath}=await import('node:url');
 const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.ok(source.includes('let storyPersistenceDamaged=false;'));
 for(const marker of [
  'catch{storyPersistenceDamaged=true;}let incidentReconstruction',
  'catch{storyPersistenceDamaged=true;incidentReconstruction=initialIncidentReconstruction();}',
  'catch{storyPersistenceDamaged=true;incidentArchiveState=initialIncidentArchiveStation();}',
  'catch{storyPersistenceDamaged=true;incidentBeatState=initialIncidentBeatState();}',
  'catch{storyPersistenceDamaged=true;firstContactReviewState=initialFirstContactReview();}',
  'catch{storyPersistenceDamaged=true;crewEraState=initialCrewEraMission();}',
  'catch{storyPersistenceDamaged=true;galleryPower=initialGalleryPower();}',
  'catch{storyPersistenceDamaged=true;postgameState=initialPostgame();}'
 ])assert.ok(source.includes(marker),marker);
 assert.ok(source.includes('CAMPAIGN INVESTIGATION DATA IS DAMAGED.'));
 assert.ok(source.includes('AFFECTED REVIEW PROGRESS WAS SAFELY RESET'));
});

test('parseable but structurally invalid gallery and postgame records trigger the campaign persistence warning',async()=>{
 const source=await readSource('../src/main.ts');
 assert.ok(source.includes('isValidGalleryPowerRecord(value)'));
 assert.ok(source.includes('isValidPostgameRecord(value,debriefIsComplete(debriefState),galleryPower.complete)'));
 assert.ok(source.includes('if(!isValidGalleryPowerRecord(value))storyPersistenceDamaged=true'));
 assert.ok(source.includes('if(!isValidPostgameRecord(value,debriefIsComplete(debriefState),galleryPower.complete))storyPersistenceDamaged=true'));
 assert.ok(source.includes("localStorage.getItem('jupiter2011-gallery-power-v1')"));
 assert.ok(source.includes("localStorage.getItem('jupiter2011-postgame-v1')"));
});


test('parseable but structurally invalid debrief storage triggers the campaign persistence warning',async()=>{
 const main=await readSource('../src/main.ts');
 const debrief=await readSource('../src/game/DebriefSystem.ts');
 assert.ok(main.includes("localStorage.getItem('jupiter2011-debrief-v1')"));
 assert.ok(main.includes('if(!isValidDebriefRecord(value))storyPersistenceDamaged=true'));
 assert.ok(main.includes('debriefState=restoreDebrief(value)'));
 assert.ok(debrief.includes('export function isValidDebriefRecord(value:unknown):value is DebriefState'));
 assert.ok(main.includes('CAMPAIGN INVESTIGATION DATA IS DAMAGED.'));
});


test('parseable but structurally invalid chronology storage triggers the campaign persistence warning',async()=>{
 const main=await readSource('../src/main.ts');
 const reconstruction=await readSource('../src/game/IncidentReconstructionSystem.ts');
 assert.ok(main.includes("localStorage.getItem('jupiter2011-incident-reconstruction-v1')"));
 assert.ok(main.includes('if(!isValidIncidentReconstructionRecord(value))storyPersistenceDamaged=true'));
 assert.ok(main.includes('incidentReconstruction=restoreIncidentReconstruction(value)'));
 assert.ok(reconstruction.includes('export function isValidIncidentReconstructionRecord(value:unknown):value is IncidentReconstructionState'));
 assert.ok(main.includes('CAMPAIGN INVESTIGATION DATA IS DAMAGED.'));
});


test('backup importer requires the validated core campaign envelope before replacement',async()=>{
 const backup=await readSource('../src/game/SaveBackupSystem.ts');
 const validator=await readSource('../src/game/SaveValidationSystem.ts');
 assert.ok(backup.includes("entries['jupiter2011-save-v1']"));
 assert.ok(backup.includes('if(!validateSaveEnvelope(parsedSave))return null'));
 assert.ok(backup.includes("import {validateSaveEnvelope} from './SaveValidationSystem.ts'"));
 assert.ok(validator.includes('export function validateSaveEnvelope(value:unknown)'));
});


test('upper transit spine floor, ceiling and long service runs are split to local corridor chunk lengths',async()=>{
 const source=await readSource('../src/game/WorldBuilder.ts');
 assert.ok(source.includes('const upperSpineSegments=splitWorldSpineSegments(-70,10,12)'));
 assert.ok(source.includes('segment.length,0,-1.65,segment.centerZ,floor,true'));
 assert.ok(source.includes('segment.length,0,4.05,segment.centerZ,trim'));
 assert.ok(source.includes('segment.length,side*4.52,3.58,segment.centerZ,pipe'));
 assert.ok(source.includes('segment.length,side*4.38,3.4,segment.centerZ,trim'));
 assert.ok(source.includes('new T.CylinderGeometry(.075,.075,segment.length,10)'));
 assert.ok(!source.includes('box(10.3,.35,82'));
 assert.ok(!source.includes('new T.CylinderGeometry(.075,.075,80'));
});


test('lower-deck long side-wall runs are split at the six local corridor chunk boundaries',async()=>{
 const source=await readSource('../src/game/WorldBuilder.ts');
 assert.ok(source.includes('lowerWallRun(side,end,start)'));
 assert.ok(source.includes('lowerWallRun(side,-180,start)'));
 assert.ok(source.includes('function lowerWallRun(side:number,minZ:number,maxZ:number)'));
 assert.ok(source.includes('splitWorldSpineSegments(minZ,maxZ,12,-182)'));
 assert.ok(source.includes('new T.Box3().setFromCenterAndSize(new T.Vector3(side*5.12,1.15,(minZ+maxZ)/2)'));
 assert.ok(source.includes('colliders.push({box:bounds,active:true})'));
 assert.ok(!source.includes('splitWorldSpineSegments(end,start,12,-182))box(.35,5.7'));

 assert.ok(!source.includes('const len=start-end;if(len>.1)box(.35,5.7,len,side*5.12'));
});


test('upper and lower corridor geometry share one half-open chunk ownership rule',async()=>{
 const [world,builder]=await Promise.all([readSource('../src/game/WorldChunkSystem.ts'),readSource('../src/game/WorldBuilder.ts')]);
 assert.ok(world.includes('export function worldChunkIndexAt(positionZ:number,chunks:readonly {minZ:number;maxZ:number}[]):number'));
 assert.ok(builder.includes('worldChunkIndexAt(z,aftServiceCorridorGroups)'));
 assert.ok(builder.includes('worldChunkIndexAt(z,corridorGroups)'));
 assert.ok(!builder.includes('z>=chunk.minZ&&z<=chunk.maxZ'));
 assert.ok(!builder.includes('z===10?corridorGroups'));
});


test('engineering coolant steam uses room-local coordinates and is parented to its door-aware room chunk',async()=>{
 const [world,main]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts')]);
 assert.ok(world.includes('coolantSteam.position.set(12.1,.05,-37.5)'));
 assert.ok(world.includes("roomGroups.find(item=>item.name==='ENGINEERING')"));
 assert.ok(world.includes('engineeringRoomGroup.group.add(coolantSteam)'));
 assert.ok(main.includes('setXYZ(i,Math.sin(steamTime*.8+i*2.4)*.22,phase*1.45,Math.cos(steamTime*.8+i*2.4)*.22)'));
 assert.ok(main.includes('shouldUpdateChunkEffect(world.coolantSteam.visible,!!world.coolantSteam.parent?.visible)'));
});


test('crew apparitions are owned by their door-aware room chunks and pause hidden-room animation work',async()=>{
 const [world,main]=await Promise.all([readSource('../src/game/WorldBuilder.ts'),readSource('../src/main.ts')]);
 assert.ok(world.includes('for(const apparition of crewApparitions){const room=roomGroups.find(item=>Math.abs(apparition.baseX)>5.2&&Math.abs(apparition.baseX)<15.6&&Math.abs(apparition.baseZ-item.z)<=7.25);if(room){scene.remove(apparition.group);room.group.add(apparition.group);}}'));
 assert.ok(main.includes('if(!apparition.group.parent?.visible){crewAnimationBudgets.delete(apparition.id);if(age!==undefined)crewEchoAges.set(apparition.id,age+dt);apparition.group.visible=false;continue;}'));
 assert.ok(main.includes('const animationBudget=advanceAnimationBudget(crewAnimationBudgets.get(apparition.id)'));
});


test('hidden observation-gallery and engineering chunks skip per-frame dynamic light intensity writes',async()=>{
 const main=await readSource('../src/main.ts');
 assert.ok(main.includes('if(world.galleryLight.parent?.visible){world.galleryLight.intensity=galleryPower.complete?12:1.1;for(const lamp of world.galleryEmergencyLights)lamp.intensity=galleryPower.complete?.12:1.1;}'));
 assert.ok(main.includes('if(world.coolantAlarmLight.parent?.visible){world.coolantAlarmLight.intensity=faults.coolantFlow?0:1.1+Math.sin(performance.now()/180)*.8;}'));
 assert.ok(main.includes('world.galleryLight.intensity=galleryPower.complete?12:1.1;'));
 assert.ok(main.includes('world.coolantAlarmLight.intensity=faults.coolantFlow?0:1.1+Math.sin(performance.now()/180)*.8;'));
});


test('open pressure doors do not retain distant room chunks outside the authored prewarm radius',async()=>{
 const world=await readSource('../src/game/WorldChunkSystem.ts');
 assert.ok(world.includes('an open door never pins a distant chunk active'));
 assert.ok(world.includes('export function shouldRenderWorldChunk(chunk:WorldChunkDescriptor,playerX:number,playerZ:number,_doors:readonly WorldDoorState[]'));
 assert.ok(!world.includes('const doorOpen=doors.some('));
 assert.ok(world.includes('dx*dx+dz*dz<=radius*radius'));
});
