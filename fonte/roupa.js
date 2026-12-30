/* ===== ROUPA: cores e acessórios do treinador (aparecem também para os amigos) ===== */
const CORES={'':'#ff6b5c',azul:'#3d9be9',verde:'#3fbf6a',roxo:'#8b5cf6',amarelo:'#ffcf3f',preto:'#2b2a3a',branco:'#f4f4fa',rosa:'#ff8ad8'};
const CALCAS={'':'#2b3060',marrom:'#6b4a2a',preto:'#1b1a2e',cinza:'#7d8590',vermelho:'#a83040',verde:'#2f6a4a'};
const nDez=()=>new Date().getMonth()===11;
// para criar um acessório novo: uma linha aqui e o desenho em desenhaPessoa
const ACESSORIOS={
 h:['Cabeça',{'':['Boné'],gorro:['Gorro de Natal','jogue em dezembro ou tenha 2 insígnias',()=>nDez()||nInsig()>=2],cartola:['Cartola','1 insígnia',()=>nInsig()>=1],orelhas:['Orelhas de Ponlon','capture 10 Ponlons',()=>J.capt>=10],coroa:['Coroa de cristais','vença o Guardião',()=>J.pulseira],aureola:['Auréola estelar','todas as insígnias',()=>listaInsignias().every(([,ok])=>ok)],nada:['Sem chapéu']}],
 n:['Pescoço',{'':['Nada'],cachecol:['Cachecol'],medalha:['Medalha','vença 10 batalhas',()=>J.vit>=10]}],
 b:['Costas',{'':['Nada'],mochila:['Mochila'],capa:['Capa de Ponlon','vença o Guardião',()=>J.pulseira]}],
 f:['Rosto',{'':['Nada'],oculos:['Óculos'],estrela:['Pintura de estrela','capture um Extra Mítico',()=>Object.keys(J.lendas||{}).length||J.jingle]}]};
