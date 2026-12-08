import test from 'node:test';
import assert from 'node:assert/strict';
import {initialPostgame,isValidPostgameRecord,restorePostgame,unlockPostgame,recoverPostgameFragment,postgameProgress,postgameComplete,postgameFragments,getPostgameFragment,isPostgameFragmentId,isPostgameFragmentAvailable,getArchiveEpilogue} from '../src/game/PostgameSystem.ts';
test('postgame starts locked with no recovered fragments',()=>assert.deepEqual(initialPostgame(),{unlocked:false,recovered:[]}));
test('cannot unlock the gallery before the debrief is sealed',()=>assert.deepEqual(unlockPostgame(initialPostgame(),false),initialPostgame()));
test('sealed debrief unlocks the gallery',()=>assert.equal(unlockPostgame(initialPostgame(),true).unlocked,true));
test('fragment recovery requires both unlocked state and completed debrief',()=>{const s=recoverPostgameFragment(initialPostgame(),'window-log',true);assert.equal(s.recovered.length,0);});
test('valid fragment is recovered once',()=>{const s=recoverPostgameFragment(unlockPostgame(initialPostgame(),true),'window-log',true);assert.deepEqual(s.recovered,['window-log']);assert.equal(recoverPostgameFragment(s,'window-log',true),s);});
test('fragment identifiers are constrained to the catalog',()=>assert.equal(postgameFragments.length,4));
test('restore strips unknown fragments and requires completed debrief',()=>{assert.deepEqual(restorePostgame({unlocked:true,recovered:['window-log','bogus']},false),initialPostgame());assert.deepEqual(restorePostgame({unlocked:true,recovered:['window-log','bogus']},true),{unlocked:true,recovered:['window-log']});});
test('progress is bounded from zero to one',()=>{let s=unlockPostgame(initialPostgame(),true);assert.equal(postgameProgress(s),0);for(const f of postgameFragments)s=recoverPostgameFragment(s,f.id,true,f.id==='signal-echo');assert.equal(postgameProgress(s),1);});
test('all four recovered fragments complete the optional archive',()=>{let s=unlockPostgame(initialPostgame(),true);for(const f of postgameFragments)s=recoverPostgameFragment(s,f.id,true,f.id==='signal-echo');assert.equal(postgameComplete(s),true);});
test('each archive fragment has distinct narrative and source attribution',()=>{const ids=new Set(postgameFragments.map(f=>f.id)),sources=new Set(postgameFragments.map(f=>f.source));assert.equal(ids.size,4);assert.equal(sources.size,4);assert.ok(postgameFragments.every(f=>f.body.length>80&&f.detail.length>10));});

test('return-pulse fragment is present as a fourth optional discovery',()=>assert.ok(postgameFragments.some(f=>f.id==='signal-echo'&&f.source.includes('AUXILIARY ARRAY'))));

test('every catalog fragment passes the same identifier guard used by the recovery UI',()=>{for(const fragment of postgameFragments)assert.equal(isPostgameFragmentId(fragment.id),true);});
test('recovery UI identifier guard rejects malformed and unknown values',()=>{for(const value of [null,undefined,4,{},'signal','signal-echo ','unknown'])assert.equal(isPostgameFragmentId(value),false);});
test('the fourth return-pulse discovery can be preserved through the shared recovery path',()=>{const unlocked=unlockPostgame(initialPostgame(),true);const recovered=recoverPostgameFragment(unlocked,'signal-echo',true,true);assert.deepEqual(recovered.recovered,['signal-echo']);});

