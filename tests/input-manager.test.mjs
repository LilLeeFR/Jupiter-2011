import test from 'node:test';
import assert from 'node:assert/strict';
import {InputManager} from '../src/game/InputManager.ts';

class FakeTarget{
 listeners=new Map();
 addEventListener(type,fn){const set=this.listeners.get(type)||new Set();set.add(fn);this.listeners.set(type,set);}
 removeEventListener(type,fn){this.listeners.get(type)?.delete(fn);}
 emit(type,event={}){for(const fn of this.listeners.get(type)||[])fn(event);}
}
const fakeWindow=new FakeTarget();
const fakeDocument=Object.assign(new FakeTarget(),{hidden:false});
const storage=new Map();
globalThis.window=fakeWindow;
globalThis.document=fakeDocument;
globalThis.localStorage={getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,String(value))};
let pads=[];
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{getGamepads:()=>pads}});
const make=()=>{storage.clear();pads=[];return new InputManager();};
const key=(code,extra={})=>{let prevented=false;fakeWindow.emit('keydown',{code,target:null,isComposing:false,preventDefault(){prevented=true;},...extra});return prevented;};
const release=code=>fakeWindow.emit('keyup',{code});

test('editable fields do not leak keyboard input into gameplay',()=>{
 const input=make();
 const target={closest:selector=>selector.includes('input'),isContentEditable:false};
 key('KeyW',{target});
 assert.equal(input.frame().moveY,0);
 input.dispose();
});
test('IME composition keystrokes are ignored by gameplay input',()=>{
 const input=make();key('KeyW',{isComposing:true});
 assert.equal(input.frame().moveY,0);input.dispose();
});
test('only currently bound keys suppress browser defaults',()=>{
 const input=make();
 assert.equal(key('Tab'),true);
 assert.equal(key('KeyQ'),false);
 input.rebind('inventory','KeyI');
 assert.equal(key('Tab'),false);
 assert.equal(key('KeyI'),true);
 input.dispose();
});
test('touch movement rejects non-finite values and clamps each axis',()=>{
 const input=make();input.setTouchMove(Infinity,-4);
 const f=input.frame();assert.equal(f.moveX,0);assert.equal(f.moveY,1);
 input.setTouchMove(.5,-.25);const next=input.frame();
 assert.equal(next.moveX,.5);assert.equal(next.moveY,.25);input.dispose();
});
test('touch action state is boolean and releases cleanly',()=>{
 const input=make();input.setTouchAction('sprint',1);
 assert.equal(input.frame().sprint,true);
 input.setTouchAction('sprint',false);
 assert.equal(input.frame().sprint,false);
 input.setTouchAction('crouch',true);assert.equal(input.frame().crouch,true);
 input.reset();assert.equal(input.frame().crouch,false);input.dispose();
});
test('look deltas reject invalid values, cap accumulated input and consume once',()=>{
 const input=make();input.setLookDelta(NaN,Infinity);input.setLookDelta(5000,-5000);
 const first=input.frame();assert.equal(first.lookX,2000);assert.equal(first.lookY,-2000);
 const second=input.frame();assert.equal(second.lookX,0);assert.equal(second.lookY,0);input.dispose();
});
test('unavailable or throwing gamepad APIs fall back to keyboard safely',()=>{
 const input=make();Object.defineProperty(globalThis,'navigator',{configurable:true,value:{getGamepads(){throw new Error('permission denied');}}});
 key('KeyW');const f=input.frame();assert.equal(f.moveY,1);assert.equal(f.gamepad,false);
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{getGamepads:()=>pads}});
 input.dispose();
});
test('malformed gamepad axes and button values are treated as neutral',()=>{
 pads=[{index:0,connected:true,axes:[NaN,Infinity,undefined],buttons:[{pressed:false,value:NaN}],}];
 const input=make();const f=input.frame();
 assert.equal(f.moveX,0);assert.equal(f.moveY,0);assert.equal(f.gamepadLookX,0);assert.equal(f.gamepadLookY,0);
 assert.equal(f.interactPressed,false);input.dispose();
});
test('gamepad action buttons trigger one edge per press and support analog button thresholds',()=>{
 pads=[{index:0,connected:true,axes:[],buttons:[{pressed:false,value:0}]}];
 const input=make();assert.equal(input.frame().interactPressed,false);
 pads[0].buttons[0]={pressed:false,value:.7};
 assert.equal(input.frame().interactPressed,true);
 assert.equal(input.frame().interactPressed,false);
 pads[0].buttons[0]={pressed:false,value:0};
 assert.equal(input.frame().interactPressed,false);
 pads[0].buttons[0]={pressed:true,value:1};
 assert.equal(input.frame().interactPressed,true);input.dispose();
});
test('a disconnected selected gamepad falls back to another connected controller',()=>{
 pads=[{index:0,connected:true,axes:[0,0,0,0],buttons:[]},{index:1,connected:true,axes:[-.8,0,0,0],buttons:[]}];
 const input=make();assert.equal(input.frame().moveX,0);
 pads[0]=null;const f=input.frame();assert.ok(f.moveX<-.7);assert.equal(f.gamepad,true);input.dispose();
});
test('rebinding rejects duplicates and invalid actions and clears stale held keys',()=>{
 const input=make();key('KeyW');assert.equal(input.frame().moveY,1);
 assert.equal(input.rebind('forward','KeyE'),false);
 assert.equal(input.rebind('not-an-action','KeyQ'),false);
 assert.equal(input.rebind('forward','Escape'),false);
 assert.equal(input.rebind('forward','KeyQ'),true);
 assert.equal(input.frame().moveY,0);
 assert.equal(input.bindings.forward,'KeyQ');input.dispose();
});
test('restoring defaults clears edge and held input state',()=>{
 const input=make();input.rebind('forward','KeyQ');key('KeyQ');assert.equal(input.frame().moveY,1);
 input.restoreDefaults();assert.equal(input.frame().moveY,0);assert.equal(input.bindings.forward,'KeyW');input.dispose();
});
