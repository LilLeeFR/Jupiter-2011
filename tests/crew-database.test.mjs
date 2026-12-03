import test from 'node:test';
import assert from 'node:assert/strict';
import {crewRoster,getCrewRecord} from '../src/game/CrewSystem.ts';

test('selected dossier contains five flight crew and one ground controller',()=>{
  assert.equal(crewRoster.length,6);
  assert.equal(crewRoster.filter(c=>c.location==='Earth / Mission Control').length,1);
  assert.equal(new Set(crewRoster.map(c=>c.role)).size,6);
});
test('dossier preserves unresolved character statuses',()=>{
  assert.match(getCrewRecord('case').status,/SURVIVED/);
  assert.match(getCrewRecord('forrest').status,/PRESUMED DEAD/);
  assert.match(getCrewRecord('mateo').status,/MISSING/);
  assert.match(getCrewRecord('joseph').status,/DISPUTED/);
  assert.match(getCrewRecord('darren').status,/PRESUMED DEAD/);
  assert.match(getCrewRecord('nicholas').status,/ON THE GROUND/);
});
test('each creator association is explicitly fictionalized',()=>{
  for(const c of crewRoster)assert.ok(c.alias.length>0);
});
