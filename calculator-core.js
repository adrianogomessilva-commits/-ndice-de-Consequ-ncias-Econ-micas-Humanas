/**
 * ICEH calculation core — reconstructed technical implementation.
 * The formula and weights are preserved; component semantics remain subject to validation.
 * Missing values are never coerced to zero. No redistribution of weights is permitted.
 */
export const COMPONENTS = Object.freeze({
  R: Object.freeze(["R1","R2","R3","R4","R5"]),
  F: Object.freeze(["F1","F2","F3","F4","F5","F6"])
});
export const WEIGHTS = Object.freeze({
  R: Object.freeze({ each: 0.10, total: 0.50 }),
  F: Object.freeze({ each: 1/12, total: 0.50 })
});
export function validateInputs(input) {
  const errors = [];
  const values = {};
  for (const key of [...COMPONENTS.R, ...COMPONENTS.F]) {
    const raw = input?.[key];
    if (raw === null || raw === undefined || (typeof raw === "string" && raw.trim() === "")) {
      errors.push({ component:key, code:"MISSING", message:"Dado ausente; não pode ser tratado como zero." });
      continue;
    }
    if (typeof raw !== "number" && typeof raw !== "string") {
      errors.push({ component:key, code:"NOT_NUMERIC", message:"Valor deve ser um número ou texto numérico." });
      continue;
    }
    const value = typeof raw === "number" ? raw : Number(raw.trim());
    if (!Number.isFinite(value)) {
      errors.push({ component:key, code:"NOT_NUMERIC", message:"Valor não numérico ou não finito." });
    } else if (value < 0 || value > 100) {
      errors.push({ component:key, code:"OUT_OF_RANGE", message:"Valor fora do intervalo 0–100." });
    } else {
      values[key] = value;
    }
  }
  return { valid: errors.length === 0, values, errors };
}
/**
 * Resume o preenchimento sem converter ausências em zero.
 * "valid" conta somente entradas numéricas dentro da escala; "supplied"
 * conta campos não vazios, mesmo quando inválidos.
 */
export function summarizeInputProgress(input) {
  const keys = [...COMPONENTS.R, ...COMPONENTS.F];
  const checked = validateInputs(input);
  const supplied = keys.filter(key => {
    const raw = input?.[key];
    return raw !== null && raw !== undefined && !(typeof raw === "string" && raw.trim() === "");
  });
  const missing = checked.errors.filter(error => error.code === "MISSING").map(error => error.component);
  const invalid = checked.errors.filter(error => error.code !== "MISSING").map(error => error.component);
  return {
    total: keys.length,
    supplied: supplied.length,
    valid: Object.keys(checked.values).length,
    missing,
    invalid,
    ready: checked.valid
  };
}

export function calculateICEH(input) {
  const checked = validateInputs(input);
  if (!checked.valid) return { status:"BLOCKED", official:false, errors:checked.errors };
  const mean = keys => keys.reduce((sum,key)=>sum+checked.values[key],0)/keys.length;
  const R = mean(COMPONENTS.R);
  const F = mean(COMPONENTS.F);
  const score = 0.5*R + 0.5*F;
  const componentAudit = Object.fromEntries([
    ...COMPONENTS.R.map(key => [key, { value:checked.values[key], weight:WEIGHTS.R.each, contribution:checked.values[key]*WEIGHTS.R.each }]),
    ...COMPONENTS.F.map(key => [key, { value:checked.values[key], weight:WEIGHTS.F.each, contribution:checked.values[key]*WEIGHTS.F.each }])
  ]);
  const contributionSum = Object.values(componentAudit).reduce((sum,item)=>sum+item.contribution,0);
  const difference = contributionSum-score;
  return {
    status:"SIMULATION_ONLY",
    official:false,
    R, F, score,
    contributions:{
      R: Object.fromEntries(COMPONENTS.R.map(k=>[k,componentAudit[k].contribution])),
      F: Object.fromEntries(COMPONENTS.F.map(k=>[k,componentAudit[k].contribution]))
    },
    audit:{
      formula:"0.5 × mean(R1…R5) + 0.5 × mean(F1…F6)",
      groupWeights:{R:WEIGHTS.R.total,F:WEIGHTS.F.total},
      components:componentAudit,
      contributionSum,
      differenceFromScore:difference,
      withinTolerance:Math.abs(difference)<1e-10
    },
    rule:"All 11 components are required. Missing data blocks calculation; weights are never redistributed."
  };
}
