import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

test('both elevator landing call panels and cabin controls require auxiliary power',async()=>{
 const world=await readFile(fileURLToPath(new URL('../src/game/WorldBuilder.ts',import.meta.url)),'utf8');
 for(const name of ['Elevator cabin controls','Upper-deck elevator call panel','Lower-deck elevator call panel']){
  const target=world.slice(world.indexOf("name:'"+name+"'"),world.indexOf("name:'"+name+"'")+260);
  assert.ok(target.includes('requiresAuxiliary:true'),name+' must have a power interlock');
 }
});

test('elevator interaction refuses operation until auxiliary distribution is restored',async()=>{
 const main=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.ok(main.includes("nearby.requiresAuxiliary&&!engineering.auxiliary"));
 assert.ok(main.includes('ELEVATOR POWER INTERLOCK'));
 assert.ok(main.indexOf("nearby.requiresAuxiliary&&!engineering.auxiliary")<main.indexOf("const requestedDeck=nearby.elevatorDeck"));
});
