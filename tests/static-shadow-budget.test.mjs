import test from 'node:test';
import assert from 'node:assert/strict';
import {staticBoxCastsShadow} from '../src/game/StaticShadowBudgetSystem.ts';

test('keeps substantial structural wall panels as shadow casters',()=>assert.equal(staticBoxCastsShadow(.35,5.7,14),true));
test('keeps thick floor and ceiling slabs as shadow casters',()=>assert.equal(staticBoxCastsShadow(10.3,.35,82),true));
test('keeps pressure door leaves as shadow casters',()=>assert.equal(staticBoxCastsShadow(.16,2.95,2.72),true));
test('keeps large equipment cabinets as shadow casters',()=>assert.equal(staticBoxCastsShadow(1.3,2.2,.55),true));
test('excludes thin floor tile plates',()=>assert.equal(staticBoxCastsShadow(1.92,.035,1.92),false));
test('excludes narrow trim and cable strips',()=>assert.equal(staticBoxCastsShadow(.04,.035,1.55),false));
test('excludes small indicator blocks',()=>assert.equal(staticBoxCastsShadow(.12,.16,.12),false));
test('excludes small decorative rails',()=>assert.equal(staticBoxCastsShadow(.14,.12,1.2),false));
test('excludes degenerate zero-size boxes',()=>assert.equal(staticBoxCastsShadow(0,2,2),false));
test('rejects negative dimensions by using their absolute size',()=>assert.equal(staticBoxCastsShadow(-.35,5.7,14),true));
test('fails closed for NaN and infinite dimensions',()=>{assert.equal(staticBoxCastsShadow(NaN,2,2),false);assert.equal(staticBoxCastsShadow(1,Infinity,2),false);});
test('keeps boundary dimensions when every threshold is met',()=>assert.equal(staticBoxCastsShadow(.12,.75,1.2),true));
