import { calculateICEH, summarizeInputProgress } from "./calculator-core.js";
import { summarizeRegistryCompleteness } from "./registry-quality.js";
import { COMPONENT_GROUPS, normalizeComponentCodes, summarizeComponentEvidence } from "./component-evidence.js";

const tabButtons=[...document.querySelectorAll('[role="tab"][data-tab]')];
const tabPanels=[...document.querySelectorAll('[role="tabpanel"][data-panel]')];
function activateTab(name,focus=false,scroll=false){
 const technicalArea=document.querySelector(".technical-area");
 const technicalTabs=["r","f","check","method"];
 if(technicalArea)technicalArea.open=technicalTabs.includes(name);
 for(const button of tabButtons){const selected=button.dataset.tab===name;button.setAttribute("aria-selected",String(selected));button.tabIndex=selected?0:-1;button.classList.toggle("active",selected);if(selected&&focus)button.focus()}
 for(const panel of tabPanels)panel.hidden=panel.dataset.panel!==name;
 if(scroll)document.querySelector('[data-panel="'+name+'"]')?.scrollIntoView({behavior:"smooth",block:"start"});
}
for(const button of tabButtons){
 button.addEventListener("click",()=>activateTab(button.dataset.tab,false,true));
 button.addEventListener("keydown",event=>{const i=tabButtons.indexOf(button);let n=i;if(event.key==="ArrowRight")n=(i+1)%tabButtons.length;else if(event.key==="ArrowLeft")n=(i-1+tabButtons.length)%tabButtons.length;else if(event.key==="Home")n=0;else if(event.key==="End")n=tabButtons.length-1;else return;event.preventDefault();activateTab(tabButtons[n].dataset.tab,true,true)});
}
activateTab("overview");


const ISO_COUNTRY_CODES = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const countryNames = new Intl.DisplayNames(["pt-BR"], {type:"region"});
function countryDisplay(code){
 if(!/^[A-Z]{2}$/.test(String(code)))return String(code||"");
 const name=countryNames.of(code)||code;
 const flag=String.fromCodePoint(...code.toUpperCase().split("").map(c=>127397+c.charCodeAt(0)));
 return flag+" "+name;
}
function populateCountrySelects(){
 document.querySelectorAll("[data-country-select]").forEach(select=>{
  const selected=select.value;
  const first=select.querySelector("option")?.cloneNode(true);
  select.replaceChildren();
  if(first)select.append(first);
  const options=ISO_COUNTRY_CODES.map(code=>({code,label:countryDisplay(code)})).sort((a,b)=>a.label.localeCompare(b.label,"pt-BR"));
  for(const item of options){const option=document.createElement("option");option.value=item.code;option.textContent=item.label;select.append(option)}
  if(selected&&!ISO_COUNTRY_CODES.includes(selected)){
   const legacy=document.createElement("option");legacy.value=selected;legacy.textContent=selected+" (registro anterior)";select.append(legacy);
  }
  select.value=selected;
 });
}
populateCountrySelects();

