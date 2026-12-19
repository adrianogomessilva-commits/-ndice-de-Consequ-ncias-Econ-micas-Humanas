import { calculateICEH, normalizeEvidence, summarizeEvidence, ALL_COMPONENTS } from "./calculator-core.js";

const GROUPS = [["R","R1","R2","R3","R4","R5"],["F","F1","F2","F3","F4","F5","F6"]];
const STORE = "iceh-local-records-v1";
const root = document.querySelector("#groups");
const result = document.querySelector("#result");
const period = document.querySelector("#period");
const caseName = document.querySelector("#case-name");
const recordsEl = document.querySelector("#records");
const saveButton = document.querySelector("#save");
let latest = null;

function makeEvidenceFields(component) {
  const details = document.createElement("details");
  details.className = "evidence";
  const summary = document.createElement("summary");
  summary.textContent = "Registrar fonte, classificação e memória de cálculo (opcional)";
  details.append(summary);

  const fields = document.createElement("div");
  fields.className = "evidence-fields";

  const typeField = document.createElement("div");
  typeField.className = "field";
  const typeLabel = document.createElement("label");
  typeLabel.htmlFor = "evidence-" + component + "-sourceType";
  typeLabel.textContent = "Classificação da informação";
  const typeSelect = document.createElement("select");
  typeSelect.id = typeLabel.htmlFor;
  typeSelect.name = typeLabel.htmlFor;
  const sourceTypeOptions = [
    ["UNCLASSIFIED", "Não classificada"],
    ["OBSERVED_RECORD", "Fato ou registro documentado"],
    ["OFFICIAL_STATEMENT", "Declaração oficial"],
    ["INDEPENDENT_INFORMATION", "Informação independente"],
    ["INDEPENDENT_ESTIMATE", "Estimativa independente"],
    ["HYPOTHESIS", "Hipótese"],
    ["PROJECTION", "Projeção"]
  ];
  for (const [value, labelText] of sourceTypeOptions) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = labelText;
    typeSelect.append(option);
  }
  typeField.append(typeLabel, typeSelect);
  fields.append(typeField);

  const definitions = [
    ["source", "Fonte / referência", "Nome da publicação, instituição ou URL", 1000],
    ["period", "Período observado", "Ex.: 2024, jan–jun/2026", 120],
    ["method", "Unidade, transformação e limitações", "Descreva como o valor foi obtido e quais ressalvas se aplicam.", 2000]
  ];

  for (const [key, labelText, placeholder, maxLength] of definitions) {
    const field = document.createElement("div");
    field.className = "field";
    const id = "evidence-" + component + "-" + key;
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = labelText;
    const input = key === "method" ? document.createElement("textarea") : document.createElement("input");
    input.id = id;
    input.name = id;
    input.maxLength = maxLength;
    input.placeholder = placeholder;
    if (key === "method") input.rows = 2;
    else input.type = "text";
    field.append(label, input);
    fields.append(field);
  }
  details.append(fields);
  return details;
}

for (const [group, ...items] of GROUPS) {
  const section = document.createElement("section");
  section.className = "group";
  const heading = document.createElement("h3");
  heading.textContent = group === "R" ? "Dimensão R — R1 a R5 (definições em reconstrução)" : "Dimensão F — F1 a F6 (definições em reconstrução)";
  section.append(heading);

  const fields = document.createElement("div");
  fields.className = "fields";
  for (const item of items) {
    const wrap = document.createElement("div");
    wrap.className = "field component-field";
    const label = document.createElement("label");
    label.htmlFor = item;
    label.textContent = item + " (0–100)";
    const input = document.createElement("input");
    input.id = item;
    input.name = item;
    input.type = "number";
    input.min = "0";
    input.max = "100";
    input.step = "any";
    input.inputMode = "decimal";
    input.placeholder = "Sem dado";
    input.addEventListener("input", () => {
      input.setAttribute("aria-invalid", String(input.value !== "" && (!Number.isFinite(Number(input.value)) || Number(input.value) < 0 || Number(input.value) > 100)));
      invalidateCalculation();
    });
    wrap.append(label, input, makeEvidenceFields(item));
    fields.append(wrap);
  }
  section.append(fields);
  root.append(section);
}

function invalidateCalculation() {
  if (!latest) return;
  latest = null;
  saveButton.disabled = true;
  result.textContent = "Dados alterados após o cálculo. Recalcule antes de salvar para evitar registrar um resultado desatualizado.";
}

root.addEventListener("input", event => {
  if (event.target.matches(".evidence input, .evidence textarea")) invalidateCalculation();
});
root.addEventListener("change", event => {
  if (event.target.matches(".evidence select")) invalidateCalculation();
});

function collectEvidence() {
  const raw = {};
  for (const component of ALL_COMPONENTS) {
    raw[component] = {
      source: document.querySelector("#evidence-" + component + "-source").value,
      sourceType: document.querySelector("#evidence-" + component + "-sourceType").value,
      period: document.querySelector("#evidence-" + component + "-period").value,
      method: document.querySelector("#evidence-" + component + "-method").value
    };
  }
  return normalizeEvidence(raw);
}

function readStoredRecords() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORE);
    if (raw === null) return { ok: true, records: [], raw: null };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { ok: false, records: [], raw };
    const valid = parsed.every(record =>
      record && typeof record === "object" &&
      typeof record.id === "string" &&
      typeof record.score === "number" &&
      Number.isFinite(record.score)
    );
    if (!valid) return { ok: false, records: [], raw };
    return { ok: true, records: parsed, raw };
  } catch (error) {
    return { ok: false, records: [], raw, error };
  }
}

