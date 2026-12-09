const test=require('node:test');const assert=require('node:assert/strict');const {calc}=require('../core.js');
const base={gross:100,feePct:20,fixed:2,bonus:5,km:10,minutes:30,fuelPerKm:1,wearPerKm:.5,other:3,target:30};
test('default arithmetic',()=>{const r=calc(base);assert.equal(r.fee,20);assert.equal(r.net,65);assert.equal(r.hourly,130);assert.equal(r.minGross,37.5)});
test('fee and costs are separated',()=>{const r=calc({...base,feePct:0,bonus:0});assert.equal(r.net,80);assert.equal(r.costs,20)});
test('minimum gross hits target',()=>{const r=calc({...base,target:120});assert.ok(Math.abs(r.minGross-93.75)<1e-9);const q=calc({...base,gross:r.minGross});assert.ok(Math.abs(q.hourly-120)<1e-9)});
test('zero distance has net per km equal net',()=>assert.equal(calc({...base,km:0}).perKm,80));
test('rejects invalid values',()=>{assert.throws(()=>calc({...base,minutes:0}));assert.throws(()=>calc({...base,feePct:101}));assert.throws(()=>calc({...base,gross:-1}))});
test('monotonic gross',()=>assert.ok(calc({...base,gross:120}).net>calc(base).net));
