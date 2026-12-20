/**
 * Resumo de preenchimento documental do ICEH.
 * Mede somente a presença de metadados; não valida fontes, fatos ou metodologia.
 */
const hasText = value => value !== null && value !== undefined && String(value).trim() !== "";

export function summarizeRegistryCompleteness(events, evidence) {
  const safeEvents = Array.isArray(events) ? events.filter(item => item && typeof item === "object" && hasText(item.id)) : [];
  const safeEvidence = Array.isArray(evidence) ? evidence.filter(item => item && typeof item === "object") : [];
  const eventIds = new Set(safeEvents.map(item => String(item.id)));
  const linkedEventIds = new Set(
    safeEvidence
      .filter(item => hasText(item.eventId) && eventIds.has(String(item.eventId)))
      .map(item => String(item.eventId))
  );
  const valuesWithContent = safeEvidence.filter(item => hasText(item.value));

  return {
    eventCount: safeEvents.length,
    evidenceCount: safeEvidence.length,
    linkedEvidenceCount: safeEvidence.filter(item => hasText(item.eventId) && eventIds.has(String(item.eventId))).length,
    eventsWithoutEvidence: safeEvents.filter(item => !linkedEventIds.has(String(item.id))).length,
    eventsWithoutStartDate: safeEvents.filter(item => !hasText(item.start)).length,
    eventsWithoutGeography: safeEvents.filter(item =>
      !hasText(item.country) && !hasText(item.geography) && !hasText(item.geographyDetail) && !hasText(item.population)
    ).length,
    evidenceUnlinked: safeEvidence.filter(item => !hasText(item.eventId) || !eventIds.has(String(item.eventId))).length,
    evidenceWithoutLocator: safeEvidence.filter(item => !hasText(item.url) && !hasText(item.locator)).length,
    evidenceWithoutPeriod: safeEvidence.filter(item => !hasText(item.period)).length,
    valuesWithoutUnit: valuesWithContent.filter(item => !hasText(item.unit)).length,
    evidenceWithoutMethod: safeEvidence.filter(item => !hasText(item.method)).length,
    evidenceWithoutLimits: safeEvidence.filter(item => !hasText(item.limits)).length
  };
}
