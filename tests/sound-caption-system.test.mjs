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
