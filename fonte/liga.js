/* ===== RIVAL e LIGA LAVANDA ===== */
TC.estadio=['#b48ae8','LIGA LAVANDA','#4aa05a','#8a6ac0','Estádio da Liga Lavanda'];
const RIVAL='Rival Ravi',CAMISA_RIVAL='#8b5cf6';
const INICIAIS=()=>GER===1?['chudar','asunfler','plomodov','piero']:INI2.map((f,k)=>`zi${k}_0`);
const semEspeciais=id=>id!=='guardiao'&&!ehLenda(id)&&!ehEv(id)&&!isJ(id)&&!id.startsWith('e_')&&!DEF2[id]?.unico;
function meuInicial(){const todos=[...J.time,...(J.box||[])];return INICIAIS().find(i=>todos.some(m=>raizDe(m.id).raiz===i))||INICIAIS()[0]}
/* o rival fica com quem tem vantagem de tipo; se nenhum inicial tiver, ele traz um parceiro que tenha */
function escolhaRival(meu){
 const tp=S[meu][1],bom=id=>mult(S[id][1],tp)>1;
 return INICIAIS().find(bom)||Object.keys(S).filter(semEspeciais).find(id=>bom(id)&&raizDe(id).raiz===id)||INICIAIS()[0];
}
const formaFinal=id=>{for(let n=0;n<3;n++){const r=requisito(id);if(!r||!S[r.para])break;id=r.para}return id};
function doTipo(tp,qtdMons){
 const ids=Object.keys(S).filter(semEspeciais).filter(id=>S[id][1]===tp||S[id][2]===tp).sort((a,b)=>(S[b][1]===tp)-(S[a][1]===tp)||forte(b)-forte(a)||atr(b).atq+atr(b).def-atr(a).atq-atr(a).def);
 const l=[],usadas=new Set();for(const id of ids){const r=raizDe(id).raiz;if(!usadas.has(r)&&l.length<qtdMons){usadas.add(r);l.push(id)}}
 for(const id of ids)if(l.length<qtdMons&&!l.includes(id))l.push(id);
 while(l.length<qtdMons&&ids.length)l.push(ids[l.length%ids.length]);
 return l;
}
const LIGA=[
 {nome:'Elite Glacinda',tp:'gelo',nv:36,cor:'#9fe3f5',fala:'O frio afina a mente. Os seus Ponlons aguentam?'},
 {nome:'Elite Brutus',tp:'lutador',nv:39,cor:'#b5432f',fala:'Passou pelo gelo? Aqui o que vale é punho e coragem!'},
 {nome:'Elite Morgana',tp:'fantasma',nv:42,cor:'#6a5aa8',fala:'Sssh... as arquibancadas também têm fantasmas torcendo por mim.'},
 {nome:'Elite Volts',tp:'raio',nv:45,cor:'#f5cc18',fala:'Último da Elite! Pisque e você perde!'}];
const equipeElite=e=>doTipo(e.tp,6).map((id,n)=>novo(id,e.nv+n));
function equipeRival(nv){
 const ini=formaFinal(J.rival),resto=['dragao','terra','psiquico','metal','fogo','agua','planta'].filter(tp=>tp!==S[ini][1]).map(tp=>doTipo(tp,3).find(id=>id!==ini)).filter(Boolean);
 return[...resto.slice(0,5),ini].map((id,n)=>novo(id,nv+n));
}

/* batalhas com final controlado: vale vencer o time inteiro */
let pendente=null;
const nomeAdv=()=>B?.liga?.nome;
function duelar(nome,time,cor,depois){
 const usavel=J.time.some(m=>m.hp>0);if(!usavel)J.time.forEach(m=>m.hp=maxhp(m));
 time.forEach(m=>{m.hp=maxhp(m);J.vistos[m.id]=1});
 batalha(time,'liga');
 if(!B)return;B.liga={nome,cor,ganhou:false};pendente={b:B,depois};msg(`${nome} enviou ${S[time[0]?.id||B.ini.id][0]}!`);botoes();
}
const venceuL=venceu;
venceu=function(){
 if(B?.liga){if(B.fila&&!B.fila.length){B.fila=null;B.liga.ganhou=true}venceuL();return}
 venceuL();
};

/* o rival no começo da aventura */
let cena=null; // {x,y,sai}
function cenaInicial(){
 J.rival=escolhaRival(meuInicial());salva();
 cena={x:wp.x+46,y:wp.y,sai:0};hx=0;dy_=0;
 fala(RIVAL,[`Ei! Espera aí! Você escolheu ${S[meuInicial()][0]}?`,`Então eu fico com ${S[J.rival][0]}. O tipo dele leva vantagem sobre o seu!`,'Vamos ver quem treina melhor. Batalha agora!'],()=>{
  duelar(RIVAL,[novo(J.rival,4)],CAMISA_RIVAL,ganhou=>{
   J.rivalVisto=1;salva();if(cena){cena.x=wp.x+46;cena.y=wp.y}
   fala(RIVAL,[ganhou?'Hmpf... sorte de principiante!':'Viu só? O tipo faz toda a diferença!','Junte todas as insígnias. Te espero na Liga Lavanda!'],()=>{if(cena)cena.sai=1});
  });
 });
}
const mundoRv=mundo;
mundo=function(){
 if(J&&modo==='mundo'&&J.rival===undefined&&!B&&!dialogo&&!dentro&&$('janela').hidden&&!voando&&!nadando){
  if(!NET&&J.vit===0&&J.capt===0&&J.time.length===2&&J.time[0].nv===5)cenaInicial();else{J.rival=escolhaRival(meuInicial());J.rivalVisto=1;salva()}}
 if(cena?.sai){cena.x+=2.4;cena.y+=.5;if(++cena.sai>110)cena=null}
 mundoRv();
 if(!cena||B||dentro||voando)return;
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400);
 x.save();x.translate(-cx,-cy);pessoa(cena.x,cena.y-4,!!cena.sai,CAMISA_RIVAL,{h:'cartola',f:'oculos',c:'roxo'});x.restore();
};

