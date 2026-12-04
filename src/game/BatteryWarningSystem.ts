export type BatteryWarningLevel='normal'|'low'|'critical'|'empty';
export type BatteryWarningState={level:BatteryWarningLevel};
export type BatteryWarningResult={state:BatteryWarningState;level:BatteryWarningLevel;message:string|null};
export const initialBatteryWarning=():BatteryWarningState=>({level:'normal'});
/** Transition-only flashlight battery warnings with recharge hysteresis. */
export function advanceBatteryWarning(state:BatteryWarningState,charge:number):BatteryWarningResult{
 const value=Number.isFinite(charge)?Math.max(0,Math.min(100,charge)):0,previous=state?.level??'normal';
 let level:BatteryWarningLevel;
 if(previous==='empty'&&value<=3)level='empty';
 else if(value<=0)level='empty';
 else if(previous==='critical'&&value<=13)level='critical';
 else if(value<=8)level='critical';
 else if(previous==='low'&&value<=26)level='low';
 else if(value<=20)level='low';
 else level='normal';
 const messages:Record<BatteryWarningLevel,string>={normal:'',low:'FLASHLIGHT BATTERY LOW — CONSERVE POWER.',critical:'FLASHLIGHT BATTERY CRITICAL — FIND A REPLACEMENT CELL.',empty:'FLASHLIGHT BATTERY DEPLETED.'};
 return {state:{level},level,message:level===previous?null:messages[level]||null};
}
