import test from 'node:test';
import assert from 'node:assert/strict';
import {interactionVisible} from '../src/game/InteractionVisibility.ts';

test('clear line of sight permits an interaction',()=>assert.equal(interactionVisible(2.4,[]),true));
test('a wall before the target blocks the interaction',()=>assert.equal(interactionVisible(2.4,[1.1]),false));
test('a wall behind the target does not block it',()=>assert.equal(interactionVisible(2.4,[2.8]),true));
test('the nearest of several blockers determines visibility',()=>assert.equal(interactionVisible(2.4,[3.1,1.8,4]),false));
test('multiple blockers entirely behind the target remain harmless',()=>assert.equal(interactionVisible(2.4,[2.6,3.2,8]),true));
test('the target surface itself may be coincident with the blocker distance',()=>assert.equal(interactionVisible(2,[2]),true));
test('small numerical surface differences use the configured tolerance',()=>assert.equal(interactionVisible(2,[1.95],.08),true));
test('a blocker beyond the tolerance in front of the target blocks',()=>assert.equal(interactionVisible(2,[1.8],.08),false));
test('negative or non-finite blocker distances are ignored as invalid ray results',()=>assert.equal(interactionVisible(2,[-1,NaN,Infinity,2.5]),true));
test('invalid target distances and invalid tolerances fail closed',()=>{
 assert.equal(interactionVisible(NaN,[]),false);
 assert.equal(interactionVisible(Infinity,[]),false);
 assert.equal(interactionVisible(-.1,[]),false);
 assert.equal(interactionVisible(2,[],NaN),false);
 assert.equal(interactionVisible(2,[],-.01),false);
});
