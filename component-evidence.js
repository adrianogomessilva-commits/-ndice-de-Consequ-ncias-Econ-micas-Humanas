/**
 * Associação documental preliminar entre evidências e componentes ICEH.
 * Não calcula notas, não valida evidências e não define limites ou pesos.
 */
export const COMPONENT_GROUPS = Object.freeze({
  R: Object.freeze(["R1", "R2", "R3", "R4", "R5"]),
  F: Object.freeze(["F1", "F2", "F3", "F4", "F5", "F6"])
});

export const COMPONENT_CODES = Object.freeze([...COMPONENT_GROUPS.R, ...COMPONENT_GROUPS.F]);
const COMPONENT_CODE_SET = new Set(COMPONENT_CODES);

/** Retorna somente códigos conhecidos, únicos e na ordem estável do ICEH. */
export function normalizeComponentCodes(values) {
  if (!Array.isArray(values)) return [];
  const selected = new Set(values.filter(value => typeof value === "string").map(value => value.trim()));
  return COMPONENT_CODES.filter(code => selected.has(code));
}

/**
 * Conta associações declaradas em registros locais.
 * Somente evidências com acontecimento existente entram nos totais por componente.
 * Presença de vínculo não equivale a qualidade, validade ou suficiência probatória.
 */
export function summarizeComponentEvidence(events, evidence) {
  const safeEvents = Array.isArray(events)
    ? events.filter(item => item && typeof item === "object" && typeof item.id === "string" && item.id.trim())
    : [];
  const safeEvidence = Array.isArray(evidence)
    ? evidence.filter(item => item && typeof item === "object")
    : [];
  const eventIds = new Set(safeEvents.map(item => item.id));
  const componentCounts = Object.fromEntries(COMPONENT_CODES.map(code => [code, 0]));
  let evidenceWithComponentLink = 0;
  let evidenceWithoutComponentLink = 0;
  let evidenceUnlinkedToEvent = 0;
  let componentLinkedEvidenceWithValidEvent = 0;
  let componentLinkedEvidenceWithoutValidEvent = 0;
  let unknownComponentCodeCount = 0;

  for (const item of safeEvidence) {
    const rawCodes = Array.isArray(item.componentCodes) ? item.componentCodes : [];
    const codes = normalizeComponentCodes(rawCodes);
    unknownComponentCodeCount += rawCodes.filter(code =>
      typeof code === "string" && code.trim() && !COMPONENT_CODE_SET.has(code.trim())
    ).length;
    if (codes.length) evidenceWithComponentLink += 1;
    else evidenceWithoutComponentLink += 1;
    const eventIsValid = typeof item.eventId === "string" && eventIds.has(item.eventId);
    if (!eventIsValid) {
      evidenceUnlinkedToEvent += 1;
      if (codes.length) componentLinkedEvidenceWithoutValidEvent += 1;
      continue;
    }
    if (codes.length) {
      componentLinkedEvidenceWithValidEvent += 1;
      for (const code of codes) componentCounts[code] += 1;
    }
  }
  return {
    eventCount: safeEvents.length,
    evidenceCount: safeEvidence.length,
    evidenceWithComponentLink,
    evidenceWithoutComponentLink,
    evidenceUnlinkedToEvent,
    componentLinkedEvidenceWithValidEvent,
    componentLinkedEvidenceWithoutValidEvent,
    unknownComponentCodeCount,
    componentCounts
  };
}
