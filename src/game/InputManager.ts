import {actions,defaults,clamp,radialDeadzone,bindable,sanitizeBindings,type Action} from './bindings';
export type {Action} from './bindings';
export type Frame={moveX:number;moveY:number;lookX:number;lookY:number;gamepadLookX:number;gamepadLookY:number;sprint:boolean;crouch:boolean;interactPressed:boolean;flashlightPressed:boolean;inventoryPressed:boolean;gamepad:boolean};
export class InputManager{
 readonly bindings:Record<Action,string>;private keys=new Set<string>();private prev=new Set<Action>();private tx=0;private ty=0;private ts=false;private tc=false;private lx=0;private ly=0;private padIndex:number|null=null;
 private kd=(e:KeyboardEvent)=>{if(Object.values(this.bindings).includes(e.code)||e.code==='Tab')e.preventDefault();this.keys.add(e.code);};
 private ku=(e:KeyboardEvent)=>this.keys.delete(e.code);
 private blur=()=>this.reset();private visibility=()=>{if(document.hidden)this.reset();};
 private con=(e:GamepadEvent)=>{this.padIndex=e.gamepad.index;};private dis=(e:GamepadEvent)=>{if(this.padIndex===e.gamepad.index){this.padIndex=null;this.prev.clear();}};
 constructor(){let stored:unknown={};try{stored=JSON.parse(localStorage.getItem('jupiter2011-controls-v1')||'{}');}catch{}this.bindings=sanitizeBindings(stored);window.addEventListener('keydown',this.kd);window.addEventListener('keyup',this.ku);window.addEventListener('blur',this.blur);document.addEventListener('visibilitychange',this.visibility);window.addEventListener('gamepadconnected',this.con);window.addEventListener('gamepaddisconnected',this.dis);}
 reset(){this.keys.clear();this.tx=this.ty=this.lx=this.ly=0;this.ts=this.tc=false;this.prev.clear();}
 setTouchMove(x:number,y:number){this.tx=clamp(x);this.ty=clamp(y);}setTouchAction(a:'sprint'|'crouch',v:boolean){if(a==='sprint')this.ts=v;else this.tc=v;}setLookDelta(x:number,y:number){this.lx+=x;this.ly+=y;}
 rebind(a:Action,code:string){if(!bindable(code)||actions.some(other=>other!==a&&this.bindings[other]===code))return false;this.bindings[a]=code;try{localStorage.setItem('jupiter2011-controls-v1',JSON.stringify(this.bindings));}catch{}return true;}
 restoreDefaults(){Object.assign(this.bindings,defaults);try{localStorage.setItem('jupiter2011-controls-v1',JSON.stringify(this.bindings));}catch{}}
 private down(a:Action){return this.keys.has(this.bindings[a]);}
 frame():Frame{const pads=typeof navigator.getGamepads==='function'?navigator.getGamepads():null;let p:Gamepad|null=null;if(pads){if(this.padIndex!==null)p=pads[this.padIndex]??null;if(!p)for(let i=0;i<pads.length;i++)if(pads[i]){p=pads[i];this.padIndex=i;break;}}
 const leftStick=radialDeadzone(p?.axes[0]??0,p?.axes[1]??0),rightStick=radialDeadzone(p?.axes[2]??0,p?.axes[3]??0),btn=(i:number)=>!!p?.buttons[i]?.pressed;
 const edge=(a:Action,b:number)=>{const now=this.down(a)||btn(b),was=this.prev.has(a);if(now)this.prev.add(a);else this.prev.delete(a);return now&&!was;};
 const f:Frame={moveX:clamp(Number(this.down('right'))-Number(this.down('left'))+this.tx+leftStick.x),moveY:clamp(Number(this.down('forward'))-Number(this.down('back'))-this.ty-leftStick.y),lookX:this.lx,lookY:this.ly,gamepadLookX:rightStick.x,gamepadLookY:rightStick.y,sprint:this.down('sprint')||this.ts||btn(4),crouch:this.down('crouch')||this.tc||btn(1),interactPressed:edge('interact',0),flashlightPressed:edge('flashlight',2),inventoryPressed:edge('inventory',3),gamepad:!!p};this.lx=0;this.ly=0;return f;}
 dispose(){window.removeEventListener('keydown',this.kd);window.removeEventListener('keyup',this.ku);window.removeEventListener('blur',this.blur);document.removeEventListener('visibilitychange',this.visibility);window.removeEventListener('gamepadconnected',this.con);window.removeEventListener('gamepaddisconnected',this.dis);}
}
