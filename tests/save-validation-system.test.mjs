import test from 'node:test';
import assert from 'node:assert/strict';
import {validateSaveEnvelope} from '../src/game/SaveValidationSystem.ts';
const valid=()=>({version:17,started:true,power:false,engineering:{auxiliary:false,lifeSupport:false,relay:false},faults:{fuseInstalled:false,coolantFlow:false},pressureBreach:{sealed:false},atmosphere:{reserve:100},survival:{health:100},enemy:{mode:'dormant'},checkpoint:{x:0,z:8,yaw:0,deck:'upper'},dialogueSeen:[],cutscenesSeen:[],foundRecordings:[],openDoors:[]});
test('accepts a complete current campaign save',()=>assert.equal(validateSaveEnvelope(valid())?.version,17));
test('retains compatibility with version-16 saves without a deck field',()=>{const save=valid();save.version=16;save.checkpoint={x:0,z:8,yaw:0};assert.equal(validateSaveEnvelope(save)?.version,16);});
test('retains compatibility with version-15 saves without newer optional fields',()=>{const save=valid();save.version=15;delete save.checkpoint;assert.equal(validateSaveEnvelope(save)?.version,15);});
test('rejects non-object, null and array save roots',()=>{for(const value of [null,undefined,[], 'bad', 4])assert.equal(validateSaveEnvelope(value),null);});
test('rejects missing or non-boolean campaign start state',()=>{for(const started of [undefined,null,0,'true']){const save=valid();save.started=started;assert.equal(validateSaveEnvelope(save),null);}});
test('rejects unknown, future, fractional and string save versions',()=>{for(const version of [undefined,14,18,16.5,'17']){const save=valid();save.version=version;assert.equal(validateSaveEnvelope(save),null);}});
test('rejects malformed progression arrays instead of iterating strings or objects',()=>{for(const key of ['dialogueSeen','cutscenesSeen','foundRecordings']){const save=valid();save[key]={};assert.equal(validateSaveEnvelope(save),null);}});
test('rejects non-string identifiers inside progression arrays',()=>{for(const key of ['dialogueSeen','cutscenesSeen','foundRecordings']){const save=valid();save[key]=['valid',7];assert.equal(validateSaveEnvelope(save),null);}});
test('rejects malformed open-door collections',()=>{for(const doors of ['door-a',{door:true},[1]]){const save=valid();save.openDoors=doors;assert.equal(validateSaveEnvelope(save),null);}});
test('rejects malformed optional boolean flags',()=>{for(const key of ['power','medkitFound','batteryCellFound','logFound','terminalRead']){const save=valid();save[key]='yes';assert.equal(validateSaveEnvelope(save),null);}});
test('rejects malformed state containers before any state can be applied',()=>{for(const key of ['engineering','faults','pressureBreach','atmosphere','survival','enemy','checkpoint']){const save=valid();save[key]='corrupt';assert.equal(validateSaveEnvelope(save),null);}});
test('does not mutate valid input while validating',()=>{const save=valid();const before=structuredClone(save);assert.deepEqual(validateSaveEnvelope(save),before);});
test('main loader validates parsed data before applying campaign state',async()=>{const {readFile}=await import('node:fs/promises');const {fileURLToPath}=await import('node:url');const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');assert.ok(source.includes("import {validateSaveEnvelope} from './game/SaveValidationSystem';"));assert.ok(source.includes('const d=validateSaveEnvelope(parsed) as Partial<Save>|null;'));assert.ok(source.includes("SAVE DATA IS INCOMPATIBLE OR DAMAGED."));});

test('rejects malformed deck identifiers in a version-17 checkpoint',()=>{const save=valid();save.checkpoint.deck='reactor';assert.equal(validateSaveEnvelope(save),null);});
