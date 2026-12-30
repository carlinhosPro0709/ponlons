/* ===== Lago Estrelado, natação, grutas, ambientes e o segredo do Jingle Bell ===== */
RAR.x=['Extra Mítico','✹','#ff5a4a'];
const isJ=id=>id==='jingle'||id==='zjingle';
const idJ=()=>GER===1?'jingle':'z'+'jingle';
const CORJ='Jingle Bell';
const EXTRAS=new Set(['rairuzen','suicuve','guara','zjiogra','zquasar','zkrique']); // nunca soltos na natureza

/* ---------- o sul do mapa (igual nas duas gerações, em cada pacote) ---------- */
function montaSul(){
 for(let j=59;j<H-1;j++)for(let i=1;i<W-1;i++)mapa[j][i]='.';
 pinta(1,59,102,1,'T');pinta(11,57,2,6,'P');
 pinta(16,63,87,17,'W');
 for(const r of[[30,68,4,3],[58,73,5,3],[89,67,4,3]])pinta(...r,'.');
 pinta(15,80,1,3,'T');pinta(1,83,102,1,'T');pinta(11,80,2,7,'P');
 for(const i of[21,41,61,81])pinta(i,84,1,H-85,'T');
 pinta(11,90,88,2,'P');
 for(const[i,j]of[[3,65],[8,70],[3,75],[8,79],[22,81],[40,80],[60,81],[76,80]])for(let b=0;b<2;b++)for(let a=0;a<4;a++)if(mapa[j+b][i+a]==='.')mapa[j+b][i+a]='g';
 REG.push({n:'Lago Estrelado',r:[0,59,104,24],nv:18,fam:[],sp:[],raros:[],chao:['#bfe3c4','#b3dab9'],mato:'#3f9a78',arv:['#1f5a4a','#d8fff0']});
 [['Gruta da Pedreira',0,21,14,'#6f665c','#665e55'],['Gruta de Terra',21,20,18,'#7a5a40','#71533b'],['Mina de Metal',41,20,22,'#5d6875','#55606c'],['Galeria dos Ecos',61,20,16,'#6c6676','#645e6e'],['Gruta Sombria',81,23,26,'#3b3152','#352b4a']].forEach(([n,a,w,nv,c1,c2],k)=>{
  REG.push({n,r:[a,83,w,17],nv,fam:[],sp:[],raros:[],camara:k,chao:[c1,c2],mato:'#c9c0b0',arv:['#241e2c','#4a4258']});
  const x0=Math.max(2,a+2);for(const[u,v]of[[0,2],[8,2],[13,4],[2,10],[9,11],[13,9]])for(let b=0;b<2;b++)for(let d=0;d<4;d++)if(mapa[83+v+b][x0+u+d]==='.')mapa[83+v+b][x0+u+d]='g';
  for(let b=0;b<2;b++)for(let d=0;d<3;d++){const i=x0+6+d,j=95+b;mapa[j][i]='g';SANT.add(i+','+j)}});
 constroi(93,80,'sino','',5,2);
 // a região de gelo também tem santuário, para os únicos de gelo, dragão e psíquico
 const gelo=REG.find(g=>g.n==='Vale Congelado'||g.n==='Serra dos Cristais');
 if(gelo){let n=0;const[gx,gy,gw,gh]=gelo.r;for(let j=gy;j<gy+gh&&n<6;j++)for(let i=gx;i<gx+gw&&n<6;i++)if(mapa[j]?.[i]==='g'){SANT.add(i+','+j);n++}}
 [[31,69],[60,74],[90,68],[3,97],[100,85]].forEach(([i,j],n)=>{mapa[j][i]='.';baus.push({i,j,id:'w'+n})});
 npcs.push({id:'noel',nome:'Pescador Noel',i:14,j:61,cor:'#c4202f',pede:'Do outro lado do lago, dizem, um sino toca sozinho.',val:()=>0,meta:1,moedas:0});
}
TC.sino=['#59616d','','#2a2438','#171322','Caverna dos Sinos'];
for(const n of[1,2]){
 aplica(GERACOES[n]);montaSul();
 const p=GERACOES[n],s=p.S;s[n===1?'jingle':'zjingle']=[CORJ,'fogo','metal'];
 GERACOES[n]={...foto(),S:s,nome:p.nome,resumo:p.resumo};
}
RARIDADE.jingle=RARIDADE.zjingle='x';
GER=1;aplica(GERACOES[1]);

