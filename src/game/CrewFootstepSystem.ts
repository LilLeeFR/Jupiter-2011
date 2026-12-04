export type CrewFootstepState={elapsed:number};
export type CrewFootstepResult={state:CrewFootstepState;steps:number};
export function advanceCrewFootsteps(state:CrewFootstepState,delta:number,walking:boolean,interval=.52):CrewFootstepResult{
 if(!Number.isFinite(delta)||delta<0||!Number.isFinite(interval)||interval<=0||!Number.isFinite(state.elapsed)||state.elapsed<0)return {state:{elapsed:0},steps:0};
 if(!walking)return {state:{elapsed:0},steps:0};
 const total=Math.min(interval*2,state.elapsed+Math.min(delta,.1));
 const steps=total>=interval?1:0;
 return {state:{elapsed:steps?total-interval:total},steps};
}
export const initialCrewFootsteps=():CrewFootstepState=>({elapsed:0});
