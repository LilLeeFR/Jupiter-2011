export const forensicCrossReferences=[
 {id:'habitation-to-storage',title:'Habitation and storage movement',records:['quarters-manifest','storage-transfer'],finding:'The assignment strip and transfer receipt preserve separate traces of habitation and container movement. Their surviving fields do not identify who moved a container or connect that movement to a crew departure.',question:'Compare the incomplete destination field with the room assignment record. Which details are present in both records, and which are absent?'},
 {id:'navigation-to-security',title:'Navigation and access clocks',records:['navigation-buffer','security-access'],finding:'The navigation cache and security buffer both contain local timing data with inconsistent clock offsets. They cannot be merged into a single verified ship-wide sequence.',question:'Keep each device clock in its own context. Do not sort these events by timestamp until an independently trusted clock reference is available.'},
 {id:'medical-to-engineering',title:'Medical inventory and engineering work',records:['medical-inventory','engineering-worktag'],finding:'The medical sleeve records a supply discrepancy while the engineering tag records an unsigned bypass verification. Neither record establishes that one event caused the other.',question:'Record the two unresolved checks separately. What additional measurement would be needed before connecting the medical count to the engineering fault?'},
 {id:'signal-to-airlock',title:'Signal capture and pressure cycle',records:['signal-spectrum','airlock-cycle'],finding:'The signal printout preserves a narrowband return with possible internal interference. The airlock recorder preserves an incomplete pressure transition. The pair does not prove an external signal or a crew passage.',question:'Compare the capture limitations, not just the apparent timing. Which instrument warnings prevent a confident shared explanation?'},
 {id:'armory-to-cargo',title:'Armory issue and cargo movement',records:['armory-log','cargo-manifest'],finding:'The armory ledger has incomplete issue marks and the cargo manifest has unmatched container destinations. The records do not identify an item, a user, or the contents of an untracked container.',question:'Keep authorization records separate from cargo identifiers. Do not infer that a missing container held equipment listed in the armory ledger.'},
 {id:'escape-to-auxiliary',title:'Launch register and restored distribution',records:['escape-pod-launch','aux-power-trace'],finding:'The launch register preserves the selected campaign’s completed launch marker. The auxiliary trace shows a later repaired circuit path; its present state cannot establish the exact power configuration at launch.',question:'Distinguish the recorded launch outcome from the later maintenance state. What evidence would be required to establish the circuit state at the time?'}
] as const;
export type ForensicCrossReferenceId=typeof forensicCrossReferences[number]['id'];
export type ForensicCrossReferenceState={reviewed:ForensicCrossReferenceId[]};
const ids=new Set<string>(forensicCrossReferences.map(item=>item.id));
export const initialForensicCrossReferences=():ForensicCrossReferenceState=>({reviewed:[]});
export function restoreForensicCrossReferences(value:unknown):ForensicCrossReferenceState{
 if(!value||typeof value!=='object')return initialForensicCrossReferences();
 const raw=(value as {reviewed?:unknown}).reviewed;
 if(!Array.isArray(raw))return initialForensicCrossReferences();
 return {reviewed:[...new Set(raw.filter((id):id is ForensicCrossReferenceId=>typeof id==='string'&&ids.has(id)))]};
}
export function availableForensicCrossReferences(recovered:readonly string[]){
 const found=new Set(recovered);
 return forensicCrossReferences.filter(item=>item.records.every(id=>found.has(id)));
}
export function reviewForensicCrossReference(state:ForensicCrossReferenceState,id:unknown,recovered:readonly string[]):ForensicCrossReferenceState{
 if(typeof id!=='string'||!ids.has(id)||!availableForensicCrossReferences(recovered).some(item=>item.id===id))return state;
 const safe=restoreForensicCrossReferences(state);
 if(safe.reviewed.includes(id as ForensicCrossReferenceId))return state;
 return {reviewed:[...safe.reviewed,id as ForensicCrossReferenceId]};
}
export function forensicCrossReferenceProgress(state:ForensicCrossReferenceState):number{
 return restoreForensicCrossReferences(state).reviewed.length/forensicCrossReferences.length;
}
export function forensicCrossReferenceComplete(state:ForensicCrossReferenceState):boolean{
 return restoreForensicCrossReferences(state).reviewed.length===forensicCrossReferences.length;
}
