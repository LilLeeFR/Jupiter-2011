export type InventoryCategory='weapon'|'ammunition'|'medical'|'tool'|'evidence'|'document'|'mission';
export type InventoryEntry={id:string;name:string;description:string;category:InventoryCategory;quantity:number;slotCost:number;essential:boolean;usage:string;};
export type InventorySummary={entries:InventoryEntry[];capacity:number;slotsUsed:number;slotsRemaining:number;overCapacity:boolean;};
const validEntry=(value:unknown):value is InventoryEntry=>!!value&&typeof value==='object'&&typeof (value as InventoryEntry).id==='string'&&typeof (value as InventoryEntry).name==='string'&&typeof (value as InventoryEntry).description==='string'&&typeof (value as InventoryEntry).usage==='string'&&['weapon','ammunition','medical','tool','evidence','document','mission'].includes((value as InventoryEntry).category)&&Number.isFinite((value as InventoryEntry).quantity)&&Number.isFinite((value as InventoryEntry).slotCost)&&typeof (value as InventoryEntry).essential==='boolean';
export function summarizeInventory(input:unknown,capacity=8):InventorySummary{
 const max=Number.isFinite(capacity)?Math.max(0,Math.floor(capacity)):8;
 const entries=Array.isArray(input)?input.filter(validEntry).map(item=>({...item,quantity:Math.max(0,Math.min(999,Math.floor(item.quantity))),slotCost:Math.max(0,Math.min(8,item.slotCost))})).filter(item=>item.quantity>0):[];
 const slotsUsed=entries.reduce((sum,item)=>sum+(item.essential?0:item.quantity*item.slotCost),0);
 return {entries,capacity:max,slotsUsed,slotsRemaining:Math.max(0,max-slotsUsed),overCapacity:slotsUsed>max};
}
export function canDiscardInventoryEntry(entry:InventoryEntry):boolean{return !entry.essential&&entry.category!=='evidence'&&entry.category!=='document'&&entry.category!=='mission';}
