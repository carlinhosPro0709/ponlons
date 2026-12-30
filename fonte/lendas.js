/* ===== seis Extra Míticos: três por geração, cada um com seu jeito de ser encontrado ===== */
// d = desenho em camadas [caminho, cor, parte]; parte: '~' asa, '^' cauda, '*' energia
const LENDAS={
rairuzen:{ger:1,nome:'Rairuzen',tipos:['raio'],atr:{atq:122,def:104,vel:112},golpes:['Presa Voltaica','Corrente Celeste','Tormenta de Rairuzen'],ef:'paralisa',
 jeito:'altivo e veloz como um raio',historia:'Rairuzen dorme dentro das nuvens dos Picos Azuis. Só três para-raios antigos, acesos na ordem certa, o fazem descer.',
 olhos:[[-24,-24],[-13,-26]],
 d:[['M18 30C46 36 52 10 36 2C24 -4 30 -20 46 -22C36 -34 14 -24 20 -6C24 8 36 14 26 20Z','#ffd91f','^'],['M46 -22L58 -34L50 -20L60 -18L44 -12Z','#fff7a8','*'],['M-30 44C-46 24 -10 22 -12 6C-14 -4 -24 -6 -30 -14L-6 -18C10 -4 12 14 2 26C-6 34 4 40 22 28L32 40C10 52 -18 52 -30 44Z','#2b4fd1'],['M-22 40C-28 30 -4 26 -4 14L2 18C4 28 -12 30 -8 40Z','#8fe9ff','*'],['M-38 -18C-40 -38 -10 -42 -4 -24C-2 -12 -16 -8 -26 -10C-36 -10 -46 -8 -46 -14Z','#3b63e8'],['M-20 -36L-30 -56L-14 -44L-8 -58L-6 -34Z','#ffd91f','*'],['M-6 -26L14 -38L6 -22L20 -20L-4 -14Z','#ffd91f','*'],['M-42 -12L-52 -4L-40 -8M-30 -8L-34 2L-26 -6','#8fe9ff','*']]},
suicuve:{ger:1,nome:'Suicuve',tipos:['gelo','agua'],atr:{atq:112,def:122,vel:100},golpes:['Estilhaço Polar','Onda Cristalina','Aurora de Suicuve'],ef:'congela',
 jeito:'sereno e elegante',historia:'Suicuve caminha sobre o Lago Estrelado. Dizem que aparece numa ilha para quem já provou coragem em três ginásios.',
 olhos:[[-27,-20]],
 d:[['M14 4C44 -26 58 6 44 34C44 14 34 12 22 22Z','#8fe0ff','^'],['M20 8C52 -4 58 22 56 44C48 26 36 28 22 26Z','#e8fbff','^'],['M-18 20L-22 48L-14 48L-8 24ZM14 24L16 48L24 48L22 18Z','#2f7fb8'],['M-24 4C-22 -8 20 -10 28 8C32 26 6 32 -10 28C-22 24 -26 14 -24 4Z','#4fb8e0'],['M-12 26L-14 48L-6 48L0 28ZM24 22L30 48L38 48L32 14Z','#5ccbee'],['M-24 6C-30 -8 -28 -20 -22 -26L-8 -12L-6 8Z','#4fb8e0'],['M-38 -18C-36 -34 -16 -36 -12 -22C-10 -12 -20 -8 -28 -10L-42 -12Z','#7fd6f2'],['M-24 -30L-20 -54L-13 -34L-2 -48L-8 -24Z','#e8fbff','*'],['M-6 -6L2 -20L6 -4L16 -16L16 2L28 -6L22 10Z','#e8fbff','*'],['M-16 6C-6 16 8 14 18 4C10 20 -8 22 -16 6Z','#ffffff']]},
guara:{ger:1,nome:'Guará',tipos:['veloz','fogo'],atr:{atq:124,def:96,vel:128},golpes:['Bote Relâmpago','Mordida Incandescente','Corrida de Fogo'],ef:'queima',
 jeito:'leal, inquieto e muito rápido',historia:'Guará corre pelos Campos Vulcânicos. Só quem vence a corrida das chamas consegue alcançá-lo.',
 olhos:[[-31,-17]],rapido:true,
 d:[['M24 6C42 -16 62 -22 58 -2C54 -10 48 -6 46 0C58 4 50 20 30 18Z','#ff8a1f','^*'],['M-14 14L-30 34L-38 46L-30 48L-20 36L-4 22ZM18 16L30 32L24 46L32 48L40 32L30 10Z','#2a1c22'],['M-22 0C-10 -10 18 -6 30 4C34 16 24 24 10 20C0 16 -8 22 -18 20C-24 14 -26 6 -22 0Z','#d9502a'],['M-20 16L-22 34L-18 48L-10 48L-12 34L-6 20ZM12 18L12 34L4 46L12 48L22 34L26 16Z','#3a2630'],['M-34 -20L-32 -44L-22 -28L-12 -42L-12 -20C-10 -8 -18 -2 -26 -4L-48 -6L-46 -14Z','#e8612e'],['M-48 -6L-30 -8L-28 -2L-42 -1Z','#fff1d6'],['M-16 -26L2 -34L-4 -22L12 -22L0 -12L12 -6L-12 -6Z','#ffc02e','*'],['M-22 6C-16 16 -6 16 0 10C-4 20 -16 22 -22 6Z','#fff1d6']]},
zjiogra:{ger:2,nome:'Jiogra',tipos:['agua','psiquico'],atr:{atq:116,def:128,vel:70},golpes:['Canto Abissal','Maré Mental','Oceano Sonhado'],ef:'paralisa',
 jeito:'gentil, imensa e sábia',historia:'Jiogra é uma baleia mística que sonha no fundo do lago. Ela sobe perto de uma ilha para quem tem três insígnias.',
 olhos:[[-28,2]],
 d:[['M28 6C40 -4 40 -22 52 -26C50 -16 54 -12 62 -12C56 -2 48 -2 44 0C44 14 38 22 28 24Z','#3a4fb8','^'],['M-50 6C-50 -28 -10 -36 16 -22C34 -12 38 8 30 24C12 44 -46 40 -50 6Z','#4a63d4'],['M-48 12C-30 26 6 28 28 18C16 40 -38 40 -48 12Z','#d9e6ff'],['M-40 24L4 30M-34 31L-2 36','#7f93d8'],['M-8 24C-2 40 14 46 24 44C14 36 12 30 10 22Z','#3a4fb8','~'],['M-18 -24L-10 -40L-4 -25Z','#ff8ad8','*'],['M-12 -46a5 5 0 1 0 6 0Z','#ff8ad8','*'],['M2 -18L8 -10L2 -2L-4 -10Z','#ff8ad8','*'],['M-34 -28C-38 -40 -30 -46 -28 -36C-26 -46 -18 -40 -22 -28','#bfeaff','*']]},
zquasar:{ger:2,nome:'Quasar',tipos:['dragao','voador'],atr:{atq:128,def:108,vel:114},golpes:['Cauda de Cometa','Vendaval Sideral','Pulso Quasar'],ef:'area',
 jeito:'silencioso e cósmico',historia:'Quasar é uma serpente celeste feita de noite. Três fragmentos de estrela o chamam de volta ao Céu dos Dragões.',
 olhos:[[-31,-28],[-21,-29]],
 d:[['M-2 0C-30 -42 -54 -34 -58 -16C-46 -22 -40 -14 -38 -8C-30 -16 -26 -6 -22 0C-18 -8 -10 -6 -2 0Z','#8a7bff','~'],['M4 0C32 -46 58 -38 62 -18C50 -26 44 -18 42 -10C34 -18 30 -8 26 -2C22 -10 12 -8 4 0Z','#8a7bff','~'],['M14 40C40 50 62 30 50 16C44 8 30 12 34 22C36 26 42 24 42 20C48 28 34 38 20 28Z','#2a2a7a','^'],['M-30 -16C-10 -20 16 -6 8 12C2 24 -30 20 -28 34C-26 46 4 48 22 32L28 40C6 58 -40 56 -42 36C-44 18 -6 16 -8 8C-8 0 -22 -2 -32 -4Z','#3a3aa8'],['M-44 -20C-48 -42 -18 -46 -12 -28C-10 -16 -22 -10 -34 -12L-50 -10Z','#4a48c4'],['M-24 -40L-20 -58L-14 -42L0 -50L-10 -34Z','#ffd76a','*'],['M-34 36L-30 30L-26 36L-30 42ZM-4 12L0 6L4 12L0 18ZM14 40L18 34L22 40L18 46Z','#7ff0ff','*'],['M-52 -38a20 7 0 1 0 40 0a20 7 0 1 0 -40 0','#ffd76a','*']]},
zkrique:{ger:2,nome:'Krique',tipos:['terra','fogo'],atr:{atq:126,def:130,vel:52},golpes:['Pisão Tectônico','Fenda de Magma','Despertar Ancestral'],ef:'escudo',
 jeito:'antigo, pesado e protetor',historia:'Krique é um colosso de seis patas que carrega um vulcão nas costas. Acorda quando quatro braseiros voltam a arder.',
 olhos:[[-35,6],[-24,5]],
 d:[['M34 18L56 30L50 36L60 44L36 36Z','#6b4a38','^'],['M-30 24L-36 48L-20 48L-16 30ZM-4 30L-6 48L10 48L10 30ZM22 26L26 48L42 48L36 20Z','#4a3228'],['M-34 24C-34 -8 34 -14 42 20C30 38 -20 40 -34 24Z','#8a5a3c'],['M-18 -4L-8 -36L8 -40L22 -4Z','#5a4038'],['M-8 -36L-4 -28L0 -34L4 -28L8 -40C4 -44 -4 -42 -8 -36Z','#ff7a1a','*'],['M-6 -44C-14 -56 0 -58 -2 -50C4 -62 16 -52 8 -44Z','#ffc02e','*'],['M-4 -28L-8 -12L-2 -6M4 -26L12 -10','#ff7a1a','*'],['M-52 4C-52 -16 -26 -20 -18 -4C-16 14 -30 24 -40 22L-52 18Z','#a06a44'],['M-44 -10L-54 -30L-34 -14ZM-28 -14L-18 -32L-20 -8Z','#e8d8b8'],['M-50 16L-44 26L-40 18L-34 26L-30 16Z','#fff1d6'],['M24 -2L32 -18L36 2ZM6 -6L14 -14L18 -2Z','#c9b090']]}};
