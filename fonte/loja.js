/* ===== PONLOJA AMARELA e BICICLETAS ===== */
TC.amarela=['#ffc800','★ PONLOJA','#fff0a8','#c99a00','Ponloja Amarela'];
/* coloca a loja perto da cidade inicial, só sobre chão livre, nas duas gerações */
function poeLoja(mapa_,casas_,ocupados){
 const w=5,h=3,livre=(i,j)=>{for(let b=j;b<=j+h+1;b++)for(let a=i-1;a<=i+w;a++){if(!'.gF'.includes(mapa_[b]?.[a]??'x')||ocupados.some(o=>o.i===a&&o.j===b))return false}return true};
 let melhor=null;
 for(let j=2;j<mapa_.length-6;j++)for(let i=2;i<mapa_[0].length-8;i++){const d=Math.hypot(i+2-11,j+2-33);if((!melhor||d<melhor.d)&&livre(i,j))melhor={i,j,d}}
 if(!melhor)return null;
 const{i,j}=melhor,c={i,j,t:'amarela',w,h,n:casas_.length,di:i+2,dj:j+h-1};casas_.push(c);
 for(let b=j;b<=j+h;b++)for(let a=i-1;a<=i+w;a++)mapa_[b][a]='.';
 for(let b=j;b<j+h;b++)for(let a=i;a<i+w;a++)mapa_[b][a]='H';
 mapa_[c.dj][c.di]='D';mapa_[c.dj+1][c.di]='P';return c;
}
for(const n of[1,2]){const g=GERACOES[n];const c=poeLoja(g.mapa,g.casas,[...g.npcs,...g.trein,...g.baus]);
 if(c&&n===GER){casas.push({...c});for(let b=c.j;b<=c.j+c.h;b++)for(let a=c.i-1;a<=c.i+c.w;a++)mapa[b][a]=g.mapa[b][a]}}

