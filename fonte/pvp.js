/* ===== BATALHA ENTRE JOGADORES (tempo real). O servidor calcula golpes, vida e resultado; aqui só se desenha e se mandam os comandos ===== */
let pvpK=null,pvpDir=0;
const manda_=(op,extra={})=>api('duelo',{op,k:pvpK,...extra}).catch(e=>msg(e.message));
const ladoVazio=()=>({prep:0,atq:0,dano:0});
async function desafiar(alvo){
 if(B)return msg('Termine a batalha primeiro.');
 try{await sincroniza();await api('duelo',{op:'pedir',alvo})}catch(e){msg(e.message)}
}
function esperaDesafio(nome){
 confirmaBox=true;abre(`<h2>Desafio enviado</h2><p>Aguardando <b>${esc(nome)}</b> aceitar...</p><div class="g"><button id="cd_">Cancelar desafio</button></div>`);
 $('cd_').onclick=()=>manda_('recusar');
}
function voltaDoDuelo(){if(B?.pvp){B=null;modo='mundo';passo=0;hx=0;dy_=0;botoes()}}
telaDuelo=function(d){
 if(d.pedido){const k=d.k,recusa=()=>api('duelo',{op:'recusar',k});
  if(B||!J){tenta(recusa);return}
  pvpK=k;confirmaTela(`<b>${esc(d.pedido)}</b> desafiou você para uma batalha.<br><small>Vale o time de cada um, com nível e atributos de verdade. A vida e os Ponlons não são perdidos.</small>`,async()=>{await sincroniza();await api('duelo',{op:'aceitar',k})},recusa);return}
 if(d.enviado){pvpK=d.k;esperaDesafio(d.enviado);return}
 if(d.fim){confirmaBox=false;fecha();msg(d.fim);return}
 if(d.luta){pvpK=d.k;atualizaLuta(d.luta);return}
 if(d.resultado)fimDoDuelo(d.resultado);
};
function atualizaLuta(l){
 const eu_=l.eu.time[l.eu.i],ele=l.ele.time[l.ele.i];
 if(!B?.pvp){
  if(!J)return;
  dentro=null;voando=false;nadando=false;destino=null;dialogo=null;pesca=null;confirmaBox=false;
  B={pvp:true,an:{m:ladoVazio(),i:ladoVazio()},px:60,ex:285,py:l.eu.y,ep:l.ele.y,ax:110,ay:0,ey:0,tiros:[],vy:0,ve:0,shake:0,flashA:0,flashE:0,trans:0,fim:0,festa:0,q:'comum',turno:'eu',fila:[],lider:'ginasio',eu:{...eu_},ini:{...ele},srv:l,vistos:{}};
  pvpDir=0;$('janela').hidden=true;modo='batalha';msg(`Batalha contra ${l.ele.nome}! Desvie subindo e descendo.`);tom(523,.15);tom(784,.2,'triangle',.1);botoes();
 }
 const antesE=B.eu.hp,antesI=B.ini.hp,trocouE=B.eu.id!==eu_.id||B.srv.eu.i!==l.eu.i,trocouI=B.ini.id!==ele.id||B.srv.ele.i!==l.ele.i;
 if(!trocouE&&eu_.hp<antesE){B.an.m.dano=22;B.flashA=8;B.shake=8}
 if(!trocouI&&ele.hp<antesI){B.an.i.dano=22;B.flashE=8;B.shake=8}
 for(const s of l.tiros)if(!B.vistos[s.id??s.meu+':'+s.y0]){B.vistos[s.id??s.meu+':'+s.y0]=1;B.an[s.meu?'m':'i'].prep=PREPARO}
 B.srv=l;B.eu={...eu_};B.ini={...ele};
 if(trocouE){burst(B.ax,B.py-30,'#fff');botoes()} else if(B.placar!==l.eu.time.filter(m=>m.hp>0).length+':'+(l.cd.troca>0)){botoes()}
 B.placar=l.eu.time.filter(m=>m.hp>0).length+':'+(l.cd.troca>0);
 J.vistos[ele.id]=1;
}
function fimDoDuelo(r){
 confirmaBox=false;
 const titulo=r.venceu===null?'Empate!':r.venceu?'Você venceu! 🏆':`${esc(r.nome)} venceu!`,
  motivo={nocaute:'Todos os Ponlons de um lado caíram.',tempo:'O tempo de 3 minutos acabou: ganha quem ficou com mais vida.',desistencia:'Um jogador desistiu.',saiu:'Um jogador saiu do servidor.'}[r.motivo]||'';
 if(!B?.pvp){fecha();msg(titulo+' '+motivo);return}
 B.fim=180;B.tiros=[];B.srv.tiros=[];if(r.venceu)B.festa=200;msg(titulo);
 const b=B;setTimeout(()=>{if(B!==b)return;voltaDoDuelo();abre(`<h2>${titulo}</h2><p>${motivo}</p><p><small>Nada foi perdido: seus Ponlons continuam como antes.</small></p><div class="g"><button id="vr_">Voltar ao servidor</button></div>`);$('vr_').onclick=fecha},2800);
}
/* posições: o seu responde na hora e o servidor corrige; o resto é suavizado */
function animaDuelo(){
 const l=B.srv,dir=B.fim?0:Math.sign(dy_);
 if(dir!==pvpDir){pvpDir=dir;manda_('mover',{dir})}
 const antes=B.py,antesE=B.ep;
 if(dir&&!l.contagem)B.py=lim(B.py+dir*200/60,LA0,LA1);
 B.py+=(l.eu.y-B.py)*(dir?.08:.25);B.ep+=(l.ele.y-B.ep)*.25;B.vy=B.py-antes;B.ve=B.ep-antesE;
 B.px=60;B.ex=285;B.ax=110;B.ay=B.py-30;B.ey=B.ep-30;
 for(const a of[B.an.m,B.an.i]){if(a.prep>0){if(--a.prep===0)a.atq=14}else if(a.atq>0)a.atq--;if(a.dano>0)a.dano--}
 if(B.festa>0)B.festa--;if(B.fim>0)B.fim=Math.max(1,B.fim-1);
 B.tiros=l.tiros.map(s=>{
  if(s.p>=0)s.p=Math.min(1,s.p+1/(60*.65));
  const de=s.meu?B.ax:B.ex,ate=s.meu?B.ex:B.ax,y0=s.y0-30,y1=s.y-30,p=Math.max(0,s.p);
  return{meu:s.meu,tp:s.tp,r:s.hab?13:8,x:de+(ate-de)*p,y:y0+(y1-y0)*p,vx:(ate-de)/39,vy:(y1-y0)/39,prep:s.p<0?Math.max(1,Math.round(-s.p/.35*PREPARO)):0};
 });
}
const rotuloDuelo=()=>{const l=B.srv,pontos=t_=>t_.map(m=>m.hp>0?'●':'○').join('');
 x.textAlign='left';x.font='bold 11px system-ui';x.lineWidth=3;x.strokeStyle='#1b1a2e';
 const escreve=(s,a,b,cor='#fff',al='left')=>{x.textAlign=al;x.strokeText(s,a,b);x.fillStyle=cor;x.fillText(s,a,b);x.textAlign='left'};
 escreve(`${l.eu.nome} ${pontos(l.eu.time)}`,8,57);escreve(`${l.ele.nome} ${pontos(l.ele.time)}`,352,57,'#fff','right');
 escreve(`${Math.floor(l.tempo/60)}:${String(l.tempo%60).padStart(2,'0')}`,180,30,'#ffe66d','center');
 if(l.aviso)escreve(l.aviso,180,386,'#fff','center');
 const recarga=[l.cd.atk>0&&`Ataque ${l.cd.atk.toFixed(1)}s`,l.cd.hab>0&&`Habilidade ${l.cd.hab.toFixed(1)}s`].filter(Boolean).join('  ·  ');if(recarga)escreve(recarga,180,370,'#9fe3f5','center');
 if(l.contagem>0){x.font='bold 64px system-ui';escreve(String(Math.ceil(l.contagem)),180,200,'#ffcf3f','center')}
};
const roupaDele=()=>outros[B.srv.ele.pid]?.r;
function arenaDuelo(){
 animaDuelo();const m=B.eu,ini=B.ini;
 x.save();if(B.shake>0){B.shake--;x.translate(rnd(9)-4,rnd(9)-4)}
 fundo(0);x.fillStyle='rgba(90,60,170,.3)';x.fillRect(-9,-9,378,418);
 pessoa(B.ex+44,B.ep-15,false,'#8b5cf6',roupaDele());
 if(ini.hp>0)comPose('i',B.ex,B.ep,-1,()=>bicho(x,ini.id,B.ex,B.ey,30,-1,B.flashE>0&&B.flashE--%2));
 eu(B.px-20,B.py-15,false);
 if(m.hp>0)desenhaMeu(m,B.flashA>0&&B.flashA--%2);
 for(const s of B.tiros)if(!s.prep)projetil(s);
 barra(202,8,ini);barra(8,8,m);rotuloDuelo();x.restore();
}
const arenaPv=arena;arena=function(){B?.pvp?arenaDuelo():arenaPv()};
function golpear(golpe){if(B?.pvp&&!B.fim&&!B.srv.contagem)manda_('atacar',{golpe})}
const ataPv=ataca;ataca=function(e){B?.pvp?golpear(e?'hab':'atk'):ataPv(e)};
const lancaPv=lanca;lanca=function(){if(!B?.pvp)lancaPv()};
function trocarDuelo(){
 if(!B?.pvp||B.fim)return;const t_=B.srv.eu.time,i=B.srv.eu.i;
 for(let n=1;n<t_.length;n++){const k=(i+n)%t_.length;if(t_[k].hp>0)return manda_('trocar',{i:k})}
 msg('Não há outro Ponlon em condições.');
}
/* botões da batalha, e o botão de interagir quando há um jogador ao lado */
const perto_=()=>NET&&!B&&!dentro&&!voando?Object.values(outros).find(p=>(!p.d||p.d===2000)&&Math.hypot(p.x-wp.x,p.y-wp.y)<75):null;
function interagir(p){
 abre(`<button id="v">Voltar</button><h2>${esc(p.nome)}</h2><div class="g"><button id="tr_">Trocar Ponlons</button><button id="ds_">Desafiar para batalha</button></div>`);
 $('v').onclick=fecha;liga('tr_',async()=>{await sincroniza();await api('troca',{op:'pedir',alvo:p.id});fecha();msg('Pedido de troca enviado.')});liga('ds_',()=>desafiar(p.id));
}
const botaoAcao=(nome,f,tom_)=>{const b=document.createElement('button');b.textContent=nome;if(tom_)b.dataset.t=tom_;b.onpointerdown=e=>{e.preventDefault();f()};b.onkeydown=e=>{if(e.key==='Enter')f()};return b};
let vizinho='';
const botoesPv=botoes;
botoes=function(){
 if(B?.pvp){$('acoes').replaceChildren(botaoAcao('Ataque',()=>golpear('atk'),'perigo'),botaoAcao('Habilidade',()=>golpear('hab'),'forte'),botaoAcao('Trocar',trocarDuelo),botaoAcao('Desistir',()=>confirmaDesistir(),'perigo'));return}
 botoesPv();vizinho='';
 const p=modo!=='batalha'&&!dialogo&&perto_();if(p){vizinho=p.id;$('acoes').prepend(botaoAcao('👤 '+p.nome,()=>interagir(p),'bom'))}
};
let desistindo=0;
function confirmaDesistir(){if(Date.now()-desistindo<3000)return manda_('recusar');desistindo=Date.now();msg('Toque em Desistir de novo para confirmar.')}
const quadroPv=quadro;
quadro=function(){quadroPv();if(NET&&modo==='mundo'&&!B&&!dialogo&&t%20===0&&(perto_()?.id||'')!==vizinho)botoes()};
const deixaPv=deixa;deixa=function(){pvpK=null;deixaPv()};