const GROUPS=[["R","R1","R2","R3","R4","R5"],["F","F1","F2","F3","F4","F5","F6"]];
const STORE="iceh-local-records-v1";
const EVENT_STORE="iceh-events-v1";
const EVIDENCE_STORE="iceh-evidence-v1";
const root=document.querySelector("#groups");
for(const [group,...items] of GROUPS){
 const section=document.createElement("section");section.className="group";
 const h=document.createElement("h3");h.textContent=group==="R"?"Dimensão R — 5 componentes":"Dimensão F — 6 componentes";section.append(h);
 const fields=document.createElement("div");fields.className="fields";
 for(const item of items){const wrap=document.createElement("div");wrap.className="field";const label=document.createElement("label");label.htmlFor=item;label.textContent=item+" (0–100)";
 const input=document.createElement("input");input.id=item;input.type="number";input.min="0";input.max="100";input.step="any";input.inputMode="decimal";input.placeholder="Sem dado";input.setAttribute("aria-describedby",item+"-help");const help=document.createElement("small");help.id=item+"-help";help.className="field-help";help.textContent="Campo de teste aritmético. Não existe ficha validada para atribuir uma nota metodológica a este código nesta versão.";
 input.addEventListener("input",()=>{input.setAttribute("aria-invalid",String(input.value!==""&&(!Number.isFinite(Number(input.value))||Number(input.value)<0||Number(input.value)>100)));latest=null;saveButton.disabled=true;hideCalculationAudit();result.textContent="Campos alterados. Recalcule a simulação antes de salvar; resultados anteriores não serão reutilizados.";updateProgress()});
 wrap.append(label,input,help);fields.append(wrap)}
 section.append(fields);root.append(section)
}
const result=document.querySelector("#result");
const progressEl=document.querySelector("#input-progress");
const saveButton=document.querySelector("#save");
saveButton.disabled=true;
function updateProgress(){
 const values={};for(const [group,...items] of GROUPS)for(const id of items)values[id]=document.querySelector("#"+id).value;
 const progress=summarizeInputProgress(values);
 const missing=progress.missing.length? " · Ausentes: "+progress.missing.join(", "):"";
 const invalid=progress.invalid.length? " · Inválidos: "+progress.invalid.join(", "):"";
 progressEl.textContent=progress.ready
  ? "11/11 componentes com valores numéricos válidos para uma simulação. Isso não valida as definições nem as evidências."
  : progress.valid+"/11 valores válidos · "+progress.missing.length+" ausentes · "+progress.invalid.length+" inválidos"+missing+invalid+". O cálculo permanece bloqueado até corrigir os campos.";
 progressEl.dataset.state=progress.ready?"ready":"pending";
}
const period=document.querySelector("#period");
const caseName=document.querySelector("#case-name");
const recordsEl=document.querySelector("#records");
function records(){
 try{
  const parsed=JSON.parse(localStorage.getItem(STORE)||"[]");
  return Array.isArray(parsed)?parsed.filter(x=>x&&typeof x==="object"&&typeof x.id==="string"&&typeof x.score==="number"&&Number.isFinite(x.score)):[];
 }catch{return []}
}
function persistRecords(items){
 try{localStorage.setItem(STORE,JSON.stringify(items));return true}
 catch(error){result.textContent="Não foi possível gravar neste dispositivo. Verifique o espaço disponível e as permissões do navegador. Nenhum registro foi enviado ao servidor.";return false}
}
function renderRecords(){
 const all=records();recordsEl.replaceChildren();
 if(!all.length){recordsEl.textContent="Nenhuma simulação salva neste dispositivo.";return}
 for(const record of all.slice().reverse()){
  const row=document.createElement("article");row.className="record";
  const title=document.createElement("strong");title.textContent=record.name||"Simulação sem título";
  const meta=document.createElement("p");meta.textContent=record.period+" · "+new Date(record.createdAt).toLocaleString("pt-BR")+" · ICEH "+record.score.toFixed(2)+"/100 (não oficial)";
  const del=document.createElement("button");del.className="secondary small";del.textContent="Excluir";
  del.addEventListener("click",()=>{if(persistRecords(records().filter(x=>x.id!==record.id)))renderRecords()});
  row.append(title,meta,del);recordsEl.append(row)
 }
}
let latest=null;
const auditPanel=document.querySelector("#calculation-audit");
const auditRows=document.querySelector("#audit-rows");
const auditTotals=document.querySelector("#audit-totals");
const auditReconciliation=document.querySelector("#audit-reconciliation");
function hideCalculationAudit(){auditPanel.hidden=true;auditRows.replaceChildren();auditTotals.replaceChildren();auditReconciliation.textContent=""}
function renderCalculationAudit(calculated){
 auditRows.replaceChildren();auditTotals.replaceChildren();
 const groups=[["Dimensão R",["R1","R2","R3","R4","R5"]],["Dimensão F",["F1","F2","F3","F4","F5","F6"]]];
 const fmt=value=>Number(value).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:4});
 for(const [label,keys] of groups){
  const groupRow=document.createElement("tr"),groupCell=document.createElement("th");
  groupCell.colSpan=4;groupCell.scope="rowgroup";groupCell.textContent=label;groupRow.append(groupCell);auditRows.append(groupRow);
  for(const key of keys){
   const item=calculated.audit.components[key],row=document.createElement("tr");
   for(const value of [key,fmt(item.value),fmt(item.weight*100)+"%",fmt(item.contribution)]){
    const cell=document.createElement("td");cell.textContent=value;row.append(cell);
   }
   auditRows.append(row);
  }
 }
 const totalRow=document.createElement("tr");
 for(const value of ["Soma das contribuições","—","100%*",fmt(calculated.audit.contributionSum)]){
  const cell=document.createElement("td");cell.textContent=value;totalRow.append(cell);
 }
 auditTotals.append(totalRow);
 auditReconciliation.textContent="Resultado calculado: "+fmt(calculated.score)+"/100. Diferença entre a soma das contribuições e o resultado: "+fmt(calculated.audit.differenceFromScore)+". Reconciliação numérica: "+(calculated.audit.withinTolerance?"dentro da tolerância definida.":"fora da tolerância; revisar implementação.");
 auditPanel.hidden=false;
}
document.querySelector("#calculate").addEventListener("click",()=>{
 const values={};for(const [group,...items] of GROUPS)for(const id of items)values[id]=document.querySelector("#"+id).value;
 const calculated=calculateICEH(values);
 if(calculated.status==="BLOCKED"){result.textContent="CÁLCULO BLOQUEADO — "+calculated.errors.map(e=>e.component+" ("+e.message+")").join("; ");latest=null;saveButton.disabled=true;hideCalculationAudit();return}
 latest={values,calculated};saveButton.disabled=false;renderCalculationAudit(calculated);
 result.textContent="SIMULAÇÃO NÃO OFICIAL · R = "+calculated.R.toFixed(2)+" · F = "+calculated.F.toFixed(2)+" · ICEH = "+calculated.score.toFixed(2)+" / 100. Cálculo matemático válido; definições e evidências dos componentes ainda não estão aprovadas.";
});
document.querySelector("#save").addEventListener("click",()=>{
 if(!latest){result.textContent="Calcule uma simulação completa antes de salvar.";return}
 const all=records();const item={id:crypto.randomUUID(),name:caseName.value.trim(),period:period.value,createdAt:new Date().toISOString(),score:latest.calculated.score,R:latest.calculated.R,F:latest.calculated.F,values:latest.values,audit:latest.calculated.audit,official:false};
 all.push(item);if(!persistRecords(all))return;renderRecords();latest=null;saveButton.disabled=true;result.textContent+=" Simulação salva somente neste dispositivo. Para salvar outra versão, faça novo cálculo.";
});
document.querySelector("#clear").addEventListener("click",()=>{root.querySelectorAll("input").forEach(x=>{x.value="";x.removeAttribute("aria-invalid")});caseName.value="";latest=null;saveButton.disabled=true;hideCalculationAudit();result.textContent="Resultado bloqueado: faltam dados.";updateProgress()});
document.querySelector("#export").addEventListener("click",()=>{
 try{
  const backup={schema:"iceh-local-backup-v2",exportedAt:new Date().toISOString(),simulations:records(),events:readLocalList(EVENT_STORE),evidence:readLocalList(EVIDENCE_STORE)};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");
  a.href=url;a.download="iceh-registros-locais.json";document.body.append(a);a.click();a.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),1000);
 }catch(error){result.textContent="Não foi possível exportar os registros. Tente novamente ou confira as permissões do navegador."}
});
renderRecords();
updateProgress();

