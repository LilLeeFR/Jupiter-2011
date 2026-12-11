import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const source=await readFile(new URL('../src/main.ts',import.meta.url),'utf8');
const start=source.indexOf('for(const apparition of world.crewApparitions)');
const end=source.indexOf('if(ventState.active)',start);
const loop=source.slice(start,end);

test('crew apparition oscillations use encounter age rather than wall-clock frame time',()=>{
 assert.ok(start>=0&&end>start);
 assert.ok(loop.includes('const animationAge=(age??0)*1000'));
 assert.ok(loop.includes('Math.sin(animationAge/190+apparition.phase)'));
 assert.ok(loop.includes('Math.sin(animationAge/105+apparition.phase)'));
 assert.ok(loop.includes('Math.sin(animationAge/180+apparition.phase)'));
 assert.equal(loop.includes('performance.now()'),false);
});

test('crew apparition torso receives subtle breathing motion',()=>{
 assert.match(loop,/apparition\.torso\.position\.y=\.86\+pose\.breath/);
});

test('crew breathing intensity responds to fear and alarm without large body displacement',()=>{
 assert.match(loop,/pose\.breath\*\(1\+reaction\.fear\*\.9\+alarm\.weight\*\.8\)/);
});
