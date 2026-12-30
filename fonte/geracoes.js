/* ===== gerações (pacotes de conteúdo) e raridades ===== */
// Cada geração é um pacote: criaturas, mapa, construções, cidades, treinadores, NPCs e ginásios.
// Para criar uma 3ª: montar o pacote e chamar GERACOES[3]={...}. O prefixo dos ids separa as coleções.
const RAR={c:['Comum','●','#aab4c4'],r:['Raro','◆','#4fb0ff'],l:['Lendário','★','#ffc02e'],m:['Mítico','✦','#e06bff']};
const RARIDADE={}; // id -> 'c' | 'r' | 'l' | 'm' (não altera a força)
const MITICOS1=['q_10_8','q_10_9','q_5_5','q_13_4','q_19_4','q_17_5','q_4_9','q_15_7'];
for(const id of Object.keys(S)){
 let v='c';
 if(id.startsWith('q_')){const i=infoQ(id).i;v=[2,5].includes(i)?'l':[1,4,7,9].includes(i)?'r':'c'}
 else if(id[0]==='e'||/^(chudar|asunfler|plomodov|piero)2?$/.test(id))v='r';
 if(MITICOS1.includes(id))v='m';
 RARIDADE[id]=v;
}
const rar=id=>RAR[RARIDADE[id]||'c'];
const seloR=id=>`<small style="color:${rar(id)[2]};font-weight:700">${rar(id)[1]} ${rar(id)[0]}</small>`;
const cardSem=card;card=(id,extra='')=>cardSem(id,seloR(id)+extra);
const barraBase=barra;barra=function(px,py,m){barraBase(px,py,m);x.fillStyle=rar(m.id)[2];x.font='bold 13px system-ui';x.textAlign='right';x.fillText(rar(m.id)[1],px+145,py+14);x.textAlign='left'};

/* pacote da geração 1 (tudo que já existia) */
const copia=a=>a.map(v=>Array.isArray(v)?v.slice():v);
const foto=()=>({S:{...S},mapa:mapa.map(l=>l.slice()),casas:casas.slice(),baus:baus.slice(),trein:trein.slice(),npcs:npcs.slice(),REG:REG.slice(),CIDADES:CIDADES.slice(),SEGREDOS:copia(SEGREDOS),GIN:{...GIN},SANT:new Set(SANT)});
const SANT=new Set(); // santuários: onde os muito raros aparecem
const GERACOES={};
function troca_(alvo,novo_){alvo.splice(0,alvo.length,...novo_)}
function aplica(p){
 for(const k of Object.keys(S))delete S[k];Object.assign(S,p.S);
 mapa.forEach((l,j)=>troca_(l,p.mapa[j]));
 troca_(casas,p.casas);troca_(baus,p.baus);troca_(trein,p.trein);troca_(npcs,p.npcs);troca_(REG,p.REG);troca_(CIDADES,p.CIDADES);troca_(SEGREDOS,p.SEGREDOS);
 for(const k of Object.keys(GIN))delete GIN[k];Object.assign(GIN,p.GIN);
 SANT.clear();p.SANT.forEach(v=>SANT.add(v));
}
function usaGeracao(n){
 n=GERACOES[n]?n:1;if(n!==GER){GER=n;aplica(GERACOES[n])}
 npcPerto=null;trPerto=null;seq=[];pisou=-1;desliza=[0,0];parts=[];filtro='';pag=0;destino=null;voando=false;
}
const chaveSave=()=>GER===1?'ponlons1':'ponlons_g'+GER;

/* santuários da geração 1 */
for(const g of REG){const i=g.r[0]+g.r[2]-7,j=g.r[1]+g.r[3]-5;for(let b=0;b<2;b++)for(let a=0;a<3;a++)if('.g'.includes(mapa[j+b][i+a])){mapa[j+b][i+a]='g';SANT.add((i+a)+','+(j+b))}}

/* sorteio por raridade */
// chances fixas: a falta de um grupo nunca aumenta a chance dos mais raros
function sorteiaRar(pool,noSant){
 const chance=noSant?[['m',.03],['l',.12],['r',.35]]:[['l',.02],['r',.18]];
 let n=Math.random();
 for(const[k,c]of chance){const l=pool.filter(id=>RARIDADE[id]===k&&!(k==='m'&&tenho(id)));if(l.length&&(n-=c)<0)return escolhe(l)}
 const comuns=pool.filter(id=>RARIDADE[id]==='c'),raros=pool.filter(id=>RARIDADE[id]==='r');return escolhe(comuns.length?comuns:raros.length?raros:pool);
}
const noSantuario=()=>SANT.has(Math.floor(wp.x/C)+','+Math.floor((wp.y+8)/C));
selvagem=function(){
 const g=regiao(),sant=noSantuario();
 const pool=GER===1?g.fam.flatMap(k=>[0,1,2,3,4,5,6,7,8,9].map(i=>`q_${k}_${i}`)):g.sp.concat(sant?g.raros||[]:[]);
 const id=sorteiaRar(pool,sant);
 if(RARIDADE[id]==='l'||RARIDADE[id]==='m')setTimeout(()=>msg(`${rar(id)[1]} Um Ponlon ${rar(id)[0].toUpperCase()} apareceu: ${S[id][0]}!`),50);
 return id;
};
const mapaRar=desenhaMapa;
desenhaMapa=function(cx,cy){
 mapaRar(cx,cy);
 x.fillStyle='#ffe66d';for(const k of SANT){const[i,j]=k.split(',').map(Number),a=i*C,b=j*C;if(a<cx-C||a>cx+360||b<cy-C||b>cy+400)continue;for(let n=0;n<3;n++){const f=(t/9+i*3+j*5+n*2)%6;if(f<4){const px=a+5+n*9,py=b+22-f*4;x.beginPath();x.moveTo(px,py-4);x.lineTo(px+1.5,py);x.lineTo(px,py+4);x.lineTo(px-1.5,py);x.fill()}}}
};

/* joia: vale para qualquer criatura cuja linha pede joia */
const podeJoia=id=>/^(chudar|asunfler|plomodov|piero)$/.test(id)||(id.startsWith('q_')&&EVO[infoQ(id).i]?.[1]==='joia');
const inventarioBase=inventario;
inventario=function(){
 inventarioBase();const h=[...$('janela').querySelectorAll('h3')].find(e=>e.textContent==='Insígnias');
 if(h)h.nextElementSibling.textContent=listaInsignias().filter(([,ok])=>ok).map(([n])=>n).join(', ')||'Nenhuma';
};
const listaInsignias=()=>[...(GER===1?[['Terra',J.insignia],['Fogo',J.fogo]]:[]),...Object.entries(GIN).map(([k,g])=>[g.nome,J.ins?.[k]])];

/* tela de escolha de geração */
function telaGeracao(){
 J=null;
 abre(`<h2>Escolha sua aventura</h2>${Object.entries(GERACOES).map(([n,p])=>`<button data-g="${n}" style="display:block;width:100%;margin:8px 0;padding:14px"><b style="font-size:18px">Geração ${n}</b><br>${p.nome}<br><small>${p.resumo}</small></button>`).join('')}<button id="ols">SERVIDORES (online)</button>`);
 $('ols').onclick=()=>tenta(servidores);
 $('janela').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>comecaGeracao(+b.dataset.g));
}
function comecaGeracao(n){
 usaGeracao(n);try{localStorage.setItem('ponlons_gen',n)}catch(e){}
 J=conserta(carrega());B=null;dentro=null;dialogo=null;wp={x:345,y:1005};
 if(J){fecha();msg(`Geração ${n}. Jogo carregado.`)}else inicio();
}
