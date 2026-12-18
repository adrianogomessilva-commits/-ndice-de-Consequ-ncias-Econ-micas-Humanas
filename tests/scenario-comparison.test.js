import test from "node:test";
import assert from "node:assert/strict";
import { compareICEHScenarios } from "../scenario-comparison.js";

const all = value => Object.fromEntries(
  ["R1","R2","R3","R4","R5","F1","F2","F3","F4","F5","F6"].map(k => [k, value])
);

test("identical scenarios have zero deltas", () => {
  const result = compareICEHScenarios(all(40), all(40));
  assert.equal(result.status, "SIMULATION_ONLY");
  assert.equal(result.delta.score, 0);
  assert.equal(result.delta.R, 0);
  assert.equal(result.delta.F, 0);
  assert.ok(Object.values(result.delta.components).every(v => v === 0));
});

test("comparison reports arithmetic change without assigning good or bad", () => {
  const base = all(20);
  const next = all(40);
  const result = compareICEHScenarios(base, next);
  assert.equal(result.delta.score, 20);
  assert.equal(result.delta.R, 20);
  assert.equal(result.delta.F, 20);
  assert.match(result.interpretation, /not classified as good or bad/);
  assert.equal(result.official, false);
});

test("missing data in either scenario blocks comparison", () => {
  const incomplete = all(50);
  delete incomplete.F4;
  const result = compareICEHScenarios(all(50), incomplete);
  assert.equal(result.status, "BLOCKED");
  assert.equal(result.official, false);
  assert.ok(result.comparisonErrors.some(e => e.component === "F4"));
});

test("out-of-range values block comparison", () => {
  const invalid = all(50);
  invalid.R2 = 101;
  assert.equal(compareICEHScenarios(all(50), invalid).status, "BLOCKED");
});
