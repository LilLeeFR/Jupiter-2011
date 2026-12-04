export type Action='forward'|'back'|'left'|'right'|'sprint'|'crouch'|'interact'|'flashlight'|'inventory';
export const defaults:Record<Action,string>={forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',sprint:'ShiftLeft',crouch:'ControlLeft',interact:'KeyE',flashlight:'KeyF',inventory:'Tab'};
export const actions=Object.keys(defaults) as Action[];
export const clamp=(v:number)=>Number.isFinite(v)?Math.max(-1,Math.min(1,v)):0;
export const dead=(v:number,d=.17)=>{if(!Number.isFinite(v)||!Number.isFinite(d))return 0;const threshold=Math.max(0,Math.min(.95,d)),value=clamp(v);return Math.abs(value)<=threshold?0:Math.sign(value)*((Math.abs(value)-threshold)/(1-threshold));};
export function radialDeadzone(x:number,y:number,d=.17):{x:number;y:number}{
 if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(d))return {x:0,y:0};
 const magnitude=Math.hypot(x,y),threshold=Math.max(0,Math.min(.95,d));
 if(magnitude<=threshold||magnitude===0)return {x:0,y:0};
 const scaled=(Math.min(1,magnitude)-threshold)/(1-threshold),factor=scaled/magnitude;
 return {x:x*factor,y:y*factor};
}
export const bindable=(code:string)=>!!code&&code!=='Escape'&&!/^F(?:[1-9]|1[0-2])$/.test(code)&&!/^Meta/.test(code)&&!/^Alt/.test(code);
export function sanitizeBindings(value:unknown):Record<Action,string>{
 const result={} as Record<Action,string>;
 if(!value||typeof value!=='object')return {...defaults};
 const stored=value as Record<string,unknown>;
 const candidates=new Map<Action,string>();
 const counts=new Map<string,number>();
 for(const action of actions){
  const candidate=stored[action];
  if(typeof candidate==='string'&&bindable(candidate)){
   candidates.set(action,candidate);
   counts.set(candidate,(counts.get(candidate)??0)+1);
  }
 }
 const used=new Set<string>();
 for(const action of actions){
  const candidate=candidates.get(action);
  if(candidate&&counts.get(candidate)===1){result[action]=candidate;used.add(candidate);}
 }
 const spare=['KeyQ','KeyR','KeyT','KeyY','KeyU','KeyI','KeyO','KeyP','KeyG','KeyH','KeyJ','KeyK','KeyL','KeyZ','KeyX','KeyC','KeyV','KeyB','KeyN','KeyM','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0'];
 for(const action of actions){
  if(result[action])continue;
  const fallback=defaults[action];
  if(!used.has(fallback)){result[action]=fallback;used.add(fallback);continue;}
  const replacement=spare.find(code=>!used.has(code));
  if(!replacement)throw new Error('Unable to assign a unique fallback key binding.');
  result[action]=replacement;used.add(replacement);
 }
 return result;
}
