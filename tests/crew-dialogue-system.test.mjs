import test from 'node:test';
import assert from 'node:assert/strict';
import {crewDialogue,getCrewDialogue,isCrewDialogueId,restoreDialogueSeen} from '../src/game/CrewDialogueSystem.ts';

test('crew dialogue has unique stable IDs and source-role attributions',()=>{
 const ids=crewDialogue.map(line=>line.id);
 assert.equal(new Set(ids).size,ids.length);
 assert.ok(crewDialogue.every(line=>line.speaker&&line.role&&line.text.length>20));
});
test('crew dialogue lookup returns the selected original adaptation line',()=>{
 const line=getCrewDialogue('capcom-standby');
 assert.equal(line.speaker,'Nicholas Stewart');
 assert.match(line.text,/CAPCOM/);
 assert.equal(isCrewDialogueId('case-auxiliary'),true);
 assert.equal(isCrewDialogueId('invented-id'),false);
});
test('dialogue seen-state restoration filters invalid and duplicate IDs',()=>{
 assert.deepEqual(restoreDialogueSeen(['capcom-standby','bad','capcom-standby','mateo-relay']),['capcom-standby','mateo-relay']);
 assert.deepEqual(restoreDialogueSeen('invalid'),[]);
});

test('early campaign evidence and first-transmission dialogue have distinct persistent IDs',()=>{
 const packet=getCrewDialogue('case-maintenance-case'),first=getCrewDialogue('forrest-first-transmission');
 assert.equal(packet.speaker,'Case D. Baker');assert.equal(first.speaker,'Forrest Waldron');
 assert.match(packet.text,/original fault values/);assert.match(first.text,/missing reply is not proof/);
 assert.equal(isCrewDialogueId('case-maintenance-case'),true);assert.equal(isCrewDialogueId('forrest-first-transmission'),true);
 assert.deepEqual(restoreDialogueSeen(['case-maintenance-case','forrest-first-transmission','case-maintenance-case']),['case-maintenance-case','forrest-first-transmission']);
});
