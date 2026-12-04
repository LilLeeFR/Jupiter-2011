export type SurvivalState={health:number;stamina:number;battery:number;medkits:number};
export const initialSurvival=():SurvivalState=>({health:100,stamina:100,battery:100,medkits:0});
export function restoreSurvival(value:unknown):SurvivalState{
 if(!value||typeof value!=='object')return initialSurvival();
 const raw=value as Partial<SurvivalState>;
 const number=(v:unknown,fallback:number,min:number,max:number)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
 return {health:number(raw.health,100,0,100),stamina:number(raw.stamina,100,0,100),battery:number(raw.battery,100,0,100),medkits:number(raw.medkits,0,0,2)};
}
export function advanceSurvival(state:SurvivalState,dt:number,sprinting:boolean,flashlightOn:boolean):SurvivalState{
 const step=Number.isFinite(dt)?Math.max(0,Math.min(dt,.1)):0;
 const safe=restoreSurvival(state);
 const stamina=sprinting?Math.max(0,safe.stamina-22*step):Math.min(100,safe.stamina+15*step);
 const battery=flashlightOn?Math.max(0,safe.battery-1.35*step):safe.battery;
 return {...safe,stamina,battery};
}
export function applyDamage(state:SurvivalState,amount:number):SurvivalState{
 const safe=restoreSurvival(state);
 const damage=Number.isFinite(amount)?Math.max(0,amount):0;
 return {...safe,health:Math.max(0,safe.health-damage)};
}
export function addMedkit(state:SurvivalState):SurvivalState{
 const safe=restoreSurvival(state);
 return {...safe,medkits:Math.min(2,safe.medkits+1)};
}
export function useMedkit(state:SurvivalState):{ok:boolean;state:SurvivalState;reason?:string}{
 const safe=restoreSurvival(state);
 if(safe.health<=0)return {ok:false,state:safe,reason:'OPERATOR IS LOST. MEDICAL RECOVERY UNAVAILABLE.'};
 if(safe.medkits<=0)return {ok:false,state:safe,reason:'NO MEDICAL KITS AVAILABLE.'};
 if(safe.health>=100)return {ok:false,state:safe,reason:'HEALTH IS ALREADY AT MAXIMUM.'};
 return {ok:true,state:{...safe,health:Math.min(100,safe.health+45),medkits:safe.medkits-1}};
}

export type SurvivalHealthBand='critical'|'injured'|'stable';
export function survivalHealthBand(health:number):SurvivalHealthBand{
 const value=Number.isFinite(health)?Math.max(0,Math.min(100,health)):0;
 return value<=25?'critical':value<=50?'injured':'stable';
}
