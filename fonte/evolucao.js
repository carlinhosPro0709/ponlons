/* ===== evolução universal: joia do tipo + nível (cada linha tem o seu) ===== */
// joia -> [nome, cor, símbolo]; o formato da lapidação varia por joia
const SIMB={agua:'💧',fogo:'🔥',raio:'⚡',planta:'🌿',normal:'⭐',metal:'⚙',veloz:'💨',lutador:'👊',gelo:'❄',veneno:'☠',voador:'🪶',terra:'⛰',dragao:'🐲',psiquico:'🔮',fantasma:'👻',fada:'✨',sombrio:'🌙',inseto:'🐞',luz:'☀',pedra:'🪨'};
const JOIAS={};
for(const k of Object.keys(SIMB))JOIAS[k]=k==='pedra'?['Pedra','#9a938a']:[T[k][0],T[k][1]];
const CORTES=['M20 2L36 14L30 34H10L4 14Z','M20 2L34 10V28L20 38L6 28V10Z','M12 3H28L37 13V27L28 37H12L3 27V13Z','M20 2C32 14 36 22 34 28C30 40 10 40 6 28C4 22 8 14 20 2Z','M20 3L38 20L20 37L2 20Z','M20 2a18 18 0 1 0 .1 0Z'];
const joiaSVG=(k,n=30)=>{const[,cor]=JOIAS[k],d=CORTES[Object.keys(SIMB).indexOf(k)%CORTES.length];
 return`<svg viewBox="0 0 40 40" width="${n}" height="${n}" style="vertical-align:middle" aria-hidden="true"><path d="${d}" fill="${cor}" stroke="#fff" stroke-width="2"/><path d="${d}" fill="#fff" opacity=".35" transform="translate(8 6) scale(.6)"/><text x="20" y="26" font-size="15" text-anchor="middle">${SIMB[k]}</text></svg>`};
