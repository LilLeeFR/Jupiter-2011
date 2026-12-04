export type BatteryCellResult={ok:boolean;state:{health:number;stamina:number;battery:number;medkits:number};reason:string};
/** A single emergency cell restores 50 percentage points; collection is guarded by the save flag. */
export function recoverBatteryCell(state:{health:number;stamina:number;battery:number;medkits:number},alreadyRecovered:boolean):BatteryCellResult{
 const number=(value:unknown,fallback:number,min:number,max:number)=>typeof value==='number'&&Number.isFinite(value)?Math.max(min,Math.min(max,value)):fallback;
 const safe={health:number(state?.health,100,0,100),stamina:number(state?.stamina,100,0,100),battery:number(state?.battery,100,0,100),medkits:number(state?.medkits,0,0,2)};
 if(alreadyRecovered)return {ok:false,state:safe,reason:'EMERGENCY BATTERY CELL ALREADY RECOVERED.'};
 return {ok:true,state:{...safe,battery:Math.min(100,safe.battery+50)},reason:'FLASHLIGHT CHARGE RESTORED.'};
}
