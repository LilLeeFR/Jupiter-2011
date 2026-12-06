import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildSpacecraft} from '../src/game/WorldBuilder.ts';
import {recordings} from '../src/game/RecordingSystem.ts';
import {resolveStoryGuidance} from '../src/game/StoryCampaignSystem.ts';

const world=buildSpacecraft();
const locate=(predicate)=>world.interactables.find(predicate);
const position=(target)=>target.mesh.getWorldPosition(new THREE.Vector3());
const near=(actual,expected)=>Math.abs(actual-expected)<0.01;

test('every fixed campaign waypoint resolves to a real world interaction target',()=>{
 const cases=[
  ['diagnostics','terminal',undefined,-3.9,-3],
  ['evidence','evidence',undefined,-2.8,-17],
  ['fuse','repair','fuse',11.5,-31.5],
  ['auxiliary','system',undefined,13.8,-34],
  ['coolant','repair','coolant',12.1,-37.5],
  ['life-support','system',undefined,13.8,-34],
  ['relay','system',undefined,13.8,-34]
 ];
 for(const [stage,action,repairId,x,z] of cases){
  const guidance=resolveStoryGuidance(stage,{x:0,z:0});
  assert.ok(guidance.target,stage+' must have a physical waypoint');
  const target=locate(item=>item.action===action&&(repairId===undefined||item.repairId===repairId));
  assert.ok(target,stage+' must have a matching interactable');
  const actual=position(target);
  assert.ok(near(actual.x,x),stage+' target x must match the authored waypoint');
  assert.ok(near(actual.z,z),stage+' target z must match the authored waypoint');
  assert.ok(near(guidance.target.x,actual.x),stage+' guidance x must point to the interaction');
  assert.ok(near(guidance.target.z,actual.z),stage+' guidance z must point to the interaction');
 }
});

test('every listed crew transmission has a matching physical recorder and guidance waypoint',()=>{
 for(const recording of recordings){
  const target=locate(item=>item.action==='recording'&&item.recordingId===recording.id);
  assert.ok(target,recording.id+' must have a world recorder');
  const actual=position(target);
  const guidance=resolveStoryGuidance('transmissions',{x:actual.x,z:actual.z},recordings.filter(item=>item.id!==recording.id).map(item=>item.id));
  assert.equal(guidance.destination.toLowerCase(),recording.title.toLowerCase());
  assert.ok(guidance.target);
  assert.ok(near(guidance.target.x,actual.x),recording.id+' guidance x must point to its recorder');
  assert.ok(near(guidance.target.z,actual.z),recording.id+' guidance z must point to its recorder');
 }
});
