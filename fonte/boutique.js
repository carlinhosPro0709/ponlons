/* ===== LOJA DE ROUPAS: comprar, desbloquear e trocar ===== */
TC.roupas=['#e85a9c','ROUPAS','#ffe0ef','#a8366a','Loja de Roupas'];
const NA_LOJA=()=>false,SOLOJA='Loja de Roupas';
Object.assign(ACESSORIOS.h[1],{palha:['Chapéu de palha',SOLOJA,NA_LOJA],gato:['Touca de gatinho',SOLOJA,NA_LOJA],mago:['Chapéu de mago',SOLOJA,NA_LOJA],fones:['Fones de ouvido',SOLOJA,NA_LOJA]});
Object.assign(ACESSORIOS.b[1],{asas:['Asas de borboleta',SOLOJA,NA_LOJA]});
Object.assign(ACESSORIOS.n[1],{gravata:['Gravata borboleta',SOLOJA,NA_LOJA]});
Object.assign(ACESSORIOS.f[1],{bigode:['Bigode',SOLOJA,NA_LOJA]});
ACESSORIOS.e=['Estampa da camisa',{'':['Lisa'],listras:['Listras',SOLOJA,NA_LOJA],coracao:['Coração',SOLOJA,NA_LOJA],estrela:['Estrela',SOLOJA,NA_LOJA],lavanda:['Flor de lavanda',SOLOJA,NA_LOJA]}];
const PRECOS={hgorro:600,hcartola:900,horelhas:1200,hcoroa:2500,haureola:4000,hpalha:400,hgato:700,hmago:1500,hfones:900,nmedalha:800,ncachecol:200,bmochila:300,bcapa:2000,basas:2500,foculos:250,festrela:1500,fbigode:300,ngravata:350,elistras:300,ecoracao:400,eestrela:500,elavanda:800,hnada:0};
const pecaLivre=(k,v)=>!ACESSORIOS[k][1][v][2];

