import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('analog display treatment remains restrained rather than obscuring gameplay', () => {
  assert.match(css, /#vhs\{[\s\S]*?opacity:\.13/);
  assert.match(css, /mix-blend-mode:soft-light/);
  assert.match(css, /radial-gradient\(ellipse at center,transparent 52%,rgba\(0,0,0,\.42\)\)/);
});

test('interactive interface controls have visible keyboard focus', () => {
  assert.match(css, /button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible/);
  assert.match(css, /outline:2px solid #b7d5c9/);
  assert.match(css, /outline-offset:3px/);
});

test('reduced-motion preference keeps display effects subtle', () => {
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?#vhs\{opacity:\.06\}/);
});
