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
