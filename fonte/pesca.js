/* ===== PESCA: vara para fisgar Ponlons aquáticos sem entrar na água ===== */
let pesca=null,fisgado=null,temAgua=false;
const ALCANCE=3; // quadrados de distância até a água
function aguaPerto(){
 if(!J||modo!=='mundo'||B||dentro||voando||nadando)return null;
 const ci=Math.floor(wp.x/C),cj=Math.floor((wp.y+8)/C);let melhor=null,d=99;
 for(let j=cj-ALCANCE;j<=cj+ALCANCE;j++)for(let i=ci-ALCANCE;i<=ci+ALCANCE;i++){const q=Math.hypot(i-ci,j-cj);if(mapa[j]?.[i]==='W'&&q<d&&q<=ALCANCE){d=q;melhor={i,j}}}
 return melhor;
}
const fixos=()=>new Set([...Object.keys(LENDAS),'chudar','asunfler','plomodov','piero','chudar2','asunfler2','plomodov2','piero2','guardiao',...EVENTOS.flatMap(e=>[idEv(e,1),idEv(e,2)])]);
// o que pode morder o anzol: aquáticos desta geração, menos os únicos (lendas, iniciais, festa)
function peixes(){
 const fora=fixos(),base=Object.keys(S).filter(id=>(S[id][1]==='agua'||S[id][2]==='agua')&&!fora.has(id)&&!isJ(id)&&!DEF2[id]?.unico&&RARIDADE[id]!=='m'&&!id.startsWith('zi'));
 const nv=J.time[J.at].nv,certos=base.filter(id=>estagioOk(id,Math.max(nv,12)));return certos.length?certos:base;
}
function pescar(){
 if(pesca){
  if(pesca.fase!=='puxa'){pesca=null;botoes();return msg('Você puxou cedo demais. Espere o ❗ aparecer.')}
  pesca=null;fisgado=sorteiaRar(peixes(),false);hx=0;dy_=0;batalha();
  if(B){msg(`Você pescou um ${S[B.ini.id][0]}! Enfraqueça e capture.`)}fisgado=null;return;
 }
 const a=aguaPerto();if(!a)return msg('Chegue mais perto da água para pescar.');
 hx=0;dy_=0;olha=(a.i+.5)*C<wp.x?-1:1;
 pesca={...a,fase:'espera',ini:t,fim:t+110+rnd(170)};botoes();msg('🎣 Linha na água... espere o ❗ e toque em Puxar.');tom(440,.08);
}
const selvagemPc=selvagem;
selvagem=function(){if(fisgado){const id=fisgado;fisgado=null;proximo=null;return id}return selvagemPc()};
const botoesPc=botoes;
botoes=function(){
 botoesPc();if(dialogo||modo==='batalha'||!J)return;
 if(!pesca&&!(temAgua=!!aguaPerto()))return;
 const b=document.createElement('button');b.textContent=pesca?'Puxar! 🎣':'Pescar 🎣';b.dataset.t=pesca?'forte':'bom';
 b.onpointerdown=e=>{e.preventDefault();pescar()};b.onkeydown=e=>{if(e.key==='Enter')pescar()};$('acoes').prepend(b);
};
const quadroPc=quadro;
quadro=function(){
 quadroPc();
 if(pesca){
  if(hx||dy_||dialogo||modo!=='mundo'||dentro||voando||nadando){pesca=null;if(modo==='mundo'){botoes();msg('Você recolheu a linha.')}return}
  if(pesca.fase==='espera'&&t>=pesca.fim){pesca.fase='puxa';pesca.fim=t+100;msg('❗ Fisgou! Toque em Puxar!');tom(880,.1);tom(1175,.15,'triangle',.08);navigator.vibrate?.(120)}
  else if(pesca.fase==='puxa'&&t>pesca.fim){pesca=null;botoes();return msg('O Ponlon escapou. Jogue a linha de novo.')}
  // desenho no visual 2D
  const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400),px=wp.x-cx,py=wp.y-cy,puxa=pesca.fase==='puxa';
  const bx=(pesca.i+.5)*C-cx,by=(pesca.j+.5)*C-cy+Math.sin(t/(puxa?2:12))*(puxa?4:2),f=olha<0?-1:1,qx=px+f*24,qy=py-30+(puxa?8:0);
  x.strokeStyle='#8a5a2a';x.lineWidth=3;x.beginPath();x.moveTo(px+f*7,py-6);x.lineTo(qx,qy);x.stroke();
  x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.moveTo(qx,qy);x.quadraticCurveTo((qx+bx)/2,(qy+by)/2+10,bx,by);x.stroke();
  x.fillStyle='#e0364f';x.beginPath();x.arc(bx,by,5,3.14,0);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(bx,by,5,0,3.14);x.fill();
  if(puxa){x.fillStyle='#ffcf3f';x.font='bold 22px system-ui';x.fillText('❗',bx-9,by-14)}
 }else if(t%12===0&&modo==='mundo'&&!!aguaPerto()!==temAgua)botoes(); // o botão aparece na beira da água
};
const inventarioPc=inventario;
inventario=function(){inventarioPc();$('janela').insertAdjacentHTML('beforeend','<h3>Vara de pesca</h3><p>🎣 Chegue perto da água e toque em <b>Pescar</b>. Quando aparecer o ❗, toque em <b>Puxar</b>.</p>')};
