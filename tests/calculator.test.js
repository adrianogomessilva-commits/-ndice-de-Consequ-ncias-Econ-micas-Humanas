import test from "node:test";
import assert from "node:assert/strict";
import { calculateICEH, validateInputs } from "../calculator-core.js";
const all = value => Object.fromEntries(["R1","R2","R3","R4","R5","F1","F2","F3","F4","F5","F6"].map(k=>[k,value]));
test("all zeroes are valid measured values and yield zero",()=>{
 const r=calculateICEH(all(0)); assert.equal(r.status,"SIMULATION_ONLY"); assert.equal(r.score,0);
});
test("all 100s yield 100",()=>assert.equal(calculateICEH(all(100)).score,100));
test("R and F are equally weighted",()=>{
 const x=all(0); for(const k of ["R1","R2","R3","R4","R5"]) x[k]=100;
 const r=calculateICEH(x); assert.equal(r.R,100); assert.equal(r.F,0); assert.equal(r.score,50);
});
test("missing component blocks; it is not converted to zero",()=>{
 const x=all(50); delete x.F6; const r=calculateICEH(x);
 assert.equal(r.status,"BLOCKED"); assert.equal(r.official,false);
 assert.ok(r.errors.some(e=>e.component==="F6"&&e.code==="MISSING"));
});
test("out-of-range and non-numeric values block",()=>{
 for(const bad of [-0.01,100.01,"abc",NaN,Infinity,-Infinity]) {
  const x=all(50); x.R3=bad; assert.equal(calculateICEH(x).status,"BLOCKED");
 }
});
test("empty and whitespace-only strings are missing, not zero",()=>{
 for(const missing of ["","   ","\t\n"]) {
  const x=all(50); x.R1=missing; const r=validateInputs(x);
  assert.equal(r.valid,false);
  assert.ok(r.errors.some(e=>e.component==="R1"&&e.code==="MISSING"));
 }
});
test("numeric strings are accepted without changing their value",()=>{
 const x=all("12.5"); const r=calculateICEH(x);
 assert.equal(r.status,"SIMULATION_ONLY"); assert.equal(r.score,12.5);
});
test("booleans and objects are not accepted as numeric measurements",()=>{
 for(const bad of [true,false,{},[]]) {
  const x=all(50); x.R2=bad; const r=calculateICEH(x);
  assert.equal(r.status,"BLOCKED");
  assert.ok(r.errors.some(e=>e.component==="R2"&&e.code==="NOT_NUMERIC"));
 }
});
test("calculator never declares official result",()=>{
 assert.equal(calculateICEH(all(25)).official,false);
});

import { summarizeInputProgress } from "../calculator-core.js";
test("progress distinguishes valid, missing and invalid inputs",()=>{
 const x=all(50); delete x.F6; x.R2="abc";
 const p=summarizeInputProgress(x);
 assert.equal(p.total,11);
 assert.equal(p.valid,9);
 assert.deepEqual(p.missing,["F6"]);
 assert.deepEqual(p.invalid,["R2"]);
 assert.equal(p.ready,false);
});
test("progress treats zero as a supplied valid value",()=>{
 const p=summarizeInputProgress(all(0));
 assert.equal(p.valid,11);
 assert.equal(p.supplied,11);
 assert.equal(p.ready,true);
});

test("component audit exposes the original weights and reproduces the score",()=>{
 const x=all(50); x.F1=100; x.R4=0;
 const r=calculateICEH(x);
 assert.equal(r.audit.groupWeights.R,0.5);
 assert.equal(r.audit.groupWeights.F,0.5);
 for(const k of ["R1","R2","R3","R4","R5"]) assert.equal(r.audit.components[k].weight,0.10);
 for(const k of ["F1","F2","F3","F4","F5","F6"]) assert.equal(r.audit.components[k].weight,1/12);
 assert.equal(r.audit.components.R4.contribution,0);
 assert.ok(Math.abs(r.audit.components.F1.contribution-(100/12))<1e-12);
 assert.ok(r.audit.withinTolerance);
 assert.ok(Math.abs(r.audit.contributionSum-r.score)<1e-10);
});
test("component audit keeps all eleven observations separately identifiable",()=>{
 const r=calculateICEH(all(0));
 assert.deepEqual(Object.keys(r.audit.components),["R1","R2","R3","R4","R5","F1","F2","F3","F4","F5","F6"]);
 assert.equal(Object.values(r.audit.components).every(x=>x.value===0&&x.contribution===0),true);
});