function writeStoredRecords(records) {
  try {
    localStorage.setItem(STORE, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

function renderRecords() {
  const stored = readStoredRecords();
  recordsEl.replaceChildren();
  if (!stored.ok) {
    recordsEl.textContent = "O histórico local não pôde ser interpretado. Nenhum registro será sobrescrito automaticamente; use “Exportar dados” para guardar o conteúdo disponível antes de qualquer recuperação.";
    return;
  }
  if (!stored.records.length) {
    recordsEl.textContent = "Nenhuma simulação salva neste dispositivo.";
    return;
  }

  for (const record of stored.records.slice().reverse()) {
    const row = document.createElement("article");
    row.className = "record";
    const title = document.createElement("strong");
    title.textContent = record.name || "Simulação sem título";
    const meta = document.createElement("p");
    const date = record.createdAt && Number.isFinite(Date.parse(record.createdAt))
      ? new Date(record.createdAt).toLocaleString("pt-BR")
      : "data não informada";
    const evidence = summarizeEvidence(record.evidence || {});
    meta.textContent = (record.period || "Período não informado") + " · " + date +
      " · ICEH " + record.score.toFixed(2) + "/100 (não oficial)" +
      " · fontes " + evidence.withSource + "/11" +
      " · classificadas " + evidence.classified + "/11";
    const del = document.createElement("button");
    del.className = "secondary small";
    del.textContent = "Excluir";
    del.addEventListener("click", () => {
      const current = readStoredRecords();
      if (!current.ok) {
        result.textContent = "Não foi possível alterar o histórico: os dados salvos precisam ser exportados e recuperados primeiro.";
        return;
      }
      const next = current.records.filter(item => item.id !== record.id);
      if (!writeStoredRecords(next)) {
        result.textContent = "O dispositivo não permitiu atualizar o histórico local.";
        return;
      }
      renderRecords();
    });
    row.append(title, meta, del);
    recordsEl.append(row);
  }
}

function createRecordId() {
  try {
    if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") return globalThis.crypto.randomUUID();
  } catch {}
  return "iceh-" + Date.now() + "-" + Math.random().toString(36).slice(2);
}

document.querySelector("#calculate").addEventListener("click", () => {
  const values = {};
  for (const component of ALL_COMPONENTS) values[component] = document.querySelector("#" + component).value;
  const calculated = calculateICEH(values);
  saveButton.disabled = true;
  latest = null;
  if (calculated.status === "BLOCKED") {
    result.textContent = "CÁLCULO BLOQUEADO — " + calculated.errors.map(error => error.component + " (" + error.message + ")").join("; ");
    return;
  }

  const evidence = collectEvidence();
  const evidenceSummary = summarizeEvidence(evidence);
  latest = { values, evidence, evidenceSummary, calculated };
  saveButton.disabled = false;
  result.textContent = "CALCULADORA DA MALDADE HUMANA — SIMULAÇÃO NÃO OFICIAL · R = " +
    calculated.R.toFixed(2) + " · F = " + calculated.F.toFixed(2) + " · ICEH = " +
    calculated.score.toFixed(2) + " / 100. Não é veredito moral nem atribuição automática de intenção. " +
    "Rastreabilidade informada: " + evidenceSummary.withSource + "/11 fontes, " +
    evidenceSummary.classified + "/11 classificadas e " + evidenceSummary.complete +
    "/11 fichas completas. A classificação é informada pelo usuário; fontes não são verificadas automaticamente. Definições e evidências ainda exigem validação metodológica.";
});

saveButton.disabled = true;
saveButton.addEventListener("click", () => {
  if (!latest) {
    result.textContent = "Recalcule os componentes antes de salvar.";
    return;
  }
  const stored = readStoredRecords();
  if (!stored.ok) {
    result.textContent = "O histórico local parece inválido. Nenhum dado foi sobrescrito; use “Exportar dados” para guardar o conteúdo disponível.";
    return;
  }
  const item = {
    schemaVersion: 3,
    id: createRecordId(),
    name: caseName.value.trim(),
    period: period.value,
    createdAt: new Date().toISOString(),
    score: latest.calculated.score,
    R: latest.calculated.R,
    F: latest.calculated.F,
    values: latest.values,
    evidence: latest.evidence,
    evidenceSummary: latest.evidenceSummary,
    official: false
  };
  if (!writeStoredRecords([...stored.records, item])) {
    result.textContent = "Não foi possível salvar: o armazenamento do dispositivo está indisponível ou sem espaço. Exporte os registros existentes e tente novamente.";
    return;
  }
  renderRecords();
  result.textContent += " Simulação e referências informadas salvas somente neste dispositivo.";
});

document.querySelector("#clear").addEventListener("click", () => {
  root.querySelectorAll("input, textarea").forEach(field => {
    field.value = "";
    field.removeAttribute("aria-invalid");
  });
  root.querySelectorAll(".evidence select").forEach(field => {
    field.selectedIndex = 0;
  });
  caseName.value = "";
  period.selectedIndex = 0;
  latest = null;
  saveButton.disabled = true;
  result.textContent = "Resultado bloqueado: faltam dados.";
});

document.querySelector("#export").addEventListener("click", () => {
  const stored = readStoredRecords();
  const content = stored.ok
    ? JSON.stringify(stored.records, null, 2)
    : (stored.raw ?? "Não foi possível ler o armazenamento local; não há conteúdo disponível para exportar.");
  const filename = stored.ok ? "iceh-registros-locais.json" : "iceh-backup-recuperacao.txt";
  const blob = new Blob([content], { type: stored.ok ? "application/json" : "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

renderRecords();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