test('ordinary archive discoveries unlock after the sealed debrief',()=>{for(const fragment of postgameFragments.filter(f=>f.id!=='signal-echo'))assert.equal(isPostgameFragmentAvailable(fragment.id,true,false),true);});
test('return pulse remains locked until the observation array is powered',()=>{assert.equal(isPostgameFragmentAvailable('signal-echo',true,false),false);assert.equal(isPostgameFragmentAvailable('signal-echo',true,true),true);});
test('domain recovery rejects a return pulse without restored array power',()=>{const unlocked=unlockPostgame(initialPostgame(),true);assert.equal(recoverPostgameFragment(unlocked,'signal-echo',true),unlocked);assert.deepEqual(recoverPostgameFragment(unlocked,'signal-echo',true,true).recovered,['signal-echo']);});
test('no archive fragment is available before the debrief is sealed',()=>{for(const fragment of postgameFragments)assert.equal(isPostgameFragmentAvailable(fragment.id,false,true),false);});


test('final archive epilogue remains locked until all fragments are recovered',()=>{const state=unlockPostgame(initialPostgame(),true);assert.equal(getArchiveEpilogue(state,true),null);let next=state;for(const id of ['window-log','flight-recorder','crew-memorial'])next=recoverPostgameFragment(next,id,true,true);assert.equal(getArchiveEpilogue(next,true),null);});
test('final archive epilogue unlocks after all four postgame fragments',()=>{let state=unlockPostgame(initialPostgame(),true);for(const id of ['window-log','flight-recorder','crew-memorial','signal-echo'])state=recoverPostgameFragment(state,id,true,true);assert.equal(postgameComplete(state),true);assert.ok(getArchiveEpilogue(state,true));});
test('epilogue preserves unresolved status instead of asserting a definitive cause',()=>{let state=unlockPostgame(initialPostgame(),true);for(const id of ['window-log','flight-recorder','crew-memorial','signal-echo'])state=recoverPostgameFragment(state,id,true,true);const epilogue=getArchiveEpilogue(state,true);assert.ok(epilogue?.body.includes('cannot establish'));assert.ok(epilogue?.body.includes('one ending'));assert.ok(epilogue?.body.includes('Case D. Baker escapes in the pod'));});
test('epilogue retrieval is immutable and returns a fresh object',()=>{let state=unlockPostgame(initialPostgame(),true);for(const id of ['window-log','flight-recorder','crew-memorial','signal-echo'])state=recoverPostgameFragment(state,id,true,true);const a=getArchiveEpilogue(state,true),b=getArchiveEpilogue(state,true);assert.deepEqual(a,b);assert.notEqual(a,b);});

test('restored return-pulse fragment is discarded when gallery power is incomplete',()=>{assert.deepEqual(restorePostgame({unlocked:true,recovered:['window-log','signal-echo']},true,false),{unlocked:true,recovered:['window-log']});});
test('restored return-pulse fragment survives only when gallery power is complete',()=>{assert.deepEqual(restorePostgame({unlocked:true,recovered:['signal-echo']},true,true),{unlocked:true,recovered:['signal-echo']});});
test('legacy two-argument restore remains safe and does not assume gallery power',()=>{assert.deepEqual(restorePostgame({unlocked:true,recovered:['signal-echo']},true),{unlocked:true,recovered:[]});});
test('malformed array roots cannot unlock the postgame archive',()=>{assert.deepEqual(restorePostgame([],true,true),initialPostgame());});
test('duplicate and unknown restored fragment IDs are normalized to catalog entries',()=>{assert.deepEqual(restorePostgame({unlocked:true,recovered:['window-log','window-log','unknown']},true,true),{unlocked:true,recovered:['window-log']});});
test('main restores gallery power before reconciling postgame fragment dependencies',async()=>{const {readFile}=await import('node:fs/promises');const {fileURLToPath}=await import('node:url');const source=await readFile(fileURLToPath(new URL('../src/main.ts',import.meta.url)),'utf8');const power=source.indexOf('galleryPower=restoreGalleryPower(');const postgame=source.indexOf('postgameState=restorePostgame(');assert.ok(power>=0&&postgame>power);assert.ok(source.includes('debriefIsComplete(debriefState),galleryPower.complete'));});

