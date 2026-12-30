/* ===== time de 6 (barra lateral) e PonBox nos Centros de Cura ===== */
const MAX_TIME=6;
// passa o que sobra de 6 para a PonBox; devolve quem foi movido. Nada é apagado nem copiado.
function arruma(s){
 if(!s||!Array.isArray(s.time))return[];
 s.box=Array.isArray(s.box)?s.box.filter(m=>m&&m.id!=='guardiao'&&Object.hasOwn(S,m.id)):[];
 for(const m of s.box){m.nv=Number.isFinite(m.nv)?lim(Math.round(m.nv),1,100):5;m.xp=Number.isFinite(m.xp)?m.xp:0;m.hp=Number.isFinite(m.hp)?lim(m.hp,0,maxhp(m)):maxhp(m)}
 if(s.time.length<=MAX_TIME)return[];
 if(s.at>=MAX_TIME){const a=s.time[MAX_TIME-1];s.time[MAX_TIME-1]=s.time[s.at];s.time[s.at]=a;s.at=MAX_TIME-1}
 const fora=s.time.splice(MAX_TIME);s.box.push(...fora);return fora;
}
const salvaTime=salva;
salva=()=>{
 const fora=J?arruma(J):[];
 salvaTime();
 if(fora.length)msg(`${fora.map(m=>S[m.id][0]).join(', ')} ${fora.length>1?'foram':'foi'} para a PonBox (o time já tem 6).`);
};
/* ---------- barra lateral ---------- */
const LADO={x:4,y:58,l:34,g:3};
function desenhaBarra(){
 for(let i=0;i<MAX_TIME;i++){const b=LADO.y+i*(LADO.l+LADO.g),m=J.time[i];
  x.fillStyle=m?'rgba(29,33,64,.82)':'rgba(29,33,64,.4)';x.fillRect(LADO.x,b,LADO.l,LADO.l);
  x.strokeStyle=m&&i===J.at?'#ffe66d':'rgba(255,255,255,.45)';x.lineWidth=m&&i===J.at?2.5:1;x.strokeRect(LADO.x,b,LADO.l,LADO.l);
  if(!m){x.fillStyle='rgba(255,255,255,.4)';x.font='14px system-ui';x.fillText('+',LADO.x+13,b+22);continue}
  x.save();x.beginPath();x.rect(LADO.x,b,LADO.l,LADO.l);x.clip();bicho(x,m.id,LADO.x+17,b+18,11);x.restore();
  x.fillStyle=m.hp>0?(m.hp/maxhp(m)>.4?'#5bd66f':'#ffb02e'):'#ff4f6d';x.fillRect(LADO.x+3,b+LADO.l-4,(LADO.l-6)*lim(m.hp/maxhp(m),0,1),2.5)}
 if(J.pulseira){const b=LADO.y+MAX_TIME*(LADO.l+LADO.g)+10,a=LADO.x+17; // pulseira de Mega Evolução
  x.fillStyle='rgba(29,33,64,.82)';x.beginPath();x.arc(a,b,13,0,7);x.fill();x.strokeStyle='#c9d4ff';x.lineWidth=4;x.beginPath();x.ellipse(a,b+1,9,6,0,0,7);x.stroke();
  x.fillStyle=`hsl(${t*3%360} 90% 65%)`;x.beginPath();x.moveTo(a,b-10);x.lineTo(a+4,b-5);x.lineTo(a,b);x.lineTo(a-4,b-5);x.fill()}
}
const mundoLado=mundo;
mundo=function(){mundoLado();if(J&&modo==='mundo'&&!dialogo)desenhaBarra()};
cv.addEventListener('pointerdown',e=>{
 if(modo!=='mundo'||!J||dialogo)return;
 const r=cv.getBoundingClientRect(),a=(e.clientX-r.left)*360/r.width,b=(e.clientY-r.top)*400/r.height;
 const i=Math.floor((b-LADO.y)/(LADO.l+LADO.g));
 if(a>=LADO.x&&a<=LADO.x+LADO.l&&i>=0&&i<MAX_TIME){e.preventDefault();J.time[i]?vaga(i):msg('Espaço vazio. Capture um Ponlon ou retire um da PonBox num Centro de Cura.')}
});
function move(i,d){
 const j=i+d;if(j<0||j>=J.time.length)return i;
 [J.time[i],J.time[j]]=[J.time[j],J.time[i]];J.at=J.at===i?j:J.at===j?i:J.at;salva();return j;
}
function vaga(i){
 const m=J.time[i],a=atr(m.id);
 abre(`<button id="v">Fechar</button><h2>Espaço ${i+1} de 6</h2><div class="card">${card(m.id,`<small>Nv ${m.nv} · Vida ${Math.max(0,m.hp)}/${maxhp(m)}<br>Ataque ${a.atq} · Defesa ${a.def} · Velocidade ${a.vel}</small>`)}</div><div class="g"><button id="us">${i===J.at?'Em campo ✓':'Colocar em campo'}</button><button id="fi">Ficha</button><button id="so">▲ Subir</button><button id="de">▼ Descer</button></div>`);
 $('v').onclick=fecha;$('us').onclick=()=>{J.at=i;salva();vaga(i)};$('fi').onclick=()=>{detalhe(m.id);$('v').onclick=()=>vaga(i)};
 $('so').onclick=()=>vaga(move(i,-1));$('de').onclick=()=>vaga(move(i,1));
}
const timeLado=time;
time=function(){
 timeLado();
 $('janela').querySelectorAll('[data-a]').forEach(b=>{const i=+b.dataset.a;
  b.insertAdjacentHTML('afterend',`<span><button data-sobe="${i}" aria-label="Subir">▲</button><button data-desce="${i}" aria-label="Descer">▼</button></span>`)});
 $('janela').querySelectorAll('[data-sobe]').forEach(b=>b.onclick=()=>{move(+b.dataset.sobe,-1);time()});
 $('janela').querySelectorAll('[data-desce]').forEach(b=>b.onclick=()=>{move(+b.dataset.desce,1);time()});
 $('janela').insertAdjacentHTML('beforeend',`<p><small>Time: ${J.time.length}/6 · PonBox: ${J.box?.length||0}. Guarde e retire Ponlons nos Centros de Cura.</small></p>`);
};
/* ---------- PonBox ---------- */
let ordemBox='numero',pagBox=0,trocaBox=null;
const PESO={x:0,m:1,l:2,r:3,c:4};
const ORDENS={numero:['Número',(a,b)=>numeroDex(a.id).localeCompare(numeroDex(b.id))],nome:['Nome',(a,b)=>S[a.id][0].localeCompare(S[b.id][0],'pt')],
 tipo:['Tipo',(a,b)=>nomeTipo(a.id).localeCompare(nomeTipo(b.id),'pt')],raridade:['Raridade',(a,b)=>(PESO[RARIDADE[a.id]]??4)-(PESO[RARIDADE[b.id]]??4)]};
