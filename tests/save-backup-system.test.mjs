import test from 'node:test';
import assert from 'node:assert/strict';
import {createSaveBackup,parseSaveBackup,collectSaveEntries,replaceSaveEntries,SAVE_BACKUP_FORMAT,SAVE_BACKUP_MAX_BYTES,SAVE_BACKUP_VERSION} from '../src/game/SaveBackupSystem.ts';

const validSave=()=>JSON.stringify({version:18,started:true,elevatorDeck:'upper',checkpoint:{x:0,z:8,yaw:0,deck:'upper'}});
const storage=(initial={})=>{
 const values=new Map(Object.entries(initial));
 let failNextSet=false,failSetAt=Infinity,setCalls=0,failNextRemove=false,failNextRead=false;
 return {
  get length(){return values.size;},
  key(index){return [...values.keys()][index]??null;},
  getItem(key){if(failNextRead){failNextRead=false;throw new Error('read denied');}return values.get(key)??null;},
  setItem(key,value){setCalls++;if(failNextSet||setCalls===failSetAt){failNextSet=false;throw new Error('quota');}values.set(key,String(value));},
  removeItem(key){if(failNextRemove){failNextRemove=false;throw new Error('storage denied');}values.delete(key);},
  snapshot(){return Object.fromEntries(values);},
  failSet(){failNextSet=true;},
  failSetAfter(successfulWrites){failSetAt=setCalls+successfulWrites+1;},
  failRemove(){failNextRemove=true;},
  failRead(){failNextRead=true;}
 };
};

