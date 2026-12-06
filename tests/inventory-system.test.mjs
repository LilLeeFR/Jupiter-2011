import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeInventory,canDiscardInventoryEntry} from '../src/game/InventorySystem.ts';
const medkit={id:'medical-kit',name:'Medical Kit',description:'Restores health.',category:'medical',quantity:2,slotCost:1,essential:false,usage:'Use when injured.'};
const evidence={id:'flight-recorder',name:'Flight Recorder',description:'Recovered mission evidence.',category:'evidence',quantity:1,slotCost:0,essential:true,usage:'Review in the investigation archive.'};

test('inventory counts carried supplies against finite slot capacity',()=>{const s=summarizeInventory([medkit],8);assert.equal(s.slotsUsed,2);assert.equal(s.slotsRemaining,6);assert.equal(s.overCapacity,false);});
test('essential evidence does not consume carry slots',()=>{const s=summarizeInventory([medkit,evidence],8);assert.equal(s.slotsUsed,2);assert.equal(s.entries.length,2);});
test('weapon and ammunition slot costs scale with quantity',()=>{const s=summarizeInventory([{...medkit,id:'sidearm',category:'weapon',quantity:1,slotCost:2},{...medkit,id:'ammo',category:'ammunition',quantity:6,slotCost:1}],8);assert.equal(s.slotsUsed,8);assert.equal(s.slotsRemaining,0);});
test('over-capacity loadouts are reported without silently deleting items',()=>{const s=summarizeInventory([{...medkit,quantity:7}],6);assert.equal(s.overCapacity,true);assert.equal(s.slotsUsed,7);assert.equal(s.entries[0].quantity,7);});
test('malformed entries and unknown categories are ignored',()=>{const s=summarizeInventory([null,{}, {...medkit,category:'unknown'}, {...medkit,quantity:NaN}],8);assert.equal(s.entries.length,0);});
test('quantities and slot costs are safely bounded',()=>{const s=summarizeInventory([{...medkit,quantity:2000,slotCost:99}],8);assert.equal(s.entries[0].quantity,999);assert.equal(s.entries[0].slotCost,8);});
test('capacity input is finite and nonnegative',()=>{assert.equal(summarizeInventory([medkit],-4).capacity,0);assert.equal(summarizeInventory([medkit],NaN).capacity,8);});
test('medical supplies can be discarded when not mission critical',()=>{assert.equal(canDiscardInventoryEntry(medkit),true);});
test('evidence, documents and mission items cannot be discarded',()=>{for(const category of ['evidence','document','mission'])assert.equal(canDiscardInventoryEntry({...evidence,category}),false);});
test('inventory summary does not mutate source entries',()=>{const source=[{...medkit}];const before=structuredClone(source);summarizeInventory(source);assert.deepEqual(source,before);});