/* ---------- ambientes: cada lugar tem seus tipos ---------- */
const TERRA_FIRME=['fogo','planta','sombrio','veneno','inseto','veloz'];
const AMBIENTE={
 'Vale Congelado':['gelo','dragao','psiquico'],'Picos Azuis':['veloz','raio'],'Floresta Antiga':['planta','inseto'],'Serra de Ferro':['veloz','lutador'],'Planalto Radiante':['luz','fada'],'Costa Coral':['planta','veloz','lutador'],'Pântano Sussurrante':['veneno','sombrio'],'Campos Vulcânicos':['fogo','sombrio'],'Bosque da Aurora':['fantasma','fada','luz'],
 'Colinas do Moinho':['planta','veloz','inseto'],'Vale dos Sonhos':['fada','luz'],'Serra dos Cristais':['gelo','dragao','psiquico'],'Céu dos Dragões':['veloz','raio','luz'],'Litoral da Alvorada':['planta','inseto','fogo'],'Bosque dos Casulos':['inseto','veneno'],'Planície de Cinzas':['fogo','sombrio'],'Dunas Elétricas':['raio','veloz'],'Brejo Nanquim':['veneno','sombrio'],'Campos do Tambor':['lutador','veloz'],'Baía Safira':['planta','fada'],'Terras do Crepúsculo':['sombrio','fantasma','veneno']};
const CAMARAS=['pedra','terra','metal','normal','sombrio'];
const rocha=id=>S[id][1]==='terra'&&/Pedr|Roch|Penhas|Argil|Torr|Tijol|Mural|Coloss/.test(S[id][0]);
const serve=(id,t)=>t==='pedra'?rocha(id):t==='terra'?S[id][1]==='terra'&&!rocha(id):S[id][1]===t;
const selvagens=()=>Object.keys(S).filter(id=>!isJ(id)&&!EXTRAS.has(id)&&!/^(z?ev_|e_|zi|chudar|asunfler|plomodov|piero)/.test(id));
const estagioOk=(id,nv)=>{const d=DEF2[id];return!d||d.unico||d.st===1||(d.st===2&&nv>=14)||(d.st===3&&nv>=28)};
const aguaGrande=(i,j)=>[[0,0],[-1,0],[0,-1],[-1,-1]].some(([u,v])=>[[0,0],[1,0],[0,1],[1,1]].every(([a,b])=>mapa[j+v+b]?.[i+u+a]==='W'));
const margem=(i,j)=>{for(let v=-2;v<3;v++)for(let u=-2;u<3;u++)if(mapa[j+v]?.[i+u]==='W'&&aguaGrande(i+u,j+v))return true;return false};
let nadando=false,braco=0,proximo=null;
const trecho=i=>i<45?0:i<74?1:2; // margem rasa, águas fundas, baía dos sinos
const NOME_TRECHO=['Margem Rasa','Águas Fundas','Baía dos Sinos'];
function peixe(){
 const i=Math.floor(wp.x/C),lago=wp.y>62*C,k=lago?trecho(i):0,nv=[12,24,18][k];
 const tipo=Math.random()<(lago?[.75,.92,.45][k]:.85)?'agua':'voador',fundo_=lago&&k===1;
 let pool=selvagens().filter(id=>S[id][1]===tipo&&estagioOk(id,lago?nv+6:12));
 if(!fundo_)pool=pool.filter(id=>!DEF2[id]?.unico);
 return sorteiaRar(pool,fundo_);
}
selvagem=function(){
 if(proximo){const p=proximo;proximo=null;return p}
 if(nadando)return peixe();
 const i=Math.floor(wp.x/C),j=Math.floor((wp.y+8)/C),g=regiaoEm(i,j),sant=noSantuario();
 let tipos=g?.camara!==undefined?[CAMARAS[g.camara]]:AMBIENTE[g?.n]||TERRA_FIRME;
 if(g?.camara===undefined&&margem(i,j)&&Math.random()<.3)tipos=['agua','voador'];
 const nv=g?.nv||Math.max(J.time[J.at].nv,6);
 let pool=selvagens().filter(id=>tipos.some(t=>serve(id,t)));
 const certos=pool.filter(id=>estagioOk(id,nv));if(certos.length)pool=certos;
 if(!sant)pool=pool.filter(id=>!DEF2[id]?.unico);
 const id=sorteiaRar(pool,sant);
 if(RARIDADE[id]==='l'||RARIDADE[id]==='m')setTimeout(()=>msg(`${rar(id)[1]} Um Ponlon ${rar(id)[0].toUpperCase()} apareceu: ${S[id][0]}!`),50);
 return id;
};
regiaoNova=()=>true;