/* ---------- Ponlons à venda ---------- */
const PRECO_PONLON={c:800,r:2500,i:3000};
function aVenda(){
 const evoluidos=new Set(Object.keys(S).map(k=>requisito(k)?.para).filter(Boolean)),iniciais=['chudar','asunfler','plomodov','piero'];
 return Object.keys(S).filter(id=>!evoluidos.has(id)&&id!=='guardiao'&&!ehLenda(id)&&!ehEv(id)&&!isJ(id)&&!id.startsWith('e_')&&!(id.endsWith('2')&&iniciais.includes(id.slice(0,-1)))&&!['l','m','x'].includes(RARIDADE[id])&&!(eZ(id)&&(DEF2[id]?.unico||(DEF2[id]?.st||1)>1)))
  .map(id=>{const k=iniciais.includes(id)||(eZ(id)&&DEF2[id]?.ini!==undefined)?'i':RARIDADE[id]==='r'?'r':'c';return{id,preco:PRECO_PONLON[k],nv:k==='c'?5:10}});
}
let pagLoja=0,filtroLoja='';
function ponloja(){
 abre(`<button id="v">Sair da loja</button><h2 style="color:#ffc800">★ Ponloja Amarela</h2><p>Moedas: <b>${J.moedas}</b></p><div class="g"><button id="lp">Ponlons</button><button id="lb">🚲 Bicicletas</button></div>`);
 $('v').onclick=fecha;$('lp').onclick=()=>{pagLoja=0;lojaPonlons()};$('lb').onclick=lojaBikes;
}
function lojaPonlons(){
 const todos=aVenda().filter(p=>!filtroLoja||S[p.id][1]===filtroLoja||S[p.id][2]===filtroLoja),max=Math.max(1,Math.ceil(todos.length/6));pagLoja=lim(pagLoja,0,max-1);
 abre(`<button id="v">Voltar</button><h2>Ponlons à venda</h2><p>Moedas: <b>${J.moedas}</b></p>
 <select id="ft" aria-label="Filtrar por tipo" style="padding:9px"><option value="">Todos os tipos</option>${Object.keys(T).map(k=>`<option value="${k}" ${k===filtroLoja?'selected':''}>${T[k][0]}</option>`).join('')}</select>
 <div class="g">${todos.slice(pagLoja*6,pagLoja*6+6).map(p=>{const a=atr(p.id);return`<div class="card">${card(p.id,`<small>Nv ${p.nv} · Vida ${40+p.nv*6+(forte(p.id)?25:0)}<br>Atq ${a.atq} · Def ${a.def} · Vel ${a.vel}${tenho(p.id)?'<br>Você já tem um ✓':''}</small><button data-c="${p.id}">Comprar · ${p.preco}</button>`)}</div>`}).join('')||'<p>Nenhum deste tipo.</p>'}</div>
 <p>Página ${pagLoja+1} de ${max}</p><div class="g"><button id="an">◀ Anterior</button><button id="px">Próxima ▶</button></div>`);
 $('v').onclick=ponloja;$('ft').onchange=e=>{filtroLoja=e.target.value;pagLoja=0;lojaPonlons()};
 $('an').onclick=()=>{pagLoja--;lojaPonlons()};$('px').onclick=()=>{pagLoja++;lojaPonlons()};
 $('janela').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>confirmaCompra(todos.find(p=>p.id===b.dataset.c)));
}
function confirmaCompra(p){
 if(J.moedas<p.preco)return msg(`Faltam ${p.preco-J.moedas} moedas. Vença batalhas para ganhar mais.`);
 abre(`<h2>Comprar ${S[p.id][0]}?</h2><div class="card">${card(p.id,`<small>Nv ${p.nv} · ${p.preco} moedas</small>`)}</div><div class="g"><button id="v">Não</button><button id="s">Sim, comprar</button></div>`);
 $('v').onclick=lojaPonlons;let feito=false;
 $('s').onclick=()=>{if(feito||J.moedas<p.preco)return;feito=true;J.moedas-=p.preco;const m=novo(p.id,p.nv);m.hp=maxhp(m);J.time.push(m);J.vistos[p.id]=1;const paraBox=arruma(J).includes(m);salva();tom(784,.15);tom(1175,.25,'triangle',.1);lojaPonlons();msg(`${S[p.id][0]} é seu! ${paraBox?'Foi para a PonBox (time cheio).':'Entrou no seu time.'}`)};
}

