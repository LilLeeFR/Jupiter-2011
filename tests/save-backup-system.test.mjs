import test from 'node:test';
import assert from 'node:assert/strict';
import {createSaveBackup,parseSaveBackup,SAVE_BACKUP_FORMAT,SAVE_BACKUP_MAX_BYTES,SAVE_BACKUP_VERSION} from '../src/game/SaveBackupSystem.ts';

test('backup includes only namespaced string save entries',()=>{const b=createSaveBackup({'jupiter2011-save-v1':'{}','jupiter2011-settings-v1':'{"audio":true}',other:'ignore', 'jupiter2011-invalid':4});assert.ok(b);assert.deepEqual(Object.keys(b.entries),['jupiter2011-save-v1','jupiter2011-settings-v1']);});
test('backup has an explicit format and version',()=>{const b=createSaveBackup({'jupiter2011-save-v1':'{}'});assert.equal(b?.format,SAVE_BACKUP_FORMAT);assert.equal(b?.version,SAVE_BACKUP_VERSION);});
test('empty or malformed entry collections cannot be backed up',()=>{for(const value of [null,undefined,[],{},'bad',4])assert.equal(createSaveBackup(value),null);});
test('backup parser round-trips a valid save bundle',()=>{const b=createSaveBackup({'jupiter2011-save-v1':'{"health":90}','jupiter2011-forensic-v1':'{"recovered":[]}'});assert.ok(b);assert.deepEqual(parseSaveBackup(JSON.stringify(b)),b);});
test('backup parser rejects invalid JSON and unknown format versions',()=>{assert.equal(parseSaveBackup('{'),null);assert.equal(parseSaveBackup(JSON.stringify({format:'OTHER',version:1,entries:{}})),null);assert.equal(parseSaveBackup(JSON.stringify({format:SAVE_BACKUP_FORMAT,version:99,entries:{'jupiter2011-save-v1':'{}'}})),null);});
test('backup parser rejects keys outside the game namespace',()=>{const raw=JSON.stringify({format:SAVE_BACKUP_FORMAT,version:1,entries:{'other-game':'{}'}});assert.equal(parseSaveBackup(raw),null);});
test('backup parser rejects non-string and oversized values',()=>{const bad={format:SAVE_BACKUP_FORMAT,version:1,entries:{'jupiter2011-save-v1':4}};assert.equal(parseSaveBackup(JSON.stringify(bad)),null);assert.equal(createSaveBackup({'jupiter2011-save-v1':'x'.repeat(SAVE_BACKUP_MAX_BYTES+1)}),null);});
test('backup parser rejects oversized files',()=>{assert.equal(parseSaveBackup(' '.repeat(SAVE_BACKUP_MAX_BYTES+1)),null);});
test('backup caps entry count and key length',()=>{const many={};for(let i=0;i<65;i++)many['jupiter2011-key-'+i]='x';assert.equal(createSaveBackup(many),null);const longKey='jupiter2011-'+ 'x'.repeat(130);assert.equal(createSaveBackup({[longKey]:'x'}),null);});
test('backup creation never mutates source entries',()=>{const source={'jupiter2011-save-v1':'{}',other:'x'};const before={...source};createSaveBackup(source);assert.deepEqual(source,before);});

test('backup size limits count UTF-8 bytes rather than JavaScript characters',()=>{assert.equal(createSaveBackup({'jupiter2011-save-v1':'€'.repeat(Math.ceil(SAVE_BACKUP_MAX_BYTES/3))}),null);});
