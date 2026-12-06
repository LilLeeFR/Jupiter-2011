import {applyDamage,restoreSurvival,type SurvivalState} from './SurvivalSystem.ts';

export type PressureBreachState={sealed:boolean;exposure:number;damageCooldown:number;warning:'clear'|'approach'|'exposed'};
export const initialPressureBreach=():PressureBreachState=>({sealed:false,exposure:0,damageCooldown:0,warning:'clear'});
export type PressureBreachTick={state:PressureBreachState;survival:SurvivalState;inside:boolean;damaged:boolean;message:string|null;fatal:boolean};

export function restorePressureBreach(value:unknown):PressureBreachState{
 if(!value||typeof value!=='object')return initialPressureBreach();
 const raw=value as Partial<PressureBreachState>;
 return {sealed:raw.sealed===true,exposure:typeof raw.exposure==='number'&&Number.isFinite(raw.exposure)?Math.max(0,Math.min(8,raw.exposure)):0,damageCooldown:typeof raw.damageCooldown==='number'&&Number.isFinite(raw.damageCooldown)?Math.max(0,Math.min(2,raw.damageCooldown)):0,warning:raw.warning==='approach'||raw.warning==='exposed'?raw.warning:'clear'};
}

export function sealPressureBreach(_state:PressureBreachState):PressureBreachState{
 return {...initialPressureBreach(),sealed:true};
}

export function advancePressureBreach(state:PressureBreachState,survival:SurvivalState,x:number,z:number,dt:number):PressureBreachTick{
 const safe=restorePressureBreach(state),health=restoreSurvival(survival),step=Number.isFinite(dt)?Math.max(0,Math.min(dt,.1)):0;
 const inside=Number.isFinite(x)&&Number.isFinite(z)&&(x-0)*(x-0)+(z+46.5)*(z+46.5)<=2.8*2.8;
 if(safe.sealed||health.health<=0)return {state:safe,survival:health,inside:false,damaged:false,message:null,fatal:health.health<=0};
 const exposure=inside?Math.min(8,safe.exposure+step):0;
 const cooldown=Math.max(0,safe.damageCooldown-step);
 const warning=inside?(exposure>=1.8?'exposed':'approach'):'clear';
 const message=warning===safe.warning?null:warning==='approach'?'PRESSURE LOSS DETECTED — CLEAR THE CORRIDOR.':warning==='exposed'?'SUIT SEAL STRAIN — REACH THE BREACH CONTROL.':'PRESSURE WARNING CLEARED.';
 let nextHealth=health,damaged=false,nextCooldown=cooldown;
 if(step>0&&inside&&exposure>=1.8&&cooldown<=0){nextHealth=applyDamage(health,8);damaged=true;nextCooldown=1.25;}
 return {state:{...safe,exposure,damageCooldown:nextCooldown,warning},survival:nextHealth,inside,damaged,message,fatal:nextHealth.health<=0};
}