/* ---------- bicicletas ---------- */
const BIKES={trilha:['Trilha',600,1.6,'#2f9a4a'],veloz:['Veloz',1800,1.9,'#2f7fd8'],cometa:['Cometa',4000,2.2,'#d9334a']};
let pedal=false,giroRoda=0;
const fichaBike=k=>`<canvas data-bk="${k}" width="120" height="100"></canvas><b>${BIKES[k][0]}</b><small>Velocidade ×${String(BIKES[k][2]).replace('.',',')}</small>`;
function pintaBikes(){$('janela').querySelectorAll('canvas[data-bk]').forEach(c=>{const g=c.getContext('2d');g.setTransform(2,0,0,2,60,48);desenhaBike(g,0,6,BIKES[c.dataset.bk][3],0)})}
function lojaBikes(){
 J.bikes??={};
 abre(`<button id="v">Voltar</button><h2>Bicicletas</h2><p>Moedas: <b>${J.moedas}</b></p><div class="g">${Object.entries(BIKES).map(([k,b])=>`<div class="card">${fichaBike(k)}${J.bikes[k]?`<button data-u="${k}">${J.bike===k?'✓ Escolhida':'Escolher'}</button>`:`<button data-b="${k}">Comprar · ${b[1]}</button>`}</div>`).join('')}</div>`);
 pintaBikes();$('v').onclick=ponloja;
 $('janela').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b,preco=BIKES[k][1];if(J.bikes[k])return;if(J.moedas<preco)return msg(`Faltam ${preco-J.moedas} moedas.`);J.moedas-=preco;J.bikes[k]=1;J.bike=k;salva();tom(880,.2);lojaBikes();msg(`Bicicleta ${BIKES[k][0]} comprada! Lá fora, toque em Pedalar.`)});
 $('janela').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{J.bike=b.dataset.u;salva();lojaBikes()});
}
function minhasBikes(){
 J.bikes??={};const minhas=Object.keys(J.bikes).filter(k=>BIKES[k]);
 abre(`<button id="v">Voltar</button><h2>Minhas bicicletas</h2>${minhas.length?`<div class="g">${minhas.map(k=>`<div class="card">${fichaBike(k)}<button data-u="${k}">${J.bike===k?'✓ Escolhida':'Escolher'}</button></div>`).join('')}</div>`:'<p>Você ainda não tem bicicleta. Compre na <b>Ponloja Amarela</b>, perto da primeira cidade.</p>'}`);
 pintaBikes();$('v').onclick=menu;$('janela').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{J.bike=b.dataset.u;ultPos='';salva();minhasBikes()});
}
function pedalar(){
 if(!J||modo!=='mundo'||dentro||dialogo)return;
 if(pedal){pedal=false;ultPos='';botoes();return msg('Você desmontou.')}
 if(voando||nadando)return msg('Desça primeiro para pegar a bicicleta.');
 if(!J.bikes?.[J.bike])return;pesca=null;pedal=true;ultPos='';tom(988,.08);tom(1319,.12,'triangle',.07);botoes();
}
velMundo=()=>pedal?2.8*BIKES[J.bike][2]:2.8;
/* de bicicleta o corpo é mais largo: confere também as bordas, para não entrar em parede, árvore ou água */
const livreXa=livreX,livreYa=livreY;
livreX=(nx,y)=>pedal?![-3,13].some(dy=>solido(nx+Math.sign(hx)*12,y+dy)):livreXa(nx,y);
livreY=(px,ny)=>pedal?![-9,9].some(dx=>solido(px+dx,ny+(dy_>0?14:dy_<0?0:8))):livreYa(px,ny);
let ondeAntes='';
const mundoB=mundo;
mundo=function(){
 if(pedal&&(dentro||voando||nadando||pesca||!J.bikes?.[J.bike])){pedal=false;ultPos='';botoes()}
 const ax=wp.x,ay=wp.y;mundoB();
 const onde=`${!!dentro}${voando}${nadando}`;if(onde!==ondeAntes){ondeAntes=onde;botoes()} // o botão de pedalar acompanha onde você está
 if(pedal){giroRoda+=Math.min(9,Math.hypot(wp.x-ax,wp.y-ay))/9}
};
const botoesB=botoes;
botoes=function(){
 botoesB();if(!J||dialogo||modo==='batalha'||dentro||voando||nadando||!J.bikes?.[J.bike])return;
 const b=botaoAcao(pedal?'Descer 🚲':'Pedalar 🚲',pedalar,'bom');$('acoes').prepend(b);
};
const menuB=menu;
menu=function(){menuB();if(!J)return;const g=$('janela').querySelector('.g'),b=document.createElement('button');b.textContent='🚲 Bicicletas';b.onclick=minhasBikes;g.insertBefore(b,g.children[2])};
const deixaB=deixa;deixa=function(){pedal=false;deixaB()};