const byId=id=>document.getElementById(id);
function readLocalList(key){try{const x=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(x)?x.filter(v=>v&&typeof v==="object"&&typeof v.id==="string"):[]}catch{return []}}
function writeLocalList(key,x){try{localStorage.setItem(key,JSON.stringify(x));return true}catch{result.textContent="Falha ao salvar no dispositivo. Exporte os dados e verifique o espaço disponível.";return false}}
function val(id){return byId(id).value.trim()}
function checkedValues(name){return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x=>x.value)}
function setCheckedValues(name,values){const selected=new Set(Array.isArray(values)?values:[]);document.querySelectorAll(`input[name="${name}"]`).forEach(x=>{x.checked=selected.has(x.value)})}
function firstNonEmptyArray(...values){return values.find(x=>Array.isArray(x)&&x.length)||[]}
function preserveLegacySelections(old,name,previous){const available=new Set([...document.querySelectorAll(`input[name="${name}"]`)].map(x=>x.value));const legacy=(Array.isArray(previous)?previous:[]).filter(x=>!available.has(x));return [...new Set([...legacy,...checkedValues(name)])]}
const SECTOR_LABELS={"EMPREGO":"Emprego e trabalho","RENDA":"Renda e salários","SAUDE":"Saúde","EDUCACAO":"Educação","ENERGIA":"Energia","AGRICULTURA":"Agricultura e pecuária","INDUSTRIA":"Indústria e manufatura","COMERCIO":"Comércio","SERVICOS":"Serviços","FINANCAS":"Sistema financeiro e crédito","AGUA":"Água e saneamento","ALIMENTACAO":"Alimentação e abastecimento","TRANSPORTE":"Transportes e logística","INFRAESTRUTURA":"Infraestrutura e construção","COMUNICACOES":"Comunicações e tecnologia","SETOR_PUBLICO":"Finanças e serviços públicos","COMERCIO_EXTERIOR":"Comércio exterior","ALIMENTACAO_AGRICULTURA":"Alimentação e agricultura","AGUA_SANEAMENTO":"Água e saneamento","INDUSTRIA_PRODUCAO":"Indústria e produção","COMERCIO_SERVICOS":"Comércio e serviços","TRANSPORTE_LOGISTICA":"Transporte e logística","HABITACAO":"Habitação","FINANCAS_CREDITO":"Finanças e crédito","INFRAESTRUTURA_CONSTRUCAO":"Infraestrutura e construção","MEIO_AMBIENTE":"Meio ambiente e recursos naturais","TECNOLOGIA_TELECOM":"Tecnologia e telecomunicações","TURISMO":"Turismo","ADMINISTRACAO_PUBLICA":"Administração pública"};
const IMPACT_LABELS={"MORTES_LESOES":"Mortes e lesões","MORTES":"Mortes e desaparecimentos","FERIMENTOS":"Ferimentos e adoecimento","DESLOCAMENTO":"Deslocamento e perda de moradia","PERDA_EMPREGO":"Perda de emprego e horas trabalhadas","QUEDA_RENDA":"Queda de renda e consumo","DANOS_ATIVOS":"Danos a bens e ativos físicos","INTERRUPCAO_SERVICOS":"Interrupção de serviços essenciais","PERDA_PRODUCAO":"Perda de produção e produtividade","INFLACAO_PRECOS":"Inflação e aumento de preços","DIVIDA":"Endividamento e inadimplência","PERDA_RECEITA_PUBLICA":"Perda de receita pública","GASTO_EMERGENCIA":"Gastos de resposta e emergência","DANO_AMBIENTAL":"Danos ambientais","PERDA_BIODIVERSIDADE":"Perda de biodiversidade e recursos naturais","IMPACTO_EDUCACIONAL":"Interrupção educacional","IMPACTO_PSICOSSOCIAL":"Consequências psicossociais","COMERCIO_LOGISTICA":"Ruptura comercial e logística","RECONSTRUCAO":"Necessidades de recuperação e reconstrução","OUTRA":"Outra consequência / ainda não classificada","SAUDE_DOENCAS":"Doenças e efeitos à saúde","DESEMPREGO_OCUPACAO":"Desemprego e perda de ocupação","RENDA_POBREZA":"Redução de renda e pobreza","PRODUCAO_PRODUTIVIDADE":"Perda de produção e produtividade","DANOS_ATIVOS_INFRA":"Danos a bens e infraestrutura","SERVICOS_ESSENCIAIS":"Interrupção de serviços essenciais","DESLOCAMENTO_MORADIA":"Deslocamento e perda de moradia","INFLACAO_CUSTO_VIDA":"Inflação e aumento do custo de vida","ENDIVIDAMENTO":"Endividamento e inadimplência","COMERCIO_INVESTIMENTO":"Perda de comércio e investimento","DEGRADACAO_AMBIENTAL":"Degradação ambiental","INTERRUPCAO_EDUCACIONAL":"Interrupção educacional","INSEGURANCA_ALIMENTAR":"Insegurança alimentar","FISCAL_DIVIDA":"Impactos fiscais e dívida pública","OUTRAS_NAO_CLASSIFICADAS":"Outras consequências / ainda não classificadas"};
const GEOGRAPHY_LABELS={GLOBAL:"Global",MULTIPAIS:"Vários países",CONTINENTAL_REGIONAL:"Continental / regional",NACIONAL:"Nacional",SUBNACIONAL:"Subnacional",LOCAL:"Municipal / local",POPULACAO_ESPECIFICA:"Grupo ou população específica",NAO_IDENTIFICADA:"Abrangência não identificada"};
const MEASURE_NATURE_LABELS={DANO_ATIVO:"Dano a ativo/patrimônio",PERDA_FLUXO:"Perda em fluxo econômico",DESPESA_REALIZADA:"Despesa realizada",VALOR_ORCADO:"Valor orçado/autorizado",GARANTIA_ANUNCIADA:"Garantia anunciada",LIQUIDEZ_CREDITO:"Liquidez/crédito",NECESSIDADE_RECUPERACAO:"Necessidade de recuperação",ESTOQUE_SALDO:"Estoque/saldo",TAXA_INDICADOR:"Taxa/índice",OUTRA_NAO_CLASSIFICADA:"Outra/não classificada"};
const PRICE_BASIS_LABELS={NOMINAL:"Nominal/preços correntes",REAL:"Real/preços constantes",INDICE:"Número-índice",NAO_APLICA:"Não se aplica"};


