const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

test('orders reconcile to both category and monthly controls',()=>{
  assert.equal(new Set(m.orders.map(o=>o.order)).size,1200);
  assert.deepEqual(m.groups.map(g=>m.total(m.orders.filter(r=>r.category===g))),[54000,42000,24000]);
  assert.deepEqual(m.months.map(g=>m.total(m.orders.filter(r=>r.month===g))),[26000,42000,52000]);
  assert.equal(m.csv(m.orders).split('\n').length,1201);
});
test('multiple orders still count as one returner and immature cohorts are held out',()=>{
  const full=m.cohorts(m.orders,'2026-04-30');
  assert.deepEqual(full.map(c=>c.returned),[96,77,60]);
  assert.deepEqual(full.map(c=>c.mature),[240,220,200]);
  assert.ok(m.cohorts(m.orders,'2026-03-31')[2].mature<200);
});
test('spike is a quantity change',()=>{
  const kits=m.orders.filter(r=>r.product==='Display kit');
  assert.equal(m.total(kits),7500);
  assert.equal(kits.find(r=>r.order==='A-203').net/m.total(kits),0.72);
});
