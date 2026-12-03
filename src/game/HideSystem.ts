export type HideSpot={x:number;z:number};
export type HideState={hidden:boolean;returnX:number;returnZ:number;spotX:number;spotZ:number};
export type HideTransition={state:HideState;position:{x:number;z:number}}|null;
export const initialHideState=():HideState=>({hidden:false,returnX:0,returnZ:0,spotX:0,spotZ:0});
export function enterHide(state:HideState,playerX:number,playerZ:number,spot:HideSpot):HideTransition{
 if(state.hidden||![playerX,playerZ,spot.x,spot.z].every(Number.isFinite))return null;
 return {state:{hidden:true,returnX:playerX,returnZ:playerZ,spotX:spot.x,spotZ:spot.z},position:{x:spot.x,z:spot.z}};
}
export function exitHide(state:HideState):HideTransition{
 if(!state.hidden)return null;
 return {state:initialHideState(),position:{x:state.returnX,z:state.returnZ}};
}
