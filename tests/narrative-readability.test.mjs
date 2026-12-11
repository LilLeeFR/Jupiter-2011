import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('dialogue subtitles use a high-contrast readable surface', () => {
  assert.match(css, /\.dialogue-subtitle\{[\s\S]*?background:rgba\(3,8,10,\.97\)/);
  assert.match(css, /\.dialogue-subtitle\{[\s\S]*?border:1px solid rgba\(184,211,200,\.72\)/);
  assert.match(css, /\.dialogue-subtitle p\{[\s\S]*?font:500 clamp\(\.92rem,1\.45vw,1\.08rem\)\/1\.62 system-ui,sans-serif/);
});

test('cinematic dialogue has responsive sizing and readable contrast', () => {
  assert.match(css, /\.cinematic h2\{[\s\S]*?font-size:clamp\(19px,3\.2vw,32px\)/);
  assert.match(css, /\.cinematic p\{[\s\S]*?font:500 clamp\(13px,1\.55vw,16px\)\/1\.75 system-ui,sans-serif/);
  assert.match(css, /@media\(max-width:700px\)[\s\S]*?\.cinematic p\{font-size:clamp\(13px,3\.5vw,15px\)/);
});

test('narrative captions respect reduced-motion preference and tablet safe areas', () => {
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?#vhs\{opacity:\.08\}/);
  assert.match(css, /env\(safe-area-inset-bottom,0px\)/);
});
