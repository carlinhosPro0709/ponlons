/* ===== analógico virtual, botão da Ponlondex e fraquezas dos tipos ===== */
const joy=$('joy'),pino=$('pino'),MORTA=.18;
let dedo=null;
function inclina(ux,uy){ // ux,uy de -1 a 1; a velocidade acompanha a inclinação
 const m=Math.min(1,Math.hypot(ux,uy));
 if(m<MORTA){hx=0;dy_=0;return}
 const v=Math.max(.25,(m-MORTA)/(1-MORTA)),a=Math.atan2(uy,ux),cx=Math.cos(a),cy=Math.sin(a);
 if(modo==='batalha'){hx=0;dy_=Math.abs(cy)>.3?Math.sign(cy)*v:0;return} // na batalha: só sobe e desce
 if(modo!=='mundo')return;
 const limpa=n=>Math.abs(n)<.2?0:n*v; // quase reto vira reto
 hx=limpa(cx);dy_=limpa(cy);
}
function moveJoy(e){
 const r=joy.getBoundingClientRect(),raio=r.width/2;let dx=(e.clientX-r.left-raio)/(raio*.75),dy=(e.clientY-r.top-raio)/(raio*.75);
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 pino.style.transform=`translate(${dx*raio*.62}px,${dy*raio*.62}px)`;inclina(dx,dy);
}
function soltaJoy(){dedo=null;pino.style.transform='';hx=0;dy_=0}
joy.onpointerdown=e=>{e.preventDefault();if(dedo!==null)return;dedo=e.pointerId;try{joy.setPointerCapture(e.pointerId)}catch(_){}moveJoy(e)};
joy.onpointermove=e=>{if(e.pointerId===dedo)moveJoy(e)};
joy.onpointerup=joy.onpointercancel=joy.onlostpointercapture=e=>{if(e.pointerId===dedo)soltaJoy()};
joy.oncontextmenu=e=>e.preventDefault();
addEventListener('blur',soltaJoy);addEventListener('visibilitychange',()=>{if(document.hidden)soltaJoy()});

/* ---------- aparelho Ponlondex (desenho próprio) ---------- */
const pkd=document.createElement('button');pkd.id='pkd';pkd.hidden=true;pkd.setAttribute('aria-label','Abrir a Ponlondex');
pkd.innerHTML='<svg viewBox="0 0 60 68"><rect x="4" y="2" width="52" height="64" rx="10" fill="#5b3fd1" stroke="#1b1a2e" stroke-width="3"/><path d="M4 20H30L38 12H56" fill="none" stroke="#1b1a2e" stroke-width="3"/><rect x="10" y="6" width="12" height="11" rx="2" transform="rotate(45 16 11.5)" fill="#7ff0ff" stroke="#fff" stroke-width="2"/><circle cx="44" cy="7" r="2.5" fill="#ffd23f"/><circle cx="51" cy="7" r="2.5" fill="#4fd66a"/><rect x="11" y="25" width="38" height="26" rx="4" fill="#bff3e6" stroke="#1b1a2e" stroke-width="3"/><path d="M22 46c-3-10 1-14 4-10l4 2 4-2c3-4 7 0 4 10-2 3-14 3-16 0Z" fill="#2f9a8a"/><circle cx="27" cy="43" r="1.6" fill="#fff"/><circle cx="33" cy="43" r="1.6" fill="#fff"/><path d="M13 57h7v-4h5v4h7v5h-7v2h-5v-2h-7Z" fill="#1b1a2e"/><circle cx="45" cy="59" r="5" fill="#ffd23f" stroke="#1b1a2e" stroke-width="2"/></svg>';
document.querySelector('.tela').append(pkd);
pkd.onclick=()=>{if(!J||B||modo!=='mundo'||dialogo)return;soltaJoy();pag=0;filtro='';dex()};
const quadroC=quadro;
quadro=function(){quadroC();const mostra=!!J&&!B&&modo==='mundo'&&!dialogo;if(pkd.hidden===mostra)pkd.hidden=!mostra};
const abreC=abre;abre=function(h){abreC(h);pkd.hidden=true};

