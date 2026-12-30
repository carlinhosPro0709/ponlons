/* ===== EXPANSÃO 2: mundo 3x, regiões, segredos ===== */
// r:[x,y,largura,altura] em blocos; fam: famílias que vivem ali; chao: 2 tons; mato; árvore
const REG=[
{n:'Vale Congelado',r:[52,0,26,12],fam:[0,2,12],chao:['#eef6ff','#e2eefb'],mato:'#8fc4cf',arv:['#2f6f6a','#eaffff'],nv:18},
{n:'Picos Azuis',r:[78,0,26,12],fam:[10,19],chao:['#cfd8ee','#c3cde8'],mato:'#6f86b8',arv:['#3f5684','#dbe6ff'],nv:24},
{n:'Floresta Antiga',r:[52,12,26,11],fam:[5,18,7],chao:['#4f9a58','#478f50'],mato:'#1f6b3a',arv:['#14532d','#2e7d46'],nv:14},
{n:'Serra de Ferro',r:[78,12,26,11],fam:[6,3,14],chao:['#b9b4ab','#ada89f'],mato:'#7d8590',arv:['#5b626c','#9aa3ae'],nv:20},
{n:'Planalto Radiante',r:[52,23,26,17],fam:[17,5,13],chao:['#f4e7a1','#eddd8e'],mato:'#d9b43a',arv:['#c98f1c','#ffe27a'],nv:18},
{n:'Costa Coral',r:[78,23,26,17],fam:[4,16,11],chao:['#f6d9b0','#f0cfa0'],mato:'#3fb8a0',arv:['#e06a6a','#ff9d8a'],nv:16},
{n:'Pântano Sussurrante',r:[0,40,34,20],fam:[8,1,19],chao:['#6f8a5a','#668152'],mato:'#4a6b2e',arv:['#3d4f2c','#6b7f45'],nv:12},
{n:'Campos Vulcânicos',r:[34,40,34,20],fam:[14,0,10],chao:['#7a5a52','#70514a'],mato:'#c2552d',arv:['#3b2b2b','#ff7a3d'],nv:22},
{n:'Bosque da Aurora',r:[68,40,36,20],fam:[15,9,7,11],chao:['#7d79b8','#736fae'],mato:'#4bb3a7',arv:['#4c3f8f','#c79bff'],nv:26}];
const dentroDe=(r,i,j)=>i>=r[0]&&j>=r[1]&&i<r[0]+r[2]&&j<r[1]+r[3];
const regiaoEm=(i,j)=>REG.find(g=>dentroDe(g.r,i,j));
function regiao(){return dentro?regiaoEm(dentro.i,dentro.j):regiaoEm(Math.floor(wp.x/C),Math.floor(wp.y/C))}
let regiaoNova=()=>!!regiao();
function selvagem(){
 const g=regiao(),k=escolhe(g.fam),sorte=Math.random(),i=sorte<.62?escolhe([0,3,6,8]):sorte<.9?escolhe([1,4,7,9]):escolhe([2,5]);return`q_${k}_${i}`;
}
const batalhaBase=batalha;
batalha=function(fila,lider){const g=regiao();batalhaBase(fila,lider);if(B&&!fila&&g){const nv=Math.max(2,Math.min(g.nv,J.time[J.at].nv+2)-rnd(3));B.ini.nv=nv;B.ini.hp=maxhp(B.ini)}};
/* caminhos e vegetação novos (o mapa antigo continua igual) */
pinta(61,1,2,H-2,'P');pinta(87,1,2,H-2,'P');for(const j of[40,49])pinta(1,j,W-2,1,'T');for(const j of[44,54])pinta(1,j,W-2,1,'P');
pinta(11,39,2,3,'P');pinta(35,39,2,3,'P');pinta(61,39,2,3,'P');pinta(87,39,2,3,'P');pinta(11,48,2,3,'P');pinta(35,48,2,3,'P');pinta(61,48,2,3,'P');pinta(87,48,2,3,'P');
for(const g of REG){const[a,b,w,h]=g.r;for(let n=0;n<Math.floor(w*h/34);n++){const i=a+2+(n*11+b)%(w-5),j=b+2+(n*7+3)%Math.max(1,h-4);
 for(let dj=0;dj<2;dj++)for(let di=0;di<4;di++){const cel=mapa[j+dj]?.[i+di];if(cel==='.')mapa[j+dj][i+di]=n%9===8?'W':'g'}}}
