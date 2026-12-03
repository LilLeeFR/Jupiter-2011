export type VentRouteId='spine-service-run';
export type VentRoute={id:VentRouteId;start:{x:number;z:number};end:{x:number;z:number}};
export type VentState={active:boolean;routeId:VentRouteId|null;progress:number;enteredFrom:'start'|'end'};
export const SPINE_VENT:VentRoute={id:'spine-service-run',start:{x:3.75,z:-9.2},end:{x:3.75,z:-58.8}};
export const initialVentState=():VentState=>({active:false,routeId:null,progress:0,enteredFrom:'start'});
export function enterVent(state:VentState,route:VentRoute,from:'start'|'end'):VentState|null{
 if(state.active||![route.start.x,route.start.z,route.end.x,route.end.z].every(Number.isFinite))return null;
 return {active:true,routeId:route.id,progress:from==='start'?0:1,enteredFrom:from};
}
export function advanceVent(state:VentState,forward:number,dt:number,speed=1.25):VentState{
 if(!state.active||!Number.isFinite(forward)||!Number.isFinite(dt)||!Number.isFinite(speed)||speed<=0)return state;
 const progress=state.progress+(Math.max(-1,Math.min(1,forward))*Math.max(0,Math.min(dt,.1))*speed)/49.6;
 return {...state,progress:Math.max(0,Math.min(1,progress))};
}
export function ventPosition(state:VentState,route:VentRoute):{x:number;z:number}|null{
 if(!state.active||state.routeId!==route.id)return null;
 const t=Math.max(0,Math.min(1,state.progress));
 return {x:route.start.x+(route.end.x-route.start.x)*t,z:route.start.z+(route.end.z-route.start.z)*t};
}
export function exitVent(state:VentState):{state:VentState;position:{x:number;z:number}}|null{
 if(!state.active||state.progress>.001&&state.progress<.999)return null;
 const atStart=state.progress<=.001;
 return {state:initialVentState(),position:{x:3.75,z:atStart?-8.1:-59.9}};
}