/* o estádio e o campeonato */
function ligaEntrada(){
 const falta=listaInsignias().filter(([,ok])=>!ok).map(([n])=>n);
 if(falta.length&&!podeTudo())return fala('Recepcionista',[`Só entra na Liga Lavanda quem tem todas as insígnias.`,`Ainda faltam: ${falta.join(', ')}.`]);
 J.rival??=escolhaRival(meuInicial());
 abre(`<button id="v">Agora não</button><h2>Liga Lavanda${J.campeao?' 🏆':''}</h2><p>Quatro lutas seguidas contra a Elite, cada um com <b>seis Ponlons</b>, e a final contra o seu rival. Seu time é curado entre as lutas. Se perder, começa de novo.</p>${LIGA.map((e,n)=>`<p><b>${n+1}. ${e.nome}</b> · ${T[e.tp][0]} · níveis ${e.nv} a ${e.nv+5}</p>`).join('')}<p><b>Final: ${RIVAL}</b> · níveis 48 a 53</p><div class="g"><button id="s">Entrar em campo</button></div>`);
 $('v').onclick=fecha;$('s').onclick=()=>{J.time.forEach(m=>m.hp=maxhp(m));fecha();rodada(0)};
}
function rodada(n){
 const e=LIGA[n],final=!e,nome=final?RIVAL:e.nome;
 const falas=final?['Eu sabia que você chegaria até aqui.','O Maracanã inteiro está olhando. Esta é a final!']:[e.fala];
 fala(nome,falas,()=>duelar(nome,final?equipeRival(48):equipeElite(e),final?CAMISA_RIVAL:e.cor,ganhou=>{
  if(!ganhou)return msg('A Liga acabou para você desta vez. Treine e volte ao estádio!');
  J.time.forEach(m=>m.hp=maxhp(m));
  if(!final){salva();return rodada(n+1)}
  const primeira=!J.campeao;J.campeao=(J.campeao||0)+1;J.moedas+=primeira?5000:1500;J.quads.ouro+=primeira?10:3;salva();
  [523,659,784,1047].forEach((f,i)=>tom(f,.3,'triangle',i*.18));
  abre(`<h2>CAMPEÃO DA LIGA LAVANDA! 🏆</h2><p>Você venceu a Elite e o ${RIVAL}. O estádio grita o seu nome!</p><p>Prêmio: ${primeira?'5000 moedas e 10':'1500 moedas e 3'} Master Quaboll.</p><div class="g"><button id="v">Comemorar</button></div>`);$('v').onclick=fecha;
 }));
}
const quadroRv=quadro;
quadro=function(){
 quadroRv();
 if(pendente&&B!==pendente.b){const p=pendente;pendente=null;if(!B&&J){const g=p.b.liga.ganhou;setTimeout(()=>p.depois(g),60)}}
};

/* gramado e arquibancadas do estádio */
function campo2d(){
 x.fillStyle='#1b2350';x.fillRect(-9,-9,378,418);
 for(let f=0;f<6;f++){x.fillStyle=f%2?'#ffd23f':'#3d7be9';x.beginPath();x.ellipse(180,250-f*26,250,120,0,3.14,6.29);x.ellipse(180,262-f*26,250,120,0,6.29,3.14,true);x.fill();
  for(let n=0;n<26;n++){const a=3.3+n*.108;x.fillStyle=['#fff','#ff8ad8','#c9a6ff','#5fe0c0'][(n+f)%4];x.beginPath();x.arc(180+Math.cos(a)*250,250-f*26+Math.sin(a)*120-4+Math.sin(t/6+n*2+f)*2,2.6,0,7);x.fill()}}
 x.fillStyle='#f4f4fa';x.beginPath();x.ellipse(180,62,230,44,0,3.14,6.29);x.ellipse(180,66,206,30,0,6.29,3.14,true);x.fill();
 for(let n=0;n<8;n++){x.fillStyle=n%2?'#3f9a4c':'#4aaa58';x.fillRect(-9,250+n*20,378,20)}
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2.5;x.beginPath();x.ellipse(180,335,70,32,0,0,7);x.stroke();x.beginPath();x.moveTo(180,252);x.lineTo(180,400);x.stroke();
}
const fundoL=fundo;fundo=function(cam){B?.liga?campo2d():fundoL(cam)};
const interiorL=interior;
interior=function(){
 interiorL();if(dentro?.t!=='estadio')return;
 x.save();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2.5;x.beginPath();x.roundRect(48,205,264,150,10);x.stroke();x.beginPath();x.arc(180,280,34,0,7);x.stroke();x.beginPath();x.moveTo(180,205);x.lineTo(180,355);x.stroke();x.restore();
};
