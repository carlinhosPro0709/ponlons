/* ===== minimapa e mapa do mundo (desenhado a partir do mapa real) ===== */
let mapaBase_=null,mapaChave='';
const ehGinasio=c=>c.t==='ginasio'||c.t==='fogo'||!!GIN[c.t];
const nomeGin=c=>c.t==='ginasio'?'Terra':c.t==='fogo'?'Fogo':GIN[c.t].nome;
const corGin=c=>TC[c.t][0];
const venceuGin=c=>c.t==='ginasio'?!!J.insignia:c.t==='fogo'?!!J.fogo:!!J.ins?.[c.t];
const conhecido=c=>venceuGin(c)||!!J.gimVistos?.[c.t];
function descobre(){
 const i=wp.x/C,j=wp.y/C;
 for(const c of casas)if(ehGinasio(c)&&!J.gimVistos?.[c.t]&&Math.hypot(c.i+c.w/2-i,c.j+c.h/2-j)<8){(J.gimVistos??={})[c.t]=1;salva();msg(`Ginásio ${nomeGin(c)} marcado no mapa!`)}
}
function corTile(i,j){
 const k=mapa[j][i],g=regiaoEm(i,j);
 if(k==='W')return'#3d9be9';
 if(k==='P'||k==='D')return'#e3c98f';
 if(k==='H'){const c=casas.find(c=>i>=c.i&&i<c.i+c.w&&j>=c.j&&j<c.j+c.h);return c?.t==='sino'&&!J.sino?'#6b6f7c':'#8a4f32'}
 if(k==='T'||k==='F')return g?g.arv[0]:'#1f6b3a';
 if(k==='g')return g?g.mato:'#2f8f46';
 if(k==='s')return'#edd28a';
 if(k==='n')return'#eef6ff';
 return g?g.chao[0]:'#77c95f';
}
function fundoMapa(){
 const chave=GER+':'+(J.sino?1:0)+':'+casas.length+':'+mapa[10].join('').length+':'+CIDADES[0]?.n;
 if(mapaBase_&&chave===mapaChave)return mapaBase_;
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){g.fillStyle=corTile(i,j);g.fillRect(i,j,1,1)}
 mapaChave=chave;return mapaBase_=c;
}
// desenha a janela [i0,j0,n x m blocos] do mundo em (px,py) com "z" pontos por bloco
function pintaMapa(g,px,py,i0,j0,n,m,z,nomes){
 g.save();g.beginPath();g.rect(px,py,n*z,m*z);g.clip();g.fillStyle='#171322';g.fillRect(px,py,n*z,m*z);
 g.imageSmoothingEnabled=false;g.drawImage(fundoMapa(),i0,j0,n,m,px,py,n*z,m*z);
 const X=i=>px+(i-i0)*z,Y=j=>py+(j-j0)*z;
 const ponto=(a,b,r,cor,borda='#fff')=>{g.beginPath();g.arc(a,b,r,0,7);g.fillStyle=cor;g.fill();g.lineWidth=1.5;g.strokeStyle=borda;g.stroke()};
 g.textAlign='center';
 for(const v of CIDADES){const a=X(v.x+1),b=Y(v.y);g.fillStyle='#fff';g.fillRect(a-3,b-2,6,5);g.fillStyle='#c4202f';g.beginPath();g.moveTo(a-5,b-2);g.lineTo(a,b-6);g.lineTo(a+5,b-2);g.fill()
  if(nomes){g.font='bold 9px system-ui';g.lineWidth=3;g.strokeStyle='#1b1a2e';const txt=J.visit?.[v.n]?v.n:'?';g.strokeText(txt,a,b+14);g.fillStyle='#fff';g.fillText(txt,a,b+14)}}
 if(nomes){g.font='italic 9px system-ui';for(const r of REG){const a=X(r.r[0]+r.r[2]/2),b=Y(r.r[1]+r.r[3]/2);g.lineWidth=3;g.strokeStyle='rgba(27,26,46,.8)';g.strokeText(r.n,a,b);g.fillStyle='#ffe9a8';g.fillText(r.n,a,b)}}
 for(const c of casas){
  if(ehGinasio(c)&&conhecido(c)){const a=X(c.i+c.w/2),b=Y(c.j+c.h/2);ponto(a,b,Math.max(4,z*1.2),corGin(c),venceuGin(c)?'#ffe66d':'#fff');g.fillStyle='#fff';g.font='bold 8px system-ui';g.fillText(venceuGin(c)?'★':'G',a,b+3)}
  if(c.t==='sino'&&J.sino){g.fillStyle='#ffd23f';g.font='12px system-ui';g.fillText('♪',X(c.i+1.5),Y(c.j+2))}}
 for(const n of npcs)if(n.id==='festa')ponto(X(n.i+.5),Y(n.j+.5),3.5,'#ffd23f');
 for(const p of Object.values(outros))if(!p.d||p.d===1000||p.d===2000)ponto(X(p.x/C),Y(p.y/C),3,'#4fb0ff');
 const a=X(wp.x/C),b=Y(wp.y/C),ang=hx||dy_?Math.atan2(dy_,hx):olha<0?Math.PI:0;
 ponto(a,b,4,'#ff2f4f');g.save();g.translate(a,b);g.rotate(ang);g.fillStyle='#fff';g.beginPath();g.moveTo(9,0);g.lineTo(4,-3);g.lineTo(4,3);g.fill();g.restore();
 g.restore();g.textAlign='left';
}
const MINI={x:250,y:32,l:104};
const janelaEm=(c,v,max)=>lim(c-v/2,0,max-v);
function desenhaMini(){
 const n=32,z=(MINI.l-4)/n;
 x.fillStyle='rgba(29,33,64,.9)';x.fillRect(MINI.x,MINI.y,MINI.l,MINI.l);
 pintaMapa(x,MINI.x+2,MINI.y+2,janelaEm(wp.x/C,n,W),janelaEm(wp.y/C,n,H),n,n,z,false);
 x.fillStyle='#fff';x.font='bold 9px system-ui';x.fillText('⤢',MINI.x+MINI.l-11,MINI.y+MINI.l-5);
}
const mundoMini=mundo;
mundo=function(){
 mundoMini();
 if(J&&modo==='mundo'&&!dentro){descobre();if(!dialogo)desenhaMini()}
};
let mapaZoom=0;
function mapaGrande(){
 if(!J||B)return;
 abre(`<button id="v">Fechar</button> <button id="zm">${mapaZoom?'Ver o mundo todo':'Aproximar'}</button><h2>Mapa</h2><canvas id="mg" width="416" height="${H*4}" style="width:100%;display:block;background:#171322"></canvas><p><small>🔴 você · 🔵 outros jogadores · G ginásio descoberto · ★ vencido · 🏠 cidades</small></p>`);
 $('v').onclick=fecha;$('zm').onclick=()=>{mapaZoom=1-mapaZoom;mapaGrande()};
 const cv_=$('mg'),g=cv_.getContext('2d');
 const passo_=()=>{if(!cv_.isConnected||$('janela').hidden)return;
  if(mapaZoom){const n=52,m=50;pintaMapa(g,0,0,janelaEm(wp.x/C,n,W),janelaEm(wp.y/C,m,H),n,m,8,true)}else pintaMapa(g,0,0,0,0,W,H,4,true);
  setTimeout(passo_,250)};
 passo_();
}
cv.addEventListener('pointerdown',e=>{
 if(modo!=='mundo'||!J||dentro||dialogo)return;
 const r=cv.getBoundingClientRect(),a=(e.clientX-r.left)*360/r.width,b=(e.clientY-r.top)*400/r.height;
 if(a>=MINI.x&&a<=MINI.x+MINI.l&&b>=MINI.y&&b<=MINI.y+MINI.l){e.preventDefault();mapaGrande()}
});
