/**
 * ICEH calculation core — reconstructed technical implementation.
 * The formula and weights are preserved; component semantics remain subject to validation.
 * Missing values are never coerced to zero. No redistribution of weights is permitted.
 */
export const COMPONENTS = Object.freeze({
  R: Object.freeze(["R1","R2","R3","R4","R5"]),
  F: Object.freeze(["F1","F2","F3","F4","F5","F6"])
});
export const ALL_COMPONENTS = Object.freeze([...COMPONENTS.R, ...COMPONENTS.F]);
export const WEIGHTS = Object.freeze({
  R: Object.freeze({ each: 0.10, total: 0.50 }),
  F: Object.freeze({ each: 1/12, total: 0.50 })
});

export const SOURCE_TYPES = Object.freeze({
  OBSERVED_RECORD: "OBSERVED_RECORD",
  OFFICIAL_STATEMENT: "OFFICIAL_STATEMENT",
  INDEPENDENT_INFORMATION: "INDEPENDENT_INFORMATION",
  INDEPENDENT_ESTIMATE: "INDEPENDENT_ESTIMATE",
  HYPOTHESIS: "HYPOTHESIS",
  PROJECTION: "PROJECTION",
  UNCLASSIFIED: "UNCLASSIFIED"
});
const VALID_SOURCE_TYPES = new Set(Object.values(SOURCE_TYPES));

export function validateInputs(input) {
  const errors = [];
  const values = {};
  for (const key of ALL_COMPONENTS) {
    const raw = input?.[key];
    if (raw === null || raw === undefined || raw === "" || (typeof raw === "string" && raw.trim() === "")) {
      errors.push({ component:key, code:"MISSING", message:"Dado ausente; não pode ser tratado como zero." });
      continue;
    }
    if (typeof raw !== "number" && typeof raw !== "string") {
      errors.push({ component:key, code:"NOT_NUMERIC", message:"Valor não numérico." });
      continue;
    }
    const value = typeof raw === "number" ? raw : Number(raw);
    if (!Number.isFinite(value)) {
      errors.push({ component:key, code:"NOT_NUMERIC", message:"Valor não numérico." });
    } else if (value < 0 || value > 100) {
      errors.push({ component:key, code:"OUT_OF_RANGE", message:"Valor fora do intervalo 0–100." });
    } else {
      values[key] = value;
    }
  }
  return { valid: errors.length === 0, values, errors };
}

/**
 * Keeps evidence notes separate from the numeric calculation.
 * Text limits protect local records from accidental oversized entries.
 * No source is automatically verified and no evidence field changes the ICEH score.
 */
export function normalizeEvidence(input) {
  const clean = (value, limit) => typeof value === "string" ? value.trim().slice(0, limit) : "";
  return Object.fromEntries(ALL_COMPONENTS.map(key => {
    const entry = input?.[key] ?? {};
    return [key, Object.freeze({
      source: clean(entry.source, 1000),
      sourceType: VALID_SOURCE_TYPES.has(entry.sourceType) ? entry.sourceType : SOURCE_TYPES.UNCLASSIFIED,
      period: clean(entry.period, 120),
      method: clean(entry.method, 2000)
    })];
  }));
}

export function summarizeEvidence(input) {
  const evidence = normalizeEvidence(input);
  const withSource = ALL_COMPONENTS.filter(key => evidence[key].source.length > 0).length;
  const classified = ALL_COMPONENTS.filter(key => evidence[key].sourceType !== SOURCE_TYPES.UNCLASSIFIED).length;
  const complete = ALL_COMPONENTS.filter(key =>
    evidence[key].source.length > 0 &&
    evidence[key].sourceType !== SOURCE_TYPES.UNCLASSIFIED &&
    evidence[key].period.length > 0 &&
    evidence[key].method.length > 0
  ).length;
  return {
    total: ALL_COMPONENTS.length,
    withSource,
    classified,
    unclassified: ALL_COMPONENTS.length - classified,
    complete,
    missingSource: ALL_COMPONENTS.length - withSource,
    incomplete: ALL_COMPONENTS.length - complete
  };
}

export function calculateICEH(input) {
  const checked = validateInputs(input);
  if (!checked.valid) return { status:"BLOCKED", official:false, errors:checked.errors };
  const mean = keys => keys.reduce((sum,key)=>sum+checked.values[key],0)/keys.length;
  const R = mean(COMPONENTS.R);
  const F = mean(COMPONENTS.F);
  const score = 0.5*R + 0.5*F;
  return {
    status:"SIMULATION_ONLY",
    official:false,
    R, F, score,
    contributions:{
      R: Object.fromEntries(COMPONENTS.R.map(k=>[k,checked.values[k]*WEIGHTS.R.each])),
      F: Object.fromEntries(COMPONENTS.F.map(k=>[k,checked.values[k]*WEIGHTS.F.each]))
    },
    rule:"All 11 components are required. Missing data blocks calculation; weights are never redistributed."
  };
}