function setFieldValue(id,value){const field=byId(id),v=value||"";if(field.tagName==="SELECT"&&v&&!Array.from(field.options).some(o=>o.value===v)){const option=node("option",v+" (registro anterior)");option.value=v;field.append(option)}field.value=v}
function newId(){return globalThis.crypto?.randomUUID?.()||("iceh-"+Date.now()+"-"+Math.random().toString(36).slice(2))}
function node(tag,text,cls){const x=document.createElement(tag);x.textContent=text??"";if(cls)x.className=cls;return x}
function renderComponentEvidenceSummary(){
 const target=byId("component-evidence-summary");
 if(!target)return;
 const summary=summarizeComponentEvidence(readLocalList(EVENT_STORE),readLocalList(EVIDENCE_STORE));
 target.replaceChildren();
 target.append(node("p",summary.componentLinkedEvidenceWithValidEvent+" evidência(s) com acontecimento válido possuem associação preliminar a componente; "+summary.evidenceWithoutComponentLink+" registro(s) ainda não possuem componente associado."));
 for(const [group,codes] of Object.entries(COMPONENT_GROUPS)){
  target.append(node("h4",group==="R"?"Dimensão R":"Dimensão F"));
  const list=document.createElement("ul");
  for(const code of codes)list.append(node("li",code+": "+summary.componentCounts[code]+" evidência(s) associada(s)"));
  target.append(list);
 }
 if(summary.evidenceUnlinkedToEvent)target.append(node("p",summary.evidenceUnlinkedToEvent+" evidência(s) não possuem vínculo com um acontecimento existente."));
 if(summary.componentLinkedEvidenceWithoutValidEvent)target.append(node("p",summary.componentLinkedEvidenceWithoutValidEvent+" evidência(s) têm componente marcado, mas o acontecimento relacionado não foi localizado; não entram na contagem por componente."));
 if(summary.unknownComponentCodeCount)target.append(node("p",summary.unknownComponentCodeCount+" código(s) de componente desconhecido foram encontrados e não foram contados."));
 target.append(node("p","A associação é documental e declaratória. Ela não valida o conteúdo, a fonte, a causalidade, a definição, o limite ou a suficiência da evidência; não gera nota nem altera a calculadora."));
}
function renderRegistrySummary(){
 const targets=[...document.querySelectorAll("[data-registry-quality]")];
 if(!targets.length)return;
 const summary=summarizeRegistryCompleteness(readLocalList(EVENT_STORE),readLocalList(EVIDENCE_STORE));
 const lines=[
  ["Acontecimentos sem evidência vinculada",summary.eventsWithoutEvidence],
  ["Acontecimentos sem início do período documentado",summary.eventsWithoutStartDate],
  ["Acontecimentos sem abrangência territorial/populacional",summary.eventsWithoutGeography],
  ["Evidências sem acontecimento válido vinculado",summary.evidenceUnlinked],
  ["Evidências sem URL ou localização no documento",summary.evidenceWithoutLocator],
  ["Evidências sem período do dado",summary.evidenceWithoutPeriod],
  ["Registros com valor sem unidade",summary.valuesWithoutUnit],
  ["Evidências sem método/definição descritos",summary.evidenceWithoutMethod],
  ["Evidências sem limitações/incertezas registradas",summary.evidenceWithoutLimits]
 ];
 for(const target of targets){
  target.replaceChildren();
  target.append(node("p",summary.eventCount+" acontecimento(s) · "+summary.evidenceCount+" evidência(s) · "+summary.linkedEvidenceCount+" evidência(s) vinculada(s)."));
  if(!summary.eventCount&&!summary.evidenceCount){
   target.append(node("p","Nenhum registro local foi cadastrado ainda. Comece pela aba Acontecimento e depois registre as fontes na aba Evidências."));
  }else{
   const list=document.createElement("ul");
   for(const [label,count] of lines){
    const item=document.createElement("li");
    item.textContent=(count===0?"Sem pendência identificada: ":"Pendência de preenchimento ("+count+"): ")+label+".";
    list.append(item);
   }
   target.append(list);
  }
  target.append(node("p","Este é um checklist de presença de campos, não uma validação da fonte, da veracidade do dado ou da metodologia. Um campo em branco pode ser legítimo quando a informação não está disponível; mantenha a ausência explícita."));
 }
 renderComponentEvidenceSummary();
}
let editingEventId=null,editingEvidenceId=null;
function renderEventRecords(){
 const items=readLocalList(EVENT_STORE),target=byId("event-records"),select=byId("evidence-event");target.replaceChildren();select.replaceChildren();const opt=node("option","Selecione um acontecimento");opt.value="";select.append(opt);
 if(!items.length)target.append(node("p","Nenhum acontecimento cadastrado neste dispositivo."));
 for(const item of items){const option=node("option",item.name+" — "+(item.countryName||item.country||"território não informado"));option.value=item.id;select.append(option);const card=document.createElement("article");card.className="record registry-record";card.append(node("strong",item.name),node("p",[item.category,item.countryName||item.country,(GEOGRAPHY_LABELS[item.geography]||item.geography),item.geographyDetail,item.population,item.unit,[item.start,item.end].filter(Boolean).join(" a ")].filter(Boolean).join(" · ")||"Sem delimitação adicional"),node("p",item.notes||"Sem observações adicionais"));const ss=firstNonEmptyArray(item.sectors,item.investigation?.sectors).map(x=>SECTOR_LABELS[x]||x),ii=firstNonEmptyArray(item.impactCategories,item.investigation?.impactTypes).map(x=>IMPACT_LABELS[x]||x);if(ss.length)card.append(node("p","Setores: "+ss.join(", ")));if(ii.length)card.append(node("p","Consequências: "+ii.join(", ")));const actions=document.createElement("div");actions.className="record-actions";const edit=node("button","Editar","secondary small");edit.type="button";edit.addEventListener("click",()=>{editingEventId=item.id;for(const [field,key] of [["event-name","name"],["event-category","category"],["event-country","country"],["event-geography","geography"],["event-geography-detail","geographyDetail"],["event-population","population"],["event-unit","unit"],["event-start","start"],["event-end","end"],["event-horizon","horizon"],["event-notes","notes"]])setFieldValue(field,item[key]);byId("event-submit").textContent="Salvar alterações";byId("event-cancel").hidden=false;byId("event-form").scrollIntoView({behavior:"smooth",block:"start"});setCheckedValues("event-sector",firstNonEmptyArray(item.sectors,item.investigation?.sectors));setCheckedValues("event-impact",firstNonEmptyArray(item.impactCategories,item.investigation?.impactTypes));byId("event-name").focus()});const del=node("button","Excluir","secondary small");del.type="button";del.addEventListener("click",()=>{if(readLocalList(EVIDENCE_STORE).some(e=>e.eventId===item.id)){result.textContent="Exclua primeiro as evidências vinculadas para preservar a integridade do histórico.";return}if(writeLocalList(EVENT_STORE,readLocalList(EVENT_STORE).filter(x=>x.id!==item.id)))renderEventRecords()});actions.append(edit,del);card.append(actions);target.append(card)}
 renderRegistrySummary();
}
function renderEvidenceRecords(){
 const target=byId("evidence-records");target.replaceChildren();const names=new Map(readLocalList(EVENT_STORE).map(x=>[x.id,x.name])),items=readLocalList(EVIDENCE_STORE);
 if(!items.length){target.append(node("p","Nenhuma evidência cadastrada neste dispositivo."));renderRegistrySummary();return}
 for(const item of items.slice().reverse()){const card=document.createElement("article");card.className="record registry-record";card.append(node("strong",item.title),node("p",[names.get(item.eventId)||"Acontecimento não localizado",item.type,item.source].join(" · ")),node("p",[item.value&&("Valor: "+item.value),item.unit&&("Unidade: "+item.unit),item.period&&("Período: "+item.period),item.scope&&("Abrangência: "+item.scope),item.measureNature&&("Natureza: "+(MEASURE_NATURE_LABELS[item.measureNature]||item.measureNature)),item.priceBasis&&("Base: "+(PRICE_BASIS_LABELS[item.priceBasis]||item.priceBasis)),item.baseYear&&("Ano-base: "+item.baseYear),item.population&&("Universo: "+item.population),item.locator&&("Localização: "+item.locator)].filter(Boolean).join(" · ")||"Sem valor numérico"));const componentCodes=normalizeComponentCodes(item.componentCodes);card.append(node("p",componentCodes.length?"Associação preliminar a componentes: "+componentCodes.join(", "):"Nenhum componente R/F associado"));if(item.url){const link=document.createElement("a");link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Abrir fonte registrada";card.append(link)}if(item.limits)card.append(node("p","Limitações: "+item.limits));const actions=document.createElement("div");actions.className="record-actions";const edit=node("button","Editar","secondary small");edit.type="button";edit.addEventListener("click",()=>{editingEvidenceId=item.id;for(const [field,key] of [["evidence-event","eventId"],["evidence-type","type"],["evidence-title","title"],["evidence-source","source"],["evidence-url","url"],["evidence-locator","locator"],["evidence-value","value"],["evidence-unit","unit"],["evidence-nature","measureNature"],["evidence-price-basis","priceBasis"],["evidence-base-year","baseYear"],["evidence-period","period"],["evidence-scope","scope"],["evidence-population","population"],["evidence-published","published"],["evidence-consulted","consulted"],["evidence-method","method"],["evidence-limits","limits"]])byId(field).value=item[key]||"";setCheckedValues("evidence-component",normalizeComponentCodes(item.componentCodes));byId("evidence-submit").textContent="Salvar alterações";byId("evidence-cancel").hidden=false;byId("evidence-form").scrollIntoView({behavior:"smooth",block:"start"});byId("evidence-title").focus()});const del=node("button","Excluir","secondary small");del.type="button";del.addEventListener("click",()=>{if(writeLocalList(EVIDENCE_STORE,readLocalList(EVIDENCE_STORE).filter(x=>x.id!==item.id)))renderEvidenceRecords()});actions.append(edit,del);card.append(actions);target.append(card)}
 renderRegistrySummary();
}
byId("event-form").addEventListener("submit",e=>{e.preventDefault();const name=val("event-name"),start=val("event-start"),end=val("event-end");if(!name)return;if(start&&end&&end<start){result.textContent="A data final não pode ser anterior à data inicial.";byId("event-end").focus();return}const items=readLocalList(EVENT_STORE),old=items.find(x=>x.id===editingEventId);const item={...(old||{}),id:editingEventId||newId(),name,category:val("event-category"),country:val("event-country"),countryName:val("event-country")?countryDisplay(val("event-country")):"",geography:val("event-geography"),geographyDetail:val("event-geography-detail"),population:val("event-population"),unit:val("event-unit"),start,end,horizon:val("event-horizon"),notes:val("event-notes"),sectors:preserveLegacySelections(old,"event-sector",firstNonEmptyArray(old?.sectors,old?.investigation?.sectors)),impactCategories:preserveLegacySelections(old,"event-impact",firstNonEmptyArray(old?.impactCategories,old?.investigation?.impactTypes)),createdAt:old?.createdAt||new Date().toISOString(),updatedAt:old?new Date().toISOString():undefined,status:old?.status||"REGISTRO_NAO_VALIDADO"};const next=old?items.map(x=>x.id===old.id?item:x):[...items,item];if(writeLocalList(EVENT_STORE,next)){editingEventId=null;byId("event-form").reset();byId("event-submit").textContent="Salvar acontecimento";byId("event-cancel").hidden=true;renderEventRecords();renderEvidenceRecords();renderGuidedRecords();result.textContent=old?"Acontecimento atualizado; registros vinculados foram preservados.":"Acontecimento salvo localmente; ainda não validado metodologicamente."}});
byId("event-cancel").addEventListener("click",()=>{editingEventId=null;byId("event-form").reset();byId("event-submit").textContent="Salvar acontecimento";byId("event-cancel").hidden=true});
byId("evidence-form").addEventListener("submit",e=>{e.preventDefault();if(["evidence-event","evidence-type","evidence-title","evidence-source"].some(id=>!val(id))){result.textContent="Preencha acontecimento, tipo, título e fonte.";return}const url=val("evidence-url");if(url){try{const u=new URL(url);if(!["http:","https:"].includes(u.protocol))throw Error()}catch{result.textContent="Informe uma URL HTTP ou HTTPS válida.";byId("evidence-url").focus();return}}const items=readLocalList(EVIDENCE_STORE),old=items.find(x=>x.id===editingEvidenceId);const item={...(old||{}),id:editingEvidenceId||newId(),eventId:val("evidence-event"),type:val("evidence-type"),title:val("evidence-title"),source:val("evidence-source"),url,locator:val("evidence-locator"),value:val("evidence-value"),unit:val("evidence-unit"),measureNature:val("evidence-nature"),priceBasis:val("evidence-price-basis"),baseYear:val("evidence-base-year"),period:val("evidence-period"),scope:val("evidence-scope"),population:val("evidence-population"),published:val("evidence-published"),consulted:val("evidence-consulted"),method:val("evidence-method"),limits:val("evidence-limits"),componentCodes:normalizeComponentCodes(checkedValues("evidence-component")),createdAt:old?.createdAt||new Date().toISOString(),updatedAt:old?new Date().toISOString():undefined,status:old?.status||"REGISTRO_NAO_VALIDADO"};const next=old?items.map(x=>x.id===old.id?item:x):[...items,item];if(writeLocalList(EVIDENCE_STORE,next)){editingEvidenceId=null;byId("evidence-form").reset();byId("evidence-submit").textContent="Salvar evidência";byId("evidence-cancel").hidden=true;renderEvidenceRecords();result.textContent=old?"Evidência atualizada; continua aguardando validação.":"Evidência registrada localmente; fonte e conteúdo ainda precisam de conferência."}});
byId("evidence-cancel").addEventListener("click",()=>{editingEvidenceId=null;byId("evidence-form").reset();byId("evidence-submit").textContent="Salvar evidência";byId("evidence-cancel").hidden=true});
renderEventRecords();renderEvidenceRecords();

byId("guided-form").addEventListener("submit",e=>{
 e.preventDefault();
 const name=val("guided-name");if(!name)return;
 const periodText=val("guided-period");
 const rawCost=val("guided-cost");
 const costValue=rawCost===""?null:Number(rawCost);
 if(rawCost!==""&&(!Number.isFinite(costValue)||costValue<0)){byId("guided-feedback").textContent="O valor do prejuízo precisa ser um número válido, igual ou maior que zero.";byId("guided-cost").focus();return}
 const investigation={
  axis1:{causeType:val("guided-cause")||"NAO_INVESTIGADA",notes:val("guided-cause-notes"),evidenceStatus:val("guided-cause-evidence")||"NAO_CLASSIFICADA",status:"NAO_VALIDADO"},
  axis2:{eventDuration:val("guided-event-duration"),status:"INFORMACAO_PRELIMINAR"},
  axis3:{recoveryDuration:val("guided-recovery"),status:"INFORMACAO_PRELIMINAR"},
  axis4:{consequenceStatus:val("guided-consequence-status")||"NAO_AVALIADO",notes:val("guided-consequence-notes"),status:"NAO_VALIDADO"},
  axis5:{reportedValue:costValue,currency:val("guided-currency"),valueBasis:val("guided-cost-basis")||"NAO_CLASSIFICADO",notes:val("guided-cost-notes"),status:"VALOR_NAO_VERIFICADO"},
 };
 const item={id:newId(),name,category:val("guided-kind"),country:val("guided-place"),countryName:val("guided-place")?countryDisplay(val("guided-place")):"",unit:"Não especificada",start:"",end:"",horizon:"",reportedPeriod:periodText,notes:[periodText&&("Período informado: "+periodText),val("guided-description")].filter(Boolean).join("\n"),sectors:checkedValues("guided-sector"),impactCategories:checkedValues("guided-impact"),investigation,createdAt:new Date().toISOString(),status:"REGISTRO_NAO_VALIDADO",origin:"FLUXO_SIMPLIFICADO"};
 if(writeLocalList(EVENT_STORE,[...readLocalList(EVENT_STORE),item])){
  byId("guided-form").reset();
  byId("guided-feedback").textContent="Acontecimento registrado neste dispositivo. Próxima etapa: reunir fontes e informações sobre as consequências. Ainda não há pontuação nem conclusão validada.";
  renderEventRecords();renderGuidedRecords();
 }
});
function renderGuidedRecords(){
 const target=byId("guided-records");target.replaceChildren();
 const items=readLocalList(EVENT_STORE).slice().reverse();
 if(!items.length){target.append(node("p","Nenhuma análise iniciada ainda."));return}
 for(const item of items){
  const card=document.createElement("article");card.className="record guided-record";
  card.append(node("strong",item.name),node("p",[item.countryName||item.country,item.category,item.notes?.split("\n")[0]].filter(Boolean).join(" · ")||"Aguardando detalhamento"));
  const inv=item.investigation;
  const ss=firstNonEmptyArray(item.sectors,inv?.sectors).map(x=>SECTOR_LABELS[x]||x),ii=firstNonEmptyArray(item.impactCategories,inv?.impactTypes).map(x=>IMPACT_LABELS[x]||x);
  if(ss.length)card.append(node("p","Setores selecionados: "+ss.join(", ")));
  if(ii.length)card.append(node("p","Consequências selecionadas: "+ii.join(", ")));
  if(inv){
   const causeLabel={NATURAL:"Fenômeno natural",FALHA_HUMANA:"Falha humana/técnica",NEGLIGENCIA:"Possível negligência/imprudência",FALHA_PLANEJAMENTO:"Possível falha de planejamento",DELIBERADA:"Possível ação deliberada",COMBINADA:"Causas combinadas",INDETERMINADA:"Causa indeterminada",NAO_INVESTIGADA:"Causa ainda não investigada"};
   const facts=[
    "Causa: "+(causeLabel[inv.axis1?.causeType]||"Não informada"),
    inv.axis1?.evidenceStatus&&("Estado da informação: "+({OBSERVACAO_DOCUMENTADA:"observação documentada",DADO_OFICIAL:"dado oficial",DECLARACAO_OFICIAL:"declaração oficial",CONCLUSAO_OFICIAL:"conclusão oficial",ESTIMATIVA_INDEPENDENTE:"estimativa independente",ALEGACAO:"alegação",HIPOTESE:"hipótese",PROJECAO:"projeção",CONTESTADA:"contestada",NAO_CLASSIFICADA:"não classificada"}[inv.axis1.evidenceStatus]||"não classificada")),
    item.reportedPeriod&&("Período informado: "+item.reportedPeriod),
    inv.axis2?.eventDuration&&("Duração: "+inv.axis2.eventDuration),
    inv.axis3?.recoveryDuration&&("Recuperação: "+inv.axis3.recoveryDuration),
    "Consequências: "+({EM_CURSO:"em curso",PARCIALMENTE_RESOLVIDAS:"parcialmente resolvidas",ENCERRADAS:"informadas como encerradas",INDETERMINADO:"indeterminadas",NAO_AVALIADO:"não avaliadas"}[inv.axis4?.consequenceStatus]||"não avaliadas"),
    inv.axis5?.reportedValue!==null&&inv.axis5?.reportedValue!==undefined&&("Valor informado: "+inv.axis5.reportedValue+" "+(inv.axis5.currency||"moeda não informada")),
   ].filter(Boolean);
   card.append(node("p",facts.join(" · ")));
  }
  card.append(node("span","Estudo iniciado · informações preliminares; evidências ainda não validadas","guided-status"));target.append(card);
 }
}
renderGuidedRecords();


if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
