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
 const damage=Number.isFinite(amount)?Math.max(0,amount):0;
 return {...state,health:Math.max(0,state.health-damage)};
}
export function addMedkit(state:SurvivalState):SurvivalState{
 return {...state,medkits:Math.min(2,state.medkits+1)};
}
export function useMedkit(state:SurvivalState):{ok:boolean;state:SurvivalState;reason?:string}{
 if(state.medkits<=0)return {ok:false,state,reason:'NO MEDICAL KITS AVAILABLE.'};
 if(state.health>=100)return {ok:false,state,reason:'HEALTH IS ALREADY AT MAXIMUM.'};
 return {ok:true,state:{...state,health:Math.min(100,state.health+45),medkits:state.medkits-1}};
}
