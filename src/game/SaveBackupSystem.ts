import {validateSaveEnvelope} from './SaveValidationSystem.ts';
export const SAVE_BACKUP_FORMAT='JUPITER2011_SAVE_BACKUP';
export const SAVE_BACKUP_VERSION=1;
export const SAVE_BACKUP_MAX_BYTES=2*1024*1024;
export type SaveBackup={format:typeof SAVE_BACKUP_FORMAT;version:typeof SAVE_BACKUP_VERSION;entries:Record<string,string>};
const isRecord=(value:unknown):value is Record<string,unknown>=>!!value&&typeof value==='object'&&!Array.isArray(value);
const byteLength=(value:string)=>new TextEncoder().encode(value).byteLength;
export function createSaveBackup(input:unknown):SaveBackup|null{
 if(!isRecord(input))return null;
 const entries:Record<string,string>={};
 for(const [key,value] of Object.entries(input)){
  if(!key.startsWith('jupiter2011-')||key.length>128||typeof value!=='string')continue;
  if(byteLength(value)>SAVE_BACKUP_MAX_BYTES)return null;
  entries[key]=value;
 }
 if(Object.keys(entries).length===0||Object.keys(entries).length>64)return null;
 const primary=entries['jupiter2011-save-v1'];
 if(typeof primary!=='string')return null;
 let parsedSave:unknown;
 try{parsedSave=JSON.parse(primary);}catch{return null;}
 if(!validateSaveEnvelope(parsedSave))return null;
 const size=byteLength(JSON.stringify(entries));
 if(size>SAVE_BACKUP_MAX_BYTES)return null;
 return {format:SAVE_BACKUP_FORMAT,version:SAVE_BACKUP_VERSION,entries};
}
export function parseSaveBackup(raw:unknown):SaveBackup|null{
 if(typeof raw!=='string'||byteLength(raw)>SAVE_BACKUP_MAX_BYTES)return null;
 let parsed:unknown;
 try{parsed=JSON.parse(raw);}catch{return null;}
 if(!isRecord(parsed)||parsed.format!==SAVE_BACKUP_FORMAT||parsed.version!==SAVE_BACKUP_VERSION)return null;
 return createSaveBackup(parsed.entries);
}

export type SaveStorageLike={
 length:number;
 key(index:number):string|null;
 getItem(key:string):string|null;
 setItem(key:string,value:string):void;
 removeItem(key:string):void;
};
function readSaveSnapshot(storage:SaveStorageLike):{ok:true;entries:Record<string,string>}|{ok:false}{
 try{
  const entries:Record<string,string>={};
  for(let i=0;i<storage.length;i++){
   const key=storage.key(i);
   if(key?.startsWith('jupiter2011-')){
    const value=storage.getItem(key);
    if(value!==null)entries[key]=value;
   }
  }
  return {ok:true,entries};
 }catch{return {ok:false};}
}
export function collectSaveEntries(storage:SaveStorageLike):Record<string,string>|null{
 const snapshot=readSaveSnapshot(storage);
 return snapshot.ok&&Object.keys(snapshot.entries).length?snapshot.entries:null;
}
export function replaceSaveEntries(storage:SaveStorageLike,input:unknown):boolean{
 const backup=createSaveBackup(input);
 if(!backup)return false;
 const snapshot=readSaveSnapshot(storage);
 if(!snapshot.ok)return false;
 const previous=snapshot.entries;
 try{
  for(let i=storage.length-1;i>=0;i--){
   const key=storage.key(i);
   if(key?.startsWith('jupiter2011-'))storage.removeItem(key);
  }
  for(const [key,value] of Object.entries(backup.entries))storage.setItem(key,value);
  return true;
 }catch{
  try{
   for(let i=storage.length-1;i>=0;i--){
    const key=storage.key(i);
    if(key?.startsWith('jupiter2011-'))storage.removeItem(key);
   }
   for(const [key,value] of Object.entries(previous))storage.setItem(key,value);
  }catch{}
  return false;
 }
}
