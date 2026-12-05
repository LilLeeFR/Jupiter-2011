export type VentAirLevel='normal'|'low'|'critical'|'empty';
export type VentAirState={charge:number;level:VentAirLevel;damageAccumulator:number;};
export type VentAirTick={state:VentAirState;damage:number;message:string|null;};
const clamp=(v:number,min:number,max:number)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):min;
function tierForCharge(charge:number):VentAirLevel{return charge<=0?'empty':charge<=15?'critical':charge<=35?'low':'normal';}
export function initialVentAir():VentAirState{return {charge:100,level:'normal',damageAccumulator:0};}
export function restoreVentAir(value:unknown):VentAirState{
 if(!value||typeof value!=='object')return initialVentAir();
 const raw=value as Partial<VentAirState>,charge=clamp(raw.charge??100,0,100);
 return {charge,level:tierForCharge(charge),damageAccumulator:clamp(raw.damageAccumulator??0,0,.999)};
}
export function advanceVentAir(state:VentAirState,dt:number,inVent:boolean):VentAirTick{
 const chargeBefore=clamp(state?.charge??100,0,100),levels:VentAirLevel[]=['normal','low','critical','empty'];
 const safe:VentAirState={charge:chargeBefore,level:levels.includes(state?.level as VentAirLevel)?state.level as VentAirLevel:tierForCharge(chargeBefore),damageAccumulator:clamp(state?.damageAccumulator??0,0,.999)},step=clamp(dt,0,.1);
 const charge=clamp(safe.charge+(inVent?-1.65:18)*step,0,100);
 let level:VentAirLevel=safe.level;
 if(inVent){const descending=tierForCharge(charge);if((level==='normal'&&descending!=='normal')||(level==='low'&&(descending==='critical'||descending==='empty'))||(level==='critical'&&descending==='empty'))level=descending;}
 else if(level==='empty'&&charge>3)level=tierForCharge(charge);
 else if(level==='critical'&&charge>20)level=tierForCharge(charge);
 else if(level==='low'&&charge>40)level='normal';
 const messages:Record<VentAirLevel,string>={normal:'',low:'VENT AIR RESERVE LOW. RETURN TO THE MAIN DECK.',critical:'CRITICAL AIR RESERVE. EXIT THE DUCT IMMEDIATELY.',empty:'AIR RESERVE DEPLETED. RESPIRATORY DAMAGE IN PROGRESS.'};
 let accumulator=0,damage=0;
 if(inVent&&charge<=0){accumulator=safe.damageAccumulator+step;if(accumulator>=.999999){const whole=Math.floor(accumulator+1e-9);damage=Math.min(10,whole*5);accumulator=Math.max(0,accumulator-whole);}}
 else accumulator=0;
 return {state:{charge,level,damageAccumulator:accumulator},damage,message:level!==safe.level?messages[level]||null:null};
}
