import test from 'node:test';import assert from 'node:assert/strict';import {plan} from './planner.mjs';
const today='2026-12-27', t=(id,due,minutes,priority=1,done=false)=>({id,title:id,due,minutes,priority,done});
test('splits work across days without exceeding daily capacity',()=>{let p=plan([t('a','2026-12-29',240)],100,today);assert.deepEqual(p.days.map(d=>d.used),[100,100,40]);assert.equal(p.warnings.length,0)});
test('earliest deadline then higher priority',()=>{let p=plan([t('late','2026-12-29',40),t('low',today,40,0),t('high',today,40,2)],60,today);assert.deepEqual(p.days[0].items.map(i=>i.id),['high','low']);assert.equal(p.warnings[0].minutes,20)});
test('reports overdue and ignores completed',()=>{let p=plan([t('past','2026-12-26',50),t('done',today,50,1,true)],100,today);assert.equal(p.days.length,0);assert.equal(p.warnings.length,1);assert.equal(p.warnings[0].reason,'Past due')});
test('rejects invalid capacity and dates',()=>{assert.throws(()=>plan([],0,today));assert.throws(()=>plan([t('a','2026-02-30',40)],100,today))});
test('does not mutate input',()=>{let a=[t('a',today,80)];let copy=JSON.stringify(a);plan(a,60,today);assert.equal(JSON.stringify(a),copy)});