test('backup includes only namespaced string save entries',()=>{const b=createSaveBackup({'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'{"audio":true}',other:'ignore','jupiter2011-invalid':4});assert.ok(b);assert.deepEqual(Object.keys(b.entries),['jupiter2011-save-v1','jupiter2011-settings-v1']);});
test('backup has an explicit format and version',()=>{const b=createSaveBackup({'jupiter2011-save-v1':validSave()});assert.equal(b?.format,SAVE_BACKUP_FORMAT);assert.equal(b?.version,SAVE_BACKUP_VERSION);});
test('empty or malformed entry collections cannot be backed up',()=>{for(const value of [null,undefined,[],{},'bad',4])assert.equal(createSaveBackup(value),null);});
test('backup parser round-trips a valid save bundle',()=>{const b=createSaveBackup({'jupiter2011-save-v1':validSave(),'jupiter2011-forensic-v1':'{"recovered":[]}'});assert.ok(b);assert.deepEqual(parseSaveBackup(JSON.stringify(b)),b);});
test('backup parser rejects invalid JSON and unknown format versions',()=>{assert.equal(parseSaveBackup('{'),null);assert.equal(parseSaveBackup(JSON.stringify({format:'OTHER',version:1,entries:{}})),null);assert.equal(parseSaveBackup(JSON.stringify({format:SAVE_BACKUP_FORMAT,version:99,entries:{'jupiter2011-save-v1':validSave()}})),null);});
test('backup parser rejects keys outside the game namespace',()=>{const raw=JSON.stringify({format:SAVE_BACKUP_FORMAT,version:1,entries:{'other-game':'{}'}});assert.equal(parseSaveBackup(raw),null);});
test('backup parser rejects non-string and oversized values',()=>{const bad={format:SAVE_BACKUP_FORMAT,version:1,entries:{'jupiter2011-save-v1':4}};assert.equal(parseSaveBackup(JSON.stringify(bad)),null);assert.equal(createSaveBackup({'jupiter2011-save-v1':'x'.repeat(SAVE_BACKUP_MAX_BYTES+1)}),null);});
test('backup parser rejects oversized files',()=>{assert.equal(parseSaveBackup(' '.repeat(SAVE_BACKUP_MAX_BYTES+1)),null);});
test('backup caps entry count and key length',()=>{const many={};for(let i=0;i<65;i++)many['jupiter2011-key-'+i]='x';assert.equal(createSaveBackup(many),null);const longKey='jupiter2011-'+ 'x'.repeat(130);assert.equal(createSaveBackup({[longKey]:'x'}),null);});
test('backup creation never mutates source entries',()=>{const source={'jupiter2011-save-v1':validSave(),other:'x'};const before={...source};createSaveBackup(source);assert.deepEqual(source,before);});
test('backup size limits count UTF-8 bytes rather than JavaScript characters',()=>{assert.equal(createSaveBackup({'jupiter2011-save-v1':'€'.repeat(Math.ceil(SAVE_BACKUP_MAX_BYTES/3))}),null);});

test('save entry collection reads only game keys and leaves unrelated storage untouched',()=>{
 const s=storage({'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'{"audio":true}',thirdParty:'keep'});
 assert.deepEqual(collectSaveEntries(s),{'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'{"audio":true}'});
 assert.equal(s.snapshot().thirdParty,'keep');
});
test('save entry collection fails closed when storage reads are blocked',()=>{
 const s=storage({'jupiter2011-save-v1':validSave()});s.failRead();assert.equal(collectSaveEntries(s),null);
});
test('save import replaces only Jupiter entries and preserves unrelated site storage',()=>{
 const s=storage({'jupiter2011-save-v1':validSave(),'jupiter2011-old':'remove',thirdParty:'keep'});
 assert.equal(replaceSaveEntries(s,{'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'prefs'}),true);
 assert.deepEqual(s.snapshot(),{'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'prefs',thirdParty:'keep'});
});
test('save import rolls back the original keys after a quota failure',()=>{
 const s=storage({'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'old-prefs',thirdParty:'keep'});
 const before=s.snapshot();s.failSet();
 assert.equal(replaceSaveEntries(s,{'jupiter2011-save-v1':validSave(),'jupiter2011-extra':'new-extra'}),false);
 assert.deepEqual(s.snapshot(),before);
});
test('save import rolls back after a removal failure',()=>{
 const s=storage({'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'old-prefs',thirdParty:'keep'});
 const before=s.snapshot();s.failRemove();
 assert.equal(replaceSaveEntries(s,{'jupiter2011-save-v1':validSave()}),false);
 assert.deepEqual(s.snapshot(),before);
});
test('invalid save entries are rejected before storage is mutated',()=>{
 const s=storage({'jupiter2011-save-v1':validSave(),thirdParty:'keep'});const before=s.snapshot();
 assert.equal(replaceSaveEntries(s,{'other':'not-jupiter'}),false);assert.deepEqual(s.snapshot(),before);
});

test('export and import UI handlers use the tested storage helpers',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {fileURLToPath}=await import('node:url');
 const main=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.ok(main.includes('const entries=collectSaveEntries(localStorage)'),'export must use the guarded storage reader');
 assert.ok(main.includes('if(!replaceSaveEntries(localStorage,backup.entries))'),'import must use the tested replacement transaction');
 assert.ok(main.includes('SAVE BACKUP COULD NOT BE RESTORED. CURRENT PROGRESS WAS ROLLED BACK WHEN POSSIBLE.'),'failed import must report rollback status');
});
test('storage helpers and import transaction are both connected to the active backup format',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {fileURLToPath}=await import('node:url');
 const source=await readFile(fileURLToPath(new URL('../src/game/SaveBackupSystem.ts',import.meta.url)),'utf8');
 assert.ok(source.includes('createSaveBackup(input)'),'storage replacement must validate the complete backup');
 assert.ok(source.includes('const snapshot=readSaveSnapshot(storage)'),'replacement must snapshot the existing game data');
 assert.ok(source.includes('const previous=snapshot.entries;'),'replacement must retain the complete prior namespaced entries, including an empty namespace');
 assert.ok(source.includes('for(const [key,value] of Object.entries(previous))storage.setItem(key,value)'),'replacement must restore the prior data after a failed write');
});

test('save backup imports into a fresh browser with no existing Jupiter keys',()=>{
 const s=storage({thirdParty:'keep',analytics:'also keep'});
 assert.equal(collectSaveEntries(s),null);
 assert.equal(replaceSaveEntries(s,{'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'{"audio":false}'}),true);
 assert.deepEqual(s.snapshot(),{
  'jupiter2011-save-v1':validSave(),
  'jupiter2011-settings-v1':'{"audio":false}',
  thirdParty:'keep',
  analytics:'also keep'
 });
});
test('fresh-browser import rolls back partially written keys after a quota failure',()=>{
 const s=storage({thirdParty:'keep'});
 s.failSetAfter(1);
 assert.equal(replaceSaveEntries(s,{'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'new-settings'}),false);
 assert.deepEqual(s.snapshot(),{thirdParty:'keep'});
});
test('save import refuses to mutate storage when the initial snapshot cannot be read',()=>{
 const s=storage({'jupiter2011-save-v1':validSave(),thirdParty:'keep'});
 const before=s.snapshot();
 s.failRead();
 assert.equal(replaceSaveEntries(s,{'jupiter2011-save-v1':validSave()}),false);
 assert.deepEqual(s.snapshot(),before);
});
test('storage snapshot distinguishes an empty game namespace from a denied read',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {fileURLToPath}=await import('node:url');
 const source=await readFile(fileURLToPath(new URL('../src/game/SaveBackupSystem.ts',import.meta.url)),'utf8');
 assert.ok(source.includes('function readSaveSnapshot(storage:SaveStorageLike)'));
 assert.ok(source.includes('if(!snapshot.ok)return false;'));
 assert.ok(source.includes('const previous=snapshot.entries;'));
});


test('backup requires a valid primary campaign save before it can replace browser progress',()=>{
 for(const entries of [
  {'jupiter2011-settings-v1':'{}'},
  {'jupiter2011-save-v1':'{'},
  {'jupiter2011-save-v1':'{"version":18,"started":true}'},
  {'jupiter2011-save-v1':'{"version":19,"started":true,"checkpoint":{"x":0,"z":0,"yaw":0,"deck":"upper"},"elevatorDeck":"upper"}'}
 ])assert.equal(createSaveBackup(entries),null);
 const valid={'jupiter2011-save-v1':validSave(),'jupiter2011-settings-v1':'{}'};
 assert.ok(createSaveBackup(valid));
});

test('invalid or partial backup is rejected before any current progress can be replaced',()=>{
 const current=storage({'jupiter2011-save-v1':validSave(),'jupiter2011-investigation-v1':'current','thirdParty':'keep'});
 const before=current.snapshot();
 assert.equal(replaceSaveEntries(current,{'jupiter2011-settings-v1':'{}'}),false);
 assert.deepEqual(current.snapshot(),before);
 assert.equal(replaceSaveEntries(current,{'jupiter2011-save-v1':'{"version":18,"started":true}'}),false);
 assert.deepEqual(current.snapshot(),before);
});