/* cidades */
const CIDADES=[
 {n:'Vila Brisa',x:11,y:33},{n:'Vila Pedra',x:11,y:15},{n:'Vila Brasa',x:35,y:15},{n:'Vila Lua',x:11,y:4},
 {n:'Vila Geada',x:61,y:8,c:[[55,6,'cura'],[65,6,'loja'],[71,6,'casa','Esquimó: o Ginásio de Gelo tem piso escorregadio.']]},
 {n:'Ferrália',x:87,y:15,c:[[81,13,'cura'],[81,17,'loja'],[96,17,'casa','Ferreira: Aço teme Fogo e Terra... e um bom plano.']]},
 {n:'Solária',x:61,y:34,c:[[55,31,'cura'],[65,31,'loja'],[71,31,'casa','Astrônomo: os cristais do ginásio têm uma ordem.']]},
 {n:'Porto Coral',x:87,y:34,c:[[81,31,'cura'],[91,31,'loja'],[96,31,'casa','Pescadora: monte um voador para cruzar o mar de árvores.']]},
 {n:'Vila Junco',x:11,y:54,c:[[5,52,'cura'],[15,52,'loja'],[21,52,'casa','Curandeiro: há clareiras escondidas entre as árvores.']]},
 {n:'Vila Cinza',x:35,y:54,c:[[29,52,'cura'],[39,52,'loja'],[45,52,'casa','Mineiro: o fogo daqui não apaga nunca.']]},
 {n:'Vila Aurora',x:87,y:54,c:[[81,52,'cura'],[91,52,'loja'],[96,52,'casa','Poeta: um Ponlon amigo cresce com as vitórias.']]}];
function constroi(i,j,t,fala,w=3,h=2){const c={i,j,t,fala,w,h,n:casas.length};casas.push(c);pinta(i-1,j,w+2,h+1,'.');pinta(i,j,w,h,'H');c.di=i+(w>>1);c.dj=j+h-1;mapa[c.dj][c.di]='D';mapa[c.dj+1][c.di]='P'}
for(const v of CIDADES)for(const[i,j,t,f]of v.c||[])constroi(i,j,t,f);
/* segredos: uma árvore falsa ('F') dá passagem */
const SEGREDOS=[[70,18],[96,4],[24,47],[76,47]];
SEGREDOS.forEach(([i,j],n)=>{pinta(i-2,j-2,5,5,'T');pinta(i-1,j-1,3,3,'.');mapa[j+2][i]='F';mapa[j+3][i]='.';baus.push({i,j,id:'s'+n,segredo:true})});
[[58,3],[100,8],[75,20],[101,14],[57,37],[100,37],[31,57],[65,57],[101,46],[44,43]].forEach(([i,j],n)=>{mapa[j][i]='.';baus.push({i,j,id:'x'+n})});
const premioBase=premio;
premio=function(id,px,py){premioBase(id,px,py);if(id[0]==='s'){J.quads.ouro+=2;const q=`q_${[18,19,15,7][+id[1]]}_8`;J.time.push(novo(q,15));J.vistos[q]=1;salva();msg(`Área secreta! 2 Master Quaboll e um ${S[q][0]} raro entrou no time.`)}};
/* desenho das regiões */
const mapaBase=desenhaMapa;
desenhaMapa=function(cx,cy){
 mapaBase(cx,cy);
 const i0=Math.floor(cx/C),j0=Math.floor(cy/C);
 for(let j=j0;j<=(cy+400)/C&&j<H;j++)for(let i=i0;i<=(cx+360)/C&&i<W;i++){const k=mapa[j][i],g=regiaoEm(i,j),a=i*C,b=j*C;
  if(k==='F'&&!g){}
  if(!g||'HDWP'.includes(k))continue;
  x.fillStyle=g.chao[(i+j)%2];x.fillRect(a,b,C,C);
  if(k==='g'){x.strokeStyle=g.mato;x.lineWidth=3;x.lineCap='round';for(let n=0;n<4;n++){x.beginPath();x.moveTo(a+4+n*7,b+27);x.quadraticCurveTo(a+2+n*7,b+17,a+7+n*7+Math.sin(t/20+i+n)*3,b+8+n%2*4);x.stroke()}}
  if(k==='T'||k==='F'){x.fillStyle='#6d4c2f';x.fillRect(a+13,b+18,5,12);x.fillStyle=g.arv[0];x.beginPath();x.moveTo(a+15,b-4);x.bezierCurveTo(a+34,b+6,a+34,b+26,a+15,b+24);x.bezierCurveTo(a-4,b+26,a-4,b+6,a+15,b-4);x.fill();x.fillStyle=g.arv[1];x.beginPath();x.moveTo(a+15,b+1);x.quadraticCurveTo(a+6,b+8,a+9,b+16);x.quadraticCurveTo(a+12,b+8,a+15,b+1);x.fill()}
 }
 mapaCasas(cx,cy);
};
const soCasas=()=>{for(const c of casas){const a=c.i*C,b=c.j*C+(c.h-2)*C,w=c.w*C,cor=TC[c.t][0];if(!regiaoEm(c.i,c.j))continue;
 x.fillStyle='#fff1d6';x.fillRect(a+2,b+(c.h>2?-18:20),w-4,c.h>2?78:40);x.fillStyle=cor;x.beginPath();x.moveTo(a-4,b+(c.h>2?-12:28));x.quadraticCurveTo(a+w/2,b-(c.h>2?64:34),a+w+4,b+(c.h>2?-12:28));x.fill();x.strokeStyle='#1b1a2e';x.lineWidth=2;x.stroke();
 x.fillStyle='#7a4a21';x.fillRect(c.di*C+5,c.dj*C+6,20,24);x.fillStyle=c.h>2?'#1b1a2e':'#fff';x.font='bold 11px system-ui';x.textAlign='center';x.fillText(TC[c.t][1],a+w/2,b+(c.h>2?8:18));x.textAlign='left'}};
