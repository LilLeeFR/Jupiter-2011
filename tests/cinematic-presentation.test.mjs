import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {cutsceneCatalog,cutsceneSpeakerLabel} from '../src/game/CinematicDirectorSystem.ts';

test('cinematic speaker labels preserve canonical crew identities',()=>{
 assert.equal(cutsceneSpeakerLabel('case'),'CASE D. BAKER');
 assert.equal(cutsceneSpeakerLabel('forrest'),'FORREST WALDRON');
 assert.equal(cutsceneSpeakerLabel('joseph'),'JOSEPH J. BARTOLOZZI');
 assert.equal(cutsceneSpeakerLabel('nicholas'),'NICHOLAS STEWART');
});
test('every authored cinematic cue resolves to a non-empty canonical speaker label',()=>{
 const speakers=new Set(cutsceneCatalog.flatMap(scene=>scene.cues.map(cue=>cue.speaker)));
 assert.deepEqual([...speakers].sort(),['case','forrest','joseph','nicholas']);
 for(const scene of cutsceneCatalog)for(const cue of scene.cues){
  assert.ok(cutsceneSpeakerLabel(cue.speaker).length>3,scene.id+' cue at '+cue.at);
 }
});
test('cinematic runtime updates speaker attribution with each new dialogue cue',async()=>{
 const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');
 assert.match(source,/cutsceneSpeakerLabel\(sample\.cue\.speaker\)/);
 assert.match(source,/\$\('cinematic-speaker'\)\.textContent=cutsceneSpeakerLabel/);
 assert.match(source,/\$\('cinematic-speaker'\)\.textContent='SOURCE VOICE \/\/ IDENTIFICATION PENDING'/);
});
test('cinematic presentation exposes an accessible live speaker and dialogue caption',async()=>{
 const html=await readFile(fileURLToPath(new URL('../index.html',import.meta.url)),'utf8');
 assert.match(html,/<small id="cinematic-speaker"[^>]*aria-live="polite"/);
 assert.match(html,/<p id="cinematic-text"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
 const css=await readFile(fileURLToPath(new URL('../src/style.css',import.meta.url)),'utf8');
 assert.match(css,/\.cinematic \.cinematic-speaker/);
});