/* ---------- fraquezas e resistências, calculadas pela mesma regra da batalha ---------- */
const chip=(k,extra='')=>`<span style="display:inline-block;margin:2px;padding:2px 8px;border-radius:9px;background:${T[k][1]};color:#111;font:700 12px system-ui">${T[k][0]}${extra}</span>`;
const lista_=(ks,f=()=>'')=>ks.map(k=>chip(k,f(k))).join('')||'<small>nenhum</small>';
const vezes=v=>' ×'+String(Math.round(v*100)/100).replace('.',',');
function defesa(id){const f=[],r=[];for(const a of Object.keys(T)){const v=multEm(a,id);if(v>1)f.push([a,v]);else if(v<1)r.push([a,v])}return{fracos:f,resiste:r}}
function blocoFraquezas(id){
 const{fracos,resiste}=defesa(id),com=l=>k=>vezes(l.find(p=>p[0]===k)[1]),meus=[S[id][1],S[id][2]].filter(Boolean);
 return`<p><b>Fraco contra</b> (leva mais dano):<br>${lista_(fracos.map(p=>p[0]),com(fracos))}</p><p><b>Resiste a</b>:<br>${lista_(resiste.map(p=>p[0]),com(resiste))}</p>${meus.map(m=>`<p><b>Golpes de ${T[m][0]} são fortes contra</b>:<br>${lista_(F[m])}</p>`).join('')}`;
}
function linhaEvolutiva(id){
 let raiz=id;for(let n=0;n<4;n++){const antes=Object.keys(S).find(k=>requisito(k)?.para===raiz);if(!antes)break;raiz=antes}
 const l=[raiz];for(let r=requisito(raiz);r&&l.length<6;r=requisito(r.para))l.push(r.para);
 if(l.length<2)return'';
 return`<p><b>Linha evolutiva:</b><br>${l.map((k,n)=>{const v=podeTudo()||tenho(k)||J.vistos[k]||k===id;return(n?` → <small>${textoReq(requisito(l[n-1]))}</small> → `:'')+`<b>${numeroDex(k)} ${v?S[k][0]:'???'}</b>`}).join('')}</p>`;
}
const detalheC=detalhe;
detalhe=function(id){
 detalheC(id);const c=$('janela').querySelector('.card');
 c.insertAdjacentHTML('afterbegin',`<small>${numeroDex(id)} · Geração ${GER}</small>`);
 $('janela').insertAdjacentHTML('beforeend',linhaEvolutiva(id)+'<h3>Fraquezas e resistências</h3>'+blocoFraquezas(id)+'<button id="tt">FRAQUEZAS DOS TIPOS</button> <button id="fx">✕ Voltar à aventura</button>');
 $('fx').onclick=fecha;$('tt').onclick=()=>tipos(S[id][1],()=>detalhe(id));
};
const dexC=dex;
dex=function(){
 dexC();$('v').textContent='Menu';
 $('v').insertAdjacentHTML('beforebegin','<button id="fx">✕ Voltar à aventura</button> <button id="tt">FRAQUEZAS DOS TIPOS</button> ');
 $('fx').onclick=fecha;$('tt').onclick=()=>tipos(filtro||undefined,dex);
};
tipos=function(k='fogo',voltar=menu){
 if(!T[k])k='fogo';const todos=Object.keys(T),ataca_=todos.filter(a=>mult(a,k)>1),resiste=todos.filter(a=>mult(a,k)<1),forte_=todos.filter(d=>mult(k,d)>1),fraco=todos.filter(d=>mult(k,d)<1);
 const duplos=Object.keys(S).filter(i=>S[i][2]&&(podeTudo()||tenho(i)||J?.vistos[i]));
 abre(`<button id="v">Voltar</button> <button id="fx">✕ Voltar à aventura</button><h2>Fraquezas dos tipos</h2>
 <select id="tp" aria-label="Escolher tipo" style="padding:9px">${todos.map(a=>`<option value="${a}" ${a===k?'selected':''}>${T[a][0]}</option>`).join('')}</select>
 <p><b>Causam mais dano em ${T[k][0]}</b> (×1,6):<br>${lista_(ataca_)}</p><p><b>${T[k][0]} resiste a</b> (×0,65):<br>${lista_(resiste)}</p><p><b>Ataque de ${T[k][0]} é forte contra</b>:<br>${lista_(forte_)}</p><p><b>Ataque de ${T[k][0]} é fraco contra</b>:<br>${lista_(fraco)}</p>
 <h3>Dois tipos</h3><p><small>Os multiplicadores dos dois tipos se juntam. Duas fraquezas chegam a ×2 (o máximo); uma fraqueza e uma resistência quase se anulam.</small></p>${duplos.map(i=>`<p><b>${S[i][0]}</b> (${nomeTipo(i)}): ${lista_(defesa(i).fracos.map(p=>p[0]),a=>vezes(multEm(a,i)))}</p>`).join('')||'<p><small>Você ainda não descobriu um Ponlon de dois tipos.</small></p>'}
 <h3>Tabela completa</h3><p><small>Linha = quem ataca. Coluna = quem defende. ▲ forte, ▼ fraco. Arraste para os lados.</small></p>
 <div style="overflow:auto;max-height:320px"><table style="border-collapse:collapse;font:11px system-ui;text-align:center"><tr><th></th>${todos.map(d=>`<th style="background:${T[d][1]};color:#111;padding:2px" title="${T[d][0]}">${T[d][0].slice(0,3)}</th>`).join('')}</tr>${todos.map(a=>`<tr><th style="background:${T[a][1]};color:#111;position:sticky;left:0;text-align:left;padding:2px 4px">${T[a][0]}</th>${todos.map(d=>{const v=mult(a,d);return`<td style="border:1px solid #444a80;min-width:22px;height:20px;${v>1?'background:#2f8f46':v<1?'background:#9a3040':''}">${v>1?'▲':v<1?'▼':''}</td>`}).join('')}</tr>`).join('')}</table></div>`);
 $('v').onclick=voltar;$('fx').onclick=fecha;$('tp').onchange=e=>tipos(e.target.value,voltar);
};
