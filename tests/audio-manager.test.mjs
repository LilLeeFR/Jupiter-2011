import test from 'node:test';
import assert from 'node:assert/strict';
import {AudioManager} from '../src/game/AudioManager.ts';

test('audio manager safely declines browser audio when no window exists',()=>{
 const audio=new AudioManager();
 assert.equal(audio.start(),false);
 audio.dispose();
});
test('audio enable state can be changed without creating browser globals',()=>{
 const audio=new AudioManager();
 assert.doesNotThrow(()=>audio.setEnabled(false));
 assert.doesNotThrow(()=>audio.setEnabled(true));
 audio.dispose();
});

test('alarm pulse safely no-ops when browser audio is unavailable',()=>{
 const audio=new AudioManager();
 assert.doesNotThrow(()=>audio.alarmPulse());
 audio.dispose();
});

test('speech completion reports success only after every utterance ends',()=>{
 const previous={window:globalThis.window,utterance:globalThis.SpeechSynthesisUtterance};
 const utterances=[];globalThis.window={speechSynthesis:{getVoices:()=>[],speak:u=>utterances.push(u),cancel(){}}};
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 try{const audio=new AudioManager(),results=[];assert.equal(audio.speakLines([{speaker:'case',text:'First line.'},{speaker:'case',text:'Second line.'}],()=>({pitch:1,rate:1,preferredVoice:[],radio:false}),v=>results.push(v)),true);assert.equal(results.length,0);utterances[0].onend();setTimeout(()=>{utterances[1].onend();},300);return new Promise(resolve=>setTimeout(()=>{assert.deepEqual(results,[true]);audio.dispose();resolve();},650));}
 finally{if(previous.window===undefined)delete globalThis.window;else globalThis.window=previous.window;if(previous.utterance===undefined)delete globalThis.SpeechSynthesisUtterance;else globalThis.SpeechSynthesisUtterance=previous.utterance;}
});
test('speech errors report incomplete delivery after queued playback',()=>{
 const previous={window:globalThis.window,utterance:globalThis.SpeechSynthesisUtterance};
 const utterances=[];globalThis.window={speechSynthesis:{getVoices:()=>[],speak:u=>utterances.push(u),cancel(){}}};globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 try{const audio=new AudioManager(),results=[];audio.speakLines([{speaker:'case',text:'A line that fails.'}],()=>({pitch:1,rate:1,preferredVoice:[],radio:false}),v=>results.push(v));utterances[0].onerror();return new Promise(resolve=>setTimeout(()=>{assert.deepEqual(results,[false]);audio.dispose();resolve();},300));}
 finally{if(previous.window===undefined)delete globalThis.window;else globalThis.window=previous.window;if(previous.utterance===undefined)delete globalThis.SpeechSynthesisUtterance;else globalThis.SpeechSynthesisUtterance=previous.utterance;}
});
