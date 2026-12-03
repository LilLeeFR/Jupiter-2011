export type Action='forward'|'back'|'left'|'right'|'sprint'|'crouch'|'interact'|'flashlight'|'inventory';
export type Frame={moveX:number;moveY:number;lookX:number;lookY:number;gamepadLookX:number;gamepadLookY:number;sprint:boolean;crouch:boolean;interactPressed:boolean;flashlightPressed:boolean;inventoryPressed:boolean;gamepad:boolean};
const defaults:Record<Action,string>={forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',sprint:'ShiftLeft',crouch:'ControlLeft',interact:'KeyE',flashlight:'KeyF',inventory:'Tab'};
const actions=Object.keys(defaults) as Action[];
const clamp=(v:number)=>Math.max(-1,Math.min(1,v));
const dead=(v:number,d=.17)=>Math.abs(v)<d?0:Math.sign(v)*((Math.abs(v)-d)/(1-d));
const bindable=(code:string)=>!!code&&code!=='Escape'&&!/^F(?:[1-9]|1[0-2])$/.test(code)&&!/^Meta/.test(code)&&!/^Alt/.test(code);
function sanitizeBindings(value:unknown):Record<Action,string>{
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
export class InputManager{
 readonly bindings:Record<Action,string>;private keys=new Set<string>();private prev=new Set<Action>();private tx=0;private ty=0;private ts=false;private tc=false;private lx=0;private ly=0;private padIndex:number|null=null;
 private kd=(e:KeyboardEvent)=>{if(Object.values(this.bindings).includes(e.code)||e.code==='Tab')e.preventDefault();this.keys.add(e.code);};
 private ku=(e:KeyboardEvent)=>this.keys.delete(e.code);
 private blur=()=>{this.keys.clear();this.tx=this.ty=this.lx=this.ly=0;this.ts=this.tc=false;this.prev.clear();};
 private con=(e:GamepadEvent)=>{this.padIndex=e.gamepad.index;};private dis=(e:GamepadEvent)=>{if(this.padIndex===e.gamepad.index){this.padIndex=null;this.prev.clear();}};
 constructor(){let stored:unknown={};try{stored=JSON.parse(localStorage.getItem('jupiter2011-controls-v1')||'{}');}catch{}this.bindings=sanitizeBindings(stored);window.addEventListener('keydown',this.kd);window.addEventListener('keyup',this.ku);window.addEventListener('blur',this.blur);window.addEventListener('gamepadconnected',this.con);window.addEventListener('gamepaddisconnected',this.dis);}
 setTouchMove(x:number,y:number){this.tx=clamp(x);this.ty=clamp(y);}setTouchAction(a:'sprint'|'crouch',v:boolean){if(a==='sprint')this.ts=v;else this.tc=v;}setLookDelta(x:number,y:number){this.lx+=x;this.ly+=y;}
 rebind(a:Action,code:string){if(!bindable(code)||actions.some(other=>other!==a&&this.bindings[other]===code))return false;this.bindings[a]=code;try{localStorage.setItem('jupiter2011-controls-v1',JSON.stringify(this.bindings));}catch{}return true;}
 restoreDefaults(){Object.assign(this.bindings,defaults);try{localStorage.setItem('jupiter2011-controls-v1',JSON.stringify(this.bindings));}catch{}}
 private down(a:Action){return this.keys.has(this.bindings[a]);}
 frame():Frame{const pads=typeof navigator.getGamepads==='function'?navigator.getGamepads():null;let p:Gamepad|null=null;if(pads){if(this.padIndex!==null)p=pads[this.padIndex]??null;if(!p)for(let i=0;i<pads.length;i++)if(pads[i]){p=pads[i];this.padIndex=i;break;}}
 const axis=(i:number)=>dead(p?.axes[i]??0),btn=(i:number)=>!!p?.buttons[i]?.pressed;
 const edge=(a:Action,b:number)=>{const now=this.down(a)||btn(b),was=this.prev.has(a);if(now)this.prev.add(a);else this.prev.delete(a);return now&&!was;};
 const f:Frame={moveX:clamp(Number(this.down('right'))-Number(this.down('left'))+this.tx+axis(0)),moveY:clamp(Number(this.down('forward'))-Number(this.down('back'))-this.ty-axis(1)),lookX:this.lx,lookY:this.ly,gamepadLookX:axis(2),gamepadLookY:axis(3),sprint:this.down('sprint')||this.ts||btn(4),crouch:this.down('crouch')||this.tc||btn(1),interactPressed:edge('interact',0),flashlightPressed:edge('flashlight',2),inventoryPressed:edge('inventory',3),gamepad:!!p};this.lx=0;this.ly=0;return f;}
 dispose(){window.removeEventListener('keydown',this.kd);window.removeEventListener('keyup',this.ku);window.removeEventListener('blur',this.blur);window.removeEventListener('gamepadconnected',this.con);window.removeEventListener('gamepaddisconnected',this.dis);}
}
