"use strict";
// Lista compartilhada. Os dados ficam no Supabase e só abrem com o código que vem depois do # no link.
const API="https://rlaysksxoxwyrwsbihrw.supabase.co/rest/v1/rpc/",KEY="sb_publishable_83n2_h9Vnfbia0Zk3bx7dw_WPJpMB2t";
const $=i=>document.getElementById(i),mem={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
let srv={},pend={},voo={},com=[],ver=0,cod="",eu=mem.get("festa-nome")||"",pronto=false,modo=0,sujo=false,baixo=false,aberto=null,ant=null,tt,tg,lendo=false,rasc={},so=mem.get("festa-so")==="1";
const brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),n2=v=>String(v).replace(".",",");
const ler=s=>{s=String(s).replace(/[^\d.,]/g,"");if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");const v=parseFloat(s);return isFinite(v)?Math.min(v,99999):0};
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),num=v=>typeof v==="number"&&isFinite(v)&&v>=0?v:0;
async function rpc(f,b){const r=await fetch(API+f,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({p_cod:cod,...b})});
 if(!r.ok){const e=await r.json().catch(()=>({}));const x=new Error(e.message||r.status);x.cod=/codigo_invalido/.test(e.message);x.ruim=/dados_invalidos|lista_cheia/.test(e.message);throw x}return r.json()}
