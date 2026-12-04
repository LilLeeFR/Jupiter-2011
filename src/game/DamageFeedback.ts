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
 return {intensity:current*Math.exp(-6*step)};
}

export function damageFeedbackOpacity(state:DamageFeedbackState,reduceFlashing=false):number{
 const intensity=Number.isFinite(state.intensity)?Math.max(0,Math.min(1,state.intensity)):0;
 return intensity*.72*(reduceFlashing?.25:1);
}