/* ---------- natação ---------- */
const nada_=id=>S[id][1]==='agua'||S[id][2]==='agua';
const nadador=()=>J?.time.find(m=>nada_(m.id)&&m.hp>0);
const estiloNado=id=>{const h=num(id);return{vel:2.3+(h%13)/10,jeito:['salta','serpenteia','boia'][h%3]}};
function nadar(){
 if(!J||modo!=='mundo'||dentro||dialogo||voando||nadando)return;
 if(!nadador())return msg('Você precisa de um Ponlon aquático no time. O Pescador Noel, no Lago Estrelado (ao sul), pode ajudar.');
 const pi=Math.floor(wp.x/C),pj=Math.floor((wp.y+8)/C);let melhor=null;
 for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){const i=pi+u,j=pj+v,d=Math.hypot(i*C+15-wp.x,j*C+15-wp.y);if(d<52&&mapa[j]?.[i]==='W'&&aguaGrande(i,j)&&(!melhor||d<melhor.d))melhor={i,j,d}}
 if(!melhor)return msg('Aqui não há água suficiente para nadar. Chegue perto de um lago.');
 wp={x:melhor.i*C+15,y:melhor.j*C+15};nadando=true;braco=0;botoes();msg(`Você está nadando com ${S[nadador().id][0]}!`);
}
function ondas(px,py,k){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;for(let n=0;n<3;n++){const f=(t*k+n*14)%42;x.globalAlpha=1-f/42;x.beginPath();x.ellipse(px,py+8,14+f*.7,6+f*.28,0,0,7);x.stroke()}x.globalAlpha=1}
function aguas(){
 const m=nadador()||J.time.find(m=>nada_(m.id));
 if(!m||mapa[Math.floor(wp.y/C)]?.[Math.floor(wp.x/C)]!=='W'){nadando=false;botoes();return}
 const e=estiloNado(m.id),mexe=hx||dy_;if(hx)olha=hx;
 if(mexe){
  for(const[ex,ey]of[[hx,0],[0,dy_]]){if(!ex&&!ey)continue;const nx=wp.x+ex*e.vel,ny=wp.y+ey*e.vel,fi=Math.floor((nx+ex*9)/C),fj=Math.floor((ny+ey*9)/C),k=mapa[fj]?.[fi];
   if(k==='W'){wp.x=nx;wp.y=ny}
   else if(k&&!'TWHD'.includes(k)){wp={x:fi*C+15,y:fj*C+10};nadando=false;passo=0;botoes();msg('Você saiu da água.');return}}
  braco+=e.vel;if(braco>100&&Math.random()<.02){braco=0;batalha();return}
 }
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400);
 x.save();x.translate(-cx,-cy);desenhaMapa(cx,cy);
 for(const p of Object.values(outros))if(!p.d||p.d===1000||p.d===2000)outro(p);
 const f=olha<0?-1:1;let ox=0,oy=Math.sin(t/12)*2;
 if(e.jeito==='salta')oy=-Math.abs(Math.sin(t/(mexe?7:16)))*(mexe?10:3);
 if(e.jeito==='serpenteia'){ox=Math.sin(t/(mexe?5:20))*(mexe?5:2)}
 ondas(wp.x,wp.y,mexe?1.6:.6);
 bicho(x,m.id,wp.x+ox,wp.y-6+oy,19,f);eu(wp.x+ox-f*7,wp.y-22+oy,false);
 x.fillStyle='rgba(61,155,233,.72)';x.beginPath();x.moveTo(wp.x-30,wp.y+5);for(let a=-30;a<=30;a+=6)x.lineTo(wp.x+a,wp.y+5+Math.sin(t/6+a/7)*2);x.quadraticCurveTo(wp.x,wp.y+27,wp.x-30,wp.y+5);x.fill();
 x.restore();
 x.fillStyle='rgba(29,33,64,.85)';x.fillRect(6,6,348,22);x.fillStyle='#fff';x.font='bold 12px system-ui';x.fillText('≈ Nadando'+(wp.y>62*C?' · '+NOME_TRECHO[trecho(Math.floor(wp.x/C))]:''),12,21);
}
const mundoG=mundo;
mundo=function(){
 if(dialogo){hx=0;dy_=0}
 if(voando||dentro)nadando=false;
 nadando?aguas():mundoG();
};
const conversaG=conversa;
conversa=function(n){
 if(n.id!=='noel')return conversaG(n);
 if(J.jingle)return fala(n.nome,['Então você ouviu o sino de perto! Feliz aventura, o ano inteiro.']);
 if(!J.time.some(m=>nada_(m.id))){const id=GER===1?'q_4_0':'zf2_0';return fala(n.nome,['Sem um nadador ninguém atravessa este lago.',`Leve este ${S[id][0]}. Ele nada como ninguém!`],()=>{J.time.push(novo(id,Math.max(8,J.time[J.at].nv-2)));J.vistos[id]=1;J.missoes.noel={base:0,ok:true};salva();botoes();msg(`${S[id][0]} entrou no time. Perto da água, toque em Nadar.`)})}
 fala(n.nome,['Do outro lado do lago, lá no canto mais distante, um sino toca sozinho.','Procure uma rocha com uma fresta escura. E leve Quabolls!']);
};
/* sobre o lago e as grutas há nevasca: não se voa */
const LIMITE_VOO=58*C;
const montarG=montar;
montar=function(){if(!voando&&(nadando||wp.y>LIMITE_VOO))return msg(nadando?'Saia da água antes de montar.':'Uma nevasca encantada impede o voo sobre o lago e as grutas.');montarG()};
const vooG=voo;
voo=function(){vooG();if(wp.y>LIMITE_VOO){wp.y=LIMITE_VOO;destino=null;if(t%60===0)msg('A nevasca sobre o lago não deixa passar voando.')}};
const viagemG=viagem;
viagem=function(){if(J&&!dentro&&wp.y>LIMITE_VOO)return msg('Daqui não dá para voar. Volte ao norte do lago.');viagemG()};

