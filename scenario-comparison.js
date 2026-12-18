/**
 * ICEH scenario comparison — experimental utility.
 *
 * Compares two complete, already normalized 0–100 component sets.
 * It reports arithmetic differences only. It does not infer whether a change
 * is beneficial, harmful, causal, statistically significant, or official.
 */
import { COMPONENTS, calculateICEH, validateInputs } from "./calculator-core.js";

const KEYS = [...COMPONENTS.R, ...COMPONENTS.F];

export function compareICEHScenarios(baseline, comparison) {
  const a = validateInputs(baseline);
  const b = validateInputs(comparison);

  if (!a.valid || !b.valid) {
    return {
      status: "BLOCKED",
      official: false,
      baselineErrors: a.errors,
      comparisonErrors: b.errors
    };
  }

  const baseResult = calculateICEH(a.values);
  const comparisonResult = calculateICEH(b.values);

  const componentDeltas = Object.fromEntries(
    KEYS.map(key => [key, comparisonResultValue(b.values[key]) - comparisonResultValue(a.values[key])])
  );

  const groupDeltas = {
    R: comparisonResult.R - baseResult.R,
    F: comparisonResult.F - baseResult.F
  };

  return {
    status: "SIMULATION_ONLY",
    official: false,
    baseline: { R: baseResult.R, F: baseResult.F, score: baseResult.score },
    comparison: { R: comparisonResult.R, F: comparisonResult.F, score: comparisonResult.score },
    delta: {
      R: groupDeltas.R,
      F: groupDeltas.F,
      score: comparisonResult.score - baseResult.score,
      components: componentDeltas
    },
    interpretation: "Arithmetic differences only. Direction is not classified as good or bad; causality and meaning require separately validated definitions and evidence."
  };
}

function comparisonResultValue(value) {
  return value;
}
