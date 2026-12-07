import test from 'node:test';
import assert from 'node:assert/strict';
import {crewMemoryEntries} from '../src/game/CrewMemorySystem.ts';
import {forensicEntries} from '../src/game/ForensicEvidenceSystem.ts';
import {resolveCrewMemoryForensicContext,resolveForensicCrewMemoryContext,canOpenForensicCrewMemory} from '../src/game/CrewMemoryForensicContextSystem.ts';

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


test('reverse forensic-to-memory context stays hidden until both records are recovered',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 assert.equal(resolveForensicCrewMemoryContext('quarters-manifest',['quarters-manifest'],[]),null);
 assert.equal(resolveForensicCrewMemoryContext('quarters-manifest',[],['case-memory']),null);
});
test('each recovered forensic record resolves only memories from its own compartment',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 for(const record of forensicEntries){
  const same=crewMemoryEntries.filter(memory=>memory.location===record.location);
  if(!same.length){
   assert.equal(resolveForensicCrewMemoryContext(record.id,[record.id],[]),null);
   continue;
  }
  assert.equal(same.length,2);
  const result=resolveForensicCrewMemoryContext(record.id,[record.id],same.map(memory=>memory.id));
  assert.deepEqual(result?.memories.map(memory=>memory.id),same.map(memory=>memory.id));
 }
});
test('partial memory recovery reveals only the matching recovered personal record',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 const result=resolveForensicCrewMemoryContext('quarters-manifest',['quarters-manifest'],['case-memory']);
 assert.deepEqual(result?.memories.map(memory=>memory.id),['case-memory']);
});
test('a memory from another compartment cannot be exposed by a forensic record',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 assert.equal(resolveForensicCrewMemoryContext('quarters-manifest',['quarters-manifest'],['forrest-memory']),null);
 assert.equal(resolveForensicCrewMemoryContext('navigation-buffer',['navigation-buffer'],['case-memory']),null);
});
test('invalid or unrecovered forensic identifiers cannot reveal personal memories',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 assert.equal(resolveForensicCrewMemoryContext('bad-id',['bad-id'],['case-memory']),null);
 assert.equal(resolveForensicCrewMemoryContext(null,['quarters-manifest'],['case-memory']),null);
 assert.equal(resolveForensicCrewMemoryContext('quarters-manifest',['bad-id'],['case-memory']),null);
});
test('invalid memory identifiers are ignored by the reverse resolver',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 assert.equal(resolveForensicCrewMemoryContext('quarters-manifest',['quarters-manifest'],['bad-id',null]),null);
});
test('reverse context explicitly limits the relationship to location',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 const result=resolveForensicCrewMemoryContext('signal-spectrum',['signal-spectrum'],['joseph-memory']);
 assert.ok(result);
 assert.match(result.heading,/SAME COMPARTMENT/);
 assert.match(result.caveat,/LOCATION MATCH ONLY/);
 assert.match(result.caveat,/not a verified time, author, action, or cause/);
 assert.match(result.caveat,/independent/);
});
test('reverse resolver does not mutate discovery lists or source catalogs',async()=>{
 const {resolveForensicCrewMemoryContext}=await import('../src/game/CrewMemoryForensicContextSystem.ts');
 const memories=['case-memory'],forensics=['quarters-manifest'];
 const memoryIds=crewMemoryEntries.map(memory=>memory.id),forensicIds=forensicEntries.map(record=>record.id);
 resolveForensicCrewMemoryContext('quarters-manifest',forensics,memories);
 assert.deepEqual(memories,['case-memory']);assert.deepEqual(forensics,['quarters-manifest']);
 assert.deepEqual(crewMemoryEntries.map(memory=>memory.id),memoryIds);
 assert.deepEqual(forensicEntries.map(record=>record.id),forensicIds);
});


test('forensic archive memory links open only independently recovered same-compartment memories',()=>{
 assert.equal(canOpenForensicCrewMemory('quarters-manifest','case-memory',['quarters-manifest'],['case-memory']),true);
 assert.equal(canOpenForensicCrewMemory('quarters-manifest','case-memory',[],['case-memory']),false);
 assert.equal(canOpenForensicCrewMemory('quarters-manifest','case-memory',['quarters-manifest'],[]),false);
 assert.equal(canOpenForensicCrewMemory('quarters-manifest','forrest-memory',['quarters-manifest'],['forrest-memory']),false);
 assert.equal(canOpenForensicCrewMemory('armory-log','case-memory',['armory-log'],['case-memory']),false);
 assert.equal(canOpenForensicCrewMemory('unknown','case-memory',['unknown'],['case-memory']),false);
});

test('forensic archive memory links are limited to memories actually returned by the reverse resolver',()=>{
 const resolved=resolveForensicCrewMemoryContext('quarters-manifest',['quarters-manifest'],['case-memory','forrest-memory','case-memory-02']);
 assert.deepEqual(resolved?.memories.map(memory=>memory.id),['case-memory','case-memory-02']);
 assert.equal(canOpenForensicCrewMemory('quarters-manifest','forrest-memory',['quarters-manifest'],['case-memory','forrest-memory']),false);
});