/* ---------- desenho: rochas, pedrinhas e a entrada escondida ---------- */
function pedra(a,b,w,h,c1,c2){x.fillStyle=c1;x.beginPath();x.moveTo(a,b+h);x.lineTo(a+w*.12,b+h*.3);x.lineTo(a+w*.45,b);x.lineTo(a+w*.82,b+h*.2);x.lineTo(a+w,b+h);x.closePath();x.fill();x.fillStyle=c2;x.beginPath();x.moveTo(a+w*.45,b);x.lineTo(a+w*.82,b+h*.2);x.lineTo(a+w*.6,b+h*.55);x.closePath();x.fill()}
const mapaG=desenhaMapa;
desenhaMapa=function(cx,cy){
 mapaG(cx,cy);
 for(let j=Math.max(83,Math.floor(cy/C));j<=(cy+400)/C&&j<H;j++)for(let i=Math.floor(cx/C);i<=(cx+360)/C&&i<W;i++){const k=mapa[j][i],g=regiaoEm(i,j),a=i*C,b=j*C;if(!g||!'Tg'.includes(k))continue;
  x.fillStyle=g.chao[(i+j)%2];x.fillRect(a,b,C,C);
  if(k==='T')pedra(a,b+2,C,28,g.arv[0],g.arv[1]);
  else for(let n=0;n<3;n++)pedra(a+2+n*9,b+12+(n*7+i*3)%10,9,8,'#8d8478','#c9c0b0');
  if(SANT.has(i+','+j)&&(t+i*9)%60<30){x.fillStyle='#ffe66d';x.fillRect(a+13,b+6,4,4)}
 }
 for(const c of casas)if(c.t==='sino'){const a=c.i*C,b=c.j*C;pedra(a-8,b-22,100,82,'#6b6f7c','#8b90a0');pedra(a+66,b-8,92,68,'#5c606c','#7c8190');pedra(a+40,b-2,70,62,'#737886','#959bab');
  x.fillStyle='#15111f';x.beginPath();x.ellipse(c.di*C+15,c.dj*C+24,9,15,.2,0,7);x.fill();
  if((t%150)<50){x.fillStyle='#ffd45c';x.font='14px system-ui';x.fillText('♪',c.di*C+22,c.dj*C+4-(t%150)/3)}}
};
const fundoN=fundo;
fundo=function(cam){
 const g=B&&!B.fila&&regiao();
 if(B&&(nadando||dentro?.t==='sino'||g?.camara!==undefined)){
  const agua=nadando,gr=x.createLinearGradient(0,0,0,CHAO);gr.addColorStop(0,agua?'#5f6fd0':'#120e1c');gr.addColorStop(1,agua?'#cdeefa':g?.chao?.[0]||'#3a3050');x.fillStyle=gr;x.fillRect(-9,-9,378,418);
  if(agua){x.fillStyle='#2f86cc';x.fillRect(-9,CHAO-6,378,110);x.strokeStyle='#8fd3ff';x.lineWidth=2;for(let n=0;n<6;n++){x.beginPath();for(let a=-9;a<370;a+=12)x.lineTo(a,CHAO+6+n*16+Math.sin(a/22+t/14+n)*3);x.stroke()}}
  else{for(let n=0;n<8;n++){pedra(n*50-20,CHAO-70-(n*31)%60,70,80+(n*31)%60,'#2a2436','#3a3348');x.fillStyle='#2a2436';x.beginPath();x.moveTo(n*52,0);x.lineTo(n*52+14,30+(n*23)%40);x.lineTo(n*52+28,0);x.fill()}x.fillStyle='#4a4258';x.fillRect(-9,CHAO,378,110)}
  return;
 }
 fundoN(cam);
};

