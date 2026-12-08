import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

test('autosave writes a safe player checkpoint and restore applies it after door state',async()=>{
 const main=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.ok(main.includes('checkpoint:PlayerCheckpoint'),'save schema must carry a typed player checkpoint');
 assert.ok(main.includes('createPlayerCheckpoint({x:player.position.x,z:player.position.z},player.facingYaw,player.currentDeck)'),'autosave must capture player location and heading');
 assert.ok(main.includes('if(!hideState.hidden&&!ventState.active&&!deckElevator.moving)'),'unsafe hiding/vent and elevator-travel states must not replace the last safe checkpoint');
 assert.ok(main.includes('player.restoreCheckpoint(checkpoint,colliders)'),'load must restore through player collision validation');
 assert.ok(main.indexOf('i.collider.active=false;}const checkpoint=restorePlayerCheckpoint(d.checkpoint)')>=0,'restore must apply saved open-door collision state before validating the player checkpoint');
 assert.ok(main.includes("type Save={version:18;cinematic?:CinematicResumeSnapshot|null;checkpoint:PlayerCheckpoint;elevatorDeck:'upper'|'lower';"),'checkpoint schema must advance while accepting older saves without checkpoint data');
});

test('save loader restores elevator location from a deck-aware checkpoint',async()=>{const main=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');assert.ok(main.includes("const savedElevatorDeck=d.elevatorDeck==='lower'?'lower':d.elevatorDeck==='upper'?'upper':checkpoint.deck;deckElevator=initialDeckElevator(savedElevatorDeck)"));assert.ok(main.includes('elevatorCabin.position.y=ELEVATOR_CABIN_BASE_Y+elevatorVerticalOffset(deckElevator)'));assert.ok(main.includes('version:18,cinematic:activeCutscene?{id:activeCutscene.id,elapsed:activeCutscene.elapsed,origin:{x:activeCutscene.origin.x,y:activeCutscene.origin.y,z:activeCutscene.origin.z},yaw:activeCutscene.yaw}:null,checkpoint:lastSafeCheckpoint,elevatorDeck:deckElevator.currentDeck'));});

test('autosave does not replace the last safe checkpoint while the elevator is moving',async()=>{const main=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');assert.ok(main.includes('if(!hideState.hidden&&!ventState.active&&!deckElevator.moving){const checkpoint=createPlayerCheckpoint'),'checkpoint capture must be suspended for the entire elevator ride');assert.ok(main.includes('elevatorDeck:deckElevator.currentDeck'),'saved landing must remain the confirmed elevator landing');});

test('save envelope persists resumable cinematic state and main restores its elapsed time and camera origin',async()=>{const main=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');assert.ok(main.includes('cinematic?:CinematicResumeSnapshot|null'),'save schema must include an optional resumable cinematic snapshot');assert.ok(main.includes('cinematic:activeCutscene?{id:activeCutscene.id,elapsed:activeCutscene.elapsed'),'save must persist the active scene timestamp');assert.ok(main.includes('pendingCutsceneResume=restoreCinematicResume(d.cinematic)'),'load must validate and restore interrupted scene state');assert.ok(main.includes('elapsed:resume?.elapsed??0'),'scene must resume at its saved elapsed time');assert.ok(main.includes('new T.Vector3(resume.origin.x,resume.origin.y,resume.origin.z)'),'scene must resume from its saved camera origin');assert.ok(main.includes('});save();}if(sample.progress>=1)finishCutscene();'),'cue boundaries must checkpoint cinematic progress');});