test('unlock transition revokes stale archive access when the debrief prerequisite is false',()=>{
 const unlocked=unlockPostgame(initialPostgame(),true);
 const recovered=recoverPostgameFragment(unlocked,'window-log',true);
 assert.deepEqual(unlockPostgame(recovered,false),initialPostgame());
});
test('debrief and gallery prerequisites require literal true proof values',()=>{
 const unlocked=unlockPostgame(initialPostgame(),true);
 assert.deepEqual(restorePostgame({unlocked:true,recovered:['window-log']},1,true),initialPostgame());
 assert.equal(unlockPostgame(initialPostgame(),1).unlocked,false);
 assert.equal(isPostgameFragmentAvailable('window-log',1,true),false);
 assert.equal(isPostgameFragmentAvailable('signal-echo',true,1),false);
 assert.deepEqual(recoverPostgameFragment(unlocked,'signal-echo',true,1),unlocked);
});
test('invalidating the debrief does not preserve a completed archive through the unlock transition',()=>{
 let state=unlockPostgame(initialPostgame(),true);
 for(const fragment of postgameFragments)state=recoverPostgameFragment(state,fragment.id,true,true);
 assert.equal(postgameComplete(state),true);
 const revoked=unlockPostgame(state,false);
 assert.equal(postgameComplete(revoked),false);
 assert.equal(getArchiveEpilogue(revoked,true),null);
});

test('final epilogue requires explicit sealed-debrief proof even when every fragment is present',()=>{
 let state=unlockPostgame(initialPostgame(),true);
 for(const id of ['window-log','flight-recorder','crew-memorial','signal-echo'])state=recoverPostgameFragment(state,id,true,true);
 assert.equal(postgameComplete(state),true);
 assert.equal(getArchiveEpilogue(state,false),null);
 assert.equal(getArchiveEpilogue(state,1),null);
 assert.equal(getArchiveEpilogue(state,true)?.title,'THE RECORD REMAINS OPEN');
});
test('final epilogue fails closed when debrief proof is omitted',()=>{
 let state=unlockPostgame(initialPostgame(),true);
 for(const id of ['window-log','flight-recorder','crew-memorial','signal-echo'])state=recoverPostgameFragment(state,id,true,true);
 assert.equal(getArchiveEpilogue(state),null);
});

test('parseable postgame records must have exact boolean and array fields',()=>{
 for(const value of [null,[],{}, {unlocked:1,recovered:[]},{unlocked:true,recovered:null},{unlocked:false,recovered:['window-log']}]) {
  assert.equal(isValidPostgameRecord(value,true,true),false);
  assert.deepEqual(restorePostgame(value,true,true),initialPostgame());
 }
});
test('duplicate, unknown, and non-string fragment IDs invalidate the entire archive record',()=>{
 for(const recovered of [['window-log','window-log'],['window-log','unknown'],['window-log',null],['signal-echo','signal-echo']]) {
  const value={unlocked:true,recovered};
  assert.equal(isValidPostgameRecord(value,true,true),false);
  assert.deepEqual(restorePostgame(value,true,true),initialPostgame());
 }
});
test('postgame restoration rejects archive access without sealed debrief proof',()=>{
 const value={unlocked:true,recovered:['window-log']};
 assert.equal(isValidPostgameRecord(value,false,true),false);
 assert.deepEqual(restorePostgame(value,false,true),initialPostgame());
});
test('postgame restoration rejects return-pulse recovery without gallery power proof',()=>{
 const value={unlocked:true,recovered:['window-log','signal-echo']};
 assert.equal(isValidPostgameRecord(value,true,false),false);
 assert.deepEqual(restorePostgame(value,true,false),initialPostgame());
});
test('valid unique archive records preserve discovery order and every recovered fragment',()=>{
 const value={unlocked:true,recovered:['crew-memorial','window-log','signal-echo']};
 assert.equal(isValidPostgameRecord(value,true,true),true);
 assert.deepEqual(restorePostgame(value,true,true),value);
});
test('locked empty postgame record remains a valid new-game state',()=>{
 const value=initialPostgame();
 assert.equal(isValidPostgameRecord(value,false,false),true);
 assert.deepEqual(restorePostgame(value,false,false),value);
});
