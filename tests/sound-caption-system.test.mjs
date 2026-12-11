import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveSoundCaption} from '../src/game/SoundCaptionSystem.ts';

test('door, repair, pickup, injury, alarm and radio cues have readable captions',()=>{for(const cue of ['door-open','door-close','repair','pickup','injury','alarm','radio'])assert.ok(resolveSoundCaption(cue));});
test('vent movement has a distinct environmental caption',()=>{assert.equal(resolveSoundCaption('vent'),'SCRAPING INSIDE THE VENT');assert.equal(resolveSoundCaption('enemy-vent'),'SCRAPING INSIDE THE VENT');});
test('hostile footsteps include camera-relative left and right direction',()=>{assert.equal(resolveSoundCaption('enemy-step',-.8),'HOSTILE FOOTSTEPS — LEFT');assert.equal(resolveSoundCaption('enemy-step',.8),'HOSTILE FOOTSTEPS — RIGHT');});
test('front or rear hostile footsteps remain direction-neutral',()=>{assert.equal(resolveSoundCaption('enemy-step',0),'HOSTILE FOOTSTEPS');});
test('hostile search, pursuit, windup, impact and breathing are captioned',()=>{for(const cue of ['enemy-search','enemy-pursuit','enemy-windup','enemy-impact','enemy-breath'])assert.ok(resolveSoundCaption(cue));});
test('unknown cues fail closed',()=>{for(const cue of [null,undefined,'unknown',4,{}])assert.equal(resolveSoundCaption(cue),null);});
test('malformed pan values do not create false left/right direction',()=>{for(const pan of [NaN,Infinity,-Infinity,'left'])assert.equal(resolveSoundCaption('enemy-step',pan),'HOSTILE FOOTSTEPS');});
test('caption mapping is deterministic',()=>{assert.equal(resolveSoundCaption('enemy-windup'),resolveSoundCaption('enemy-windup'));});

import {mergeSoundCaptions,soundCaptionDuration} from '../src/game/SoundCaptionSystem.ts';
test('rapid sound captions retain distinct nearby cues instead of hiding the previous event',()=>{
 assert.equal(mergeSoundCaptions('PRESSURE DOOR OPENING','WARNING ALARM'),'PRESSURE DOOR OPENING · WARNING ALARM');
});
test('sound caption aggregation deduplicates and bounds the visible cue stack',()=>{
 assert.equal(mergeSoundCaptions('WARNING ALARM','WARNING ALARM'),'WARNING ALARM');
 assert.equal(mergeSoundCaptions('A · B · C','D',3),'B · C · D');
 assert.equal(mergeSoundCaptions('A','B',0),'A · B');
});
test('sound caption reading time grows with text but remains bounded',()=>{
 assert.equal(soundCaptionDuration('SHORT CUE'),1800);
 assert.ok(soundCaptionDuration('A longer caption that needs more reading time')>1800);
 assert.equal(soundCaptionDuration('x'.repeat(1000)),4200);
});
