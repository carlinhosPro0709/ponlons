/* ===== LUTA VIVA: sobe e desce, reflexo de esquiva, animações, montaria 2D, menu que abre e fecha ===== */
const LA0=292,LA1=380,LAM=336;   // faixa por onde os Ponlons andam na batalha
/* chance de o Ponlon perceber o golpe e tentar sair da frente (o golpe ainda pode pegar) */
const REFLEXO={meu:.35,rival:.26,chefe:.12,especial:.6,prisma:.2};
function chanceDesvio(s){
 if(s.exato)return REFLEXO.prisma;
 const base=s.meu?(B.chefe?REFLEXO.chefe:REFLEXO.rival):REFLEXO.meu;
 return base*(s.r>9?REFLEXO.especial:1);
}
function fuga(lado,centro,pos){ // para onde ir para escapar do golpe que vem
 const outroLado=lado==='i';
 for(const s of B.tiros){
  if(!!s.meu!==outroLado||s.fora||s.prep!==0)continue; // só dá para desviar do golpe que já saiu
  s.desvia??=Math.random()<chanceDesvio(s);s.visto=(s.visto||0)+1;
  if(!s.desvia||s.visto<(lado==='i'?3:7))continue; // tempo de reação
  const alvoX=lado==='i'?B.ex:B.ax,vx=s.vx||(lado==='i'?6:-5);
  if((alvoX-s.x)*vx<0)continue;
  const chegaY=s.y+(s.vy||0)*Math.min(60,(alvoX-s.x)/vx),raio=s.r+(lado==='i'?24:17)+9;
  if(s.rumo===undefined){if(Math.abs(chegaY-centro)>=raio)continue;
   const cima=chegaY+30-raio,baixo=chegaY+30+raio; // em coordenadas do chão
   s.rumo=cima<LA0?baixo:baixo>LA1?cima:pos<chegaY+30?cima:baixo}
  return lim(s.rumo,LA0,LA1);
 }
 return null;
}
const rumoA=(pos,vel,alvo,max)=>vel+(lim((alvo-pos)*.22,-max,max)-vel)*.3; // acelera e freia, sem pular de lugar
function moveLuta(){
 const a=B.an??={m:{prep:0,atq:0,dano:0},i:{prep:0,atq:0,dano:0}};
 for(const l of[a.m,a.i]){if(l.atq>0)l.atq--;if(l.dano>0)l.dano--;if(l.prep>0)l.prep--}
 if(B.festa>0)B.festa--;
 if(B.cap){B.vy=B.ve=0;return}
 // o seu Ponlon: o controle manda; solto, ele tenta desviar sozinho
 if(dy_){B.vy+=(dy_*3.6-B.vy)*.45;B.auto=0}
 else{const f=fuga('m',B.py-30,B.py);if(f!=null){B.vy=rumoA(B.py,B.vy,f,3.1);B.auto=1}else B.vy*=.7}
 B.py=lim(B.py+B.vy,LA0,LA1);
 // o adversário: passeia, prepara o golpe parado e desvia quando percebe
 if(B.stun>0||B.entra||a.i.prep>0)B.ve*=.6;
 else{const f=fuga('i',B.ep-30,B.ep);
  if(f!=null)B.ve=rumoA(B.ep,B.ve,f,B.chefe?3:3.8);
  else if(B.tiros.some(s=>s.meu&&s.prep>0))B.ve*=.7;
  else{if(t%80===0)B.alvoE=LA0+14+Math.random()*(LA1-LA0-28);B.ve=rumoA(B.ep,B.ve,B.alvoE,1.1)}}
 B.ep=lim(B.ep+B.ve,LA0,LA1);
}
/* antes de o golpe sair, o Ponlon se prepara */
const PREPARO=16;
function preparando(s){
 if(s.prep===undefined){s.prep=PREPARO;s.mx=B.ex;s.my=B.ey; // a mira é travada quando o golpe é preparado
  if(B.an)B.an[s.meu?'m':'i'].prep=PREPARO}
 if(s.prep<=0)return false;
 if(--s.prep===0){
  if(s.meu){const v=Math.hypot(s.vx,s.vy),dx=s.mx-B.ax,dy=s.my-B.ay,d=Math.hypot(dx,dy)||1;s.x=B.ax;s.y=B.ay;s.vx=dx/d*v;s.vy=dy/d*v}
  if(B.an)B.an[s.meu?'m':'i'].atq=14;
 }
 return true;
}
function levou(lado){if(B.an)B.an[lado].dano=22}
/* postura de um Ponlon neste instante (usada no 2D e no 3D) */
function ocio(fase){
 const r=Math.sin(t/14+fase),ciclo=(t+fase*40)%260;
 return{dx:0,dy:ciclo<26?Math.sin(ciclo/26*Math.PI)*7:0,sx:1-r*.018,sy:1+r*.032,rot:Math.sin(t/37+fase)*.035,giro:0,cab:Math.sin(t/31+fase*2)*.11+(ciclo>150&&ciclo<200?Math.sin((ciclo-150)/50*Math.PI)*.22:0)};
}
function pose(lado){
 const p=ocio(lado==='m'?0:2.3),a=B?.an?.[lado];if(!a)return p;
 const venci=B.fim>0&&(lado==='m'?(B.ini.hp<=0||B.capturado):J.time.every(m=>m.hp<=0))||(lado==='m'&&B.festa>0);
 if(venci){const s=Math.sin(t/8),pulo=Math.abs(s);p.dy=pulo*30;p.sy=pulo<.25?.84:1.08;p.sx=pulo<.25?1.13:.95;p.cab=Math.sin(t/5)*.3;p.rot=Math.sin(t/8)*.12;p.giro=Math.floor(t/25)%3===0?(t%25)/25*6.2832:0;p.festa=1;return p}
 if(a.dano>0){const k=a.dano/22;p.dx=-20*k+Math.sin(a.dano*1.9)*5*k;p.rot=-.38*k;p.sy=1-.16*k;p.sx=1+.1*k;p.cab=-.45*k;p.dy=0}
 else if(a.atq>0){const k=Math.sin(a.atq/14*Math.PI);p.dx=30*k;p.rot=.26*k;p.sy=1+.08*k;p.cab=.25*k;p.dy=5*k}
 else if(a.prep>0){const k=1-a.prep/PREPARO;p.dx=-10*k;p.rot=-.2*k;p.sy=1-.2*k;p.sx=1+.13*k;p.cab=-.3*k;p.dy=0}
 return p;
}
function comPose(lado,cx,pe,dir,desenha_){
 const p=pose(lado);
 x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(cx,pe,28-p.dy*.4,7,0,0,7);x.fill();
 x.save();x.translate(cx+dir*p.dx,pe-p.dy);x.rotate(dir*(p.rot+p.cab*.12));x.scale(p.sx*(p.giro?Math.cos(p.giro):1),p.sy);x.translate(-cx,-pe);desenha_();x.restore();
}
const meuParado=desenhaMeu;
desenhaMeu=(m,branco)=>comPose('m',B.ax,B.py,1,()=>meuParado(m,branco));
/* montaria no visual 2D: sentado, com as pernas dos lados da ave */
function euSentado(px,py){
 x.save();x.beginPath();x.rect(px-30,py-60,60,64);x.clip();eu(px,py-2,false);x.restore();
 x.fillStyle=CALCAS[J.roupa?.k]||'#2b3060';
 for(const s of[-1,1]){x.save();x.translate(px+s*5,py+2);x.rotate(-s*.75);x.fillRect(-2.5,0,5,11);x.restore();x.fillRect(px+s*13-2.5,py+8,5,8)}
}
/* o mesmo botão abre e fecha */
let dono_=null;
function marcaAberto(){for(const b of $('acoes').children){const a=!$('janela').hidden&&b.textContent===dono_;b.classList.toggle('aberto',a);b.setAttribute('aria-pressed',a)}}
function alterna(nome,abrir){
 if(!J)return;
 if(!$('janela').hidden&&dono_===nome){dono_=null;prova=null;fecha();return}
 if(B||dialogo)return;
 abrir();dono_=nome;marcaAberto();
}
const abreV=abre;abre=function(h){if($('janela').hidden)dono_=null;abreV(h);marcaAberto()};
const fechaV=fecha;fecha=function(){dono_=null;fechaV();marcaAberto()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&J&&!$('janela').hidden&&dono_)fecha()});
/* cores e tamanho dos botões de ação */
const TOM={'Ataque':'perigo','Habilidade':'forte','Especial ★':'forte','Mega ✦':'forte','Capturar':'bom','Poção':'bom','Fugir':'perigo'};
new MutationObserver(()=>{const c=$('acoes'),n=c.children.length;c.classList.toggle('muitos',n>4);c.classList.toggle('luta',!!B);for(const b of c.children){const k=TOM[b.textContent]||(b.textContent.startsWith('Hab. ')?'forte':'');if(k)b.dataset.t=k}marcaAberto()}).observe($('acoes'),{childList:true});
