import {applyDamage,restoreSurvival,type SurvivalState} from './SurvivalSystem.ts';
export type HazardState={damageCooldown:number};
export const initialHazards=():HazardState=>({damageCooldown:0});
export type HazardTick={state:HazardState;survival:SurvivalState;damaged:boolean;active:boolean;fatal:boolean};
export function advanceHazards(state:HazardState,survival:SurvivalState,x:number,z:number,dt:number,coolantFlow:boolean):HazardTick{
 const step=Number.isFinite(dt)?Math.max(0,Math.min(dt,.1)):0;
 const active=Number.isFinite(x)&&Number.isFinite(z)&&!coolantFlow&&Math.hypot(x-12.1,z+37.5)<=2.15;
 const cooldownValue=Number.isFinite(state.damageCooldown)?Math.max(0,state.damageCooldown):0;
 const cooldown=Math.max(0,cooldownValue-step),safeSurvival=restoreSurvival(survival);
 if(!active||safeSurvival.health<=0)return {state:{damageCooldown:cooldown},survival:safeSurvival,damaged:false,active,fatal:safeSurvival.health<=0};
 if(cooldown>0)return {state:{damageCooldown:cooldown},survival:safeSurvival,damaged:false,active,fatal:false};
 const next=applyDamage(safeSurvival,12);
 return {state:{damageCooldown:1.5},survival:next,damaged:true,active,fatal:next.health<=0};
}