for(const[id,l]of Object.entries(LENDAS)){const v=[l.nome,...l.tipos];GERACOES[l.ger].S[id]=v;if(l.ger===GER)S[id]=v;if(l.ger===2)S2[id]=v;RARIDADE[id]='x'}
const ehLenda=id=>Object.hasOwn(LENDAS,id);
function desenhaLenda(c,id,px,py,r,f,branco){
 const l=LENDAS[id],s=r/38,corre=l.rapido?Math.sin(t/4):0;
 c.save();c.translate(px,py);c.scale(f*s,s);c.lineJoin='round';c.lineCap='round';c.lineWidth=2.4;c.strokeStyle='#1b1a2e';
 c.fillStyle='rgba(0,0,0,.2)';c.fill(pt(E2(0,49,34,5)));
 c.translate(l.rapido?corre*3:0,l.ger===2&&id==='zquasar'?Math.sin(t/12)*5-4:-Math.abs(Math.sin(t/(l.rapido?6:14)))*(l.rapido?5:2.5));
 if(l.rapido){c.save();c.strokeStyle='rgba(255,170,60,.8)';for(let n=0;n<3;n++){const o=(t*4+n*19)%34;c.beginPath();c.moveTo(34+o,-6+n*14);c.lineTo(48+o,-6+n*14);c.stroke()}c.restore()}
 for(const[d,cor,parte='']of l.d){const p=pt(d),linha=/^M[^Z]*$/.test(d);c.save();
  if(parte.includes('~'))c.scale(1+Math.sin(t/7)*.07,1+Math.sin(t/7)*.09);
  if(parte.includes('^'))c.rotate(Math.sin(t/(l.rapido?6:13))*.08);
  if(parte.includes('*'))c.scale(1+Math.sin(t/4+d.length)*.03,1+Math.sin(t/5+d.length)*.03);
  if(linha){c.strokeStyle=branco?'#fff':cor;c.lineWidth=2.6;c.stroke(p)}else{c.fillStyle=branco?'#fff':cor;c.fill(p);c.stroke(p)}
  c.restore()}
 for(const[a,b]of l.olhos){c.fillStyle='#fff';c.beginPath();c.ellipse(a,b,4,(t%170)<6?.8:4.6,0,0,7);c.fill();c.stroke();if((t%170)>=6){c.fillStyle='#1b1a2e';c.beginPath();c.arc(a-1,b+.5,2.1,0,7);c.fill()}}
 c.restore();
}
const bichoL=bicho;bicho=function(c,id,px,py,r,f=1,branco){ehLenda(id)?desenhaLenda(c,id,px,py,r,f,branco):bichoL(c,id,px,py,r,f,branco)};
const forteL=forte;forte=id=>ehLenda(id)||forteL(id);
const atrL=atr;atr=id=>ehLenda(id)?{...LENDAS[id].atr}:atrL(id);
const golpeL=golpeDe;golpeDe=id=>ehLenda(id)?{nome:LENDAS[id].golpes[2],ef:LENDAS[id].ef,tp:LENDAS[id].tipos[0]}:golpeL(id);
const fichaL=ficha;ficha=function(id){if(!ehLenda(id))return fichaL(id);const l=LENDAS[id];return{jeito:l.jeito,historia:l.historia,hab:`${l.golpes[0]} (${T[l.tipos[0]][0]}) · ${l.golpes[1]} (${T[l.tipos.at(-1)][0]}) · ${l.golpes[2]} (${TXT[l.ef]})`,...atr(id)}};
/* ataques próprios */
const ataL=ataca;
ataca=function(especial){
 const antes=B?.tiros.length;ataL(especial);
 if(!(B&&B.tiros.length>antes))return;const m=J.time[J.at];if(!ehLenda(m.id))return;
 const l=LENDAS[m.id],s=B.tiros.at(-1),i=especial?1:0;s.lenda=m.id;msg(`${l.nome} usou ${l.golpes[i]}!`);tom(especial?660:440,.16,'sawtooth');
};
const assiL=assinatura;
assinatura=function(){const antes=B?.tiros.length;assiL();if(B&&B.tiros.length>antes&&ehLenda(J.time[J.at].id)){B.tiros.at(-1).lenda=J.time[J.at].id;tom(330,.3,'sawtooth');tom(494,.35,'triangle',.1)}};
const projL=projetil;
projetil=function(s){
 if(!s.lenda)return projL(s);const l=LENDAS[s.lenda],cor=T[s.tp][1];
 x.save();x.translate(s.x,s.y);x.shadowColor=cor;x.shadowBlur=16;x.strokeStyle=cor;x.fillStyle=cor;x.lineWidth=3;
 const r=s.r*1.3;
 if(s.lenda==='rairuzen'){for(let k=0;k<3;k++){x.beginPath();x.moveTo(-r*1.6,0);for(let a=1;a<=5;a++)x.lineTo(-r*1.6+a*r*.6,Math.sin(a*9+t+k*3)*r*.6);x.stroke()}}
 else if(s.lenda==='suicuve'){x.rotate(t/8);for(let k=0;k<6;k++){x.rotate(1.047);x.beginPath();x.moveTo(0,0);x.lineTo(0,-r);x.lineTo(4,-r*.6);x.stroke()}}
 else if(s.lenda==='guara'){for(let k=0;k<4;k++){x.globalAlpha=1-k*.22;x.beginPath();x.ellipse(-s.vx*k*2.4,-s.vy*k*2.4,r-k*2,r*.6-k,Math.atan2(s.vy,s.vx),0,7);x.fill()}}
 else if(s.lenda==='zjiogra'){for(let k=0;k<3;k++){x.beginPath();x.arc(0,0,r*.4+((t*1.5+k*7)%r),0,7);x.stroke()}}
 else if(s.lenda==='zquasar'){x.rotate(t/5);for(let k=0;k<2;k++){x.beginPath();x.ellipse(0,0,r*1.3,r*.35,k*1.57,0,7);x.stroke()}x.fillStyle='#fff';x.beginPath();x.arc(0,0,r*.45,0,7);x.fill()}
 else{x.rotate(t/10);x.fillStyle='#8a5a3c';x.beginPath();for(let k=0;k<7;k++){const a=k*.9;x.lineTo(Math.cos(a)*r*(k%2?.7:1.1),Math.sin(a)*r*(k%2?.7:1.1))}x.closePath();x.fill();x.strokeStyle='#ff7a1a';x.stroke()}
 x.restore();if(t%2===0)parts.push({x:s.x,y:s.y,vx:Math.random()*2-1,vy:Math.random()*2-1,v:14,k:cor});
};
/* ---------- onde e como encontrar ---------- */
// alvo e marcas em blocos; o jogo ajusta para o chão livre mais próximo
const ALTARES={
 rairuzen:{insig:2,alvo:[92,8],marcas:[[84,5],[96,3],[88,10]],tipo:'ordem',nome:'Para-raios',dica:'Picos Azuis, a nordeste. Acenda os três para-raios: primeiro o do meio-baixo, depois o da esquerda, por fim o da direita.',ordem:[2,0,1]},
 suicuve:{insig:3,alvo:[60,74],marcas:[],tipo:'altar',nome:'Altar de gelo',dica:'Uma ilha no meio do Lago Estrelado, ao sul. Vá nadando.'},
 guara:{insig:1,alvo:[50,46],marcas:[[44,44],[54,50],[60,44],[48,55],[40,50]],tipo:'corrida',nome:'Braseiro da corrida',dica:'Campos Vulcânicos. Toque o braseiro e passe pelas 5 chamas em 45 segundos.'},
 zjiogra:{insig:3,alvo:[90,68],marcas:[],tipo:'altar',nome:'Pedra do canto',dica:'Uma ilha no leste do Lago Estrelado. Vá nadando.'},
 zquasar:{insig:4,alvo:[92,8],marcas:[[13,6],[93,30],[95,50]],tipo:'colete',nome:'Altar estelar',dica:'Junte três fragmentos de estrela (no Mirante, nas Dunas Elétricas e nas Terras do Crepúsculo) e leve ao Céu dos Dragões.'},
 zkrique:{insig:4,alvo:[64,30],marcas:[[56,26],[72,26],[56,36],[72,36]],tipo:'ordem',nome:'Braseiro ancestral',dica:'Planície de Cinzas. Acenda os braseiros em cruz: cima-esquerda, baixo-direita, cima-direita, baixo-esquerda.',ordem:[0,3,1,2]}};