function mapaCasas(){soCasas();for(const b of baus)if(regiaoEm(b.i,b.j))baudes(b.i*C,b.j*C,J.baus.includes(b.id))}
/* nome do lugar e cidades visitadas */
function rotulo(){
 const i=Math.floor(wp.x/C),j=Math.floor(wp.y/C),g=regiaoEm(i,j),cid=CIDADES.find(v=>Math.abs(v.x-i)<10&&Math.abs(v.y-j)<4);
 J.visit??={'Vila Brisa':1};if(cid&&!J.visit[cid.n]){J.visit[cid.n]=1;salva()}
 const lugar=cid&&g?cid.n:g?g.n:(wp.x>24*C?leste:zonas).find(z=>wp.y/C>=z[0])[1];
 return`${lugar}   Moedas: ${J.moedas}   Insígnias: ${(J.insignia?1:0)+(J.fogo?1:0)+Object.keys(J.ins||{}).length}/5`;
}
/* montaria voadora */
const PLANOS_VOO=['passaro','mariposa','coruja','morcego','dragao'];
let podeVoar=id=>S[id][1]==='voador'||(id.startsWith('q_')&&PLANOS_VOO.includes(infoQ(id).f[0]));
function voador(){return J?.time.find(m=>podeVoar(m.id)&&m.hp>0)}
let destino=null;
function montar(){
 if(modo!=='mundo'||dentro||dialogo)return;
 if(!voando){if(!voador())return msg('Você precisa de um Ponlon voador no time.');voando=true;destino=null;msg(`Voando com ${S[voador().id][0]}! Toque em Pousar para descer.`)}
 else{if(solido(wp.x,wp.y+8)||mapa[Math.floor((wp.y+8)/C)][Math.floor(wp.x/C)]==='D')return msg('Não dá para pousar aqui. Procure chão livre.');voando=false;destino=null;passo=0;msg('Você pousou.')}
 botoes();
}
function voo(){
 const m=voador();if(!m){voando=false;botoes();return}
 let dx=hx,dy=dy_;
 if(destino){const ax=destino.x-wp.x,ay=destino.y-wp.y,d=Math.hypot(ax,ay);if(d<14){wp.x=destino.x;wp.y=destino.y;const n=destino.n;destino=null;voando=false;botoes();msg(`Chegamos em ${n}!`);return}dx=ax/d*1.7;dy=ay/d*1.7}
 if(hx)olha=hx;
 wp.x=lim(wp.x+dx*9,C+10,(W-1)*C-10);wp.y=lim(wp.y+dy*9,C+10,(H-1)*C-20);
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400),alt=34+Math.sin(t/9)*5;
 x.save();x.translate(-cx,-cy);desenhaMapa(cx,cy);
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(wp.x,wp.y+14,20,7,0,0,7);x.fill();
 x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=2;if(dx||dy)for(let n=0;n<4;n++){const o=(t*5+n*17)%50;x.beginPath();x.moveTo(wp.x-dx*(24+o),wp.y-alt+n*9-14-dy*(24+o));x.lineTo(wp.x-dx*(42+o),wp.y-alt+n*9-14-dy*(42+o));x.stroke()}
 /* asas de voo por trás da montaria */
 const bate=Math.sin(t/4)*14;x.fillStyle=T[S[m.id][1]][1];for(const s of[-1,1]){x.beginPath();x.moveTo(wp.x,wp.y-alt);x.quadraticCurveTo(wp.x+s*34,wp.y-alt-30-bate,wp.x+s*46,wp.y-alt-8-bate);x.quadraticCurveTo(wp.x+s*28,wp.y-alt+2,wp.x,wp.y-alt+10);x.fill()}
 bicho(x,m.id,wp.x,wp.y-alt,22,olha<0?-1:1);euSentado(wp.x,wp.y-alt-9);
 x.restore();
 x.fillStyle='rgba(29,33,64,.85)';x.fillRect(6,6,348,22);x.fillStyle='#fff';x.font='bold 12px system-ui';x.fillText('✈ '+rotulo(),12,21);
}
function viagem(){
 J.visit??={'Vila Brisa':1};
 abre(`<button id="v">Voltar</button><h2>Voar até...</h2>${voador()?`<p>Cidades que você já visitou:</p><div class="g">${CIDADES.map((c,n)=>`<button data-v="${n}" ${J.visit[c.n]?'':'disabled'}>${J.visit[c.n]?c.n:'???'}</button>`).join('')}</div>`:'<p>Você precisa de um Ponlon voador no time.</p>'}`);
 $('v').onclick=menu;$('janela').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const c=CIDADES[+b.dataset.v];
  if(dentro){wp={x:dentro.di*C+15,y:(dentro.dj+1)*C+12};dentro=null}fecha();voando=true;destino={x:c.x*C+15,y:c.y*C+15,n:c.n};botoes();msg(`Voando até ${c.n}...`)});
}
