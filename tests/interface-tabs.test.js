import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const serviceWorker = readFileSync(new URL("../sw.js", import.meta.url), "utf8");

const tabs = ["overview", "event", "evidence", "r", "f", "check", "method"];

test("todas as sete abas têm botão, destino e painel correspondente", () => {
  for (const tab of tabs) {
    assert.ok(html.includes(`data-tab="${tab}"`), `botão da aba ${tab}`);
    assert.ok(html.includes(`aria-controls="tab-${tab}"`), `aria-controls da aba ${tab}`);
    assert.ok(
      html.includes(`id="tab-${tab}" role="tabpanel" data-panel="${tab}"`),
      `painel da aba ${tab}`
    );
  }
});

test("campos novos de acontecimento e evidência existem no formulário", () => {
  const ids = [
    "event-geography",
    "event-geography-detail",
    "event-population",
    "evidence-locator",
    "evidence-nature",
    "evidence-price-basis",
    "evidence-base-year",
    "evidence-population"
  ];
  for (const id of ids) {
    assert.ok(html.includes(`id="${id}"`), `campo ${id}`);
  }
});

test("os campos novos são preservados na gravação e na edição local", () => {
  for (const expression of [
    'geography:val("event-geography")',
    'geographyDetail:val("event-geography-detail")',
    'population:val("event-population")',
    'locator:val("evidence-locator")',
    'measureNature:val("evidence-nature")',
    'priceBasis:val("evidence-price-basis")',
    'baseYear:val("evidence-base-year")'
  ]) assert.ok(app.includes(expression), expression);
  assert.ok(app.includes('["evidence-locator","locator"]'));
  assert.ok(app.includes('["event-geography","geography"]'));
});

test("o módulo de checklist faz parte do cache offline", () => {
  assert.match(serviceWorker, /registry-quality\.js/);
});

test("as abas técnicas continuam bloqueando a pontuação oficial na orientação", () => {
  assert.match(html, /Não preencha R1–R5 com notas subjetivas/);
  assert.match(html, /Não distribua pesos adicionais nem invente limites/);
  assert.match(app, /SIMULAÇÃO NÃO OFICIAL/);
});
test("a versão do cache offline é atualizada junto com a interface", () => {
  assert.match(serviceWorker, /iceh-shell-v17/);
});

test("o fluxo guiado classifica o estado da informação causal e preserva o período em campo próprio", () => {
  assert.ok(html.includes('id="guided-cause-evidence"'));
  assert.match(html, /Informação contestada/);
  assert.ok(app.includes('evidenceStatus:val("guided-cause-evidence")||"NAO_CLASSIFICADA"'));
  assert.ok(app.includes("reportedPeriod:periodText"));
  assert.ok(app.includes("item.reportedPeriod&&"));
});