let chaoCache=null,chaoGer=0,pertoAlt='',corrida=null,ordemFeita=[];
function chaoLivre(){
 if(chaoCache&&chaoGer===GER)return chaoCache;
 const v=new Set(['11,34']),q=[[11,34]],livre=[];
 while(q.length){const[a,b]=q.pop();if(mapa[b][a]==='D')continue;for(const[c,d]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]]){const k=mapa[d]?.[c];if(k&&!v.has(c+','+d)&&!'TH'.includes(k)){v.add(c+','+d);q.push([c,d]);if('.Pgsn'.includes(k))livre.push([c,d])}}}
 chaoGer=GER;return chaoCache=livre;
}
const pertoDe=([i,j])=>chaoLivre().reduce((m,p)=>Math.hypot(p[0]-i,p[1]-j)<Math.hypot(m[0]-i,m[1]-j)?p:m,[11,34]);
const nInsig=()=>listaInsignias().filter(([,ok])=>ok).length;
const temLenda=id=>!!J.lendas?.[id]||tenho(id);
const estadoAlt=id=>{J.altar??={};return J.altar[id]??={frag:[],aceso:false}};
function chamaLenda(id){
 proximo=id;batalha();
 if(B){B.ini.nv=40;B.ini.hp=maxhp(B.ini);msg(`✹ ${LENDAS[id].nome}, Extra Mítico, apareceu! Enfraqueça-o e use uma Quaboll.`)}
}
function lendasNoMundo(){
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400);let tocando='';
 for(const[id,a]of Object.entries(ALTARES)){
  const l=LENDAS[id];if(l.ger!==GER||temLenda(id))continue;
  const e=estadoAlt(id),pontos=[{p:pertoDe(a.alvo),k:-1},...a.marcas.map((m,k)=>({p:pertoDe(m),k}))];
  for(const{p:[i,j],k}of pontos){
   if(k>=0&&((a.tipo==='colete'&&e.frag.includes(k))||(a.tipo==='corrida'&&(!corrida||corrida.ok.includes(k)))||(a.tipo==='ordem'&&e.aceso)))continue;
   const px=i*C+15-cx,py=j*C+15-cy;
   if(px>-30&&px<390&&py>-30&&py<430){
    x.save();x.translate(px,py);x.fillStyle='rgba(255,230,120,.3)';x.beginPath();x.arc(0,0,15+Math.sin(t/8+k)*3,0,7);x.fill();x.font='18px system-ui';x.textAlign='center';
    const aceso=a.tipo==='ordem'&&ordemFeita.includes(id+k);
    x.fillText(k<0?'🗿':a.tipo==='colete'?'⭐':a.tipo==='corrida'?'🔥':id==='rairuzen'?(aceso?'⚡':'🗼'):(aceso?'🔥':'🪨'),0,6);x.restore()}
   if(!voando&&Math.hypot(i*C+15-wp.x,j*C+15-wp.y)<22){tocando=id+':'+k;if(pertoAlt!==tocando){pertoAlt=tocando;tocaAltar(id,a,e,k);return}}
  }
 }
 if(!tocando)pertoAlt='';
 if(corrida){const s=Math.ceil((corrida.fim-Date.now())/1000);if(s<=0){corrida=null;msg('O tempo acabou. Toque o braseiro para correr de novo.')}else{x.fillStyle='rgba(29,33,64,.85)';x.fillRect(6,32,190,20);x.fillStyle='#ffc02e';x.font='bold 12px system-ui';x.fillText(`Corrida: ${s}s · chamas ${corrida.ok.length}/5`,12,46)}}
}
function tocaAltar(id,a,e,k){
 const l=LENDAS[id],tem_=nInsig();
 (J.altarVisto??={})[id]=1;
 if(tem_<a.insig){salva();return fala(a.nome,[`Algo poderoso dorme aqui. Volte com ${a.insig} insígnia${a.insig>1?'s':''} (você tem ${tem_}).`])}
 tom(700+k*90,.2);
 if(a.tipo==='altar')return fala(a.nome,['O chão treme...'],()=>chamaLenda(id));
 if(a.tipo==='colete'){
  if(k>=0){e.frag.push(k);salva();return msg(`⭐ Fragmento de estrela ${e.frag.length}/3${e.frag.length===3?' — leve ao altar estelar.':''}`)}
  return e.frag.length<3?fala(a.nome,[`Faltam ${3-e.frag.length} fragmentos.`,a.dica]):fala(a.nome,['As três estrelas se unem!'],()=>chamaLenda(id))}
 if(a.tipo==='corrida'){
  if(e.aceso)return fala(a.nome,['Guará espera por você!'],()=>chamaLenda(id));
  if(k<0){corrida={fim:Date.now()+45000,ok:[]};return msg('🔥 Valendo! Passe pelas 5 chamas em 45 segundos.')}
  corrida.ok.push(k);if(corrida.ok.length===5){corrida=null;e.aceso=true;salva();return fala('Guará',['(Um uivo atravessa os campos.)'],()=>chamaLenda(id))}return msg(`Chama ${corrida.ok.length}/5!`)}
 if(k<0)return e.aceso?fala(a.nome,['A energia continua aqui.'],()=>chamaLenda(id)):fala(a.nome,[a.dica]);
 const feitas=ordemFeita.filter(v=>v.startsWith(id)).length;
 if(k!==a.ordem[feitas]){ordemFeita=ordemFeita.filter(v=>!v.startsWith(id));tom(120,.4,'sawtooth');return msg('Ordem errada: tudo apagou. Leia a pedra central para ver a pista.')}
 ordemFeita.push(id+k);if(feitas+1<a.marcas.length)return msg(`Aceso ${feitas+1}/${a.marcas.length}.`);
 ordemFeita=ordemFeita.filter(v=>!v.startsWith(id));e.aceso=true;salva();fala(l.nome,['Todos acesos! Algo desperta...'],()=>chamaLenda(id));
}
const mundoL=mundo;
mundo=function(){mundoL();if(J&&modo==='mundo'&&!dentro&&!dialogo&&!nadando)lendasNoMundo();else if(dentro||nadando)pertoAlt=''};
const quadroL=quadro;
quadro=function(){if(J&&t%30===0)for(const m of J.time)if(ehLenda(m.id))(J.lendas??={})[m.id]=1;quadroL()};
function telaLendas(){
 abre(`<button id="v">Voltar</button><h2>Lendas · Geração ${GER}</h2>${Object.entries(ALTARES).filter(([id])=>LENDAS[id].ger===GER).map(([id,a])=>{const visto=temLenda(id)||J.vistos[id];return`<div class="card" style="margin:8px 0">${visto?card(id):'<b style="font-size:30px">?</b><small>✹ Extra Mítico</small>'}<small>${temLenda(id)?'Capturado ✓':`Precisa de ${a.insig} insígnia${a.insig>1?'s':''}.<br>${a.dica}`}</small></div>`}).join('')}`);
 $('v').onclick=menu;
}
const menuL=menu;
menu=function(){menuL();if(!J)return;const g=$('janela').querySelector('.g'),b=document.createElement('button');b.textContent='Lendas';b.onclick=telaLendas;g.insertBefore(b,g.lastElementChild)};
