import {getCrewMemory,isCrewMemoryId,type CrewMemoryId} from './CrewMemorySystem.ts';
import {forensicEntries,isForensicId,type ForensicId} from './ForensicEvidenceSystem.ts';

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
