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

test('elevator travel drives a mechanical audio loop and cabin indicator light',async()=>{
 const [main,audio,world]=await Promise.all([
  readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8'),
  readFile(fileURLToPath(new URL('../src/game/AudioManager.ts',import.meta.url)),'utf8'),
  readFile(fileURLToPath(new URL('../src/game/WorldBuilder.ts',import.meta.url)),'utf8')
 ]);
 assert.ok(audio.includes('setElevatorTravel(active:boolean)'));
 assert.ok(main.includes('audio.setElevatorTravel(true)'));
 assert.ok(main.includes('audio.setElevatorTravel(false)'));
 assert.ok(world.includes('new T.PointLight(0x91b9c1,2.1,8,2)'));
});

test('elevator cabin uses eased vertical travel and speed-responsive mechanical audio',async()=>{
 const [main,audio,elevator]=await Promise.all([
  readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8'),
  readFile(fileURLToPath(new URL('../src/game/AudioManager.ts',import.meta.url)),'utf8'),
  readFile(fileURLToPath(new URL('../src/game/DeckElevatorSystem.ts',import.meta.url)),'utf8')
 ]);
 assert.ok(elevator.includes('elevatorEasedProgress(safe.progress)'));
 assert.ok(elevator.includes('export function elevatorTravelSpeed'));
 assert.ok(main.includes('audio.setElevatorTravelSpeed(elevatorTravelSpeed(deckElevator))'));
 assert.ok(audio.includes('setElevatorTravelSpeed(speed:number)'));
 assert.ok(audio.includes('this.elevatorMotor.frequency.setTargetAtTime(43+velocity*5.2'));
 assert.ok(audio.includes('this.elevatorMotorGain.gain.setTargetAtTime(.0035+velocity*.0034'));
});
