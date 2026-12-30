/* ===== Mega Evolução: pedra de ginásio + Ponlon compatível, dura até o fim da batalha ===== */
// tras/frente: camadas [caminho, cor] desenhadas atrás e à frente do corpo; matiz: troca de cor em graus
const asa=(cor,y=0,k=1)=>[[`M-8 ${y}C${-30*k} ${y-44*k} ${-58*k} ${y-30*k} ${-60*k} ${y-6}L${-44*k} ${y-14}L${-42*k} ${y+4}L${-28*k} ${y-6}L${-22*k} ${y+12}Z`,cor],[`M8 ${y}C${30*k} ${y-44*k} ${58*k} ${y-30*k} ${60*k} ${y-6}L${44*k} ${y-14}L${42*k} ${y+4}L${28*k} ${y-6}L${22*k} ${y+12}Z`,cor]];
const chifres=(cor,a,b,s=1)=>[[`M${a-7} ${b}L${a-16*s} ${b-20*s}L${a} ${b-5}Z`,cor],[`M${a+7} ${b}L${a+16*s} ${b-20*s}L${a} ${b-5}Z`,cor]];
const coroa=(cor,a,b)=>[[`M${a-15} ${b}L${a-17} ${b-17}L${a-7} ${b-8}L${a} ${b-22}L${a+7} ${b-8}L${a+17} ${b-17}L${a+15} ${b}Z`,cor]];
const espinhos=cor=>[[-34,-6,-52,-26],[-18,-28,-24,-52],[10,-30,16,-56],[30,-10,52,-28],[36,16,58,8]].map(([a,b,c,d])=>[`M${a-7} ${b+5}L${c} ${d}L${a+7} ${b-3}Z`,cor]);
const peito=cor=>[['M-13 16L0 10L13 16L9 32L0 38L-9 32Z',cor],['M0 17L5 24L0 31L-5 24Z','#ffffff']];
const juba=cor=>[['M0 -46L9 -32L24 -40L22 -22L40 -22L28 -8L44 4L28 8L36 24L18 20L0 32L-18 20L-36 24L-28 8L-44 4L-28 -8L-40 -22L-22 -22L-24 -40L-9 -32Z',cor]];
const M=(nome,golpe,tp,ef,cor,matiz,tras,frente)=>({nome,golpe,tp,ef,cor,matiz,tras,frente});
const MEGAS={
 chudar2:M('Mega Chudaron','Inferno Soberano','fogo','queima','#ff6a2a',-14,asa('#8f1f22',0),[...chifres('#ffd23f',0,-30,1.2),...peito('#ffb02e')]),
 asunfler2:M('Mega Asunmar','Fossa Real','agua','area','#3fd0ff',18,asa('#1f6fb8',10,.85),[...coroa('#7ff0ff',0,-28),...peito('#2f86cc')]),
 plomodov2:M('Mega Plomodonte','Floresta Titã','planta','drena','#6fe05a',-20,juba('#ffb14a'),[...chifres('#d9a066',0,-28,1.1),['M-10 -34a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z','#ff8ad8']]),
 piero2:M('Mega Pieraltus','Ciclone Imperial','voador','area','#a8c8ff',24,[...asa('#e8f0ff',-8,1.15),...asa('#8fb4f2',14,.8)],coroa('#ffd23f',0,-30)),
 e_dragao:M('Mega Normdraco','Rugido Primordial','dragao','area','#9a8aff',30,[...asa('#3a36a0',0),...espinhos('#5a55d6')],chifres('#ffd23f',0,-28,1.2)),
 rairuzen:M('Mega Rairuzen','Julgamento Trovão','raio','paralisa','#fff04d',-18,[...juba('#2b4fd1'),...asa('#ffd91f',-10,.9)],coroa('#8fe9ff',-20,-34)),
 zi0_2:M('Mega parceiro Ígneo','Coração da Estrela','fogo','queima','#ff8a3a',-18,juba('#ff6a1a'),[...chifres('#fff1d6',0,-30),...peito('#ffd23f')]),
 zi1_2:M('Mega parceiro Marinho','Maré Infinita','agua','area','#4fd6ff',22,asa('#2489b8',4,.9),[...coroa('#e8fbff',0,-30),...peito('#35b8d8')]),
 zi2_2:M('Mega parceiro Silvestre','Jardim Eterno','planta','drena','#8be05a',-24,[...juba('#3a7a2a')],[...chifres('#c9a06a',0,-30,1.2),...peito('#69b842')]),
 zi3_2:M('Mega parceiro Alado','Asas do Alvorecer','voador','area','#ffd0f0',28,asa('#fff0a0',-4,1.15),coroa('#ff9ac2',0,-30)),
 zquasar:M('Mega Quasar','Big Bang Sideral','dragao','area','#c98aff',40,[...asa('#ff8ad8',-14,1.2),...asa('#7ff0ff',12,.95),...espinhos('#ffd76a')],coroa('#ffffff',-28,-40)),
 zkrique:M('Mega Krique','Núcleo do Mundo','fogo','queima','#ff4a1a',-22,[...espinhos('#ff7a1a'),...juba('#7a2a1c')],[...chifres('#ffd23f',-34,-12,1.3),['M-10 -52C-24 -74 4 -72 -2 -60C8 -80 30 -62 14 -50Z','#ffc02e']])};
