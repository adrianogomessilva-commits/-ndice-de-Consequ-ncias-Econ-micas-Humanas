import { calculateICEH } from "./calculator-core.js";
const groups=[["R","R1","R2","R3","R4","R5"],["F","F1","F2","F3","F4","F5","F6"]];
const root=document.querySelector("#groups");
for(const [group,...items] of groups){const section=document.createElement("section");section.className="group";const h=document.createElement("h3");h.textContent=group==="R"?"Dimensão R — 5 componentes":"Dimensão F — 6 componentes";section.append(h);const fields=document.createElement("div");fields.className="fields";for(const item of items){const wrap=document.createElement("div");wrap.className="field";const label=document.createElement("label");label.htmlFor=item;label.textContent=item+" (0–100)";const input=document.createElement("input");input.id=item;input.type="number";input.min="0";input.max="100";input.step="any";input.inputMode="decimal";input.placeholder="Sem dado";wrap.append(label,input);fields.append(wrap)}section.append(fields);root.append(section)}
const result=document.querySelector("#result");
document.querySelector("#calculate").addEventListener("click",()=>{
 const values={};for(const [group,...items] of groups)for(const id of items)values[id]=document.querySelector("#"+id).value;
 const calculated=calculateICEH(values);
 if(calculated.status==="BLOCKED"){
  const missing=calculated.errors.map(e=>e.component+" ("+e.message+")").join("; ");
  result.textContent="CÁLCULO BLOQUEADO — "+missing;
  return;
 }
 result.textContent="SIMULAÇÃO NÃO OFICIAL · R = "+calculated.R.toFixed(2)+" · F = "+calculated.F.toFixed(2)+" · ICEH = "+calculated.score.toFixed(2)+" / 100. Os 11 valores foram aceitos matematicamente; isso não valida definições, limites ou evidências dos componentes.";
});
document.querySelector("#clear").addEventListener("click",()=>{root.querySelectorAll("input").forEach(x=>x.value="");result.textContent="Resultado bloqueado: faltam dados."});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
