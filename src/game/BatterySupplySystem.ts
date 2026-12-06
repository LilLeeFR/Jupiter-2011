import {restoreSurvival,type SurvivalState} from './SurvivalSystem.ts';
export type BatteryCellResult={ok:boolean;state:SurvivalState;reason:string};
/** A single emergency cell restores 50 percentage points; collection is guarded by the save flag. */
export function recoverBatteryCell(state:SurvivalState,alreadyRecovered:boolean):BatteryCellResult{
 const safe=restoreSurvival(state);
 if(alreadyRecovered)return {ok:false,state:safe,reason:'EMERGENCY BATTERY CELL ALREADY RECOVERED.'};
 return {ok:true,state:{...safe,battery:Math.min(100,safe.battery+50)},reason:'FLASHLIGHT CHARGE RESTORED.'};
}