/* desenho 2D das peças novas */
const pessoaB=desenhaPessoa;
desenhaPessoa=function(c,px,py,andando,camisa,r){
 c.save();c.translate(px,py);c.lineJoin='round';c.lineCap='round';
 const curva=(d,cor)=>{c.fillStyle=cor;c.fill(pt(d))},bola_=(a,b,rx,ry,cor)=>{c.fillStyle=cor;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
 if(r?.b==='asas'){const k=1+Math.sin(t/7)*.12;for(const s of[-1,1]){c.save();c.scale(s*k,1);curva('M4-3C10-22 27-18 23-5C22 1 14 2 6 0Z','#ff8ad8');curva('M5 1C18 0 24 9 17 14C11 18 6 10 3 5Z','#ffd36a');bola_(16,-8,3,3,'#fff');c.restore()}}
 c.restore();
 pessoaB(c,px,py,andando,camisa,r);
 c.save();c.translate(px,py);
 if(r?.e==='listras'){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.2;for(const y of[-3,2]){c.beginPath();c.moveTo(-7,y);c.quadraticCurveTo(0,y+2,7,y);c.stroke()}}
 if(r?.e==='coracao')curva('M0 4C-9-2-4-8 0-3C4-8 9-2 0 4Z','#ff3d6e');
 if(r?.e==='estrela')curva('M0-6Q1.5-2 6-1.5Q2.5 1 4 5Q0 2.5-4 5Q-2.5 1-6-1.5Q-1.5-2 0-6Z','#ffe66d');
 if(r?.e==='lavanda'){for(const[a,b]of[[0,-4],[-2.4,-1],[2.4,-1],[0,1.5]])bola_(a,b,2.4,2,'#c9a6ff');curva('M-.8 2Q0 8 .8 2Z','#3a9a48')}
 if(r?.n==='gravata'){curva('M0-7C-8-12-8-2 0-7C8-12 8-2 0-7Z','#d9334a');bola_(0,-7,2,2,'#8f1f22')}
 if(r?.f==='bigode')curva('M0-10C-3-13-8-11-9-8C-5-9-3-7 0-9C3-7 5-9 9-8C8-11 3-13 0-10Z','#3b2414');
 if(r?.h==='palha'){bola_(0,-20,15,4.5,'#d9a84a');curva('M-9-20C-9-32 9-32 9-20Z','#f0c46a');curva('M-9-22Q0-19 9-22L9-20Q0-17-9-20Z','#d9334a')}
 if(r?.h==='gato'){curva('M-10-15C-12-27 12-27 10-15C5-21-5-21-10-15Z','#6b4a9a');for(const s of[-1,1]){curva(`M${s*3}-22Q${s*9}-34 ${s*11}-18Z`,'#6b4a9a');curva(`M${s*6}-23Q${s*8}-29 ${s*9}-21Z`,'#ff9ac8')}}
 if(r?.h==='mago'){curva('M-9-19C-6-28-2-36 8-40C4-32 8-24 9-19Z','#3d4ab8');bola_(0,-19,14,3.5,'#2b357f');bola_(1,-27,2,2,'#ffe66d')}
 if(r?.h==='fones'){c.strokeStyle='#22203a';c.lineWidth=2.5;c.beginPath();c.arc(0,-14,10,3.3,6.1);c.stroke();for(const s of[-1,1])bola_(s*9,-12,3,4.5,'#5fe0c0')}
 c.restore();
};

/* telas */
function lojaRoupas(){
 abre(`<button id="v">Sair da loja</button><h2 style="color:#ff8ac0">Loja de Roupas</h2><p>Moedas: <b>${J.moedas}</b></p><div class="g"><button id="cp_">Comprar e desbloquear</button><button id="tr_">Trocar de roupa</button></div>`);
 $('v').onclick=fecha;$('cp_').onclick=vitrine;$('tr_').onclick=()=>{prova=null;telaRoupa()};
}
function vitrine(){
 const itens=Object.entries(ACESSORIOS).flatMap(([k,[tit,l]])=>Object.entries(l).filter(([v])=>v&&v!=='nada').map(([v,[nome]])=>({k,v,nome,tit,tem:liberado(k,v),preco:PRECOS[k+v]??500})));
 abre(`<button id="v">Voltar</button><h2>Vitrine</h2><p>Moedas: <b>${J.moedas}</b></p><div class="g">${itens.map((p,n)=>`<div class="card"><canvas data-rc="${n}" width="120" height="150"></canvas><b>${p.nome}</b><small>${p.tit}</small>${p.tem?`<button data-vs="${n}">${J.roupa?.[p.k]===p.v?'✓ Vestindo':'Vestir'}</button>`:`<button data-cr="${n}">Comprar · ${p.preco}</button>`}</div>`).join('')}</div>`);
 $('janela').querySelectorAll('[data-rc]').forEach(c=>{const p=itens[+c.dataset.rc],g=c.getContext('2d'),r={...J.roupa,[p.k]:p.v};g.setTransform(2.6,0,0,2.6,60,104);desenhaPessoa(g,0,0,false,CORES[r.c]||'#ff6b5c',r)});
 $('v').onclick=lojaRoupas;
 const veste=p=>{J.roupa={c:'',k:'',h:'',n:'',b:'',f:'',e:'',...J.roupa,[p.k]:p.v};ultPos='';salva()};
 const volta=()=>{const s=$('janela').scrollTop;vitrine();$('janela').scrollTop=s};
 $('janela').querySelectorAll('[data-vs]').forEach(b=>b.onclick=()=>{veste(itens[+b.dataset.vs]);volta()});
 $('janela').querySelectorAll('[data-cr]').forEach(b=>b.onclick=()=>{const p=itens[+b.dataset.cr];if(liberado(p.k,p.v))return;if(J.moedas<p.preco)return msg(`Faltam ${p.preco-J.moedas} moedas.`);J.moedas-=p.preco;(J.tem??={})[p.k+p.v]=1;veste(p);tom(784,.15);tom(1175,.2,'triangle',.1);volta();msg(`${p.nome} é sua! Já está vestida.`)});
}
const interiorB=interior;
interior=function(){
 interiorB();if(dentro?.t!=='roupas')return;
 pessoa(75,205,false,'#4a9df0',{h:'mago',b:'capa'});pessoa(285,205,false,'#5bd66f',{h:'gato',b:'asas'});pessoa(75,300,false,'#ff8ad8',{h:'palha',e:'coracao'});pessoa(285,300,false,'#ffcf3f',{h:'fones',e:'estrela',n:'gravata'});
};
