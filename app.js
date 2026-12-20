import { calculateICEH, summarizeInputProgress } from "./calculator-core.js";

const tabButtons=[...document.querySelectorAll('[role="tab"][data-tab]')];
const tabPanels=[...document.querySelectorAll('[role="tabpanel"][data-panel]')];
function activateTab(name,focus=false){
 for(const button of tabButtons){const selected=button.dataset.tab===name;button.setAttribute("aria-selected",String(selected));button.tabIndex=selected?0:-1;button.classList.toggle("active",selected);if(selected&&focus)button.focus()}
 for(const panel of tabPanels)panel.hidden=panel.dataset.panel!==name;
}
for(const button of tabButtons){
 button.addEventListener("click",()=>activateTab(button.dataset.tab));
 button.addEventListener("keydown",event=>{const i=tabButtons.indexOf(button);let n=i;if(event.key==="ArrowRight")n=(i+1)%tabButtons.length;else if(event.key==="ArrowLeft")n=(i-1+tabButtons.length)%tabButtons.length;else if(event.key==="Home")n=0;else if(event.key==="End")n=tabButtons.length-1;else return;event.preventDefault();activateTab(tabButtons[n].dataset.tab,true)});
}
activateTab("overview");

const GROUPS=[["R","R1","R2","R3","R4","R5"],["F","F1","F2","F3","F4","F5","F6"]];
const STORE="iceh-local-records-v1";
const root=document.querySelector("#groups");
for(const [group,...items] of GROUPS){
 const section=document.createElement("section");section.className="group";
 const h=document.createElement("h3");h.textContent=group==="R"?"Dimensão R — 5 componentes":"Dimensão F — 6 componentes";section.append(h);
 const fields=document.createElement("div");fields.className="fields";
 for(const item of items){const wrap=document.createElement("div");wrap.className="field";const label=document.createElement("label");label.htmlFor=item;label.textContent=item+" (0–100)";
 const input=document.createElement("input");input.id=item;input.type="number";input.min="0";input.max="100";input.step="any";input.inputMode="decimal";input.placeholder="Sem dado";
 input.addEventListener("input",()=>{input.setAttribute("aria-invalid",String(input.value!==""&&(!Number.isFinite(Number(input.value))||Number(input.value)<0||Number(input.value)>100)));updateProgress()});
 wrap.append(label,input);fields.append(wrap)}
 section.append(fields);root.append(section)
}
const result=document.querySelector("#result");
const progressEl=document.querySelector("#input-progress");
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
document.querySelector("#calculate").addEventListener("click",()=>{
 const values={};for(const [group,...items] of GROUPS)for(const id of items)values[id]=document.querySelector("#"+id).value;
 const calculated=calculateICEH(values);
 if(calculated.status==="BLOCKED"){result.textContent="CÁLCULO BLOQUEADO — "+calculated.errors.map(e=>e.component+" ("+e.message+")").join("; ");latest=null;return}
 latest={values,calculated};
 result.textContent="SIMULAÇÃO NÃO OFICIAL · R = "+calculated.R.toFixed(2)+" · F = "+calculated.F.toFixed(2)+" · ICEH = "+calculated.score.toFixed(2)+" / 100. Cálculo matemático válido; definições e evidências dos componentes ainda não estão aprovadas.";
});
document.querySelector("#save").addEventListener("click",()=>{
 if(!latest){result.textContent="Calcule uma simulação completa antes de salvar.";return}
 const all=records();const item={id:crypto.randomUUID(),name:caseName.value.trim(),period:period.value,createdAt:new Date().toISOString(),score:latest.calculated.score,R:latest.calculated.R,F:latest.calculated.F,values:latest.values,official:false};
 all.push(item);if(!persistRecords(all))return;renderRecords();result.textContent+=" Simulação salva somente neste dispositivo.";
});
document.querySelector("#clear").addEventListener("click",()=>{root.querySelectorAll("input").forEach(x=>{x.value="";x.removeAttribute("aria-invalid")});caseName.value="";latest=null;result.textContent="Resultado bloqueado: faltam dados."});
document.querySelector("#export").addEventListener("click",()=>{
 try{
  const blob=new Blob([JSON.stringify(records(),null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");
  a.href=url;a.download="iceh-registros-locais.json";document.body.append(a);a.click();a.remove();
  window.setTimeout(()=>URL.revokeObjectURL(url),1000);
 }catch(error){result.textContent="Não foi possível exportar os registros. Tente novamente ou confira as permissões do navegador."}
});
renderRecords();
updateProgress();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
