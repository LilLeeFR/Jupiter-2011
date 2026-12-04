import test from 'node:test';
import assert from 'node:assert/strict';
import {MaterialCache} from '../src/game/MaterialCacheSystem.ts';

test('cache creates a material for the first descriptor',()=>{const cache=new MaterialCache<object>();const value={id:1};assert.equal(cache.get('wall',()=>value),value);assert.equal(cache.size,1);});
test('identical descriptors reuse the exact same material object',()=>{const cache=new MaterialCache<object>();const first={id:1};let calls=0;cache.get('wall',()=>{calls++;return first;});assert.equal(cache.get('wall',()=>{calls++;return {id:2};}),first);assert.equal(calls,1);assert.equal(cache.cacheHits,1);});
test('different descriptors never share materials',()=>{const cache=new MaterialCache<object>();const a=cache.get('wall',()=>({id:1}));const b=cache.get('trim',()=>({id:2}));assert.notEqual(a,b);assert.equal(cache.size,2);});
test('cache keys remain exact and case-sensitive',()=>{const cache=new MaterialCache<object>();const a=cache.get('Wall',()=>({}));const b=cache.get('wall',()=>({}));assert.notEqual(a,b);});
test('failed creation does not poison the cache',()=>{const cache=new MaterialCache<object>();assert.throws(()=>cache.get('bad',()=>{throw new Error('factory failed');}));const value={ok:true};assert.equal(cache.get('bad',()=>value),value);assert.equal(cache.size,1);});
test('cached object identity survives unrelated insertions',()=>{const cache=new MaterialCache<object>();const a=cache.get('a',()=>({a:1}));cache.get('b',()=>({b:1}));assert.equal(cache.get('a',()=>({a:2})),a);});
test('cache hit count excludes first-time creations',()=>{const cache=new MaterialCache<number>();cache.get('a',()=>1);assert.equal(cache.cacheHits,0);cache.get('a',()=>2);cache.get('a',()=>3);assert.equal(cache.cacheHits,2);});
test('size counts unique keys rather than requests',()=>{const cache=new MaterialCache<number>();for(let i=0;i<5;i++)cache.get('same',()=>i);assert.equal(cache.size,1);assert.equal(cache.cacheHits,4);});
test('undefined-like factory values are still safely cached',()=>{const cache=new MaterialCache<null>();let calls=0;cache.get('null',()=>{calls++;return null;});cache.get('null',()=>{calls++;return null;});assert.equal(calls,1);assert.equal(cache.size,1);});
test('factory is evaluated lazily only on cache miss',()=>{const cache=new MaterialCache<string>();let calls=0;assert.equal(cache.cacheHits,0);cache.get('x',()=>{calls++;return 'x';});cache.get('x',()=>{calls++;return 'y';});assert.equal(calls,1);});