/* ---------- som simples ---------- */
let som_=null;
function tom(freq,dur=.22,tipo='triangle',atraso=0){
 try{som_??=new(window.AudioContext||window.webkitAudioContext)();som_.resume?.();const o=som_.createOscillator(),g=som_.createGain(),i=som_.currentTime+atraso;o.type=tipo;o.frequency.value=freq;g.gain.setValueAtTime(.0001,i);g.gain.exponentialRampToValueAtTime(.18,i+.02);g.gain.exponentialRampToValueAtTime(.0001,i+dur);o.connect(g);g.connect(som_.destination);o.start(i);o.stop(i+dur+.05)}catch(e){}
}

/* ---------- puzzle dos sinos: 3 rodadas (4, 5 e 6 toques) ---------- */
const SINOS=[['Vermelho','#e0403f','●',523],['Verde','#2f9a55','▲',659],['Azul','#3b7fd9','■',784],['Dourado','#d9a31f','★',988]];
let pz=null;
// depois de um erro, nenhuma posição repete a sequência anterior
const novaSeq=(n,velha=[])=>Array.from({length:n},(_,i)=>{const op=[0,1,2,3].filter(v=>v!==velha[i]);return escolhe(op)});
function painelSinos(){
 pz={rodada:0,seq:novaSeq(4,pz?.seq),pos:0,mostrando:true};
 abre(`<h2>Os sinos antigos</h2><p id="pi" aria-live="polite">Observe a ordem.</p><div class="g">${SINOS.map(([n,c,s],k)=>`<button data-s="${k}" style="background:${c};border-color:#fff;height:78px;font-size:26px;color:#fff">${s}<br><small style="font-size:13px">${n}</small></button>`).join('')}</div><p><button id="ver">Começar</button> <button id="v">Sair</button></p>`);
 $('v').onclick=fecha;
 $('janela').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>toca(+b.dataset.s));
 $('ver').onclick=()=>{$('ver').hidden=true;mostraSeq()};
}
function acende(k,ms=380){const b=$('janela').querySelector(`[data-s="${k}"]`);if(!b)return;b.style.filter='brightness(1.9)';b.style.transform='scale(1.08)';b.style.boxShadow=`0 0 24px ${SINOS[k][1]}`;tom(SINOS[k][3],ms/1000);setTimeout(()=>{b.style.filter=b.style.transform=b.style.boxShadow=''},ms)}
function mostraSeq(){
 const p=pz;p.mostrando=true;p.pos=0;if(!$('pi'))return;$('pi').textContent=`Rodada ${p.rodada+1} de 3: memorize os ${p.seq.length} toques...`;
 p.seq.forEach((k,i)=>setTimeout(()=>{if(pz===p&&$('pi'))acende(k)},600+i*620));
 setTimeout(()=>{if(pz===p&&$('pi')){p.mostrando=false;$('pi').textContent='Sua vez! Repita a ordem.'}},600+p.seq.length*620);
}
function toca(k){
 const p=pz;if(!p||p.mostrando||!$('pi'))return;
 acende(k,220);
 if(k!==p.seq[p.pos]){
  p.mostrando=true;tom(140,.45,'sawtooth');tom(100,.5,'sawtooth',.12);const j=$('janela');j.style.background='rgba(150,20,30,.96)';j.animate?.([{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'translateX(0)'}],{duration:220,iterations:2});setTimeout(()=>j.style.background='',650);
  $('pi').textContent='✖ Errou! Os sinos mudaram a sequência. Voltando à rodada 1...';p.rodada=0;p.seq=novaSeq(4,p.seq);setTimeout(()=>{if(pz===p)mostraSeq()},1300);return}
 if(++p.pos<p.seq.length){$('pi').textContent=`✔ ${p.pos} de ${p.seq.length}`;return}
 p.mostrando=true;SINOS.forEach((s,i)=>tom(s[3],.3,'triangle',.15+i*.09));
 if(++p.rodada<3){$('pi').textContent='✔ Rodada completa!';p.seq=novaSeq(4+p.rodada);setTimeout(()=>{if(pz===p)mostraSeq()},1100);return}
 $('pi').textContent='✨ Os sinos ressoam juntos!';J.sino=1;perto=false;salva();setTimeout(()=>{if(pz===p){pz=null;fecha();msg('A parede se abriu! Há uma passagem secreta no fundo da caverna.')}},1200);
}
/* a caverna e a câmara secreta */
function lutaJingle(){
 proximo=idJ();batalha();
 if(B){B.ini.nv=25;B.ini.hp=maxhp(B.ini);msg('✹ Jingle Bell, o Extra Mítico, apareceu! Enfraqueça-o e use uma Quaboll.')}
}
const interiorG=interior;
interior=function(){
 const c=dentro;if(c.t!=='sino')return interiorG();
 wp.x=lim(wp.x+hx*3,45,315);wp.y=lim(wp.y+dy_*3,J.sino?140:215,372);
 x.fillStyle='#2a2438';x.fillRect(0,0,360,400);
 x.fillStyle='#171322';x.fillRect(0,0,360,120);x.fillRect(0,0,30,400);x.fillRect(330,0,30,400);
 for(let n=0;n<9;n++){x.fillStyle='#171322';x.beginPath();x.moveTo(n*42,118);x.lineTo(n*42+16,128+(n*19)%34);x.lineTo(n*42+32,118);x.fill()}
 for(const a of[52,308]){x.fillStyle='#e8ddc8';x.fillRect(a-4,240,8,22);x.fillStyle='rgba(255,190,70,.18)';x.beginPath();x.arc(a,232,30+Math.sin(t/5+a)*3,0,7);x.fill();x.fillStyle='#ffb02e';x.beginPath();x.ellipse(a,233,4,7+Math.sin(t/4+a),0,0,7);x.fill()}
 if(J.sino){const gr=x.createRadialGradient(180,130,8,180,130,95);gr.addColorStop(0,'#fff0b0');gr.addColorStop(1,'rgba(255,200,80,0)');x.fillStyle=gr;x.fillRect(80,30,200,200);x.fillStyle='rgba(255,255,255,.8)';for(let n=0;n<16;n++)x.fillRect(95+(n*47)%170+Math.sin(t/20+n)*6,(n*29+t)%150+40,3,3)}
 else{pedra(120,60,120,85,'#3a3348','#4a4258');x.fillStyle='#59616d';x.fillRect(112,185,136,14);SINOS.forEach(([,cor],k)=>{const a=130+k*33,o=Math.sin(t/14+k)*2;x.fillStyle=cor;x.beginPath();x.moveTo(a-11,185);x.quadraticCurveTo(a-10,162+o,a,162+o);x.quadraticCurveTo(a+10,162+o,a+11,185);x.fill();x.fillStyle='#ffe9a8';x.fillRect(a-2,184,4,4)})}
 x.fillStyle='#e04b4b';x.fillRect(150,378,60,22);
 x.fillStyle='#fff';x.font='bold 15px system-ui';x.textAlign='center';x.fillText(J.sino?'Câmara dos Sinos':'Caverna dos Sinos',180,24);x.textAlign='left';
 if(J.sino){if(!J.jingle)bicho(x,idJ(),180,152,27);else{x.fillStyle='#ffe9a8';x.font='12px system-ui';x.textAlign='center';x.fillText('O sino agora toca com você.',180,150);x.textAlign='left'}}
 for(const p of Object.values(outros))if(p.d===c.n+1)outro(p);
 eu(wp.x,wp.y,!!(hx||dy_));
 const agora=J.sino?(!J.jingle&&wp.y<200&&Math.abs(wp.x-180)<60):(wp.y<240&&Math.abs(wp.x-180)<75);
 if(agora&&!perto){perto=true;J.sino?fala(CORJ,['Jing... jing! Ho ho ho!','Poucos cruzam o lago e escutam os sinos. Mostre o seu coração!'],lutaJingle):painelSinos();return}
 if(!agora&&wp.y>250)perto=false;
 if(wp.y>=370&&Math.abs(wp.x-180)<32){wp={x:c.di*C+15,y:(c.dj+1)*C+12};dentro=null;msg('Você saiu.')}
};

