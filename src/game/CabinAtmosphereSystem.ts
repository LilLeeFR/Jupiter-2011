import {applyDamage,type SurvivalState} from './SurvivalSystem.ts';
export type CabinAtmosphereLevel='stable'|'low'|'critical'|'empty';
export type CabinAtmosphereState={reserve:number;level:CabinAtmosphereLevel;damageAccumulator:number};
export type CabinAtmosphereTick={state:CabinAtmosphereState;damage:number;message:string|null};
const clamp=(value:number,min:number,max:number)=>Number.isFinite(value)?Math.max(min,Math.min(max,value)):min;
const levelFor=(reserve:number):CabinAtmosphereLevel=>reserve<=0?'empty':reserve<=15?'critical':reserve<=35?'low':'stable';
export function initialCabinAtmosphere():CabinAtmosphereState{return {reserve:100,level:'stable',damageAccumulator:0};}
export function restoreCabinAtmosphere(value:unknown):CabinAtmosphereState{
 if(!value||typeof value!=='object')return initialCabinAtmosphere();
 const raw=value as Partial<CabinAtmosphereState>,reserve=clamp(raw.reserve??100,0,100),derived=levelFor(reserve);
 const valid=raw.level==='stable'||raw.level==='low'||raw.level==='critical'||raw.level==='empty';
 let level=derived;
 if(valid&&raw.level==='stable'&&reserve>35)level='stable';
 else if(valid&&raw.level==='low'&&reserve>15&&reserve<=40)level='low';
 else if(valid&&raw.level==='critical'&&reserve>0&&reserve<=20)level='critical';
 else if(valid&&raw.level==='empty'&&reserve<=4)level='empty';
 return {reserve,level,damageAccumulator:clamp(raw.damageAccumulator??0,0,4.999)};
}
export function advanceCabinAtmosphere(state:CabinAtmosphereState,dt:number,lifeSupportOnline:boolean):CabinAtmosphereTick{
 const safe=restoreCabinAtmosphere(state),step=Number.isFinite(dt)?clamp(dt,0,.1):0;
 const reserve=clamp(safe.reserve+(lifeSupportOnline?1.6:-.08)*step,0,100);
 let level=safe.level;
 if(lifeSupportOnline){
  if(level==='empty'&&reserve>4)level=levelFor(reserve);
  else if(level==='critical'&&reserve>20)level=levelFor(reserve);
  else if(level==='low'&&reserve>40)level='stable';
 }else{
  const descending=levelFor(reserve);
  if((level==='stable'&&descending!=='stable')||(level==='low'&&(descending==='critical'||descending==='empty'))||(level==='critical'&&descending==='empty'))level=descending;
 }
 let damageAccumulator=0,damage=0;
 if(!lifeSupportOnline&&reserve<=0){
  damageAccumulator=safe.damageAccumulator+step;
  if(damageAccumulator>=4.999999){
   const whole=Math.floor((damageAccumulator+1e-9)/5);
   damage=Math.min(8,whole*4);
   damageAccumulator=Math.max(0,damageAccumulator-whole*5);
  }
 }
 const messages:Record<CabinAtmosphereLevel,string>={stable:'CABIN ATMOSPHERE STABILIZED.',low:'CABIN AIR RESERVE LOW. RESTORE LIFE SUPPORT.',critical:'CABIN OXYGEN CRITICAL. LIFE-SUPPORT REGULATOR OFFLINE.',empty:'CABIN OXYGEN DEPLETED. RESPIRATORY DAMAGE IN PROGRESS.'};
 return {state:{reserve,level,damageAccumulator},damage,message:level===safe.level?null:messages[level]};
}
export function applyCabinAtmosphereDamage(survival:SurvivalState,damage:number):SurvivalState{return applyDamage(survival,damage);}
