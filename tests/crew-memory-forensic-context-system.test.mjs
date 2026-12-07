import test from 'node:test';
import assert from 'node:assert/strict';
import {crewMemoryEntries} from '../src/game/CrewMemorySystem.ts';
import {forensicEntries} from '../src/game/ForensicEvidenceSystem.ts';
import {resolveCrewMemoryForensicContext} from '../src/game/CrewMemoryForensicContextSystem.ts';

test('a memory-to-forensic link stays hidden until both records are recovered',()=>{
 assert.equal(resolveCrewMemoryForensicContext('case-memory',['case-memory'],[]),null);
 assert.equal(resolveCrewMemoryForensicContext('case-memory',[],['quarters-manifest']),null);
 assert.equal(resolveCrewMemoryForensicContext('case-memory',[],[]),null);
});

test('each crew memory links only to a separately recovered record in the same compartment',()=>{
 for(const memory of crewMemoryEntries){
  const sameLocation=forensicEntries.find(record=>record.location===memory.location);
  assert.ok(sameLocation,'expected a source record for '+memory.location);
  const result=resolveCrewMemoryForensicContext(memory.id,[memory.id],[sameLocation.id]);
  assert.ok(result);
  assert.deepEqual(result.records.map(record=>record.id),[sameLocation.id]);
 }
});

test('both personal memories from one crew member compartment resolve to that same location record',()=>{
 for(const location of new Set(crewMemoryEntries.map(item=>item.location))){
  const memories=crewMemoryEntries.filter(item=>item.location===location);
  const record=forensicEntries.find(item=>item.location===location);
  assert.equal(memories.length,2);
  assert.ok(record);
  for(const memory of memories){
   const result=resolveCrewMemoryForensicContext(memory.id,[memory.id],[record.id]);
   assert.deepEqual(result?.records.map(item=>item.id),[record.id]);
  }
 }
});

test('a recovered record from a different compartment never creates a link',()=>{
 assert.equal(resolveCrewMemoryForensicContext('case-memory',['case-memory'],['navigation-buffer']),null);
 assert.equal(resolveCrewMemoryForensicContext('forrest-memory',['forrest-memory'],['quarters-manifest']),null);
});

test('only valid forensic identifiers can contribute a location match',()=>{
 assert.equal(resolveCrewMemoryForensicContext('case-memory',['case-memory'],['bad-id']),null);
 assert.equal(resolveCrewMemoryForensicContext('case-memory',['case-memory'],[null,'unknown']),null);
});

test('unknown and unrecovered memory identifiers cannot reveal context',()=>{
 assert.equal(resolveCrewMemoryForensicContext('unknown',['unknown'],['quarters-manifest']),null);
 assert.equal(resolveCrewMemoryForensicContext(null,['case-memory'],['quarters-manifest']),null);
});

test('context language states location-only relationship without asserting causation or authorship',()=>{
 const result=resolveCrewMemoryForensicContext('joseph-memory',['joseph-memory'],['signal-spectrum']);
 assert.ok(result);
 assert.match(result.heading,/SAME COMPARTMENT/);
 assert.match(result.caveat,/LOCATION MATCH ONLY/);
 assert.match(result.caveat,/does not establish/);
 assert.match(result.caveat,/same person/);
 assert.match(result.caveat,/independent/);
});

test('resolver does not mutate discovery arrays or source catalogs',()=>{
 const memories=['case-memory'],forensics=['quarters-manifest'];
 const memoryCatalog=crewMemoryEntries.map(item=>item.id),forensicCatalog=forensicEntries.map(item=>item.id);
 resolveCrewMemoryForensicContext('case-memory',memories,forensics);
 assert.deepEqual(memories,['case-memory']);
 assert.deepEqual(forensics,['quarters-manifest']);
 assert.deepEqual(crewMemoryEntries.map(item=>item.id),memoryCatalog);
 assert.deepEqual(forensicEntries.map(item=>item.id),forensicCatalog);
});
