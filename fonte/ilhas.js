/* ===== GERAÇÃO 1 EM ILHAS: canais de mar com praias, pontes ligando tudo (ninguém fica isolado) ===== */
/* coloca um prédio no chão livre mais perto de um ponto, nas cidades das duas gerações */
function erguer(n,tipo,w,h,perto,chao){
 const g=GERACOES[n],m=g.mapa,ocup=[...g.npcs,...g.trein,...g.baus];
 const livre=(i,j)=>{for(let b=j-1;b<=j+h+1;b++)for(let a=i-1;a<=i+w;a++){if(!chao.includes(m[b]?.[a]??'x')||ocup.some(o=>o.i===a&&o.j===b))return false}return true};
 let melhor=null;
 for(let j=2;j<Math.min(57,m.length-h-3);j++)for(let i=2;i<m[0].length-w-2;i++){const d=Math.hypot(i+w/2-perto[0],j+h/2-perto[1]);if((!melhor||d<melhor.d)&&livre(i,j))melhor={i,j,d}}
 if(!melhor)return null;
 const{i,j}=melhor,c={i,j,t:tipo,w,h,n:g.casas.length,di:i+(w>>1),dj:j+h-1};g.casas.push(c);
 const pinta_=(a,b,k)=>{m[b][a]=k;if(n===GER)mapa[b][a]=k};
 for(let b=j;b<=j+h;b++)for(let a=i-1;a<=i+w;a++)pinta_(a,b,'.');
 for(let b=j;b<j+h;b++)for(let a=i;a<i+w;a++)pinta_(a,b,'H');
 pinta_(c.di,c.dj,'D');pinta_(c.di,c.dj+1,'P');
 if(n===GER)casas.push({...c});
 return c;
}
for(const n of[1,2]){erguer(n,'roupas',4,3,[17,33],'.gF');erguer(n,'estadio',11,5,[40,24],'.gFTP')}

function ilhar(g){
 const m=g.mapa,L=m[0].length,LIM=58,passa=k=>k&&!'TWH'.includes(k);
 const alcance=()=>{const v=new Set(),s=[[11,33]];v.add(33*L+11);while(s.length){const[i,j]=s.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x_=i+a,y=j+b;if(x_>=0&&x_<L&&passa(m[y]?.[x_])&&!v.has(y*L+x_)){v.add(y*L+x_);s.push([x_,y])}}}return v};
 /* paredes retas de árvores viram campo aberto */
 for(let j=1;j<LIM;j++){const n=m[j].filter(k=>k==='T').length;if(n>L*.6)for(let i=1;i<L-1;i++)if(m[j][i]==='T')m[j][i]='.'}
 const guarda=new Set();
 const protege=(i,j,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)guarda.add((j+b)*L+i+a)};
 for(let j=0;j<m.length;j++)for(let i=0;i<L;i++)if('HDFn'.includes(m[j][i]))protege(i,j,m[j][i]==='n'?0:1);
 for(const o of[...g.npcs,...g.trein,...g.baus])protege(o.i,o.j,2);
 for(const k of g.SANT){const[i,j]=k.split(',').map(Number);protege(i,j,1)}
 for(const a of Object.values(ALTARES))if(a.alvo)for(const[i,j]of[a.alvo,...a.marcas])protege(i,j,1);
 protege(11,33,3);protege(ALTAR_G.i,ALTAR_G.j,3);
 /* mar: canais sinuosos e costa irregular */
 for(let j=0;j<LIM;j++)for(let i=0;i<L;i++){
  const u=i+2.6*Math.sin(j/4.3)+1.2*Math.sin(j/1.9+i/7),v=j+2.2*Math.sin(i/5.1)+Math.sin(i/2.3+j/6);
  const canal=[23.5,49,76].some(c=>Math.abs(u-c)<1.7)||[10,23,39.5,48.5].some(c=>Math.abs(v-c)<1.45)||u<2.2||u>L-3.2||v<1.4;
  if(!canal||guarda.has(j*L+i))continue;
  if(m[j][i]==='P'){continue} // estrada sobre o mar vira ponte
  m[j][i]='W';
 }
 /* praias */
 for(let j=1;j<LIM;j++)for(let i=1;i<L-1;i++)if(m[j][i]==='.'&&!guarda.has(j*L+i)&&[m[j-1][i],m[j+1][i],m[j][i-1],m[j][i+1]].includes('W'))m[j][i]='s';
 /* pontes: liga à terra principal tudo o que ficou separado */
 for(let volta=0;volta<60;volta++){
  const v=alcance();let inicio=null;const visto=new Set();
  const alvos=[...g.casas.map(c=>[c.di,c.dj]),...[...g.npcs,...g.trein,...g.baus].map(o=>[o.i,o.j])];
  for(let j=1;j<LIM&&!inicio;j++)for(let i=1;i<L-1&&!inicio;i++){
   const k=j*L+i;if(!passa(m[j][i])||v.has(k)||visto.has(k))continue;
   const ilha=[[i,j]],s=[[i,j]];visto.add(k);while(s.length){const[a,b]=s.pop();for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const x_=a+c,y=b+d,q=y*L+x_;if(passa(m[y]?.[x_])&&!visto.has(q)&&!v.has(q)){visto.add(q);s.push([x_,y]);ilha.push([x_,y])}}}
   if(ilha.length>25||alvos.some(([a,b])=>ilha.some(p=>p[0]===a&&p[1]===b)))inicio=ilha;
  }
  if(!inicio)break;
  /* menor travessia (por água ou mato fechado) até a terra já ligada */
  const veio=new Map(inicio.map(([a,b])=>[b*L+a,null])),fila=[...inicio.map(([a,b])=>b*L+a)];let fim=null;
  while(fila.length&&fim===null){const q=fila.shift(),a=q%L,b=(q-a)/L;for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const x_=a+c,y=b+d,z=y*L+x_;if(x_<1||x_>L-2||y<1||y>=m.length-1||veio.has(z)||'HD'.includes(m[y][x_]))continue;veio.set(z,q);if(v.has(z)){fim=z;break}fila.push(z)}}
  if(fim===null)break;
  for(let q=veio.get(fim);q!==null&&q!==undefined;q=veio.get(q)){const a=q%L,b=(q-a)/L;if(!passa(m[b][a]))m[b][a]='P'}
 }
}
ilhar(GERACOES[1]);
if(GER===1)mapa.forEach((l,j)=>l.splice(0,l.length,...GERACOES[1].mapa[j]));