/* ---------- Jingle Bell ---------- */
function desenhaJingle(c,px,py,r,f,branco){
 const s=r/40,salto=Math.abs(Math.sin(t/13))*4,balanco=Math.sin(t/9)*.16;
 const P=(d,cor,linha=1)=>{c.fillStyle=branco?'#fff':cor;c.fill(pt(d));if(linha)c.stroke(pt(d))};
 c.save();c.translate(px,py);c.scale(f*s,s);c.lineJoin='round';c.lineCap='round';c.lineWidth=2.6;c.strokeStyle='#1b1a2e';
 P(E2(0,50,30,5),'rgba(0,0,0,.22)',0);c.translate(0,-salto);
 P('M14-6C40-16 52 8 44 26C36 38 18 34 14 22Z','#8a5a30');P('M26-12L40-16L44-2L30 2Z','#2f9a55');c.beginPath();c.moveTo(33,-14);c.lineTo(37,0);c.stroke();
 P('M-20 36L-24 48L-6 48L-6 36ZM6 36L6 48L24 48L20 36Z','#2a2a36');
 P('M-20-2C-32 10-32 30-24 40C-8 46 8 46 24 40C32 30 32 10 20-2C8-8-8-8-20-2Z','#d9262f');
 P('M-25 37C-8 45 8 45 25 37L27 43C8 51-8 51-27 43Z','#fff8ee');
 P(O(0,22,13),'#cfd6e2');P('M-13 22L13 22','#8a93a6');c.beginPath();c.arc(0,29,3.5,0,7);c.fillStyle='#1b1a2e';c.fill();P('M-7 17Q0 13 7 17','rgba(0,0,0,0)');
 for(const l of[-1,1]){c.save();c.translate(l*24,8);c.rotate(l*Math.sin(t/11)*.18);P(E2(l*7,7,8,7),'#aeb6c6');P(E2(l*2,1,7,5),'#fff8ee');c.restore()}
 P('M-19-18C-19-34 19-34 19-18C19-4-19-4-19-18Z','#f2c9a0');
 c.save();c.translate(0,-6);c.scale(1,1+Math.sin(t/5)*.05);P('M-21-8C-28 4-16 10-12 6C-12 18 0 16 0 12C0 16 12 18 12 6C16 10 28 4 21-8C12 0 6-6 0-2C-6-6-12 0-21-8Z','#fff8ee');P('M-6 4Q0 12 6 4Q0 7-6 4Z','#ffb02e',0);c.restore();
 P(O(0,-13,4.5),'#ff8a6a');
 for(const a of[-8,8]){if((t%160)<7){c.beginPath();c.moveTo(a-4,-20);c.lineTo(a+4,-20);c.stroke()}else{P(E2(a,-20,3,4),'#1b1a2e',0);P(O(a-1,-22,1.2),'#fff',0)}}
 P('M-22-28C-20-48 0-56 16-48C28-42 34-30 38-22L28-24C22-34 16-36 20-28Z','#d9262f');
 P('M-23-31C-8-36 8-36 23-31L22-24C8-29-8-29-22-24Z','#fff8ee');
 c.save();c.translate(36,-23);c.rotate(balanco*2.2);P('M-8 14C-8 2-5-1 0-1C5-1 8 2 8 14Z','#ffd23f');P(O(0,16,3),'#b98a1f');c.restore();
 P('M-10-38L-2-44L2-36L-6-34Z','#2f9a55');P(O(-1,-36,2.5),'#ff3b3b',0);P(O(-7,-36,2.5),'#ff3b3b',0);
 for(let n=0;n<6;n++){const a=t/38+n*1.047,ex=Math.cos(a)*47,ey=Math.sin(a)*30+4;if(n%2){c.strokeStyle='#dff6ff';c.lineWidth=1.8;for(let k=0;k<3;k++){c.beginPath();c.moveTo(ex-4*Math.cos(k*1.047),ey-4*Math.sin(k*1.047));c.lineTo(ex+4*Math.cos(k*1.047),ey+4*Math.sin(k*1.047));c.stroke()}}else{c.fillStyle='#ffb02e';c.beginPath();c.ellipse(ex,ey,2.4,4+Math.sin(t/4+n),0,0,7);c.fill()}}
 if(t%110<34){c.strokeStyle='rgba(255,210,70,.9)';c.lineWidth=2;const o=(t%110)/2;for(const l of[-1,1]){c.beginPath();c.arc(l*30,-16,12+o,l<0?2.4:-.7,l<0?3.9:.8);c.stroke()}}
 c.restore();
}
const bichoN=bicho;bicho=function(c,id,px,py,r,f=1,branco){isJ(id)?desenhaJingle(c,px,py,r,f,branco):bichoN(c,id,px,py,r,f,branco)};
const forteN=forte;forte=id=>isJ(id)||forteN(id);
const atrN=atr;atr=id=>isJ(id)?{atq:114,def:112,vel:72}:atrN(id);
const golpeN=golpeDe;golpeDe=id=>isJ(id)?{nome:'Trenó de Aço',ef:'area',tp:'metal'}:golpeN(id);
const fichaN=ficha;ficha=id=>isJ(id)?{jeito:'generoso e brincalhão',historia:'Jingle Bell guarda a Caverna dos Sinos, além do Lago Estrelado. Ele aparece o ano inteiro para quem decifra os sinos.',hab:`Sino Cortante · Chaminé Ardente · Trenó de Aço (${TXT.area})`,...atr(id)}:fichaN(id);
const ataN=ataca;
ataca=function(especial){
 const antes=B?.tiros.length;ataN(especial);
 if(B&&B.tiros.length>antes&&isJ(J.time[J.at].id)){msg(`Jingle Bell usou ${especial?'Chaminé Ardente':'Sino Cortante'}!`);tom(988,.18);tom(1319,.22,'triangle',.08)}
};
const projN=projetil;
projetil=function(s){
 if(!isJ(s.meu?J.time[J.at].id:B.ini.id))return projN(s);
 x.save();x.translate(s.x,s.y);x.scale(s.r/10,s.r/10);x.lineWidth=1.6;x.strokeStyle='#1b1a2e';x.shadowColor='#ffd23f';x.shadowBlur=14;
 if(s.tp==='fogo'){x.rotate(t/7);x.fillStyle='#d9262f';x.fillRect(-9,-9,18,18);x.strokeRect(-9,-9,18,18);x.fillStyle='#ffd23f';x.fillRect(-2,-9,4,18);x.fillRect(-9,-2,18,4)}
 else{x.rotate(Math.sin(t/3)*.5);x.fillStyle=s.tp==='metal'?'#cfd6e2':'#ffd23f';x.fill(pt('M-10 8C-10-6-5-11 0-11C5-11 10-6 10 8Z'));x.stroke(pt('M-10 8C-10-6-5-11 0-11C5-11 10-6 10 8Z'));x.fill(pt(O(0,10,3)))}
 x.restore();if(t%3===0)parts.push({x:s.x,y:s.y,vx:Math.random()*2-1,vy:Math.random()*2-1,v:16,k:['#fff','#ff3b3b','#ffd23f'][t%9/3|0]});
};
const venceuN=venceu;
venceu=function(){const ej=B&&isJ(B.ini.id)&&!B.fila;venceuN();if(ej&&!J.jingle)msg('Jingle Bell recuou para a câmara. Volte e capture-o com uma Quaboll.')};

/* ---------- botões permanentes: Nadar e Servidores ---------- */
const botoesG=botoes;
botoes=function(){
 botoesG();if(dialogo||modo==='batalha')return;
 const poe=(n,f)=>{const b=document.createElement('button');b.textContent=n;b.onpointerdown=e=>{e.preventDefault();f()};b.onkeydown=e=>{if(e.key==='Enter')f()};$('acoes').append(b)};
 if(J&&!nadando&&!voando&&!dentro&&J.time.some(m=>nada_(m.id)))poe('Nadar',nadar);
 poe('Servidores',()=>{if(modo==='mundo')tenta(servidores)});
};