function guarda(i){
 if(J.time.length<2)return msg('Seu time precisa de pelo menos 1 Ponlon.');
 J.box.push(...J.time.splice(i,1));if(J.at>i)J.at--;J.at=lim(J.at,0,J.time.length-1);salva();ponbox();
}
function retira(m){
 const k=J.box.indexOf(m);if(k<0)return;
 if(J.time.length>=MAX_TIME){trocaBox=m;return ponbox()}
 J.box.splice(k,1);J.time.push(m);salva();ponbox();
}
function troca6(i){
 const k=J.box.indexOf(trocaBox);if(k<0)return;
 J.box[k]=J.time[i];J.time[i]=trocaBox;trocaBox=null;salva();ponbox();msg('Troca feita.');
}
function ponbox(){
 J.box??=[];
 const lista=[...J.box].sort((a,b)=>ORDENS[ordemBox][1](a,b)||b.nv-a.nv),pags=Math.max(1,Math.ceil(lista.length/18));pagBox=lim(pagBox,0,pags-1);
 const vis=lista.slice(pagBox*18,pagBox*18+18);
 abre(`<button id="v">Fechar</button><h2>PonBox</h2>${trocaBox?`<p><b>Quem sai para ${S[trocaBox.id][0]} entrar?</b> <button id="nc">Cancelar</button></p>`:''}
 <h3>Time (${J.time.length}/6)</h3><div class="g">${J.time.map((m,i)=>`<div class="card">${card(m.id,`<small>Nv ${m.nv}</small><button data-tm="${i}">${trocaBox?'Trocar por este':'Guardar'}</button>`)}</div>`).join('')}</div>
 <h3>Armazenados (${J.box.length})</h3><p>Organizar por ${Object.entries(ORDENS).map(([k,[n]])=>`<button data-or="${k}">${n}${k===ordemBox?' ✓':''}</button>`).join(' ')}</p>
 <div class="g">${vis.map((m,i)=>`<div class="card"><small>${numeroDex(m.id)}</small>${card(m.id,`<small>Nv ${m.nv}</small><button data-bx="${i}">${J.time.length<MAX_TIME?'Retirar':'Trocar'}</button>`)}</div>`).join('')||'<p>Vazia. Capturas com o time cheio vêm para cá.</p>'}</div>
 ${pags>1?`<p><button id="pa">◀</button> ${pagBox+1}/${pags} <button id="pp">▶</button></p>`:''}`);
 $('v').onclick=()=>{trocaBox=null;fecha()};
 if($('nc'))$('nc').onclick=()=>{trocaBox=null;ponbox()};
 if($('pa')){$('pa').onclick=()=>{pagBox--;ponbox()};$('pp').onclick=()=>{pagBox++;ponbox()}}
 const cada=(a,f)=>$('janela').querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=()=>f(b.dataset[a]));
 cada('tm',i=>trocaBox?troca6(+i):guarda(+i));cada('bx',i=>retira(vis[+i]));cada('or',k=>{ordemBox=k;pagBox=0;ponbox()});
}
let pertoBox=false;
const salaBox=salaExtra;
salaExtra=function(c){
 salaBox(c);if(c.t!=='cura')return;
 x.fillStyle='#3a3f6a';x.fillRect(48,150,44,34);x.fillStyle='#7ff0ff';x.fillRect(53,155,34,20);x.fillStyle='#1b1a2e';x.fillRect(64,184,12,8);
 x.fillStyle='#fff';x.font='bold 11px system-ui';x.fillText('PonBox',70,145);
 const p=wp.x<105&&wp.y<220;if(p&&!pertoBox){pertoBox=true;ponbox()}else if(!p)pertoBox=false;
};
/* ---------- segundo tipo: cada tipo tem a sua habilidade ---------- */
const botoesT=botoes;
botoes=function(){
 botoesT();if(dialogo||modo!=='batalha'||!J||!B)return;const m=J.time[J.at],t2=S[m.id][2];if(!t2)return;
 const b=document.createElement('button'),usa=()=>{tipoHab=2;try{ataca(true)}finally{tipoHab=1}};b.textContent=`Hab. ${T[t2][0]}`;
 b.onpointerdown=e=>{e.preventDefault();usa()};b.onkeydown=e=>{if(e.key==='Enter')usa()};
 const ref=[...$('acoes').children].find(n=>n.textContent.startsWith('Habilidade'));ref?ref.after(b):$('acoes').append(b);
};
const barraT=barra;
barra=function(px,py,m){barraT(px,py,m);if(m.id==='guardiao'){x.fillStyle='#1d2140';x.fillRect(px+4,py+3,146,16);x.fillStyle='#fff';x.font='bold 11px system-ui';x.fillText(`Guardião dos Cristais Nv ${m.nv}`,px+6,py+14)}[S[m.id][1],S[m.id][2]].filter(Boolean).forEach((tp,k)=>{x.fillStyle=T[tp][1];x.beginPath();x.arc(px+8+k*11,py+42,4.5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=1;x.stroke()})};