const dado=id=>({...srv[id],...voo[id],...pend[id]}),orc=()=>num(dado("_orc").v)||1650;
function itens(){return[...new Set([...Object.keys(srv),...Object.keys(voo),...Object.keys(pend)])].filter(i=>i[0]!=="_").map(id=>{const x={id,...dado(id)};x.n=String(x.n||"");x.c=String(x.c||"Outros");x.u=String(x.u||"un");x.t=String(x.t||"");x.q=num(x.q);x.p=num(x.p);x.o=typeof x.o==="number"?x.o:9999;return x}).filter(x=>x.n&&!x.del).sort((a,b)=>a.o-b.o||(a.id<b.id?-1:1))}
const SEC=()=>{const s=[...new Set(itens().map(x=>x.c))];return s.length?s:["Outros"]};
const val=x=>x.t?0:x.q*x.p,soma=a=>a.reduce((s,x)=>s+val(x),0);
const quando=d=>{const t=new Date(d);return isNaN(t)?"":t.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})};
const cms=l=>l.map(c=>`<li><b>${esc(c.por)}</b>${esc(c.texto)} <small>${esc(quando(c.em))}</small>${c.por===eu?`<button data-del="${esc(c.id)}">apagar</button>`:""}</li>`).join("");
function linha(x){const m=modo,chk=m?!!x.ok:!!x.on,i=esc(x.id),k=com.filter(c=>c.item===x.id),ab=aberto===x.id;
 const inf=[m?`${n2(x.q)} ${x.u}`:x.t?"":x.p?`${brl(x.p)} por ${x.u}`:"sem preço ainda",x.t?x.t+" leva":"",x.por?"sugestão de "+x.por:""].filter(Boolean).join(", ");
 return `<div class="it ${!m&&!x.on?"off":""} ${m&&x.ok?"ok":""}" data-id="${i}"><button class="ck" id="k-${i}" role="checkbox" aria-checked="${chk}" aria-label="${esc(x.n)}"><i></i></button><div class="nm">${esc(x.n)}<small>${esc(inf)}</small></div><div class="sub">${x.t?"":brl(val(x))}</div>
<div class="aj">${m||x.on?`<button data-a="-" id="a-${i}" aria-label="Diminuir ${esc(x.n)}">−</button><b>${n2(x.q)} ${esc(x.u)}</b><button data-a="+" id="b-${i}" aria-label="Aumentar ${esc(x.n)}">+</button>${x.t?"":`<label for="p-${i}">R$</label><input id="p-${i}" data-c="p" inputmode="decimal" value="${x.p?n2(x.p):""}">`}`:""}<button class="tr" data-a="x" id="x-${i}" aria-label="Excluir ${esc(x.n)}">Excluir</button><button class="cm" data-a="c" id="c-${i}" aria-expanded="${ab}">${k.length?`Notas (${k.length})`:"Nota"}</button></div>
${ab?`<div class="pn">${x.obs?`<div>${esc(x.obs)}</div>`:""}<ul class="cms">${cms(k)}</ul><div class="ln"><input id="t-${i}" data-c="txt" maxlength="500" placeholder="Escreve uma nota" aria-label="Comentário sobre ${esc(x.n)}" value="${esc(rasc[x.id]||"")}"><button class="sec" data-a="m" id="m-${i}">Mandar</button></div><label for="q-${i}">Quem leva (deixa vazio se for pra comprar)</label><div class="ln"><input id="q-${i}" data-c="t" maxlength="30" value="${esc(x.t)}"></div></div>`:""}</div>`}
function render(){const f=document.activeElement;if(baixo||f&&f.matches("#lista input")){sujo=true;resumo();return}sujo=false;desenha(f?.id)}
function desenha(id){const t=itens(),b=$("busca").value.trim().toLowerCase();
 $("lista").innerHTML=SEC().map(c=>{const a=t.filter(x=>x.c===c&&(!modo||x.on&&!x.t)&&(!so||x.on)&&x.n.toLowerCase().includes(b));if(!a.length)return"";const s=soma(a.filter(x=>x.on));return `<section><h2>${esc(c)}<div><button class="ts" data-s="${esc(c)}" aria-label="Excluir a seção ${esc(c)}">excluir seção</button><span>${s?brl(s):""}</span></div></h2>${a.map(linha).join("")}</section>`}).join("")||`<p class="vz">Nenhum item aqui.</p>`;
 if(id&&$(id)&&$(id)!==document.activeElement)$(id).focus({preventScroll:true});
 $("rl").innerHTML=cms(com.filter(c=>!c.item))||"<li>Nenhuma anotação ainda.</li>";
 const o=SEC().map(c=>`<option>${esc(c)}</option>`).join("");if($("fc").dataset.o!==o){const v=$("fc").value;$("fc").innerHTML=o;$("fc").dataset.o=o;if([...$("fc").options].some(x=>x.value===v))$("fc").value=v}
 const nr=com.filter(c=>!c.item).length;$("ir").textContent=nr?`Anotações (${nr})`:"Anotar alguma coisa";const fo=[...new Set([...Object.keys(srv),...Object.keys(pend)])].filter(i=>i[0]!=="_").map(i=>({id:i,...dado(i)})).filter(x=>x.del&&x.n);$("fd").hidden=!fo.length;$("fs").textContent=`Itens excluídos (${fo.length}), toca pra ver e trazer de volta`;$("fora").innerHTML=fo.map(x=>`<button data-v="${esc(x.id)}">Voltar: ${esc(x.n)}</button>`).join("");resumo()}
function resumo(){const a=itens().filter(x=>x.on&&!x.t),T=soma(a),k=a.filter(x=>x.ok),d=orc()-T;
 $("total").textContent=brl(T);$("saldo").textContent=d>=0?`Sobram ${brl(d)} dos ${brl(orc())}`:`Passou ${brl(-d)} dos ${brl(orc())}`;
 $("res").textContent=modo?`${k.length} de ${a.length} no carrinho, ${brl(soma(k))}`:`${a.length} itens, ${brl(T)}`;
 $("tr").hidden=!modo;$("tr").firstChild.style.width=(a.length?k.length/a.length*100:0)+"%";if(document.activeElement!==$("orc"))$("orc").value=n2(orc())}
