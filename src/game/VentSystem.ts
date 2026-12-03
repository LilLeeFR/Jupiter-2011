export type VentRouteId='spine-service-run';
export type VentRoute={id:VentRouteId;start:{x:number;z:number};end:{x:number;z:number}};
export type VentState={active:boolean;routeId:VentRouteId|null;progress:number;enteredFrom:'start'|'end'};
export const SPINE_VENT:VentRoute={id:'spine-service-run',start:{x:3.75,z:-9.2},end:{x:3.75,z:-58.8}};
export const initialVentState=():VentState=>({active:false,routeId:null,progress:0,enteredFrom:'start'});
const validRoute=(route:VentRoute)=>!!route&&typeof route.id==='string'&&[route.start?.x,route.start?.z,route.end?.x,route.end?.z].every(Number.isFinite)&&Math.hypot(route.end.x-route.start.x,route.end.z-route.start.z)>.001;
export function enterVent(state:VentState,route:VentRoute,from:'start'|'end'):VentState|null{
 if(state.active||!validRoute(route)||(from!=='start'&&from!=='end'))return null;
 return {active:true,routeId:route.id,progress:from==='start'?0:1,enteredFrom:from};
}
export function advanceVent(state:VentState,forward:number,dt:number,speed=1.25,route:VentRoute=SPINE_VENT):VentState{
 if(!state.active||state.routeId!==route.id||!validRoute(route)||!Number.isFinite(forward)||!Number.isFinite(dt)||!Number.isFinite(speed)||speed<=0)return state;
 const progress=Number.isFinite(state.progress)?state.progress:state.enteredFrom==='end'?1:0;
 const length=Math.hypot(route.end.x-route.start.x,route.end.z-route.start.z);
 return {...state,progress:Math.max(0,Math.min(1,progress+(Math.max(-1,Math.min(1,forward))*Math.max(0,Math.min(dt,.1))*speed)/length))};
}
export function ventPosition(state:VentState,route:VentRoute):{x:number;z:number}|null{
 if(!state.active||state.routeId!==route.id||!validRoute(route))return null;
 const t=Math.max(0,Math.min(1,Number.isFinite(state.progress)?state.progress:state.enteredFrom==='end'?1:0));
 return {x:route.start.x+(route.end.x-route.start.x)*t,z:route.start.z+(route.end.z-route.start.z)*t};
}
export function exitVent(state:VentState,route:VentRoute=SPINE_VENT):{state:VentState;position:{x:number;z:number}}|null{
 if(!state.active||state.routeId!==route.id||!validRoute(route)||!Number.isFinite(state.progress)||state.progress<0||state.progress>1)return null;
 if(state.progress>.001&&state.progress<.999)return null;
 const atStart=state.progress<=.001,endpoint=atStart?route.start:route.end,other=atStart?route.end:route.start;
 const dx=endpoint.x-other.x,dz=endpoint.z-other.z,length=Math.hypot(dx,dz);
 return {state:initialVentState(),position:{x:endpoint.x+dx/length*1.1,z:endpoint.z+dz/length*1.1}};
}
