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

test('speech completion reports success only after an utterance ends',async()=>{
 const previous={window:globalThis.window,utterance:globalThis.SpeechSynthesisUtterance};
 const utterances=[];globalThis.window={speechSynthesis:{getVoices:()=>[],speak:u=>utterances.push(u),cancel(){}}};
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 const audio=new AudioManager(),results=[];
 try{
  assert.equal(audio.speakLines([{speaker:'case',text:'A completed line.'}],()=>({pitch:1,rate:1,preferredVoice:[],radio:false}),v=>results.push(v)),true);
  assert.equal(results.length,0);assert.equal(utterances.length,1);utterances[0].onend();
  await new Promise(resolve=>setTimeout(resolve,600));
  assert.deepEqual(results,[true]);
 }finally{audio.dispose();if(previous.window===undefined)delete globalThis.window;else globalThis.window=previous.window;if(previous.utterance===undefined)delete globalThis.SpeechSynthesisUtterance;else globalThis.SpeechSynthesisUtterance=previous.utterance;}
});
test('speech errors report incomplete delivery after queued playback',async()=>{
 const previous={window:globalThis.window,utterance:globalThis.SpeechSynthesisUtterance};
 const utterances=[];globalThis.window={speechSynthesis:{getVoices:()=>[],speak:u=>utterances.push(u),cancel(){}}};
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 const audio=new AudioManager(),results=[];
 try{
  audio.speakLines([{speaker:'case',text:'A line that fails.'}],()=>({pitch:1,rate:1,preferredVoice:[],radio:false}),v=>results.push(v));
  utterances[0].onerror();
  await new Promise(resolve=>setTimeout(resolve,600));
  assert.deepEqual(results,[false]);
 }finally{audio.dispose();if(previous.window===undefined)delete globalThis.window;else globalThis.window=previous.window;if(previous.utterance===undefined)delete globalThis.SpeechSynthesisUtterance;else globalThis.SpeechSynthesisUtterance=previous.utterance;}
});
test('stopping speech before completion reports incomplete delivery',()=>{
 const previous={window:globalThis.window,utterance:globalThis.SpeechSynthesisUtterance};
 const utterances=[];globalThis.window={speechSynthesis:{getVoices:()=>[],speak:u=>utterances.push(u),cancel(){}}};
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 const audio=new AudioManager(),results=[];
 try{audio.speakLines([{speaker:'case',text:'An interrupted line.'}],()=>({pitch:1,rate:1,preferredVoice:[],radio:false}),v=>results.push(v));audio.stopSpeech();assert.deepEqual(results,[false]);}
 finally{audio.dispose();if(previous.window===undefined)delete globalThis.window;else globalThis.window=previous.window;if(previous.utterance===undefined)delete globalThis.SpeechSynthesisUtterance;else globalThis.SpeechSynthesisUtterance=previous.utterance;}
});
