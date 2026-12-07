import {crewMemoryEntries,getCrewMemory,isCrewMemoryId} from './CrewMemorySystem.ts';
import {forensicEntries,isForensicId} from './ForensicEvidenceSystem.ts';

export type CrewMemoryForensicContext={
 heading:string;
 description:string;
 caveat:string;
 records:typeof forensicEntries[number][];
};

/**
 * Links a recovered personal memory to separately recovered physical evidence
 * only when both records name the same compartment. Shared location is not
 * evidence of shared time, authorship, action, or causation.
 */
export function resolveCrewMemoryForensicContext(
 memoryId:unknown,
 recoveredMemories:readonly string[],
 recoveredForensics:readonly string[]
):CrewMemoryForensicContext|null{
 if(!isCrewMemoryId(memoryId)||!recoveredMemories.includes(memoryId))return null;
 const memory=getCrewMemory(memoryId);
 if(!memory)return null;
 const location=memory.location.trim().toLocaleUpperCase('en-US');
 const records=recoveredForensics
  .filter(isForensicId)
  .map(id=>forensicEntries.find(record=>record.id===id))
  .filter((record):record is typeof forensicEntries[number]=>!!record&&record.location.trim().toLocaleUpperCase('en-US')===location);
 if(!records.length)return null;
 return {
  heading:'SEPARATE RECORD // SAME COMPARTMENT',
  description:'A separately recovered physical record from '+memory.location+' is also in the archive: '+records.map(record=>record.name).join('; ')+'.',
  caveat:'LOCATION MATCH ONLY. The shared compartment does not establish that these records were created at the same time, by the same person, during the same action, or for the same reason. Keep their source histories independent.',
  records
 };
}


export type ForensicCrewMemoryContext={
 heading:string;
 description:string;
 caveat:string;
 memories:typeof crewMemoryEntries[number][];
};

/** Reverse lookup; both records must be independently recovered. */
export function resolveForensicCrewMemoryContext(
 forensicId:unknown,
 recoveredForensics:readonly string[],
 recoveredMemories:readonly string[]
):ForensicCrewMemoryContext|null{
 if(!isForensicId(forensicId)||!recoveredForensics.includes(forensicId))return null;
 const record=forensicEntries.find(item=>item.id===forensicId);
 if(!record)return null;
 const location=record.location.trim().toLocaleUpperCase('en-US');
 const memories=recoveredMemories
  .filter(isCrewMemoryId)
  .map(getCrewMemory)
  .filter((memory):memory is typeof crewMemoryEntries[number]=>!!memory&&memory.location.trim().toLocaleUpperCase('en-US')===location);
 if(!memories.length)return null;
 return {
  heading:'SEPARATE PERSONAL RECORDS // SAME COMPARTMENT',
  description:'Separately recovered crew memory records from '+record.location+' are also in the archive: '+memories.map(memory=>memory.title).join('; ')+'.',
  caveat:'LOCATION MATCH ONLY. These records share a compartment, not a verified time, author, action, or cause. Their source histories remain independent.',
  memories
 };
}

/** A forensic archive link may open a memory only while both source records remain recovered. */
export function canOpenForensicCrewMemory(forensicId:unknown,memoryId:unknown,recoveredForensics:readonly string[],recoveredMemories:readonly string[]):boolean{
 const context=resolveForensicCrewMemoryContext(forensicId,recoveredForensics,recoveredMemories);
 return !!context?.memories.some(memory=>memory.id===memoryId);
}
