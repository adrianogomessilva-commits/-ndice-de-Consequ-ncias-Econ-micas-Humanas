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
 for(const bad of [-0.01,100.01,"abc"]) {
  const x=all(50); x.R3=bad; assert.equal(calculateICEH(x).status,"BLOCKED");
 }
});
test("empty string is missing, not zero",()=>{
 const x=all(50); x.R1=""; const r=validateInputs(x);
 assert.equal(r.valid,false); assert.equal(r.errors[0].code,"MISSING");
});
test("whitespace-only strings are missing, not zero",()=>{
 const x=all(50); x.F2="   "; const r=validateInputs(x);
 assert.equal(r.valid,false);
 assert.ok(r.errors.some(e=>e.component==="F2"&&e.code==="MISSING"));
});
test("booleans and objects are not coerced into numeric ICEH values",()=>{
 const x=all(50); x.R2=true; x.F4=[]; const r=validateInputs(x);
 assert.equal(r.valid,false);
 assert.ok(r.errors.some(e=>e.component==="R2"&&e.code==="NOT_NUMERIC"));
 assert.ok(r.errors.some(e=>e.component==="F4"&&e.code==="NOT_NUMERIC"));
});
test("calculator never declares official result",()=>{
 assert.equal(calculateICEH(all(25)).official,false);
});
