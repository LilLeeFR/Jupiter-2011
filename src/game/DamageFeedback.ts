export type DamageFeedbackState={intensity:number};
export const initialDamageFeedback=():DamageFeedbackState=>({intensity:0});
export function pulseDamageFeedback(state:DamageFeedbackState,severity:number):DamageFeedbackState{
 const current=Number.isFinite(state.intensity)?Math.max(0,Math.min(1,state.intensity)):0;
 const strength=Number.isFinite(severity)?Math.max(0,Math.min(1,severity)):0;
 return {intensity:Math.min(1,Math.max(current,strength))};
}
export function advanceDamageFeedback(state:DamageFeedbackState,dt:number):DamageFeedbackState{
 const current=Number.isFinite(state.intensity)?Math.max(0,Math.min(1,state.intensity)):0;
 const step=Number.isFinite(dt)?Math.max(0,Math.min(.1,dt)):0;
 return {intensity:Math.max(0,current-Math.max(.0,step)*1.65)};
}