/* pontes de madeira: estrada com mar dos dois lados */
const ehPonte=(i,j)=>GER===1&&mapa[j]?.[i]==='P'&&((mapa[j][i-1]==='W'||mapa[j][i-2]==='W')&&(mapa[j][i+1]==='W'||mapa[j][i+2]==='W')||(mapa[j-1]?.[i]==='W'||mapa[j-2]?.[i]==='W')&&(mapa[j+1]?.[i]==='W'||mapa[j+2]?.[i]==='W'));
const mapaPt=desenhaMapa;
desenhaMapa=function(cx,cy){
 mapaPt(cx,cy);
 for(let j=Math.floor(cy/C);j<=Math.floor((cy+400)/C);j++)for(let i=Math.floor(cx/C);i<=Math.floor((cx+360)/C);i++){if(!ehPonte(i,j))continue;const a=i*C,b=j*C;x.fillStyle='#b98a4e';x.fillRect(a,b,C,C);x.strokeStyle='#7a5228';x.lineWidth=2;for(let n=7;n<C;n+=8){x.beginPath();x.moveTo(a,b+n);x.quadraticCurveTo(a+C/2,b+n+2,a+C,b+n);x.stroke()}}
 for(const c of casas){if(c.t!=='estadio')continue;const px=(c.i+c.w/2)*C,py=(c.j+c.h/2)*C-8;if(px<cx-220||px>cx+580||py<cy-180||py>cy+580)continue;
  const oval=(rx,ry,cor,dy=0)=>{x.fillStyle=cor;x.beginPath();x.ellipse(px,py+dy,rx,ry,0,0,7);x.fill();x.strokeStyle='#1b1a2e';x.lineWidth=2;x.stroke()};
  oval(c.w*C/2+10,c.h*C/2+4,'#c9ced8',12);oval(c.w*C/2+10,c.h*C/2+4,'#f4f4fa');oval(c.w*C/2-16,c.h*C/2-18,'#3d7be9');oval(c.w*C/2-38,c.h*C/2-34,'#ffd23f');oval(c.w*C/2-62,c.h*C/2-48,'#4aaa58');
  x.fillStyle='#7a4a21';x.beginPath();x.roundRect(c.di*C+4,c.dj*C,22,30,[10,10,0,0]);x.fill();
  x.fillStyle='#8a5ac8';x.font='bold 14px system-ui';x.textAlign='center';x.lineWidth=3;x.strokeStyle='#fff';x.strokeText('LIGA LAVANDA',px,py-c.h*C/2-12);x.fillText('LIGA LAVANDA',px,py-c.h*C/2-12);x.textAlign='left'}
};
/* jogo salvo (ou voo) num ponto que virou mar: vai para a terra firme mais próxima */
const mundoIl=mundo;
mundo=function(){
 if(J&&modo==='mundo'&&!dentro&&!voando&&!nadando&&solido(wp.x,wp.y+8)){
  const ci=Math.floor(wp.x/C),cj=Math.floor(wp.y/C);
  busca:for(let r=1;r<20;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const i=ci+a,j=cj+b;if(mapa[j]?.[i]&&!'TWH'.includes(mapa[j][i])){wp={x:i*C+15,y:j*C+8};break busca}}
 }
 mundoIl();
};
