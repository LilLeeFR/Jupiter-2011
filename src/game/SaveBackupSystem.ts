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
