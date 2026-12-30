/* ===== calendário automático de comemorações (datas do Brasil) ===== */
let agora=()=>new Date();
const dia=(a,m,d)=>new Date(a,m-1,d);
const soma_d=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
function pascoa(a){const g=a%19,c=Math.floor(a/100),h=(c-Math.floor(c/4)-Math.floor((8*c+13)/25)+19*g+15)%30,i=h-Math.floor(h/28)*(1-Math.floor(29/(h+1))*Math.floor((21-g)/11)),j=(a+Math.floor(a/4)+i+2-c+Math.floor(c/4))%7,l=i-j,m=3+Math.floor((l+40)/44);return dia(a,m,l+28-31*Math.floor(m/4))}
const domingo=(a,m,n)=>{const d=dia(a,m,1);return dia(a,m,1+(7-d.getDay())%7+7*(n-1))};
/* Nova comemoração: acrescente uma linha. datas(ano) devolve [início, fim] (inclusive).
   ponlon: [nome, tipo, enfeite]; musica: semitons; some da natureza quando o evento acaba. */
const EVENTOS=[
 {id:'anonovo',nome:'Ano-Novo',icone:'🎆',datas:a=>[dia(a,12,31),dia(a+1,1,6)],cor:'#ffe66d',decor:'fogos',item:'Taça Cintilante',coleta:'estrelas da sorte',simbolo:'✨',ponlon:['Foguetim','luz','estrela'],musica:[0,4,7,12,7,4,9,12]},
 {id:'carnaval',nome:'Carnaval',icone:'🎭',datas:a=>{const p=pascoa(a);return[soma_d(p,-50),soma_d(p,-46)]},cor:'#ff6ad5',decor:'confete',item:'Máscara Dourada',coleta:'serpentinas',simbolo:'🎊',ponlon:['Folialim','fada','mascara'],musica:[0,0,3,5,7,7,5,3]},
 {id:'pascoa',nome:'Páscoa',icone:'🐰',datas:a=>[soma_d(pascoa(a),-7),soma_d(pascoa(a),1)],cor:'#c9a2ff',decor:'ovos',item:'Cesta Pintada',coleta:'ovos coloridos',simbolo:'🥚',ponlon:['Coelhoco','normal','orelhas'],musica:[0,2,4,7,4,2,0,4]},
 {id:'maes',nome:'Dia das Mães',icone:'💐',datas:a=>[soma_d(domingo(a,5,2),-6),domingo(a,5,2)],cor:'#ff9ac2',decor:'petalas',item:'Broche de Flor',coleta:'flores',simbolo:'🌷',ponlon:['Floracinho','planta','flor'],musica:[0,4,5,7,9,7,5,4]},
 {id:'junina',nome:'Festa Junina',icone:'🔥',datas:a=>[dia(a,6,1),dia(a,6,30)],cor:'#ffb02e',decor:'bandeirinhas',item:'Lanterna de Arraiá',coleta:'espigas de milho',simbolo:'🌽',ponlon:['Quentito','fogo','chapeu'],musica:[0,4,7,4,0,5,9,5]},
 {id:'pais',nome:'Dia dos Pais',icone:'👔',datas:a=>[soma_d(domingo(a,8,2),-6),domingo(a,8,2)],cor:'#5fb0ff',decor:'pipas',item:'Bússola de Família',coleta:'pipas',simbolo:'🪁',ponlon:['Pipalto','voador','chapeu'],musica:[0,3,7,10,7,3,5,7]},
 {id:'independencia',nome:'Independência',icone:'🇧🇷',datas:a=>[dia(a,9,1),dia(a,9,7)],cor:'#4fd66a',decor:'bandeirinhas',item:'Fita Verde e Amarela',coleta:'fitas',simbolo:'🎗',ponlon:['Aurivérd','veloz','estrela'],musica:[0,0,5,5,7,7,9,5]},
 {id:'criancas',nome:'Dia das Crianças',icone:'🎈',datas:a=>[dia(a,10,5),dia(a,10,13)],cor:'#4fd6e8',decor:'baloes',item:'Pião Mágico',coleta:'brinquedos',simbolo:'🧸',ponlon:['Balonito','psiquico','balao'],musica:[0,4,7,12,11,7,9,7]},
 {id:'halloween',nome:'Halloween',icone:'🎃',datas:a=>[dia(a,10,24),dia(a,11,1)],cor:'#ff7a1a',decor:'morcegos',item:'Abóbora Lanterna',coleta:'doces',simbolo:'🍬',ponlon:['Aboborim','fantasma','abobora'],musica:[0,1,0,-3,0,1,6,5]},
 {id:'natal',nome:'Natal',icone:'🎄',datas:a=>[dia(a,12,1),dia(a,12,30)],cor:'#ff4f5e',decor:'neve',item:'Estrela do Pinheiro',coleta:'enfeites',simbolo:'🎁',ponlon:['Pinheirim','gelo','pinheiro'],musica:[4,4,4,4,4,4,4,7]}];