function aviso(m){$("aviso").hidden=!m;$("avt").textContent=m||""}
function toast(m,un){$("to").firstChild.textContent=m;$("un").hidden=!un;ant=un||null;$("to").hidden=false;clearTimeout(tt);tt=setTimeout(()=>$("to").hidden=true,6000)}
async function busca(){if(lendo||!cod||!eu)return;lendo=true;try{const r=await rpc("festa_ler",{p_v:ver});if(r.itens&&r.v>=ver){srv=r.itens;com=r.com||[];ver=r.v;render()}if(!pronto){pronto=true;render()}if(!Object.keys(pend).length)aviso("")}
 catch(e){if(e.cod){cod="";pronto=false;porta("Esse código não abriu a lista. Confere o link que mandaram no grupo.",true)}else aviso("Sem conexão agora. Tento de novo sozinho.")}finally{lendo=false}}
let salvando=false;
async function grava(){if(salvando)return;salvando=true;try{for(;;){const id=Object.keys(pend)[0];if(!id)break;voo[id]=pend[id];delete pend[id];
 try{await rpc("festa_salvar",{p_id:id,p_dados:voo[id],p_por:eu});srv[id]={...srv[id],...voo[id]};delete voo[id]}
 catch(e){const v=voo[id];delete voo[id];if(e.ruim||e.cod){toast("Essa mudança não foi aceita.");render();continue}pend[id]={...v,...pend[id]};aviso("Mudança ainda não salva. Deixa a página aberta que eu tento de novo.");setTimeout(grava,4000);break}}}finally{salvando=false}if(!Object.keys(pend).length)busca()}
function muda(id,p){if(!pronto)return;pend[id]={...pend[id],...p};render();clearTimeout(tg);tg=setTimeout(grava,250)}
function poe(n,q,p,c){const id="n"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);srv[id]={por:eu};muda(id,{n:n.slice(0,80),q:q||1,p:p||0,c,u:"un",on:true});return id}
async function comenta(item,texto){texto=texto.trim();if(!texto||!pronto)return false;try{await rpc("festa_comentar",{p_item:item,p_texto:texto,p_por:eu});await busca();return true}catch{toast("O comentário não foi. Tenta de novo.");return false}}
document.addEventListener("click",async e=>{const d=e.target.closest("[data-del]");if(d){try{await rpc("festa_apagar_comentario",{p_id:+d.dataset.del,p_por:eu});busca()}catch{toast("Não deu pra apagar agora.")}}});
$("lista").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b||b.dataset.del)return;if(b.dataset.s){const c=b.dataset.s,l=itens().filter(x=>x.c===c).map(x=>x.id);l.forEach(i=>muda(i,{del:true}));toast("Seção "+c+" saiu da lista",()=>l.forEach(i=>muda(i,{del:false})));return}const id=b.closest(".it").dataset.id,x=itens().find(y=>y.id===id);if(!x)return;const a=b.dataset.a,st=x.u==="kg"?.5:1;
 if(b.classList.contains("ck"))muda(id,modo?{ok:!x.ok}:{on:!x.on,ok:false});
 else if(a==="c"){aberto=aberto===id?null:id;desenha("c-"+id)}
 else if(a==="m"){const t=$("t-"+id).value;b.disabled=true;if(await comenta(id,t)){delete rasc[id];desenha("t-"+id)}else b.disabled=false}
 else if(a==="x"){muda(id,{del:true});toast(x.n+" saiu da lista",()=>muda(id,{del:false}))}
 else muda(id,{q:Math.max(st,x.q+(a==="+"?st:-st))})});