/* ---------- desenho 2D (de lado, virada para a direita) ---------- */
function desenhaBike(c,px,py,cor,a){
 const linha=(pts,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();pts.forEach(([u,v],n)=>n?c.lineTo(px+u,py+v):c.moveTo(px+u,py+v));c.stroke()};
 c.lineCap='round';
 for(const s of[-13,13]){c.strokeStyle='#1b1a2e';c.lineWidth=2.5;c.beginPath();c.arc(px+s,py+7,8,0,7);c.stroke();for(let n=0;n<3;n++){const g=a+n*1.047;linha([[s+Math.cos(g)*7,7+Math.sin(g)*7],[s-Math.cos(g)*7,7-Math.sin(g)*7]],'#8a90a8',1)}}
 linha([[-13,7],[-1,8],[-5,-4],[-13,7]],cor,2.5);linha([[-5,-4],[8,-5],[-1,8]],cor,2.5);linha([[13,7],[7,-10],[12,-11]],cor,2.5);
 linha([[-9,-5],[-2,-5]],'#1b1a2e',3);
}
/* ciclista completo: perna de trás, bicicleta, tronco sentado, perna da frente */
function ciclista(c,px,py,roupa,camisa,k,a){
 const calca=CALCAS[roupa?.k]||'#2b3060';
 const perna=(fase,cor)=>{const pex=px-1+Math.cos(a+fase)*4.5,pey=py+8+Math.sin(a+fase)*4.5,qx=px-5,qy=py-6,jx=(qx+pex)/2+5,jy=(qy+pey)/2-2;
  c.lineCap='round';c.strokeStyle=cor;c.lineWidth=4;c.beginPath();c.moveTo(qx,qy);c.lineTo(jx,jy);c.lineTo(pex,pey);c.stroke();c.fillStyle='#3b2a20';c.fillRect(pex-2,pey-1,6,3)};
 perna(3.14,'#1b1a2e');desenhaBike(c,px,py,BIKES[k][3],a*.7);
 c.save();c.beginPath();c.rect(px-30,py-60,60,54);c.clip();desenhaPessoa(c,px-3,py-12,false,camisa,roupa);c.restore();
 c.strokeStyle=camisa;c.lineWidth=4;c.beginPath();c.moveTo(px-1,py-15);c.lineTo(px+10,py-11);c.stroke();
 perna(0,calca);
}
const euB=eu;
eu=function(px,py,andando){
 if(pedal&&modo!=='batalha'&&!dentro&&!voando&&!nadando&&!lista3())return ciclista(x,px,py,J.roupa,CORES[J.roupa?.c]||'#ff6b5c',J.bike,giroRoda);
 return euB(px,py,andando);
};
/* no visual 3D quem desenha é o tres.js, que troca esta função */
let lista3=()=>false;
const outroB=outro;
outro=function(p){
 if(!BIKES[p.r?.m]||p.d)return outroB(p);
 if(p.ux!==undefined&&(p.x!==p.ux||p.y!==p.uy)){p.ang=Math.atan2(p.x-p.ux,p.y-p.uy);p.roda=(p.roda||0)+.35}p.ux=p.x;p.uy=p.y;
 if(lista3()){pessoa(p.x,p.y-4,false,'#8b5cf6',{...p.r,ang:p.ang||0,roda:p.roda||0})}
 else{x.save();x.translate(p.x,0);x.scale(Math.sin(p.ang||1)<0?-1:1,1);ciclista(x,0,p.y-4,p.r,CORES[p.r.c]||'#8b5cf6',p.r.m,p.roda||0);x.restore()}
 x.fillStyle='#1b1a2e';x.font='bold 11px system-ui';x.textAlign='center';x.fillText(p.nome,p.x,p.y-38);x.textAlign='left';
};
/* a loja amarela é fácil de achar: listras no telhado e placa com moeda */
const mapaB=desenhaMapa;
desenhaMapa=function(cx,cy){
 mapaB(cx,cy);
 for(const c of casas){if(c.t!=='amarela')continue;const a=c.i*C,b=c.j*C+(c.h-2)*C,w=c.w*C;if(a+w<cx||a>cx+360||b+2*C<cy||b-C>cy+400)continue;
  for(let n=0;n<w;n+=20){x.fillStyle=n%40?'#fff':'#ffc800';x.fillRect(a+n,b+24,Math.min(20,w-n),8);x.beginPath();x.arc(a+n+10,b+32,10,0,3.14);x.fill()}
  const mx=a+w/2,my=b-10+Math.sin(t/12)*3;x.fillStyle='#ffc800';x.strokeStyle='#1b1a2e';x.lineWidth=3;x.beginPath();x.arc(mx,my,13,0,7);x.fill();x.stroke();x.fillStyle='#1b1a2e';x.font='bold 15px system-ui';x.textAlign='center';x.fillText('★',mx,my+5);x.textAlign='left'}
};