/* ---------- mais 29 Mega Formas ---------- */
const aletas=cor=>[['M-24 -6C-50 -22 -62 -4 -52 8C-62 16 -50 34 -24 20Z',cor],['M24 -6C50 -22 62 -4 52 8C62 16 50 34 24 20Z',cor],['M-8 -30C-6 -58 14 -60 20 -48C10 -46 8 -38 10 -28Z',cor]];
const halo=cor=>[['M-30 -40a30 9 0 1 0 60 0a30 9 0 1 0 -60 0ZM-22 -40a22 5 0 1 0 44 0a22 5 0 1 0 -44 0Z',cor]];
const gemas=cor=>[[-40,-2],[40,-2],[-30,26],[30,26]].map(([a,b])=>[`M${a} ${b-10}L${a+7} ${b}L${a} ${b+10}L${a-7} ${b}Z`,cor]);
const caudas=cor=>[['M10 14C44 8 62 26 52 44C50 30 34 30 14 30Z',cor],['M-10 14C-44 8 -62 26 -52 44C-50 30 -34 30 -14 30Z',cor]];
const efDe=tp=>({fogo:'queima',agua:'area',planta:'drena',raio:'paralisa',gelo:'congela',metal:'escudo',terra:'escudo',voador:'area',luz:'area',dragao:'area',veneno:'queima',psiquico:'paralisa',fantasma:'drena',sombrio:'drena',lutador:'escudo',inseto:'area',normal:'cura',veloz:'paralisa',fada:'cura'})[tp];
function nova(id,golpe,tp,cor,matiz,tras,frente){MEGAS[id]=M('',golpe,tp,efDe(tp),cor,matiz,tras,frente)}
// Geração 1
nova('q_4_2','Vagalhão Feroz','agua','#3fb8ff',20,aletas('#1f7fc4'),[...coroa('#bff4ff',0,-30),...gemas('#7ff0ff')]);
nova('q_8_7','Dilúvio Ancestral','agua','#5ad0f0',-24,[...aletas('#2f6fd1'),...caudas('#57c8e8')],halo('#dff8ff'));
nova('q_16_2','Pinça do Abismo','agua','#ff7a5a',26,espinhos('#d9483a'),[...chifres('#ffd27a',0,-28,1.3),...peito('#35b8d8')]);
nova('q_1_5','Fúria do Leviatã','dragao','#8a7aff',34,[...asa('#2f2a86',-4,.95),...caudas('#5a55d6')],chifres('#7ff0ff',0,-30,1.3));
nova('q_10_2','Cometa Wyrm','dragao','#b08aff',-30,[...asa('#6a3aa8',2,1.15),...espinhos('#c98aff')],coroa('#ffd23f',0,-30));
nova('q_10_5','Erupção Viva','fogo','#ff7a2a',-16,[...juba('#c4302a'),...caudas('#ff9a2a')],gemas('#ffd23f'));
nova('q_2_7','Céu Partido','raio','#ffe94d',18,juba('#f2b400'),[...chifres('#fff7a0',0,-30,1.4),...gemas('#8fe9ff')]);
nova('q_5_7','Era Glacial','gelo','#a8f0ff',-20,[...espinhos('#8fd8f0'),...asa('#e0fbff',8,.8)],coroa('#ffffff',0,-30));
nova('q_6_5','Punho Colossal','lutador','#e8603a',22,[...espinhos('#7a2a1c')],[...peito('#ffcf3f'),...gemas('#ff5a4a')]);
nova('q_11_5','Véu Espectral','fantasma','#b48aff',40,[...caudas('#4a3a70'),...asa('#6a5690',6,.85)],halo('#c8b0ff'));
nova('q_0_7','Aurora Total','luz','#fff0a0',-12,asa('#fff6c8',-10,1.2),[...halo('#ffd23f'),...peito('#ffe66d')]);
nova('q_4_5','Cardume de Aço','metal','#b8c8da',30,aletas('#7d8a9c'),[...chifres('#e8eef6',0,-28),...peito('#98a6b5')]);
nova('q_13_7','Jato Celeste','voador','#9ac8ff',-28,[...asa('#4a6fd1',-8,1.2),...asa('#a8c8ff',12,.85)],coroa('#e8f0ff',0,-30));
nova('q_9_9','Mente Infinita','psiquico','#ff7ab8',24,[...juba('#7a3a8a')],[...halo('#ffabd6'),...gemas('#f0609a')]);
nova('q_18_5','Esporos Reais','veneno','#b96ae0',-26,[...juba('#4a7a2a'),...caudas('#9b4fc0')],coroa('#d9ff7a',0,-34));
// Geração 2
nova('zx0_2','Fossa Sem Fim','agua','#4ac8ff',26,[...aletas('#23589c'),...juba('#1b3a6a')],gemas('#7ff0ff'));
nova('zx4_2','Maré do Trono','agua','#5ae0e0',-22,caudas('#1f9aa8'),[...coroa('#ffd23f',0,-32),...peito('#35b8d8')]);
nova('zx28_2','Regente das Ondas','agua','#7ab8ff',32,[...asa('#3d7fd9',8,1),...aletas('#8fd8ff')],halo('#dff8ff'));
nova('zx1_2','Placa Tectônica','terra','#d9a05a',-14,espinhos('#8a5a2a'),[...chifres('#f2d9a0',0,-30,1.4),...gemas('#b98a4a')]);
nova('zx2_2','Sol Furioso','fogo','#ff8a1a',18,[...juba('#ff4a1a'),...asa('#c4302a',0,.9)],halo('#ffd23f'));
nova('zx3_2','Monção Alada','voador','#b0d8ff',-30,[...asa('#e8f8ff',-12,1.25),...caudas('#8fb4f2')],gemas('#d0f0ff'));
nova('zx5_2','Bosque Desperto','planta','#8ae06a',22,[...juba('#2f7a3a'),...caudas('#48a84c')],[...chifres('#c9a06a',0,-32,1.3),...gemas('#ff8ad8')]);
nova('zx10_2','Olho da Tempestade','raio','#fff45a',-18,[...asa('#3a4ab0',-4,1.05),...espinhos('#f5cc18')],coroa('#8fe9ff',0,-30));
nova('zx11_2','Constelação Wyrm','dragao','#a08aff',28,[...asa('#2a2a70',-14,1.2),...caudas('#7a5ad6')],[...chifres('#fff0a0',0,-30,1.3),...gemas('#c98aff')]);
nova('zx12_2','Coroa de Geleira','gelo','#c0f4ff',16,espinhos('#a8e8ff'),[...coroa('#e8fbff',0,-32),...peito('#9fe3f5')]);
nova('zx15_2','Meia-Noite Eterna','sombrio','#8a6ac0',-36,[...asa('#1b1630',4,1.1),...juba('#2a2244')],halo('#b08aff'));
nova('zx16_2','Coro das Almas','fantasma','#c0a0ff',38,[...caudas('#5a4a8a'),...aletas('#7a68a8')],[...halo('#e0d0ff'),...gemas('#b48aff')]);
nova('zx7_2','Bastião Titânico','metal','#c8d4e6',-10,espinhos('#6a7688'),[...coroa('#ffd23f',0,-30),...peito('#cfd8e6'),...gemas('#8793a3')]);
nova('zx13_2','Bênção Celestial','fada','#ffb8e0',20,asa('#ffd8f0',-6,1.15),[...halo('#fff0a0'),...peito('#ff8ac8')]);
for(const[id,m]of Object.entries(MEGAS)){const v=(id.startsWith('z')?GERACOES[2]:GERACOES[1]).S[id];if(!m.nome||id.startsWith('zi'))m.nome='Mega '+v[0];m.ger=id.startsWith('z')?2:1}
function desenhaMega(c,id,px,py,r,f=1,branco){
 const m=MEGAS[id],s=r/40,R=r*1.12,pulso=1+Math.sin(t/8)*.04;
 const camada=l=>{c.save();c.translate(px,py);c.scale(f*s*1.12*pulso,s*1.12*pulso);c.lineJoin='round';c.lineWidth=2.4;c.strokeStyle='#1b1a2e';for(const[d,cor]of l){const p=pt(d);c.fillStyle=branco?'#fff':cor;c.fill(p);c.stroke(p)}c.restore()};
 c.save();const g=c.createRadialGradient(px,py,r*.2,px,py,r*2);g.addColorStop(0,m.cor+'99');g.addColorStop(1,m.cor+'00');c.fillStyle=g;c.fillRect(px-r*2,py-r*2,r*4,r*4);c.restore();
 camada(m.tras);
 c.save();try{c.filter=`hue-rotate(${m.matiz}deg) saturate(1.35)`}catch(e){}bicho(c,id,px,py,R,f,branco);c.restore();
 camada(m.frente);
 c.save();c.fillStyle=m.cor;c.strokeStyle='#fff';c.lineWidth=1;for(let n=0;n<5;n++){const a=t/22+n*1.256,ex=px+Math.cos(a)*r*1.7,ey=py+Math.sin(a)*r*.6+r*.4;c.beginPath();c.moveTo(ex,ey-4*s);c.lineTo(ex+3*s,ey);c.lineTo(ex,ey+4*s);c.lineTo(ex-3*s,ey);c.closePath();c.fill();c.stroke()}c.restore();
}
const temPedra=id=>!!J?.mega?.[id];
const emMega=m=>!!B&&B.mega===m&&m.id===B.megaId;
const atrNorm=atrM;
atrM=m=>{const a=atrNorm(m);return emMega(m)?{atq:Math.round(a.atq*1.35),def:Math.round(a.def*1.3),vel:a.vel+12}:a};
const desenhaNorm=desenhaMeu;
desenhaMeu=(m,branco)=>emMega(m)&&!(B.trans>30)?desenhaMega(x,m.id,B.ax,B.ay,24,1,branco):desenhaNorm(m,branco);
const golpeM=golpeDe;
golpeDe=function(id){
 const m=B&&J&&J.time[J.at];if(m&&emMega(m)&&id===m.id){const g=MEGAS[id];return{nome:g.golpe,ef:g.ef,tp:g.tp}}
 return golpeM(id);
};
const assiM=assinatura;
assinatura=function(){
 const antes=B?.tiros.length,m=J.time[J.at];assiM();
 if(B&&B.tiros.length>antes&&emMega(m)){const s=B.tiros.at(-1);s.dano=Math.round(s.dano*1.25);s.r=26;delete s.lenda;tom(262,.4,'sawtooth');tom(523,.45,'triangle',.12);msg(`${MEGAS[m.id].nome} usou ${MEGAS[m.id].golpe}!`)}
};
const podeMega=()=>{const m=B&&J.time[J.at];return!!m&&!!J.pulseira&&!B.mega&&!B.cap&&!B.fim&&!B.entra&&m.hp>0&&!!MEGAS[m.id]&&temPedra(m.id)&&(!J.turnos||B.turno==='eu')};
function megaEvolui(){
 if(B?.mega)return msg('Só uma Mega Evolução por batalha.');
 const m=J.time[J.at];
 if(!MEGAS[m.id])return msg(`${S[m.id][0]} não pode Mega Evoluir.`);
 if(!J.pulseira)return msg('Você precisa da Pulseira de Mega Evolução: vença o Guardião dos Cristais, ao sul das grutas de pedra.');
 if(!temPedra(m.id))return msg(`Falta a Pedra Mega de ${S[m.id][0]}. Vença líderes de ginásio para ganhar uma.`);
 if(!podeMega())return msg('Espere a sua vez.');
 B.mega=m;B.megaId=m.id;B.trans=80;B.entra=80;B.cdS=0;B.tiros=[];msg(`${S[m.id][0]} está Mega Evoluindo!`);
 [330,415,494,659,988].forEach((f,i)=>tom(f,.25,'triangle',i*.14));botoes();
}
const botoesM=botoes;
botoes=function(){
 botoesM();if(dialogo||modo!=='batalha'||!J||!B||B.mega)return;const m=J.time[J.at];if(!J.pulseira||!MEGAS[m.id]||!temPedra(m.id))return;
 const b=document.createElement('button');b.textContent='Mega ✦';b.style.borderColor='#ffe66d';b.onpointerdown=e=>{e.preventDefault();megaEvolui()};b.onkeydown=e=>{if(e.key==='Enter')megaEvolui()};$('acoes').prepend(b);
};
const arenaM=arena;
let megaBotao='';
arena=function(){
 arenaM();if(!B){return}
 const m=J.time[J.at],chave=J.at+m.id+!!B.mega;if(chave!==megaBotao){megaBotao=chave;botoes()}
 if(B.trans>0){const f=80-B.trans--,g=MEGAS[B.megaId];x.save();
  x.fillStyle=`rgba(10,8,30,${f<50?.55:.55*(80-f)/30})`;x.fillRect(0,0,360,400);
  x.strokeStyle=g.cor;x.lineWidth=4;for(let n=0;n<3;n++){const r=Math.max(2,70-((f*2+n*24)%70));x.globalAlpha=.9;x.beginPath();x.arc(B.ax,B.ay,r,0,7);x.stroke()}
  x.translate(B.ax,B.ay-60+Math.min(f,50));x.rotate(f/6);x.globalAlpha=f<50?1:0;x.fillStyle=g.cor;x.beginPath();x.moveTo(0,-14);x.lineTo(11,0);x.lineTo(0,14);x.lineTo(-11,0);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();x.restore();
  if(f>44&&f<62){x.fillStyle=`rgba(255,255,255,${1-Math.abs(f-52)/9})`;x.fillRect(0,0,360,400)}
  if(f===52)burst(B.ax,B.ay,g.cor,40)}
 else if(B.mega&&emMega(J.time[J.at])){x.fillStyle=MEGAS[B.megaId].cor;x.font='bold 12px system-ui';x.fillText('✦ '+MEGAS[B.megaId].nome,10,58)}
};
/* ---------- Pedras Mega: uma escolha por insígnia ---------- */
const daGeracao=()=>Object.keys(MEGAS).filter(id=>MEGAS[id].ger===GER);
// cada insígnia dá uma escolha; as outras pedras são vendidas na loja (o que foi comprado não gasta escolha)
const escolhidas=()=>((J.escolhas??={})[GER]??=daGeracao().filter(temPedra).length);
const pendentes=()=>Math.max(0,Math.min(nInsig()-escolhidas(),daGeracao().filter(id=>!temPedra(id)).length));
const PRECO_PEDRA=1500;
const nomePedra=id=>`Pedra Mega de ${S[id][0]}`;
function pintaMegas(){$('janela').querySelectorAll('canvas[data-mega]').forEach(c=>desenhaMega(c.getContext('2d'),c.dataset.mega,60,70,22))}
const cardMega=(id,extra)=>`<canvas data-mega="${id}" width="120" height="120"></canvas><b>${MEGAS[id].nome}</b><small>${MEGAS[id].golpe}</small>${extra}`;
function escolhePedra(){
 if(!pendentes())return msg('Nenhuma Pedra Mega para escolher agora.');
 abre(`<button id="v">Agora não</button><h2>Recompensa especial</h2><p>Escolha uma <b>Pedra da Mega Evolução</b> (${pendentes()} disponível${pendentes()>1?'is':''}). Ela não se gasta.</p><div class="g">${daGeracao().filter(id=>!temPedra(id)).map(id=>`<button class="card" data-pm="${id}">${cardMega(id,`<small>${nomePedra(id)}${J.time.some(m=>m.id===id)?' · está no seu time ✓':''}</small>`)}</button>`).join('')}</div>`);
 pintaMegas();$('v').onclick=fecha;
 $('janela').querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const id=b.dataset.pm;if(!pendentes()||temPedra(id))return;J.escolhas[GER]=escolhidas()+1;(J.mega??={})[id]=1;salva();tom(784,.2);tom(1175,.3,'triangle',.12);
  if(pendentes())escolhePedra();else fecha();msg(`${nomePedra(id)} foi para o inventário!`)});
}
const quadroM=quadro;
quadro=function(){
 quadroM();
 if(J&&modo==='mundo'&&!dialogo&&!dentro&&t%30===0&&$('janela').hidden&&pendentes()&&J.megaAviso!==nInsig()){J.megaAviso=nInsig();salva();escolhePedra()}
};
const inventarioM=inventario;
inventario=function(){
 inventarioM();const minhas=daGeracao().filter(temPedra);
 $('janela').insertAdjacentHTML('beforeend',`<h3>Pulseira de Mega Evolução</h3><p>${J.pulseira?'⌚ Pulseira de Mega Evolução (permanente) ✓':'Ainda não conquistada: vença o Guardião dos Cristais no Santuário, ao sul das grutas de pedra.'}</p><h3>Pedras da Mega Evolução</h3><p>${minhas.map(id=>'✦ '+nomePedra(id)).join('<br>')||'Nenhuma. Vença líderes de ginásio.'}</p>${pendentes()?`<button id="ep">Escolher Pedra Mega (${pendentes()})</button>`:''}`);
 if($('ep'))$('ep').onclick=escolhePedra;
};
const lojaM=loja;
loja=function(){
 lojaM();const faltam=daGeracao().filter(id=>!temPedra(id));
 $('janela').insertAdjacentHTML('beforeend',`<h3>Pedras da Mega Evolução (${PRECO_PEDRA} cada)</h3><div class="g">${faltam.map(id=>`<button class="card" data-cp="${id}">${cardMega(id,`<small>${nomePedra(id)}${J.time.some(m=>m.id===id)?' · está no seu time ✓':''}</small>`)}</button>`).join('')||'<p>Você tem todas.</p>'}</div>`);
 pintaMegas();
 $('janela').querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{const id=b.dataset.cp;if(temPedra(id))return;if(J.moedas<PRECO_PEDRA)return msg('Moedas insuficientes. Vença batalhas para ganhar mais.');
  escolhidas();J.moedas-=PRECO_PEDRA;(J.mega??={})[id]=1;salva();const r=$('janela').scrollTop;loja();$('janela').scrollTop=r;msg(`${nomePedra(id)} comprada!`)});
};
/* ---------- identificação na Ponlondex ---------- */
function telaMegas(voltar=menu){
 abre(`<button id="v">Voltar</button><h2>Mega Formas · Geração ${GER}</h2><div class="g">${daGeracao().map(id=>`<div class="card">${cardMega(id,`<small>${numeroDex(id)} ${S[id][0]}<br>${temPedra(id)?'Pedra obtida ✓':'Sem a pedra'}</small>`)}</div>`).join('')}</div>`);
 pintaMegas();$('v').onclick=voltar;
}
const cardAntes=card;card=(id,extra='')=>cardAntes(id,(MEGAS[id]?'<small style="color:#ffe66d">✦ Mega Evolui</small>':'')+extra);
const detalheM=detalhe;
detalhe=function(id){
 detalheM(id);if(!MEGAS[id])return;const g=MEGAS[id],a=atr(id);
 $('janela').insertAdjacentHTML('beforeend',`<h3>Mega Evolução</h3><div class="card">${cardMega(id,`<small>${numeroDex(id)}-M · Golpe Mega: ${g.golpe} (${TXT[g.ef]})<br>Ataque ${Math.round(a.atq*1.35)} · Defesa ${Math.round(a.def*1.3)} · Velocidade ${a.vel+12}<br>${temPedra(id)?'Você tem a pedra ✓':'Pedra: recompensa de ginásio'}</small>`)}</div>`);
 pintaMegas();
};
const dexM=dex;
dex=function(){dexM();$('tt').insertAdjacentHTML('afterend',' <button id="mg_">✦ Mega Formas</button>');$('mg_').onclick=()=>telaMegas(dex)};
