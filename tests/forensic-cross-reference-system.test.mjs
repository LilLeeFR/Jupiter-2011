import test from 'node:test';
import assert from 'node:assert/strict';
import {availableForensicCrossReferences,forensicCrossReferences,forensicCrossReferenceComplete,forensicCrossReferenceProgress,initialForensicCrossReferences,restoreForensicCrossReferences,reviewForensicCrossReference} from '../src/game/ForensicCrossReferenceSystem.ts';

test('cross-reference catalog contains six distinct evidence pairs',()=>{
 assert.equal(forensicCrossReferences.length,6);
 assert.equal(new Set(forensicCrossReferences.map(item=>item.id)).size,6);
 for(const item of forensicCrossReferences){assert.equal(item.records.length,2);assert.notEqual(item.records[0],item.records[1]);assert.ok(item.finding.length>100);assert.ok(item.question.length>40);}
});
test('a cross-reference stays locked until both physical records are recovered',()=>{
 assert.deepEqual(availableForensicCrossReferences(['quarters-manifest']),[]);
 assert.deepEqual(availableForensicCrossReferences(['quarters-manifest','storage-transfer']).map(item=>item.id),['habitation-to-storage']);
});
test('reviewing an available pair records it exactly once',()=>{
 const initial=initialForensicCrossReferences();
 const one=reviewForensicCrossReference(initial,'habitation-to-storage',['quarters-manifest','storage-transfer']);
 assert.deepEqual(one.reviewed,['habitation-to-storage']);
 assert.equal(reviewForensicCrossReference(one,'habitation-to-storage',['quarters-manifest','storage-transfer']),one);
});
test('locked, invalid and unknown pair reviews cannot advance state',()=>{
 const state=initialForensicCrossReferences();
 assert.equal(reviewForensicCrossReference(state,'habitation-to-storage',['quarters-manifest']),state);
 assert.equal(reviewForensicCrossReference(state,'made-up',['quarters-manifest','storage-transfer']),state);
 assert.equal(reviewForensicCrossReference(state,null,['quarters-manifest','storage-transfer']),state);
});
test('review state does not mutate its prior value',()=>{
 const before=initialForensicCrossReferences();
 const after=reviewForensicCrossReference(before,'navigation-to-security',['navigation-buffer','security-access']);
 assert.deepEqual(before.reviewed,[]);
 assert.deepEqual(after.reviewed,['navigation-to-security']);
});
test('restoration filters invalid and duplicate reviewed pairs',()=>{
 assert.deepEqual(restoreForensicCrossReferences({reviewed:['habitation-to-storage','bad','habitation-to-storage','navigation-to-security']}),{reviewed:['habitation-to-storage','navigation-to-security']});
 assert.deepEqual(restoreForensicCrossReferences({reviewed:'habitation-to-storage'}),initialForensicCrossReferences());
});
test('cross-reference progress only completes after all six analyses',()=>{
 let state=initialForensicCrossReferences();
 for(const item of forensicCrossReferences.slice(0,-1))state=reviewForensicCrossReference(state,item.id,item.records);
 assert.equal(forensicCrossReferenceProgress(state),5/6);
 assert.equal(forensicCrossReferenceComplete(state),false);
 const last=forensicCrossReferences.at(-1);
 state=reviewForensicCrossReference(state,last.id,last.records);
 assert.equal(forensicCrossReferenceComplete(state),true);
});
test('cross-reference conclusions preserve evidence uncertainty and the single ending',()=>{
 const joined=forensicCrossReferences.map(item=>item.finding+' '+item.question).join(' ').toLowerCase();
 assert.ok(joined.includes('does not prove'));
 assert.ok(joined.includes('does not identify'));
 assert.ok(joined.includes('selected campaign'));
 assert.ok(joined.includes('cannot establish'));
});
