export type VentAirLevel='normal'|'low'|'critical'|'empty';
export type VentAirState={charge:number;level:VentAirLevel;damageAccumulator:number;};
export type VentAirTick={state:VentAirState;damage:number;message:string|null;};
const clamp=(v:number,min:number,max:number)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):min;
export function initialVentAir():VentAirState{return {charge:100,level:'normal',damageAccumulator:0};}
export function restoreVentAir(value:unknown):VentAirState{
 if(!value||typeof value!=='object')return initialVentAir();
 const raw=value as Partial<VentAirState>,charge=clamp(raw.charge??100,0,100);
 const level:VentAirLevel=charge<=0?'empty':charge<=15?'critical':charge<=35?'low':'normal';
 return {charge,level,damageAccumulator:clamp(raw.damageAccumulator??0,0,.999)};
}
export function advanceVentAir(state:VentAirState,dt:number,inVent:boolean):VentAirTick{
 const safe=restoreVentAir(state),step=clamp(dt,0,.1);
 const charge=clamp(safe.charge+(inVent?-1.65:18)*step,0,100);
 let level:VentAirLevel=safe.level;
 if(level==='empty'&&charge>3)level=charge<=15?'critical':charge<=35?'low':'normal';
 else if(level==='critical'&&charge>20)level=charge<=35?'low':'normal';
 else if(level==='low'&&charge>40)level='normal';
 else if(level==='normal'){if(charge<=0)level='empty';else if(charge<=15)level='critical';else if(charge<=35)level='low';}
 const messages:Record<VentAirLevel,string>={normal:'',low:'VENT AIR RESERVE LOW. RETURN TO THE MAIN DECK.',critical:'CRITICAL AIR RESERVE. EXIT THE DUCT IMMEDIATELY.',empty:'AIR RESERVE DEPLETED. RESPIRATORY DAMAGE IN PROGRESS.'};
 let accumulator=0,damage=0;
 if(inVent&&charge<=0){accumulator=safe.damageAccumulator+step;if(accumulator>=1){damage=Math.min(10,Math.floor(accumulator)*5);accumulator-=Math.floor(accumulator);}}
 else accumulator=0;
 return {state:{charge,level,damageAccumulator:accumulator},damage,message:level!==safe.level?messages[level]||null:null};
}
