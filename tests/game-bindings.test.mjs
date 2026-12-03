import test from 'node:test';
import assert from 'node:assert/strict';
import {actions,defaults,sanitizeBindings} from '../src/game/bindings.ts';

const unique = bindings => assert.equal(new Set(actions.map(action => bindings[action])).size, actions.length);

test('missing or malformed saved data returns the default bindings', () => {
  assert.deepEqual(sanitizeBindings(null), defaults);
  assert.deepEqual(sanitizeBindings('not-an-object'), defaults);
});

test('duplicate saved assignments are rejected and defaults remain unique', () => {
  const result = sanitizeBindings({forward:'KeyQ',back:'KeyQ'});
  assert.equal(result.forward, defaults.forward);
  assert.equal(result.back, defaults.back);
  unique(result);
});

test('valid custom swaps are preserved', () => {
  const result = sanitizeBindings({forward:'KeyS',back:'KeyW'});
  assert.equal(result.forward, 'KeyS');
  assert.equal(result.back, 'KeyW');
  unique(result);
});

test('custom bindings cannot collide with another action default fallback', () => {
  const result = sanitizeBindings({forward:'KeyS'});
  assert.equal(result.forward, 'KeyS');
  assert.notEqual(result.back, 'KeyS');
  unique(result);
});

test('reserved keys and non-string values are rejected', () => {
  const result = sanitizeBindings({forward:'Escape',back:'F1',left:'MetaLeft',right:42});
  assert.equal(result.forward, defaults.forward);
  assert.equal(result.back, defaults.back);
  assert.equal(result.left, defaults.left);
  assert.equal(result.right, defaults.right);
  unique(result);
});