const idEv=(e,g=GER)=>(g===1?'ev_':'zev_')+e.id;
const ehEv=id=>/^z?ev_/.test(id);
const meiaNoite=d=>dia(d.getFullYear(),d.getMonth()+1,d.getDate());
// ocorrências de um ano anterior até o seguinte, em ordem (o primeiro que começa depois manda na sobreposição)
function ocorrencias(hoje){const a=hoje.getFullYear();return[a-1,a,a+1].flatMap(n=>EVENTOS.map(e=>{const[i,f]=e.datas(n);return{e,i,f,chave:e.id+'-'+i.getFullYear()}})).sort((p,q)=>p.i-q.i)}
const ativoEm=d=>{const h=meiaNoite(d);return ocorrencias(h).filter(o=>h>=o.i&&h<=o.f).at(-1)||null};
const proximos=(d,n=4)=>ocorrencias(meiaNoite(d)).filter(o=>o.i>meiaNoite(d)).slice(0,n);
const dm=d=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});

/* ---------- Ponlons de evento (só aparecem na natureza durante a festa) ---------- */
for(const g of[1,2])for(const e of EVENTOS){const id=idEv(e,g),v=[e.ponlon[0],e.ponlon[1]];GERACOES[g].S[id]=v;RARIDADE[id]='l';if(g===GER)S[id]=v}
for(const e of EVENTOS)S2[idEv(e,2)]=[e.ponlon[0],e.ponlon[1]];
function desenhaEv(c,id,px,py,r,f,branco){
 const e=EVENTOS.find(e=>id.endsWith('ev_'+e.id)),ac=e.ponlon[2],s=r/40,cor=branco?'#fff':misturaCor(e.cor,ac==='pinheiro'?0:-.05);
 const P=(d,k,l=1)=>{c.fillStyle=branco?'#fff':k;c.fill(pt(d));if(l)c.stroke(pt(d))};
 c.save();c.translate(px,py);c.scale(f*s,s);c.lineJoin='round';c.lineWidth=2.6;c.strokeStyle='#1b1a2e';
 P(E2(0,48,28,5),'rgba(0,0,0,.2)',0);c.translate(0,-Math.abs(Math.sin(t/11))*5);
 if(ac==='pinheiro')P('M0-46L22-14H12L32 16H18L36 42H-36L-18 16H-32L-12-14H-22Z','#2f9a55');
 else{P('M-28 14C-28-26 28-26 28 14C28 50-28 50-28 14Z',cor);P(E2(0,28,14,12),branco?'#fff':misturaCor(e.cor,.6))}
 P(E2(-14,46,9,4),'#4a3a5a');P(E2(14,46,9,4),'#4a3a5a');
 for(const a of[-9,9]){P(O(a,4,6),'#fff');P(O(a,5,3),'#1b1a2e',0)}
 P('M-6 16Q0 22 6 16Z','#b4324a');
 if(ac==='estrela')P('M0-46L5-33L19-33L8-25L12-12L0-20L-12-12L-8-25L-19-33L-5-33Z','#ffe66d');
 if(ac==='orelhas'){P(E2(-13,-32,7,18),cor);P(E2(13,-32,7,18),cor);P(E2(-13,-32,3,11),'#ffabd6',0);P(E2(13,-32,3,11),'#ffabd6',0)}
 if(ac==='mascara'){P('M-22-2C-12-10-4-4 0-2C4-4 12-10 22-2C18 12 6 12 0 4C-6 12-18 12-22-2Z','rgba(255,210,63,.55)');P('M-16-12L-28-34L-8-18ZM16-12L28-34L8-18Z','#4fd6e8')}
 if(ac==='flor'){for(let n=0;n<5;n++){const a=n*1.256+t/60;P(O(Math.cos(a)*9,-24+Math.sin(a)*9,6),'#ff9ac2')}P(O(0,-24,5),'#ffe66d')}
 if(ac==='chapeu'){P('M-30-12L30-12L20-20L12-34H-12L-20-20Z','#d9a066');P('M-14-22H14V-17H-14Z','#d9334a',0)}
 if(ac==='balao'){c.beginPath();c.moveTo(18,0);c.quadraticCurveTo(34,-14,28,-30);c.stroke();P(E2(28,-40,11,13),'#ff4f6d')}
 if(ac==='abobora'){P('M-24-14C-20-28 20-28 24-14Z','#ff7a1a');P('M-3-26L0-36L7-32L4-26Z','#2f9a55')}
 if(ac==='pinheiro'){P('M0-58L4-48L14-48L6-42L9-32L0-38L-9-32L-6-42L-14-48L-4-48Z','#ffe66d');for(const[a,b,k]of[[-14,-6,'#ff4f5e'],[16,8,'#ffd23f'],[-20,30,'#4fb0ff'],[18,32,'#ff4f5e']])P(O(a,b,4),(t+a*7)%40<20?k:'#fff')}
 c.restore();
}
const bichoV=bicho;bicho=function(c,id,px,py,r,f=1,branco){ehEv(id)?desenhaEv(c,id,px,py,r,f,branco):bichoV(c,id,px,py,r,f,branco)};
const forteV=forte;forte=id=>ehEv(id)||forteV(id);
const atrV=atr;atr=id=>ehEv(id)?{atq:104,def:102,vel:68}:atrV(id);
const golpeV=golpeDe;golpeDe=function(id){if(!ehEv(id))return golpeV(id);const tp=S[id][1],[ef]=EFT[tp];return{nome:'Festa '+EFT[tp][1],ef,tp}};
const fichaV=ficha;ficha=function(id){if(!ehEv(id))return fichaV(id);const e=EVENTOS.find(e=>id.endsWith('ev_'+e.id)),g=golpeDe(id);return{jeito:'festeiro',historia:`${S[id][0]} só aparece na natureza durante a festa de ${e.nome}. Quem captura fica com ele para sempre.`,hab:`Alegria · ${g.nome} (${TXT[g.ef]})`,...atr(id)}};