$("lista").addEventListener("input",e=>{if(e.target.dataset.c==="txt")rasc[e.target.closest(".it").dataset.id]=e.target.value});
$("lista").addEventListener("change",e=>{const c=e.target.dataset.c,id=e.target.closest(".it")?.dataset.id;if(c==="p")muda(id,{p:ler(e.target.value)});if(c==="t")muda(id,{t:e.target.value.trim()})});
$("lista").addEventListener("keydown",e=>{if(e.key!=="Enter"||!e.target.matches("input"))return;if(e.target.dataset.c==="txt")e.target.parentNode.querySelector("button").click();else e.target.blur()});
addEventListener("pointerdown",()=>baixo=true,true);for(const v of["pointerup","pointercancel"])addEventListener(v,()=>setTimeout(()=>{baixo=false;sujo&&render()}),true);
$("lista").addEventListener("focusout",()=>setTimeout(()=>sujo&&render(),150));
const setM=m=>{modo=m;$("m0").setAttribute("aria-pressed",!m);$("m1").setAttribute("aria-pressed",!!m);render()};
$("m0").onclick=()=>setM(0);$("m1").onclick=()=>setM(1);$("busca").oninput=render;$("ir").onclick=()=>$("rec").scrollIntoView();$("un").onclick=()=>{ant&&ant();$("to").hidden=true};
$("so").checked=so;$("so").onchange=e=>{so=e.target.checked;mem.set("festa-so",so?"1":"0");render()};$("fora").onclick=e=>{const b=e.target.closest("button");if(b)muda(b.dataset.v,{del:false})};
$("rb").onclick=async()=>{$("rb").disabled=true;if(await comenta(null,$("rt").value))$("rt").value="";$("rb").disabled=false};$("rt").onkeydown=e=>{if(e.key==="Enter")$("rb").click()};
$("f").onsubmit=e=>{e.preventDefault();const n=$("fn").value.trim();if(!n||!pronto)return;const id=poe(n,ler($("fq").value),ler($("fp").value),$("fc").value);$("fn").value=$("fp").value="";$("fq").value="1";$("fn").focus();toast(n+" entrou na lista",()=>muda(id,{del:true}))};
$("fb").onclick=()=>{const l=$("ft").value.split("\n").map(s=>s.replace(/^[\s\-•*☐✓✅]*/,"").trim()).filter(Boolean).slice(0,40);if(!l.length||!pronto)return;const ids=l.map(n=>poe(n,1,0,$("fc").value));$("ft").value="";toast(l.length+" itens entraram na lista",()=>ids.forEach(i=>muda(i,{del:true})))};
$("orc").onchange=()=>muda("_orc",{v:ler($("orc").value)||1650});
$("cp").onclick=async()=>{const a=itens().filter(x=>x.on),t="*Compras do Ano Novo*\n"+SEC().map(c=>{const l=a.filter(x=>x.c===c);return l.length?`\n*${c}*\n`+l.map(x=>`${x.ok?"✅":"☐"} ${x.n} (${n2(x.q)} ${x.u})${x.t?" - "+x.t+" leva":""}`).join("\n")+"\n":""}).join("")+`\n*Total estimado: ${brl(soma(a))}*`;try{await navigator.clipboard.writeText(t);toast("Copiado. Agora é só colar no WhatsApp.")}catch{toast("Não deu pra copiar neste navegador.")}};
function porta(m,pedir){$("porta").hidden=false;$("pc").hidden=!pedir;$("pk").required=!!pedir;if(m)$("pm").textContent=m;$("pn").value=eu;(pedir?$("pk"):$("pn")).focus()}
$("tn").onclick=()=>porta("Como tu quer aparecer na lista?",false);
$("pf").onsubmit=e=>{e.preventDefault();const n=$("pn").value.trim();if(!n)return;eu=n;mem.set("festa-nome",n);if(!$("pc").hidden)cod=$("pk").value.trim().split("#").pop();if(cod)history.replaceState(null,"","#"+cod);$("porta").hidden=true;ver=0;aviso("Carregando a lista…");busca()};
function abre(){cod=decodeURIComponent(location.hash.slice(1)).trim();if(!cod)porta("Cola o código que veio no link do grupo e diz teu nome.",true);else if(!eu)porta("",false);else busca()}
addEventListener("hashchange",()=>{if(location.hash.slice(1)!==cod){ver=0;srv={};com=[];pronto=false;abre()}});
addEventListener("beforeunload",e=>{if(Object.keys(pend).length||Object.keys(voo).length)e.preventDefault()});
setInterval(()=>{if(!document.hidden)busca()},4000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)busca()});
render();abre();