function liberado(k,v){
 const a=ACESSORIOS[k][1][v];if(!a)return false;if(!a[2]||podeTudo()||J.tem?.[k+v])return true;
 if(a[2]()){(J.tem??={})[k+v]=1;return true}return false;
}
function desenhaPessoa(c,px,py,andando,camisa,r){
 const p=andando?Math.sin(t/4)*3:0,f=(cor,a,b,w,h)=>{c.fillStyle=cor;c.fillRect(px+a,py+b,w,h)},circ=(cor,a,b,raio)=>{c.fillStyle=cor;c.beginPath();c.arc(px+a,py+b,raio,0,7);c.fill()},
  forma=(cor,pts)=>{c.fillStyle=cor;c.beginPath();pts.forEach(([a,b],k)=>k?c.lineTo(px+a,py+b):c.moveTo(px+a,py+b));c.closePath();c.fill()};
 if(r?.b==='capa'){const v=Math.sin(t/7)*3;forma('#c4202f',[[-7,-6],[6,-6],[-2,4],[-12+v,15],[-19+v,12],[-12,-2]]);circ('#ffe66d',-12+v/2,6,2)}
 if(r?.b==='mochila'){f('#8a5a36',-14,-6,7,13);f('#ffcf3f',-13,-2,5,3)}
 f(CALCAS[r?.k]||'#2b3060',-6,6,5,9+p);f(CALCAS[r?.k]||'#2b3060',1,6,5,9-p);
 f(camisa,-8,-7,16,15);
 circ('#f0c29a',0,-13,8);
 if(r?.f==='oculos'){c.strokeStyle='#1b1a2e';c.lineWidth=1.5;c.strokeRect(px,py-16,4,4);c.strokeRect(px+5,py-16,4,4)}
 if(r?.f==='estrela')forma('#ff5a9a',[[5,-14],[6,-11],[9,-11],[7,-9],[8,-6],[5,-8],[2,-6],[3,-9],[1,-11],[4,-11]]);
 if(r?.n==='cachecol'){f('#2fbf8f',-8,-8,16,5);f('#2fbf8f',-7,-4,5,10+Math.sin(t/8))}
 if(r?.n==='medalha'){forma('#4a5cd0',[[-4,-7],[4,-7],[0,-1]]);circ('#ffcf3f',0,1,3.5)}
 const h=r?.h||'';
 if(h===''){f('#ffcf3f',-9,-22,18,7);f('#ffcf3f',-2,-17,13,3)}
 else if(h!=='nada'){f('#5a3a24',-8,-21,16,5);
  if(h==='gorro'){forma('#d9334a',[[-9,-18],[9,-18],[2,-31],[-12,-25]]);f('#fff',-10,-20,20,4);circ('#fff',-12,-25,3.5)}
  if(h==='cartola'){f('#1b1a2e',-7,-34,14,15);f('#1b1a2e',-12,-21,24,3);f('#d9334a',-7,-25,14,3)}
  if(h==='orelhas')for(const s of[-1,1]){forma('#ff9a4d',[[s*2,-19],[s*10,-32],[s*10,-17]]);forma('#fff1d6',[[s*5,-21],[s*9,-28],[s*9,-19]])}
  if(h==='coroa')forma('#7ff0ff',[[-9,-18],[-10,-29],[-4,-23],[0,-32],[4,-23],[10,-29],[9,-18]]);
  if(h==='aureola'){c.strokeStyle='#ffe66d';c.lineWidth=2.5;c.beginPath();c.ellipse(px,py-27+Math.sin(t/10),9,3,0,0,7);c.stroke()}}
}
pessoa=function(px,py,andando,camisa,r){desenhaPessoa(x,px,py,andando,r?CORES[r.c]||camisa||'#ff6b5c':camisa||'#ff6b5c',r)};
function eu(px,py,andando){const r=J?.roupa;desenhaPessoa(x,px,py,andando,CORES[r?.c]||'#ff6b5c',r)}
let prova=null;
function telaRoupa(){
 prova??={c:'',k:'',h:'',n:'',b:'',f:'',e:'',...J.roupa};
 const botao=(k,v,txt,ok=true,cor)=>`<button data-rp="${k}:${v}" ${ok?'':'disabled'} ${cor?`style="border-bottom:6px solid ${cor}"`:''}>${prova[k]===v?'✓ ':''}${txt}</button>`;
 const linha=(tit,cont)=>`<h3>${tit}</h3><div class="g">${cont}</div>`;
 abre(`<button id="v">Voltar</button><h2>Roupa</h2><canvas id="rc" width="360" height="400" style="display:block;margin:auto;width:190px;background:#2b2a4a;border-radius:16px"></canvas>
 <div class="g"><button id="ok">Pronto, voltar a jogar</button></div>
 ${linha('Cor da camisa',Object.entries(CORES).map(([v,c])=>botao('c',v,v||'coral',true,c)).join(''))}
 ${linha('Cor da calça',Object.entries(CALCAS).map(([v,c])=>botao('k',v,v||'azul escuro',true,c)).join(''))}
 ${Object.entries(ACESSORIOS).map(([k,[tit,l]])=>linha(tit,Object.entries(l).map(([v,[nome,como]])=>{const ok=liberado(k,v);return botao(k,v,ok?nome:`🔒 ${nome}<br><small>${como}</small>`,ok)}).join(''))).join('')}`);
 $('v').onclick=()=>{prova=null;menu()};
 $('ok').onclick=()=>{J.roupa={...prova};prova=null;ultPos='';salva();fecha();msg('Aparência salva!')};
 $('janela').querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.rp.split(':');prova[k]=v;J.roupa={...prova};ultPos='';salva();/* já veste o boneco */const s=$('janela').scrollTop;telaRoupa();$('janela').scrollTop=s});
 const c=$('rc'),g=c.getContext('2d');
 const anima=()=>{if(!c.isConnected||$('janela').hidden||!prova)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,360,400);
  if(window.tres?.ligado())tres.provador(g,prova,CORES[prova.c]||'#ff6b5c'); // o mesmo boneco 3D do jogo, girando e andando
  else{g.setTransform(7.2,0,0,7.2,180,260);desenhaPessoa(g,0,0,Math.floor(t/150)%2===0,CORES[prova.c]||'#ff6b5c',prova)}
  setTimeout(anima,40)};
 anima();
}
const menuR=menu;
menu=function(){prova=null;menuR();if(!J)return;const g=$('janela').querySelector('.g'),b=document.createElement('button');b.textContent='ROUPA';b.onclick=telaRoupa;g.insertBefore(b,g.children[1])};
