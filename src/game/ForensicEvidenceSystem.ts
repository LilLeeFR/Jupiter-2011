export const forensicEntries=[
 {id:'quarters-manifest',name:'Quarter Assignment Strip',location:'Crew Quarters',note:'A printed assignment strip has been detached from its mounting rail. The remaining adhesive and worn paper indicate repeated handling, but the strip does not establish who removed it or why.'},
 {id:'navigation-buffer',name:'Navigation Buffer Cache',location:'Navigation',note:'A local buffer contains several unsynchronized route-state snapshots. The values differ between captures; without a trusted clock source, their order cannot be established.'},
 {id:'medical-inventory',name:'Medical Inventory Seal',location:'Medical Bay',note:'A sealed inventory sleeve lists a discrepancy between expected and remaining supplies. The count is incomplete and does not identify a patient, injury, or responsible crew member.'},
 {id:'engineering-worktag',name:'Engineering Work Tag',location:'Engineering',note:'A handwritten work tag references a bypass inspection and a second verification that is not signed. It documents an unfinished check, not the cause of the equipment failure.'},
 {id:'storage-transfer',name:'Storage Transfer Receipt',location:'Storage',note:'A transfer receipt records a container moved between storage positions. Its destination field is partly unreadable, and no surviving signature confirms who handled it.'},
 {id:'signal-spectrum',name:'Signal Spectrum Printout',location:'Signal Lab',note:'A spectrum printout preserves a narrowband return inside a noisy capture. The instrument notes warn of possible internal interference; the printout alone cannot prove an external source.'}
] as const;
export type ForensicId=typeof forensicEntries[number]['id'];
export type ForensicState={recovered:ForensicId[]};
const ids=new Set<string>(forensicEntries.map(item=>item.id));
export const initialForensicState=():ForensicState=>({recovered:[]});
export function isForensicId(value:unknown):value is ForensicId{return typeof value==='string'&&ids.has(value);}
export function restoreForensicState(value:unknown):ForensicState{
 if(!value||typeof value!=='object')return initialForensicState();
 const raw=(value as {recovered?:unknown}).recovered;
 if(!Array.isArray(raw))return initialForensicState();
 return {recovered:[...new Set(raw.filter(isForensicId))]};
}
export function recoverForensicEvidence(state:ForensicState,id:unknown):ForensicState{
 if(!isForensicId(id))return state;
 const safe=restoreForensicState(state);
 return safe.recovered.includes(id)?state:{recovered:[...safe.recovered,id]};
}
export function forensicProgress(state:ForensicState):number{return restoreForensicState(state).recovered.length/forensicEntries.length;}
export function getForensicEntry(id:unknown){return isForensicId(id)?forensicEntries.find(item=>item.id===id)??null:null;}
