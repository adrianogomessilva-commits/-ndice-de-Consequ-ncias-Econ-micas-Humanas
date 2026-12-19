import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateICEH,
  validateInputs,
  normalizeEvidence,
  summarizeEvidence,
  SOURCE_TYPES,
  ALL_COMPONENTS
} from "../calculator-core.js";

const all = value => Object.fromEntries(ALL_COMPONENTS.map(key => [key, value]));

test("all zeroes are valid measured values and yield zero", () => {
  const result = calculateICEH(all(0));
  assert.equal(result.status, "SIMULATION_ONLY");
  assert.equal(result.score, 0);
});

test("all 100s yield 100", () => assert.equal(calculateICEH(all(100)).score, 100));

test("R and F are equally weighted", () => {
  const values = all(0);
  for (const key of ["R1","R2","R3","R4","R5"]) values[key] = 100;
  const result = calculateICEH(values);
  assert.equal(result.R, 100);
  assert.equal(result.F, 0);
  assert.equal(result.score, 50);
});

test("missing component blocks; it is not converted to zero", () => {
  const values = all(50);
  delete values.F6;
  const result = calculateICEH(values);
  assert.equal(result.status, "BLOCKED");
  assert.equal(result.official, false);
  assert.ok(result.errors.some(error => error.component === "F6" && error.code === "MISSING"));
});

test("out-of-range and non-numeric values block", () => {
  for (const bad of [-0.01, 100.01, "abc"]) {
    const values = all(50);
    values.R3 = bad;
    assert.equal(calculateICEH(values).status, "BLOCKED");
  }
});

test("empty and whitespace-only strings are missing, not zero", () => {
  for (const empty of ["", "   "]) {
    const values = all(50);
    values.R1 = empty;
    const result = validateInputs(values);
    assert.equal(result.valid, false);
    assert.ok(result.errors.some(error => error.component === "R1" && error.code === "MISSING"));
  }
});

test("booleans and objects are not coerced into numeric ICEH values", () => {
  const values = all(50);
  values.R2 = true;
  values.F4 = [];
  const result = validateInputs(values);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.component === "R2" && error.code === "NOT_NUMERIC"));
  assert.ok(result.errors.some(error => error.component === "F4" && error.code === "NOT_NUMERIC"));
});

test("calculator never declares an official result", () => {
  assert.equal(calculateICEH(all(25)).official, false);
});

test("evidence is kept separate from numeric components and normalized", () => {
  const evidence = normalizeEvidence({
    R1: { source: "  Banco Central  ", sourceType: SOURCE_TYPES.OFFICIAL_STATEMENT, period: " 2024 ", method: "  Série ajustada " }
  });
  assert.equal(evidence.R1.source, "Banco Central");
  assert.equal(evidence.R1.sourceType, SOURCE_TYPES.OFFICIAL_STATEMENT);
  assert.equal(evidence.R1.period, "2024");
  assert.equal(evidence.R1.method, "Série ajustada");
  assert.equal(evidence.R2.source, "");
  assert.equal(ALL_COMPONENTS.length, 11);
});

test("evidence fields have defensive length limits", () => {
  const long = "x".repeat(3000);
  const evidence = normalizeEvidence({ R1: { source: long, period: long, method: long } });
  assert.equal(evidence.R1.source.length, 1000);
  assert.equal(evidence.R1.period.length, 120);
  assert.equal(evidence.R1.method.length, 2000);
});

test("evidence summary distinguishes source presence from complete documentation", () => {
  const summary = summarizeEvidence({
    R1: { source: "Fonte", sourceType: SOURCE_TYPES.OBSERVED_RECORD, period: "2024", method: "Média anual" },
    R2: { source: "Outra fonte", sourceType: SOURCE_TYPES.OFFICIAL_STATEMENT, period: "", method: "Observação" }
  });
  assert.deepEqual(summary, {
    total: 11,
    withSource: 2,
    classified: 2,
    unclassified: 9,
    complete: 1,
    missingSource: 9,
    incomplete: 10
  });
});

test("evidence metadata never changes an ICEH score", () => {
  const values = all(50);
  const scoreBefore = calculateICEH(values).score;
  normalizeEvidence({ R1: { source: "Fonte", period: "2024", method: "Método" } });
  assert.equal(calculateICEH(values).score, scoreBefore);
});


test("legacy evidence without source classification stays readable and unclassified", () => {
  const evidence = normalizeEvidence({
    R1: { source: "Fonte antiga", period: "2020", method: "Método anterior" }
  });
  const summary = summarizeEvidence({
    R1: { source: "Fonte antiga", period: "2020", method: "Método anterior" }
  });
  assert.equal(evidence.R1.sourceType, SOURCE_TYPES.UNCLASSIFIED);
  assert.equal(summary.withSource, 1);
  assert.equal(summary.classified, 0);
  assert.equal(summary.complete, 0);
});

test("unknown source types are downgraded to unclassified", () => {
  const evidence = normalizeEvidence({
    R3: { source: "Fonte", sourceType: "TRUSTED_WITHOUT_PROOF", period: "2025", method: "Método" }
  });
  assert.equal(evidence.R3.sourceType, SOURCE_TYPES.UNCLASSIFIED);
});

test("source classification never alters an ICEH score", () => {
  const values = all(62);
  const score = calculateICEH(values).score;
  const evidence = normalizeEvidence({
    R1: { source: "Fonte", sourceType: SOURCE_TYPES.PROJECTION, period: "2027", method: "Projeção" }
  });
  assert.equal(evidence.R1.sourceType, SOURCE_TYPES.PROJECTION);
  assert.equal(calculateICEH(values).score, score);
});