/* ---------- missão, itens e área do evento ---------- */
let EV=null,enfeites=[],evGer=0;
const progresso=()=>{J.ev??={};return J.ev[EV.chave]??={col:[],fase:0}};
const QUANTOS=8;
function alcancaveis(){
 const v=new Map([['11,34',0]]),q=[[11,34]],livres=[];
 while(q.length){const[a,b]=q.shift(),d=v.get(a+','+b);if(d>26)continue;
  for(const[c,e]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]]){const k=mapa[e]?.[c];if(!v.has(c+','+e)&&k&&!'TWHD'.includes(k)){v.set(c+','+e,d+1);q.push([c,e]);if(d>3&&'.Pgsn'.includes(k))livres.push([c,e])}}}
 return livres;
}
function montaArea(){
 const livres=alcancaveis();let s=soma1(EV.chave);const r=n=>(s=(s*75+74)%65537)%n;
 enfeites=[];const usados=new Set();
 while(enfeites.length<QUANTOS&&usados.size<livres.length){const n=r(livres.length);if(usados.has(n))continue;usados.add(n);const[i,j]=livres[n];if(!npcs.some(p=>p.i===i&&p.j===j)&&!baus.some(p=>p.i===i&&p.j===j))enfeites.push({i,j})}
}
function poeFesteiro(){
 const n=npcs.findIndex(n=>n.id==='festa');if(n>=0)npcs.splice(n,1);
 if(!EV)return;
 const vaga=alcancaveis().find(([i,j])=>Math.abs(i-11)+Math.abs(j-34)>=4&&!npcs.some(p=>Math.abs(p.i-i)<2&&Math.abs(p.j-j)<2)&&!baus.some(p=>p.i===i&&p.j===j));
 if(vaga)npcs.push({id:'festa',nome:`Festeira Lia (${EV.e.nome})`,i:vaga[0],j:vaga[1],cor:EV.e.cor,pede:`Junte ${QUANTOS} ${EV.e.coleta} espalhados por aqui.`,val:()=>J.ev?.[EV?.chave]?.col.length||0,meta:QUANTOS,moedas:0});
}
function desafioEvento(){const e=EV.e;proximo=idEv(e);batalha();if(B){B.ini.nv=Math.max(8,Math.min(30,J.time[J.at].nv));B.ini.hp=maxhp(B.ini);msg(`${e.icone} Desafio da festa: ${S[B.ini.id][0]}! Capture-o com uma Quaboll.`)}}
const conversaV=conversa;
conversa=function(n){
 if(n.id!=='festa')return conversaV(n);if(!EV)return;
 const e=EV.e,p=progresso(),id=idEv(e);
 J.missoes.festa={base:0,ok:p.fase>0,ev:EV.chave};
 if(!p.fase&&p.col.length<QUANTOS)return fala(n.nome,[`Feliz ${e.nome}! Perdi os ${e.coleta} da praça.`,`Passe por cima deles para juntar: ${p.col.length} de ${QUANTOS}. Eles aparecem no mapa.`]);
 if(!p.fase){p.fase=1;J.moedas+=300;J.quads.ouro+=2;const k=S[id][1];J.ping[k]=(J.ping[k]||0)+1;(J.itens??={})[EV.chave]=e.item;J.missoes.festa.ok=true;salva();
  return fala(n.nome,['Você achou todos!',`Leve: ${e.item}, 300 moedas, 2 Master Quaboll e uma joia de ${T[k][0]}.`,'Agora o desafio da festa...'],desafioEvento)}
 if(!tenho(id))return fala(n.nome,[`${S[id][0]} ainda quer brincar com você!`],desafioEvento);
 fala(n.nome,[`Aproveite a festa! ${e.nome} vai até ${dm(EV.f)}.`]);
};
const selvagemV=selvagem;
selvagem=function(){
 if(proximo)return selvagemV();
 if(EV&&!nadando&&Math.random()<.06){msg(`${EV.e.icone} Um Ponlon da festa apareceu!`);return idEv(EV.e)}
 return selvagemV();
};
/* ---------- decoração ---------- */
function decora(){
 const e=EV.e;x.save();
 if(e.decor==='bandeirinhas'){const cores=e.id==='junina'?['#ff4f5e','#ffd23f','#4fb0ff','#4fd66a']:['#2f9a55','#ffd23f'];x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.moveTo(0,31);x.quadraticCurveTo(125,46,250,31);x.stroke();for(let n=0;n<13;n++){const a=n*19+4,b=31+Math.sin(n/12*Math.PI)*7;x.fillStyle=cores[n%cores.length];x.beginPath();x.moveTo(a,b);x.lineTo(a+13,b);x.lineTo(a+6.5,b+14);x.fill()}}
 const s={neve:['❄',.7],confete:['■',1.3],ovos:['🥚',.4],petalas:['🌸',.6],pipas:['🪁',.3],baloes:['🎈',-.6],morcegos:['🦇',.5],fogos:['✺',0]}[e.decor];
 if(s){x.font='11px system-ui';for(let n=0;n<18;n++){
  if(e.decor==='fogos'){const f=(t+n*31)%120;if(n%3||f>50)continue;const a=(n*97)%340+10,b=40+(n*53)%180;x.fillStyle=['#ffe66d','#ff6ad5','#4fd6e8'][n%9/3|0];for(let k=0;k<10;k++){x.globalAlpha=1-f/50;x.fillRect(a+Math.cos(k*.628)*f*.7,b+Math.sin(k*.628)*f*.7,3,3)}continue}
  const v=s[1]*(1+n%3*.3),a=(n*83+Math.sin(t/30+n)*14+400)%360,b=((n*67+t*v)%400+400)%400;x.globalAlpha=.85;x.fillStyle=e.decor==='neve'?'#fff':['#ff4f5e','#ffd23f','#4fb0ff','#4fd66a','#ff6ad5'][n%5];x.fillText(s[0],a,b)}}
 x.restore();
}
function areaEvento(){
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400),p=progresso();
 enfeites.forEach((o,n)=>{if(p.col.includes(n)||p.fase)return;const a=o.i*C+15-cx,b=o.j*C+15-cy+Math.sin(t/10+n)*3;
  if(a>-20&&a<380&&b>-20&&b<420){x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(a,b,13,0,7);x.fill();x.font='17px system-ui';x.textAlign='center';x.fillText(EV.e.simbolo,a,b+6);x.textAlign='left'}
  if(!voando&&Math.hypot(o.i*C+15-wp.x,o.j*C+15-wp.y)<22){p.col.push(n);tom(880,.12);tom(1175,.18,'triangle',.08);salva();msg(`${EV.e.simbolo} ${p.col.length}/${QUANTOS}${p.col.length===QUANTOS?' — volte à Festeira Lia!':''}`)}});
}
const mundoV=mundo;
mundo=function(){
 mundoV();
 if(EV&&J&&modo==='mundo'&&!dentro&&!nadando){areaEvento();decora();if(!dialogo)desenhaMini()}
};
/* ---------- música e efeitos ---------- */
let musica=(()=>{try{return localStorage.getItem('ponlons_musica')!=='0'}catch(e){return true}})(),nota=0,tocou=false;
addEventListener('pointerdown',()=>tocou=true,{once:true});
setInterval(()=>{if(!musica||!tocou||!EV||!J||document.hidden||pz)return;const m=EV.e.musica;tom(392*2**(m[nota%m.length]/12),.28,'sine');nota++},480);
/* ---------- ligar, desligar e anunciar ---------- */
function visual(){
 const h=document.querySelector('h1');h.textContent=EV?`PONLONS ${EV.e.icone} ${EV.e.nome}`:'PONLONS';h.style.color=EV?EV.e.cor:'';
 $('janela').style.borderTop=EV?`6px solid ${EV.e.cor}`:'';
}
let anunciar=false;
function atualizaEvento(forca){
 const o=ativoEm(agora());
 if(!forca&&o?.chave===EV?.chave&&evGer===GER&&(!o||npcs.some(n=>n.id==='festa')))return;
 const antes=EV;EV=o;evGer=GER;
 poeFesteiro();if(EV){montaArea();if(J&&J.missoes?.festa?.ev!==EV.chave&&J.missoes)delete J.missoes.festa}else enfeites=[];
 visual();
 if(antes&&antes.chave!==EV?.chave&&J)msg(EV?`${antes.e.nome} terminou. Começou: ${EV.e.nome}!`:`${antes.e.nome} terminou. Próxima festa: ${proximos(agora(),1)[0].e.nome}.`);
 if(EV&&antes?.chave!==EV.chave)anunciar=true;
}
function anuncio(){
 if(!anunciar||!EV||!J||modo!=='mundo'||dialogo||dentro)return;anunciar=false;
 J.avisos??={};if(J.avisos[EV.chave])return;J.avisos[EV.chave]=1;salva();
 abre(`<h2>${EV.e.icone} ${EV.e.nome} chegou!</h2><p>Até ${dm(EV.f)}: decoração no mundo, a <b>Festeira Lia</b> perto da primeira vila, ${QUANTOS} ${EV.e.coleta} para juntar, o item <b>${EV.e.item}</b> e o Ponlon <b>${S[idEv(EV.e)][0]}</b>.</p><p><small>Ponlons capturados e itens ficam com você depois da festa.</small></p><button id="v">Vamos lá!</button>`);$('v').onclick=fecha;
}
function telaEventos(){
 const itens=Object.entries(J.itens||{}).map(([k,v])=>`${v} (${k.split('-')[1]})`).join(', ')||'Nenhum ainda';
 abre(`<button id="v">Voltar</button><h2>Eventos</h2>${EV?`<p>${EV.e.icone} <b>${EV.e.nome}</b> está acontecendo até ${dm(EV.f)}.<br>${progresso().fase?'Missão concluída ✓':`${EV.e.coleta}: ${progresso().col.length}/${QUANTOS}`}</p>`:'<p>Nenhuma festa hoje.</p>'}<h3>Próximos</h3>${proximos(agora(),5).map(o=>`<p>${o.e.icone} ${o.e.nome}: ${dm(o.i)} a ${dm(o.f)}</p>`).join('')}<h3>Lembranças</h3><p>${itens}</p>`);
 $('v').onclick=menu;
}
const menuV=menu;
menu=function(){
 menuV();if(!J)return;const g=$('janela').querySelector('.g'),poe=(n,f)=>{const b=document.createElement('button');b.textContent=n;b.onclick=f;g.insertBefore(b,g.lastElementChild)};
 poe('Mapa',mapaGrande);poe('Eventos',telaEventos);poe(`Música: ${musica?'ligada':'desligada'}`,()=>{musica=!musica;try{localStorage.setItem('ponlons_musica',musica?'1':'0')}catch(e){}menu()});
};
const quadroV=quadro;
quadro=function(){
 if(t%600===0||evGer!==GER)atualizaEvento();
 if(J&&t%30===0){kitJoias();if(EV&&!npcs.some(n=>n.id==='festa'))atualizaEvento(true)}
 anuncio();quadroV();
};
