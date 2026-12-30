/* ===== Santuário dos Cristais (ao sul das grutas de pedra), o Guardião e a Pulseira de Mega Evolução ===== */
const SANTUARIO={n:'Santuário dos Cristais',r:[0,99,44,19],nv:30,fam:[],sp:[],raros:[],chao:['#3a3560','#342f57'],mato:'#8a7bd0',arv:['#4a3f86','#7ff0ff']};
const ALTAR_G={i:24,j:110};
{ // acrescenta 18 linhas ao sul do mundo, nas duas gerações; nada do mapa antigo muda (só abre a passagem)
 const linhas=()=>[...Array(18)].map((_,k)=>[...Array(W)].map((_,i)=>k<17&&i>0&&i<43?'.':'T'));
 const abre_=m=>{for(const j of[97,98,99])for(let i=10;i<14;i++)m[j][i]='P';m.push(...linhas());
  for(let j=100;j<108;j++)for(let i=1;i<43;i++)if(i<8||i>15)m[j][i]='T'; // corredor de entrada
  for(let j=100;j<=110;j++){m[j][11]='P';m[j][12]='P'}for(let i=11;i<=24;i++)m[110][i]='P';
  for(const[i,j]of[[18,105],[30,105],[36,110],[18,115],[30,115]])m[j][i]='T'};
 for(const n of[1,2]){abre_(GERACOES[n].mapa);GERACOES[n].REG.push(SANTUARIO)}
 abre_(mapa);REG.push(SANTUARIO);H=118;
}
Object.defineProperty(S,'guardiao',{value:['Guardião dos Cristais','gelo','luz'],enumerable:false}); // fora da Ponlondex e da natureza
const ehG=id=>id==='guardiao';
const forteGu=forte;forte=id=>ehG(id)||forteGu(id);
const atrGu=atr;atr=id=>ehG(id)?{atq:112,def:122,vel:90}:atrGu(id);
function cristal(c,pts,cor,branco){
 c.beginPath();pts.forEach(([a,b],k)=>k?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fillStyle=branco?'#fff':cor;c.fill();c.strokeStyle='#1b1a2e';c.lineWidth=2;c.stroke();
 c.beginPath();c.moveTo(...pts[0]);c.lineTo(...pts[pts.length>>1]);c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=1.2;c.stroke();
}
function desenhaGuardiao(c,px,py,r,f=1,branco){
 const s=r/36,br=Math.sin(t/16);
 c.save();c.translate(px,py);c.scale(f*s,s);c.lineJoin='round';
 const g=c.createRadialGradient(0,0,8,0,0,70);g.addColorStop(0,'rgba(170,140,255,.55)');g.addColorStop(1,'rgba(170,140,255,0)');c.fillStyle=g;c.fillRect(-70,-70,140,140);
 c.translate(0,br*1.5);
 // duas pernas de rena, em pé
 cristal(c,[[-18,16],[-4,18],[-8,34],[-2,46],[-18,46],[-16,32]],'#4fd6ff',branco);cristal(c,[[4,18],[18,16],[16,32],[20,46],[4,46],[9,34]],'#c98aff',branco);
 cristal(c,[[-20,44],[-2,44],[0,50],[-22,50]],'#2b2a55',branco);cristal(c,[[2,44],[21,44],[23,50],[0,50]],'#2b2a55',branco);
 // tronco e braços
 cristal(c,[[0,-14],[20,-6],[16,18],[0,26],[-16,18],[-20,-6]],'#7a8cff',branco);cristal(c,[[0,-8],[9,4],[0,18],[-9,4]],br>0?'#ff8ad8':'#ffd76a',branco);
 cristal(c,[[-18,-8],[-34,6],[-38,22],[-28,18],[-22,6],[-14,2]],'#5be0b0',branco);cristal(c,[[18,-8],[34,6],[38,22],[28,18],[22,6],[14,2]],'#ff9a5a',branco);
 // cabeça de rena
 cristal(c,[[-11,-34],[11,-34],[13,-20],[5,-10],[-5,-10],[-13,-20]],'#9fe8ff',branco);
 cristal(c,[[-12,-30],[-25,-34],[-13,-23]],'#7a8cff',branco);cristal(c,[[12,-30],[25,-34],[13,-23]],'#7a8cff',branco);
 for(const[m,c1,c2,c3]of[[-1,'#ff8ad8','#ffd76a','#5be0b0'],[1,'#7ff0ff','#c98aff','#ff9a5a']]){
  cristal(c,[[m*5,-34],[m*14,-52],[m*19,-50],[m*11,-33]],c1,branco);cristal(c,[[m*13,-49],[m*30,-60],[m*27,-51],[m*18,-47]],c2,branco);
  cristal(c,[[m*13,-50],[m*11,-68],[m*17,-58],[m*18,-50]],c3,branco);cristal(c,[[m*22,-55],[m*34,-70],[m*30,-55]],c1,branco)}
 c.fillStyle='#fff';c.shadowColor='#7ff0ff';c.shadowBlur=10;for(const a of[-6,6]){c.beginPath();c.ellipse(a,-24,2.6,3.6,0,0,7);c.fill()}
 c.fillStyle='#ff5a7a';c.shadowColor='#ff5a7a';c.beginPath();c.arc(0,-13,3,0,7);c.fill();c.shadowBlur=0;
 for(let n=0;n<6;n++){const a=t/30+n*1.047,ex=Math.cos(a)*48,ey=Math.sin(a)*18;cristal(c,[[ex,ey-6],[ex+4,ey],[ex,ey+6],[ex-4,ey]],['#ff8ad8','#7ff0ff','#ffd76a'][n%3],branco)}
 c.restore();
}
const bichoGu=bicho;bicho=function(c,id,px,py,r,f=1,branco){ehG(id)?desenhaGuardiao(c,px,py,r*1.15,f,branco):bichoGu(c,id,px,py,r,f,branco)};
/* ---------- a batalha ---------- */
const INSIG_GUARDIAO=2,CHEFE={vida:3.4,forca:1.15};
function desafiaGuardiao(){
 const nv=lim(Math.max(...J.time.map(m=>m.nv))-2,12,70),chefe={id:'guardiao',nv,xp:0,chefe:CHEFE.vida};chefe.hp=maxhp(chefe);
 J.time.forEach(m=>m.hp=maxhp(m));
 batalha([chefe],'guardiao');
 if(B){B.chefe={turno:0,cd:420,carga:0};msg('O Guardião dos Cristais desperta! Cuidado: o Prisma Final causa 100 de dano.')}
}
golpeChefe=()=>{
 const c=B?.chefe;if(!c)return false;
 if(J.turnos){ // anuncia num turno, dispara no seguinte: dá tempo de trocar de Ponlon
  c.turno++;if(c.turno%3===2){msg('⚠ O Guardião está reunindo os cristais... o próximo golpe é o Prisma Final!');return false}
  if(c.turno%3)return false}
 else if(!c.carga)return false;
 const d=Math.hypot(B.ax-B.ex,B.ay-B.ey)||1;
 B.tiros.push({x:J.turnos?B.ex:B.ex-25,y:J.turnos?B.ey:B.ay,vx:J.turnos?(B.ax-B.ex)/d*5:-4,vy:J.turnos?(B.ay-B.ey)/d*5:0,tp:'luz',exato:100,prisma:1,r:18});
 c.carga=0;c.cd=480;B.ecd=110;msg('Guardião dos Cristais usou PRISMA FINAL!');tom(180,.4,'sawtooth');tom(740,.5,'triangle',.1);return true;
};
const projGu=projetil;
projetil=function(s){
 if(!s.prisma)return projGu(s);
 x.save();x.translate(s.x,s.y);x.shadowBlur=20;for(let k=0;k<6;k++){const a=t/6+k*1.047,cor=['#ff8ad8','#7ff0ff','#ffd76a','#5be0b0','#c98aff','#ff9a5a'][k];x.shadowColor=cor;x.save();x.rotate(a);cristal(x,[[0,-26],[6,-10],[0,0],[-6,-10]],cor);x.restore()}x.fillStyle='#fff';x.beginPath();x.arc(0,0,9,0,7);x.fill();x.restore();
 for(let k=0;k<2;k++)parts.push({x:s.x,y:s.y,vx:Math.random()*3-1.5,vy:Math.random()*3-1.5,v:18,k:['#ff8ad8','#7ff0ff','#ffd76a'][rnd(3)]});
};
const arenaGu=arena;
arena=function(){
 const c=B?.chefe;
 if(c&&!J.turnos&&!B.fim&&!B.cap){if(--c.cd<=0&&!c.carga){c.carga=1;B.ecd=70;msg('⚠ Prisma Final chegando! Desvie com ▲▼!')}}
 arenaGu();
 if(B?.chefe)for(const s of B.tiros)if(!s.meu&&!s.exato&&!s.forca){s.forca=1;s.dano=Math.round(s.dano*CHEFE.forca)} // golpes comuns mais pesados
};
const venceuGu=venceu;
venceu=function(){
 if(B?.lider!=='guardiao')return venceuGu();
 if(B.fila?.length)return venceuGu();
 const m=J.time[J.at],primeira=!J.pulseira;m.xp+=150;while(m.nv<100&&m.xp>=m.nv*16){m.xp-=m.nv*16;m.nv++;m.hp=maxhp(m)}
 const ganho=primeira?1000:300;J.moedas+=ganho;J.pulseira=1;burst(B.ex,B.ey,'#7ff0ff',60);tom(523,.2);tom(784,.25,'triangle',.15);tom(1046,.4,'triangle',.3);
 acaba(primeira?'Vitória! Você ganhou a PULSEIRA DE MEGA EVOLUÇÃO!':`Vitória! +${ganho} moedas.`,200);
};
/* ---------- o lugar no mapa ---------- */
let pertoG=false;
const mundoGu=mundo;
mundo=function(){
 mundoGu();if(!J||modo!=='mundo'||dentro||dialogo||voando)return;
 const cx=lim(wp.x-180,0,W*C-360),cy=lim(wp.y-200,0,H*C-400),ax=ALTAR_G.i*C+15,ay=ALTAR_G.j*C+15;
 if(cy+400>99*C&&cx<44*C){
  for(const[i,j,k]of[[9,101,0],[14,104,1],[9,107,2],[19,108,3],[28,108,4],[21,113,5],[27,113,0],[33,103,1],[38,107,2],[5,111,3],[40,114,4]]){const px=i*C+15-cx,py=j*C+15-cy,cor=['#ff8ad8','#7ff0ff','#ffd76a','#5be0b0','#c98aff','#ff9a5a'][k];
   if(px>-20&&px<380&&py>-30&&py<430){x.save();x.translate(px,py);x.shadowColor=cor;x.shadowBlur=8+Math.sin(t/12+i)*5;cristal(x,[[0,-18],[7,-4],[4,10],[-4,10],[-7,-4]],cor);x.restore()}}
  const px=ax-cx,py=ay-cy;if(px>-60&&px<420&&py>-80&&py<480){desenhaGuardiao(x,px,py-22,26);x.fillStyle='#fff';x.font='bold 10px system-ui';x.textAlign='center';x.fillText(J.pulseira?'Guardião (revanche)':'Guardião dos Cristais',px,py+22);x.textAlign='left'}
 }
 const perto_=Math.hypot(wp.x-ax,wp.y-ay)<34;
 if(perto_&&!pertoG){pertoG=true;
  if(nInsig()<INSIG_GUARDIAO)fala('Guardião dos Cristais',[`Volte com ${INSIG_GUARDIAO} insígnias (você tem ${nInsig()}). Só então medirei sua força.`]);
  else fala('Guardião dos Cristais',[J.pulseira?'A pulseira já é sua. Quer lutar de novo?':'Quem busca a Mega Evolução precisa me vencer.','Meu Prisma Final causa exatamente 100 de dano. Leve um time forte.'],desafiaGuardiao);
 }else if(!perto_)pertoG=false;
};
