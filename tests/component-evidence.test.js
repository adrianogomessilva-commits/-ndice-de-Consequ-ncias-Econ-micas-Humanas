import test from "node:test";
import assert from "node:assert/strict";
import { COMPONENT_CODES, normalizeComponentCodes, summarizeComponentEvidence } from "../component-evidence.js";

test("catálogo mantém os onze códigos R/F, sem definir seus significados", () => {
  assert.deepEqual(COMPONENT_CODES, ["R1","R2","R3","R4","R5","F1","F2","F3","F4","F5","F6"]);
});

test("normalização remove duplicatas e códigos desconhecidos sem reordenar o padrão ICEH", () => {
  assert.deepEqual(normalizeComponentCodes(["F2", "R4", "F2", "U11", "", null, "R1"]), ["R1", "R4", "F2"]);
});

test("registros antigos sem componentCodes continuam válidos e sem associação presumida", () => {
  const events = [{ id: "event-1" }];
  const evidence = [{ id: "e-legacy", eventId: "event-1", title: "Fonte antiga" }];
  const before = structuredClone(evidence);
  const summary = summarizeComponentEvidence(events, evidence);
  assert.equal(summary.evidenceCount, 1);
  assert.equal(summary.evidenceWithoutComponentLink, 1);
  assert.equal(summary.componentLinkedEvidenceWithValidEvent, 0);
  assert.ok(Object.values(summary.componentCounts).every(value => value === 0));
  assert.deepEqual(evidence, before);
});

test("uma evidência pode ser associada a mais de um componente sem ser duplicada como registro", () => {
  const summary = summarizeComponentEvidence([{ id: "event-1" }],
    [{ id: "e-1", eventId: "event-1", componentCodes: ["R1", "F3", "F3"] }]);
  assert.equal(summary.evidenceCount, 1);
  assert.equal(summary.evidenceWithComponentLink, 1);
  assert.equal(summary.componentLinkedEvidenceWithValidEvent, 1);
  assert.equal(summary.componentCounts.R1, 1);
  assert.equal(summary.componentCounts.F3, 1);
});

test("associação em evidência órfã é sinalizada, mas não soma nos componentes", () => {
  const summary = summarizeComponentEvidence([{ id: "event-1" }],
    [{ id: "e-orphan", eventId: "missing-event", componentCodes: ["R2"] }]);
  assert.equal(summary.evidenceUnlinkedToEvent, 1);
  assert.equal(summary.componentLinkedEvidenceWithoutValidEvent, 1);
  assert.equal(summary.componentCounts.R2, 0);
});

test("entradas não-array e códigos desconhecidos não criam vínculos válidos", () => {
  const summary = summarizeComponentEvidence(null, [
    { id: "e-1", eventId: "missing", componentCodes: "R1" },
    { id: "e-2", eventId: "missing", componentCodes: ["U11"] }
  ]);
  assert.equal(summary.evidenceWithComponentLink, 0);
  assert.equal(summary.evidenceWithoutComponentLink, 2);
  assert.equal(summary.unknownComponentCodeCount, 1);
});
