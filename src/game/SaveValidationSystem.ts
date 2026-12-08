export type ValidatedSaveEnvelope=Record<string,unknown>&{
 version:15|16|17|18;
 started:boolean;
 dialogueSeen?:string[];
 cutscenesSeen?:string[];
 foundRecordings?:string[];
 openDoors?:string[];
};
const isRecord=(value:unknown):value is Record<string,unknown>=>!!value&&typeof value==='object'&&!Array.isArray(value);
const stringArray=(value:unknown):value is string[]=>Array.isArray(value)&&value.every(item=>typeof item==='string');
const optionalBoolean=(value:unknown)=>value===undefined||typeof value==='boolean';
const optionalRecord=(value:unknown)=>value===undefined||value===null||isRecord(value);
export function validateSaveEnvelope(value:unknown):ValidatedSaveEnvelope|null{
 if(!isRecord(value))return null;
 if(value.version!==15&&value.version!==16&&value.version!==17&&value.version!==18)return null;
 if(typeof value.started!=='boolean')return null;
 for(const key of ['power','medkitFound','batteryCellFound','logFound','terminalRead'] as const){
  if(!optionalBoolean(value[key]))return null;
 }
 for(const key of ['engineering','faults','pressureBreach','atmosphere','survival','enemy','checkpoint'] as const){
  if(!optionalRecord(value[key]))return null;
 }
 for(const key of ['dialogueSeen','cutscenesSeen','foundRecordings'] as const){
  if(value[key]!==undefined&&!stringArray(value[key]))return null;
 }
 if(isRecord(value.checkpoint)&&value.checkpoint.deck!==undefined&&value.checkpoint.deck!=='upper'&&value.checkpoint.deck!=='lower')return null;
 if(value.openDoors!==undefined&&!stringArray(value.openDoors))return null;
 if(value.elevatorDeck!==undefined&&value.elevatorDeck!=='upper'&&value.elevatorDeck!=='lower')return null;
 if(value.version===18){
  if(!isRecord(value.checkpoint)||value.elevatorDeck!=='upper'&&value.elevatorDeck!=='lower')return null;
  const checkpoint=value.checkpoint;
  if(!Number.isFinite(checkpoint.x)||!Number.isFinite(checkpoint.z)||!Number.isFinite(checkpoint.yaw))return null;
  if(checkpoint.deck!=='upper'&&checkpoint.deck!=='lower')return null;
  if(checkpoint.deck!==value.elevatorDeck)return null;
 }
 if(value.cinematic!==undefined&&value.cinematic!==null&&!isRecord(value.cinematic))return null;
 return value as ValidatedSaveEnvelope;
}
