import test from "node:test";
import assert from "node:assert/strict";
import { summarizeRegistryCompleteness } from "../registry-quality.js";

test("resumo vazio não inventa registros ou pendências", () => {
  assert.deepEqual(summarizeRegistryCompleteness([], []), {
    eventCount: 0,
    evidenceCount: 0,
    linkedEvidenceCount: 0,
    eventsWithoutEvidence: 0,
    eventsWithoutStartDate: 0,
    eventsWithoutGeography: 0,
    evidenceUnlinked: 0,
    evidenceWithoutLocator: 0,
    evidenceWithoutPeriod: 0,
    valuesWithoutUnit: 0,
    evidenceWithoutMethod: 0,
    evidenceWithoutLimits: 0
  });
});

test("acontecimento sem evidência e sem período é apontado separadamente", () => {
  const summary = summarizeRegistryCompleteness([
    { id: "event-1", name: "Caso A", country: "BR" }
  ], []);
  assert.equal(summary.eventCount, 1);
  assert.equal(summary.eventsWithoutEvidence, 1);
  assert.equal(summary.eventsWithoutStartDate, 1);
  assert.equal(summary.eventsWithoutGeography, 0);
});

test("data final desconhecida não é tratada automaticamente como falha", () => {
  const summary = summarizeRegistryCompleteness([
    { id: "event-current", name: "Evento em curso", geography: "GLOBAL", start: "2020-01-01", end: "" }
  ], []);
  assert.equal(summary.eventsWithoutStartDate, 0);
  assert.equal(summary.eventsWithoutGeography, 0);
});

test("população declarada ajuda a identificar o recorte sem país principal", () => {
  const summary = summarizeRegistryCompleteness([
    { id: "event-population", name: "Estudo populacional", population: "Trabalhadores formais", start: "2020-01-01" }
  ], []);
  assert.equal(summary.eventsWithoutGeography, 0);
});

test("evidência vinculada reconhece URL e localização documental", () => {
  const summary = summarizeRegistryCompleteness(
    [{ id: "event-1", country: "BR", start: "2008-01-01", end: "2008-12-31" }],
    [
      { id: "e-1", eventId: "event-1", url: "https://example.org/report", period: "2008", method: "Série anual", limits: "Cobertura parcial" },
      { id: "e-2", eventId: "event-1", locator: "Tabela 4, p. 22", period: "2008", method: "Contagem oficial", limits: "Sem dado subnacional" }
    ]
  );
  assert.equal(summary.linkedEvidenceCount, 2);
  assert.equal(summary.eventsWithoutEvidence, 0);
  assert.equal(summary.evidenceWithoutLocator, 0);
  assert.equal(summary.evidenceUnlinked, 0);
});

test("evidência órfã e valor sem unidade ficam visíveis", () => {
  const summary = summarizeRegistryCompleteness(
    [{ id: "event-1", geography: "GLOBAL", start: "2008-01-01", end: "2010-12-31" }],
    [{ id: "e-1", eventId: "missing-event", value: "12,5", period: "2008", method: "Índice", limits: "" }]
  );
  assert.equal(summary.evidenceUnlinked, 1);
  assert.equal(summary.valuesWithoutUnit, 1);
  assert.equal(summary.evidenceWithoutLimits, 1);
});

test("medida qualitativa sem valor não é acusada de unidade ausente", () => {
  const summary = summarizeRegistryCompleteness(
    [{ id: "event-1", country: "BR" }],
    [{ id: "e-1", eventId: "event-1", source: "Documento oficial", method: "Análise textual" }]
  );
  assert.equal(summary.valuesWithoutUnit, 0);
  assert.equal(summary.eventsWithoutEvidence, 0);
  assert.equal(summary.evidenceWithoutPeriod, 1);
  assert.equal(summary.evidenceWithoutLocator, 1);
});

test("resumo não modifica os registros originais", () => {
  const events = [{ id: "event-1", country: "BR" }];
  const evidence = [{ id: "e-1", eventId: "event-1", value: "5", unit: "%" }];
  const eventsBefore = structuredClone(events);
  const evidenceBefore = structuredClone(evidence);
  summarizeRegistryCompleteness(events, evidence);
  assert.deepEqual(events, eventsBefore);
  assert.deepEqual(evidence, evidenceBefore);
});