const tem=k=>J.ping?.[k]||0;
const joiaDe=id=>rocha(id)?'pedra':S[id][1];
// requisito de qualquer criatura: {joia, nv (0 = só a joia), para}
function requisito(id){
 if(!Object.hasOwn(S,id))return null;
 if(inicial2.includes(id))return{joia:S[id][1],nv:10,para:id+'2'};
 if(id.startsWith('q_')){const{k,i}=infoQ(id),e=EVO[i];return e?{joia:joiaDe(id),nv:e[1]==='nivel'?e[2]:0,para:`q_${k}_${e[0]}`}:null}
 const e=EVO2[id];return e?{joia:joiaDe(id),nv:e.como==='nivel'?e.v:0,para:e.para}:null;
}
const textoReq=r=>`Joia de ${JOIAS[r.joia][0]}${r.nv?` + nível ${r.nv}`:' (sem nível mínimo)'}`;
const prontaPara=m=>{const r=requisito(m.id);return r&&m.nv>=r.nv&&tem(r.joia)>0?r:null};
// nada evolui sozinho: o jogador decide, com a joia na mão
evolui=function(m,comJoia){
 const r=requisito(m.id);if(!comJoia||!r||m.nv<r.nv)return'';
 const antes=S[m.id][0];m.id=r.para;m.hp=maxhp(m);J.vistos[m.id]=1;return` ${antes} evoluiu para ${S[m.id][0]}!`;
};
function evoluir(i){
 const m=J.time[i],r=m&&requisito(m.id);if(!r)return'';
 if(m.nv<r.nv)return`${S[m.id][0]} precisa chegar ao nível ${r.nv}. A joia fica guardada.`;
 if(!tem(r.joia))return`Falta a joia de ${JOIAS[r.joia][0]}. Compre na loja ou procure em baús e batalhas.`;
 J.ping[r.joia]--;const t_=evolui(m,true);salva();tom(523,.15);tom(784,.25,'triangle',.12);return t_.trim();
}
const venceuE=venceu;
venceu=function(){
 const i=J.at,m=J.time[i],antes=m.nv,rochoso=B&&!B.fila&&rocha(B.ini.id);
 venceuE();
 if(rochoso&&Math.random()<.35){J.ping.pedra=tem('pedra')+1;msg($('msg').textContent+' Ganhou uma joia de Pedra!');salva()}
 const r=requisito(m.id);if(r&&m.nv>antes&&antes<r.nv&&m.nv>=r.nv)msg($('msg').textContent+` ${S[m.id][0]} já pode evoluir: ${textoReq(r)}.`);
};
/* quem já jogava ganha uma joia para cada linha que está no time (uma única vez) */
function kitJoias(){
 if(!J||J.kitJoias)return;J.kitJoias=1;J.ping??={};
 for(const k of new Set(J.time.map(m=>requisito(m.id)?.joia).filter(Boolean)))J.ping[k]=Math.max(1,J.ping[k]||0);
}
time=function(){
 abre(`<button id="v">Voltar</button><h2>Meu time (${J.time.length})</h2><div class="g">${J.time.map((m,i)=>{const r=requisito(m.id);return`<div class="card">${card(m.id,`<small>Nv ${m.nv} · ${Math.max(0,m.hp)}/${maxhp(m)}</small><button data-a="${i}">${i===J.at?'Em campo ✓':'Usar'}</button><button data-f="${i}">Informações</button>${m.id==='normi'?`<button data-e="${i}">Evoluir</button>`:''}${r?`<small>${joiaSVG(r.joia,22)} ${textoReq(r)} · tem ${tem(r.joia)}</small><button data-x="${i}" ${prontaPara(m)?'style="border-color:#ffe66d"':''}>${prontaPara(m)?'✨ Evoluir agora':'Evoluir'}</button>`:''}`)}</div>`}).join('')}</div>`);
 $('v').onclick=fecha;
 const cada_=(a,f)=>$('janela').querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=()=>f(+b.dataset[a]));
 cada_('a',i=>{J.at=i;salva();time()});cada_('x',i=>{const s=evoluir(i);time();msg(s)});cada_('e',joias);cada_('f',i=>{detalhe(J.time[i].id);$('v').onclick=time});
};
joias=function(i){
 const lista=Object.keys(evo).filter(p=>tem(p));
 abre(`<button id="v">Voltar</button><h2>Evoluir o Normi</h2><p>Cada joia leva o Normi para uma forma. Não há nível mínimo.</p>${lista.length?'<div class="g">'+lista.map(p=>`<button class="card" data-p="${p}">${card('e_'+p,`<small>${joiaSVG(p,22)} tem ${tem(p)}</small>`)}</button>`).join('')+'</div>':'<p>Você não tem joias. Procure baús, vença batalhas ou compre na loja.</p>'}`);
 $('v').onclick=time;
 $('janela').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const p=b.dataset.p,m=J.time[i];if(!tem(p)||m.id!=='normi')return;J.ping[p]--;m.id='e_'+p;m.hp=maxhp(m);J.vistos[m.id]=1;salva();time();msg(`Normi evoluiu para ${S[m.id][0]}!`)});
};
const listaJoias=()=>Object.keys(JOIAS).filter(k=>tem(k)).map(k=>`<p>${joiaSVG(k)} Joia de ${JOIAS[k][0]} <b>×${tem(k)}</b></p>`).join('')||'<p>Nenhuma</p>';
const inventarioE=inventario;
inventario=function(){
 const guarda=J.ping;J.ping={};try{inventarioE()}finally{J.ping=guarda}
 const h=[...$('janela').querySelectorAll('h3')].find(e=>e.textContent==='Joias');
 if(h){h.nextElementSibling.remove();h.insertAdjacentHTML('afterend',listaJoias())}
};
const lojaE=loja;
loja=function(){
 lojaE();
 const h=[...$('janela').querySelectorAll('h3')].find(e=>e.textContent.startsWith('Joias'));if(!h)return;
 h.nextElementSibling.remove();
 h.insertAdjacentHTML('afterend',`<div class="g">${Object.keys(JOIAS).map(p=>`<button data-j="${p}">${joiaSVG(p,24)} ${JOIAS[p][0]} (${tem(p)})</button>`).join('')}</div>`);
 $('janela').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{if(J.moedas<120)return msg('Moedas insuficientes. Vença batalhas para ganhar mais.');J.moedas-=120;J.ping[b.dataset.j]=tem(b.dataset.j)+1;salva();const s=$('janela').scrollTop;loja();$('janela').scrollTop=s;msg('Compra feita!')});
};
const fichaE=ficha;
ficha=function(id){const f=fichaE(id);return{...f,historia:f.historia.replace(/\s*(Evolui|Forma final)[^.]*\./g,'')}};
const detalheE=detalhe;
detalhe=function(id){
 detalheE(id);const r=requisito(id);
 const txt=id==='normi'?'Evolui com qualquer joia (sem nível mínimo); a joia escolhe a forma.':r?`${joiaSVG(r.joia)} ${textoReq(r)} → ${J.vistos[r.para]||tenho(r.para)||podeTudo()?S[r.para][0]:'???'}`:'Não evolui mais.';
 $('janela').insertAdjacentHTML('beforeend',`<p><b>Evolução:</b> ${txt}</p>`);
};
