/* ===== GERAÇÃO 2 — Arquipélago Aurora: criaturas, mundo, ginásios ===== */
GERACOES[1]={...foto(),nome:'Terras de Brisa',resumo:'A aventura original: Chudar, Asunfler, Plomodov e Piero.'};

/* ---------- criaturas ---------- */
const DEF2={},S2={},EVO2={};
const prop=(id,nome,tipo,d,r)=>{S2[id]=[nome,tipo];DEF2[id]=d;RARIDADE[id]=r};
INI2.forEach((f,k)=>f.n.forEach((n,e)=>{const id=`zi${k}_${e}`;prop(id,n,f.t,{parts:[ESP(f.p[e].join(';'))],o:f.o[e],cor:f.cor,k:f.k,m:f.m,st:e+1,ini:k},'r');if(e<2)EVO2[id]={para:`zi${k}_${e+1}`,como:'nivel',v:[14,30][e]}}));
const COMO2={6:['joia'],19:['joia'],22:['joia'],7:['amizade',6],16:['amizade',6]};
F2.forEach((f,k)=>{const nomes=f.n.split(','),tipos=f.t.split(',');nomes.forEach((n,e)=>{const id=`zf${k}_${e}`;
 const camadas=[f.p,e>0&&f.p2,e>1&&f.p3].filter(Boolean).map(l=>ESP(l.join(';')));
 const raro=e===0?(k===19||k===20?'r':'c'):e<nomes.length-1?(k===20?'r':'c'):(k===19||k===20?'l':'r');
 prop(id,n,tipos[e],{parts:camadas,o:f.o,cor:f.cor,k:f.k,m:f.m,st:e+1,fam:k},raro);
 if(e<nomes.length-1){const c=COMO2[k]||['nivel',nomes.length===2?22:[16,32][e]];EVO2[id]={para:`zf${k}_${e+1}`,como:c[0],v:c[1]}}})});
UNICOS.forEach(([id,n,tp,cor,k,m,o,p,h])=>prop(id,n,tp,{parts:[ESP(p.join(';'))],o,cor,k,m,st:3,unico:h},id[1]==='m'?'m':'l'));

function bicho2(c,id,px,py,r,f,branco){
 const d=DEF2[id],base=branco?'#ffffff':d.cor||T[S[id][1]][1];
 const cor={c:base,d:misturaCor(base,-.3),l:misturaCor(base,.6),a:d.k[0],b:d.k[1],w:'#ffffff',n:'#1b1a2e'};
 const s=r/40*(.9+d.st*.09),m=d.m,onda=Math.sin(t/16+px*.03);
 c.save();c.translate(px,py);c.scale(f*s,s);
 c.fillStyle='rgba(0,0,0,.2)';c.fill(pt(E2(0,48,32,5)));
 if(m==='pula')c.translate(0,-Math.abs(Math.sin(t/11))*7);
 if(m==='voa')c.translate(0,Math.sin(t/12)*5-3);
 if(m==='flutua')c.translate(0,onda*5-3);
 if(m==='nada'){c.translate(Math.sin(t/20)*3,onda*2);c.rotate(Math.sin(t/14)*.06)}
 if(m==='anda')c.translate(Math.sin(t/22)*2.5,-Math.abs(Math.sin(t/11))*1.5);
 if(m==='balanca')c.rotate(Math.sin(t/18)*.07);
 if(m==='respira'){c.translate(0,46);c.scale(1,1+onda*.025);c.translate(0,-46)}
 c.lineJoin='round';c.lineCap='round';c.lineWidth=2.8;c.strokeStyle='#1b1a2e';
 const desenha=parte=>{
  let[forma,k]=parte.split('|'),anim='';while('<~^*'.includes(forma[0])){anim+=forma[0];forma=forma.slice(1)}
  const p=pt(forma);c.save();
  if(anim.includes('~'))c.scale(1+Math.sin(t/7)*.09,1+Math.sin(t/7)*.03);
  if(anim.includes('^'))c.rotate(Math.sin(t/13)*.07);
  if(anim.includes('*'))c.scale(1+Math.sin(t/4+forma.length)*.025,1+Math.sin(t/5)*.04);
  if(k==='t')c.stroke(p);
  else if(k==='g'){c.globalAlpha=.4;c.fillStyle=cor.a;c.fill(p);c.globalAlpha=.8;c.strokeStyle=cor.a;c.lineWidth=2;c.stroke(p)}
  else{ // sombra chapada: pinta escuro e sobrepõe a cor deslocada, presa dentro da forma
   c.fillStyle=cor[k];c.fill(p);
   if(k!=='w'&&k!=='n'){c.save();c.clip(p);c.fillStyle='rgba(20,10,50,.22)';c.fill(p);c.translate(-4,-5);c.fillStyle=cor[k];c.fill(p);c.restore()}
   c.stroke(p)}
  c.restore();
 };
 const todas=d.parts.slice().reverse().flatMap(l=>l.filter(q=>q[0]==='<')),frente=d.parts.flatMap(l=>l.filter(q=>q[0]!=='<'));
 todas.forEach(desenha);frente.forEach(desenha);
 /* olhos */
 const[ox,oy,or,sep,est]=d.o,pisca=(t+id.length*53+id.charCodeAt(2)*11)%190<7;
 for(const ex of sep?[ox,ox+sep]:[ox]){
  c.lineWidth=2.2;
  if(pisca||est===3){c.beginPath();c.arc(ex,oy-(est===3?0:1),or*.9,pisca?0:3.5,pisca?3.14:5.9);c.stroke();continue}
  c.fillStyle='#fff';c.beginPath();
  if(est===1){const lado=ex===ox?1:-1;c.moveTo(ex-or*1.2,oy-or*(lado>0?.9:.1));c.lineTo(ex+or*1.2,oy-or*(lado>0?.1:.9));c.quadraticCurveTo(ex,oy+or*1.8,ex-or*1.2,oy-or*(lado>0?.9:.1))}
  else c.ellipse(ex,oy,or,or*(est===2?1:1.2),0,0,7);
  c.fill();c.stroke();
  c.fillStyle=est===2?misturaCor(cor.a,-.35):'#1b1a2e';c.beginPath();c.ellipse(ex,oy+or*.15,or*(est===1?.28:.55),or*(est===2?.55:.72),0,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(ex-or*.2,oy-or*.25,or*.26,0,7);c.fill();
 }
 c.restore();
}
const bichoG1=bicho;
bicho=function(c,id,px,py,r,f=1,branco){
 if(DEF2[id])return bicho2(c,id,px,py,r,f,branco);
 if(GER!==1&&!S[id])return bicho2(c,'zf22_0',px,py,r,f,branco);
 bichoG1(c,id,px,py,r,f,branco);
};

/* evolução, força, atributos, golpes e ficha */
const eZ=id=>id[0]==='z';
const evoluiG=evolui;
evolui=function(m,joia){
 if(!eZ(m.id))return evoluiG(m,joia);
 const e=EVO2[m.id];if(!e)return'';
 const pode=e.como==='nivel'?m.nv>=e.v:e.como==='joia'?joia:(m.am||0)>=e.v;
 if(!pode)return'';const antes=S[m.id][0];m.id=e.para;m.hp=maxhp(m);J.vistos[m.id]=1;return` ${antes} evoluiu para ${S[m.id][0]}!`;
};
const forteG=forte;forte=id=>eZ(id)?DEF2[id].st>1:forteG(id);
const joiaG=podeJoia;const podeJoia2=id=>eZ(id)?EVO2[id]?.como==='joia':joiaG(id);
const atrG=atr;atr=id=>eZ(id)&&DEF2[id].ini!==undefined?INI2[DEF2[id].ini].atr:atrG(id);
// nome do golpe básico e do especial de cada família
const GOLPES2=['Rastro Prismático,Explosão de Geodo','Estridulada,Sinfonia do Capim','Jato de Tinta,Obra Caótica','Esporo Leve,Reino Micélio','Alfinetada,Mil Agulhas','Tijolada,Desabamento','Pingo de Cera,Vigília Eterna','Passo de Balé,Valsa Encantada','Trombada,Sonho Coletivo','Ferrão Raso,Arraia Voltaica','Fio Pegajoso,Teia Real','Jab Saltado,Cruzado Campeão','Cuspe de Brasa,Fornalha Viva','Dentada Verde,Banquete Silvestre','Furada,Broca Infernal','Barrigada,Decreto Glacial','Linguada Oculta,Cem Disfarces','Sopro Balão,Carga do Zepelim','Pirueta Cruel,Último Ato','Ponta Brilhante,Chuva de Constelações','Casulo Giratório,Voo Draconáutico','Choque Curto,Reator Máximo','Cabeçada Macia,Tempestade de Lã','Isca Luminosa,Boca do Abismo'];
const golpeG=golpeDe;
golpeDe=function(id){
 if(!eZ(id))return golpeG(id);const d=DEF2[id],tp=S[id][1];
 if(d.ini!==undefined){const[n,ef]=INI2[d.ini].golpe;return{nome:n+' ✦'.repeat(d.st-1),ef,tp}}
 return{nome:d.fam!==undefined?GOLPES2[d.fam].split(',')[1]:`${EFT[tp][1]} de ${S[id][0]}`,ef:EFT[tp][0],tp};
};
const fichaG=ficha;
ficha=function(id){
 if(!eZ(id))return fichaG(id);const d=DEF2[id],e=EVO2[id],g=golpeDe(id);
 const basico=d.ini!==undefined?INI2[d.ini].basico:d.fam!==undefined?GOLPES2[d.fam].split(',')[0]:'Investida Antiga';
 const jeito=d.ini!==undefined?INI2[d.ini].jeito:d.unico?'reservado e majestoso':temperos[num(id)%10].toLowerCase();
 const onde=d.ini!==undefined?`${S[id][0]} ${INI2[d.ini].hist}.`:d.unico?`Conta a lenda: ${S[id][0]} ${d.unico}.`:`${S[id][0]} vive ${F2[d.fam].w} e ${habitos[num(id)%10]}.`;
 const evo=e?` Evolui ${e.como==='nivel'?`no nível ${e.v}`:e.como==='joia'?`com uma joia de ${T[S[id][1]][0]}`:`após ${e.v} vitórias juntos (amizade)`}.`:'';
 return{jeito,historia:onde+evo,hab:`${basico} · ${g.nome} (${TXT[g.ef]})`,...atr(id)};
};

/* ---------- mundo ---------- */
function montaGen2(){
 mapa.forEach((l,j)=>l.forEach((_,i)=>l[i]=i===0||j===0||i===W-1||j===H-1?'T':'.'));
 [casas,baus,trein,npcs,REG,CIDADES,SEGREDOS].forEach(a=>a.splice(0));for(const k of Object.keys(GIN))delete GIN[k];SANT.clear();
 const fam=(nv,...ks)=>ks.flatMap(k=>Object.keys(S2).filter(id=>DEF2[id].fam===k&&(DEF2[id].st===1||(DEF2[id].st===2&&nv>=16)||(DEF2[id].st===3&&nv>=30))));
 const reg=(n,cx,cy,nv,ks,raros,chao,mato,arv)=>REG.push({n,r:[cx*26,cy*20,26,20],nv,sp:fam(nv,...ks),raros,chao,mato,arv,fam:[]});
 reg('Colinas do Moinho',0,0,12,[4,1,13],['zm2'],['#d8e58a','#cfdd7f'],'#8fa62e',['#7c8f2a','#c9dc5a']);
 reg('Vale dos Sonhos',1,0,28,[8,2,7],['zm0','zl5'],['#d9c2f2','#d0b6ee'],'#9a6ad0',['#7a48b0','#e3b8ff']);
 reg('Serra dos Cristais',2,0,30,[5,0,14],['zl0'],['#c6d2dc','#bbc8d3'],'#6fa3b8',['#4a7f96','#a6ecff']);
 reg('Céu dos Dragões',3,0,36,[20,19,17],['zm1'],['#b9d8ff','#add0fc'],'#5b7fd8',['#3b55a8','#ffd76a']);
 reg('Litoral da Alvorada',0,1,4,[4,1,22],['zm3'],['#8fd46c','#86cc64'],'#2f8f46',['#1f6b3a','#4fbf6a']);
 reg('Bosque dos Casulos',1,1,9,[1,10,3],['zl3'],['#6fbf7a','#66b571'],'#2a6b40',['#2c5b3a','#c8f560']);
 reg('Planície de Cinzas',2,1,14,[12,5,21],['zl1'],['#b89a8a','#ae9081'],'#c2552d',['#4a3030','#ff8a4d']);
 reg('Dunas Elétricas',3,1,26,[14,0,9],['zl4'],['#f2d68a','#ead07f'],'#c9a11f',['#b07a1a','#fff04d']);
 reg('Brejo Nanquim',0,2,16,[3,16,13],[],['#7a9a7e','#718f75'],'#41603a',['#2f4a38','#8a6ad0']);
 reg('Campos do Tambor',1,2,23,[11,4,16],['zl6'],['#e8b48a','#dfaa80'],'#a8552f',['#8a3a28','#ffc27a']);
 reg('Baía Safira',2,2,19,[2,23,9,15],['zl2'],['#a8e6dc','#9dddd3'],'#2f9fb0',['#e0607a','#ffa0b0']);
 reg('Terras do Crepúsculo',3,2,32,[6,18,23,7],['zl7'],['#8a7fb8','#8175ae'],'#4a3a8a',['#2f2456','#b090ff']);
 /* divisas naturais e lagos */
 pinta(1,20,W-2,1,'T');pinta(1,40,W-2,1,'T');for(const i of[26,52,78])pinta(i,1,1,H-2,'T');
 for(const r of[[18,3,6,4],[60,8,4,3],[2,26,6,5],[31,24,5,4],[96,24,6,4],[3,45,6,5],[56,44,6,5],[70,55,7,4],[96,46,4,5],[30,8,4,3]])pinta(...r,'W');
 /* estradas */
 for(const i of[11,40,66,90])pinta(i,1,2,H-2,'P');for(const j of[4,15,33,53])pinta(1,j,W-2,2,'P');
 /* cidades */
 const cid=[['Porto Alvorada',11,33],['Vila Casulo',40,33,'g2a'],['Cinzaforte',66,33,'g2b'],['Cais Safira',66,53,'g2c'],['Forte Tambor',40,53,'g2d'],['Mentália',40,15,'g2e'],['Ninho Celeste',90,15,'g2f'],['Moinho Velho',11,15],['Mirante',11,4]];
 const falas={'Porto Alvorada':'Professora Íris: seis ginásios esperam você. Comece por Vila Casulo, a leste.','Vila Casulo':'Tecelão: insetos temem Fogo e Voador.','Cinzaforte':'Carvoeira: traga Água se quiser vencer o fogo daqui.','Cais Safira':'Marinheiro: a Água detesta Planta e Raio.','Forte Tambor':'Monge: quem voa não leva soco. Voador, Veloz, Fada e Psíquico vencem.','Mentália':'Sonhadora: Fantasma, Sombrio e Inseto confundem a mente.','Ninho Celeste':'Anciã: só Gelo, Fada ou outro Dragão assustam um dragão.','Moinho Velho':'Moleiro: brilhos dourados no mato marcam um santuário.','Mirante':'Vigia: criaturas míticas só aparecem para quem tem 3 insígnias.'};
 for(const[n,x_,y,gym]of cid){
  pinta(x_-8,Math.max(1,y-4),20,Math.min(y+5,H-2)-Math.max(1,y-4),'.');
  pinta(x_,1,2,H-2,'P');pinta(1,y,W-2,2,'P');
  constroi(x_-6,y-3,'cura','');constroi(x_+3,y-3,'loja','');constroi(x_+8,y-3,'casa',falas[n]);
  if(gym){pinta(x_+1,y+2,11,3,'.');constroi(x_+3,y+2,gym,'',7,3);pinta(x_,y+5,11,1,'P')}
  CIDADES.push({n,x:x_,y});
 }
 /* mato alto */
 for(const g of REG){const[a,b,w,h]=g.r;for(let n=0;n<14;n++){const i=a+2+(n*11+b)%(w-6),j=b+2+(n*7+3)%(h-4);for(let dj=0;dj<2;dj++)for(let di=0;di<4;di++)if(mapa[j+dj]?.[i+di]==='.')mapa[j+dj][i+di]='g'}
  if(g.raros.length){for(let dj=0;dj<2;dj++)for(let di=0;di<3;di++){const i=a+17+di,j=b+8+dj;if('.gTW'.includes(mapa[j][i])){mapa[j][i]='g';SANT.add(i+','+j)}}
   for(let i=a+17;i<a+20;i++)for(const j of[b+7,b+10])if('TW'.includes(mapa[j][i]))mapa[j][i]='.'}
  /* bosquetes */
  for(let n=0;n<9;n++){const i=a+3+(n*13+7)%(w-6),j=b+2+(n*5+1)%(h-4);if(mapa[j][i]==='.'&&[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].every(([u,v])=>'.g'.includes(mapa[j+v][i+u])))mapa[j][i]='T'}}
 /* baús e áreas secretas */
 [[22,10],[36,9],[62,3],[100,10],[22,29],[48,26],[74,26],[100,37],[22,50],[48,47],[74,46],[100,56]].forEach(([i,j],n)=>{for(let v=-1;v<2;v++)for(let u=-1;u<2;u++)if('TW'.includes(mapa[j+v]?.[i+u])&&i+u>0&&i+u<W-1&&j+v>0&&j+v<H-1)mapa[j+v][i+u]='.';mapa[j][i]='.';baus.push({i,j,id:'z'+n})});
 [[60,25],[19,47],[97,3]].forEach(([i,j],n)=>{SEGREDOS.push([i,j]);pinta(i-2,j-2,5,5,'T');pinta(i-1,j-1,3,3,'.');mapa[j+2][i]='F';if('TW'.includes(mapa[j+3][i]))mapa[j+3][i]='.';baus.push({i,j,id:'y'+n,segredo:true})});
 /* ginásios: dificuldade crescente */
 const gin=(k,tipo,lider,cidade,time,pre,item,ordem,premio,cor,clara,escura,obst)=>{GIN[k]={tipo,nome:T[tipo][0],lider,cidade,time,pre,item,ordem,premio,cor,obst,n:Object.keys(GIN).length+1};TC[k]=[cor,'GINÁSIO '+T[tipo][0].toUpperCase(),clara,escura,`Ginásio ${T[tipo][0]} · ${lider}`]};
 gin('g2a','inseto','Melina das Teias','Vila Casulo',[['zf1_0',8],['zf10_0',9],['zf1_1',11]],['za1','za2'],'casulo',[1,0,2],'zf22_0','#7f9a1f','#e9f2b8','#5c7018','teias');
 gin('g2b','fogo','Ferreiro Tição','Cinzaforte',[['zf12_0',14],['zi0_1',15],['zf12_1',17]],['zb1','zb2'],'braseiro',[2,1,0],'zf6_0','#c8442a','#e0a282','#7a2a1c','lava');
 gin('g2c','agua','Capitã Marola','Cais Safira',[['zf2_0',19],['zi1_1',20],['zf23_0',22]],['zc1','zc2'],'sino',[0,2,1],'zf9_0','#2489b8','#bfeaf5','#17607f','correnteza');
 gin('g2d','lutador','Mestre Tambor','Forte Tambor',[['zf11_0',24],['zf4_1',25],['zf11_2',28]],['zd1','zd2'],'tambor',[1,2,0],'zf18_0','#a8452f','#f0d0a8','#6e2a1c','sacos');
 gin('g2e','psiquico','Oráculo Sibila','Mentália',[['zf8_1',30],['zf2_1',31],['zf16_1',33]],['ze1','ze2'],'cristal',[2,0,1],'zf19_0','#c24a9a','#f3d0ee','#7c2a68','portais');
 gin('g2f','dragao','Domadora Astra','Ninho Celeste',[['zf20_1',36],['zf20_2',38],['zf20_2',41]],['zf1','zf2'],'ovo',[0,1,2],'zf7_0','#4a46b8','#cfd0f4','#2c2a78','meteoros');
 /* treinadores: 2 por ginásio (dão a pista) + rotas */
 const POS=['esquerda','meio','direita'];
 const nomes=['Aluno Zumbido','Tecelã Nina','Foguista Duda','Carvoeiro Léo','Surfista Bia','Mergulhador Ravi','Lutadora Cris','Baterista Juca','Aprendiz Onira','Vidente Tom','Escudeiro Ícaro','Cavaleira Lua'];
 Object.values(GIN).forEach((g,n)=>{const c=CIDADES.find(v=>v.n===g.cidade),nv=g.time[0][1]-2;
  tr(g.pre[0],nomes[n*2],c.x+2,c.y+3,g.cor,`Só passa quem vence a turma de ${g.lider}! Dica: o primeiro ${g.item} é o da ${POS[g.ordem[0]]}.`,[[g.time[0][0],nv],[g.time[1][0],nv]],120+n*80);
  tr(g.pre[1],nomes[n*2+1],c.x+11,c.y+3,g.cor,`A ordem completa: ${g.ordem.map(o=>POS[o]).join(', ')}.`,[[g.time[1][0],nv+1],[g.time[2][0].replace('_2','_1'),nv+1]],150+n*90)});
 [['z1','Pipeiro Nico',24,34,'#7d8fe8',[['zf22_0',6]],80],['z2','Coletora Mel',54,34,'#69b842',[['zf3_0',11],['zf10_0',12]],150],['z3','Andarilho Brás',67,44,'#c9a06a',[['zf5_0',17],['zf21_0',17]],220],['z4','Pescador Otto',54,54,'#35b8d8',[['zf23_0',21],['zf9_0',22]],260],['z5','Ermitã Sálvia',13,26,'#4a9a4a',[['zf13_1',16],['zf16_0',16]],200],['z6','Caçador de Lendas Raul',76,16,'#454052',[['zf18_1',34],['zf14_1',34],['zf0_2',35]],700]].forEach(([id,nome,i,j,cor,time,m])=>tr(id,nome,i,j,cor,'Os melhores treinadores não fogem de um desafio. Bora?',time,m));
 /* moradores com missões */
 const insig=()=>Object.values(J.ins||{}).length;
 npcs.push({id:'n1',nome:'Menina Pipa',i:6,j:35,cor:'#f0609a',pede:'Quero conhecer os bichos daqui! Capture 3 Ponlons.',val:()=>J.capt,meta:3,moedas:200},
  {id:'n2',nome:'Cartógrafo Ivo',i:6,j:17,cor:'#48a84c',pede:'Ajude no meu mapa: abra 5 baús.',val:()=>J.baus.length,meta:5,moedas:300},
  {id:'n3',nome:'Treinador Velho Gaspar',i:35,j:35,cor:'#98a6b5',pede:'Vença 8 batalhas selvagens.',val:()=>J.vit,meta:8,moedas:350},
  {id:'n4',nome:'Guardiã Flora',i:61,j:35,cor:'#69b842',pede:'Conquiste 3 insígnias e volte aqui.',val:insig,meta:3,moedas:700,desde:0,joia:'planta'},
  {id:'n5',nome:'Sábio Aurel',i:35,j:17,cor:'#fff0a0',pede:'Conquiste as 6 insígnias. O arquipélago saberá seu nome.',val:insig,meta:6,moedas:2000,desde:0,joia:'dragao'});
 for(const n of npcs)for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1]])if('TWH'.includes(mapa[n.j+v][n.i+u]))mapa[n.j+v][n.i+u]='.';
 return{...foto(),S:S2,nome:'Arquipélago Aurora',resumo:'Novos Ponlons, quatro novos iniciais e seis ginásios.'};
}
GERACOES[2]=montaGen2();aplica(GERACOES[1]);

/* ---------- regras próprias da geração 2 ---------- */
const sorteiaG=sorteiaRar;
sorteiaRar=function(pool,sant){if(GER===2&&Object.keys(J.ins||{}).length<3)pool=pool.filter(id=>RARIDADE[id]!=='m');return sorteiaG(pool,sant)};
const inicioG=inicio;
inicio=function(comeco){
 if(GER===1){inicioG(comeco);if(!NET){const v=document.createElement('button');v.textContent='← Escolher geração';v.onclick=telaGeracao;$('janela').prepend(v)}return}
 abre(`${NET?'':'<button id="vg">← Escolher geração</button> <button id="ols">SERVIDORES (online)</button>'}<h2>Geração 2: escolha seu parceiro</h2><div class="g">${INI2.map((f,k)=>`<button class="card" data-i="zi${k}_0">${card(`zi${k}_0`,`<small>${f.jeito}</small>`)}</button>`).join('')}</div>`);
 if($('vg'))$('vg').onclick=telaGeracao;if($('ols'))$('ols').onclick=()=>tenta(servidores);
 $('janela').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{dentro=null;dialogo=null;wp=comeco?{x:comeco[0],y:comeco[1]}:{x:345,y:1005};
  J={gen:2,time:[novo(b.dataset.i,5),novo('zf4_0',4)],at:0,quad:12,ping:{},baus:[],moedas:100,quads:{prata:0,ouro:0},pocoes:3,vistos:{},vencidos:{},turnos:true,usados:{},missoes:{},vit:0,capt:0,ins:{},puz:{},visit:{'Porto Alvorada':1}};
  conserta(J);salva();fecha();msg('Bem-vindo ao Arquipélago Aurora! O primeiro ginásio fica a leste, em Vila Casulo.')});
};
const rotuloG=rotulo;
rotulo=function(){
 if(GER===1)return rotuloG();
 const i=Math.floor(wp.x/C),j=Math.floor(wp.y/C),cid=CIDADES.find(v=>Math.abs(v.x-i)<10&&Math.abs(v.y-j)<5);
 J.visit??={'Porto Alvorada':1};if(cid&&!J.visit[cid.n]){J.visit[cid.n]=1;salva()}
 return`${cid?cid.n:regiaoEm(i,j)?.n||''}   Moedas: ${J.moedas}   Insígnias: ${Object.keys(J.ins||{}).length}/6`;
};
const liderG=lider;
lider=function(k){
 if(GER===1)return liderG(k);
 const lista=Object.keys(GIN),n=lista.indexOf(k),antes=lista[n-1];J.ins??={};
 if(antes&&!J.ins[antes])return fala(GIN[k].lider,[`Você ainda não está pronto. Conquiste antes a Insígnia ${GIN[antes].nome}, em ${GIN[antes].cidade}.`]);
 liderG(k);
};
const premiaG=premiaGinasio;
premiaGinasio=function(k){
 if(GER===1)return premiaG(k);
 const g=GIN[k];J.ins??={};
 if(J.ins[k]){J.moedas+=100+g.n*50;return` Revanche: +${100+g.n*50} moedas.`}
 const m=500+g.n*300;J.ins[k]=1;J.moedas+=m;J.quads.ouro+=g.n;J.pocoes+=2;J.ping[g.tipo]=(J.ping[g.tipo]||0)+1;J.time.push(novo(g.premio,g.time[0][1]));J.vistos[g.premio]=1;
 return` Insígnia ${g.nome}! +${m} moedas, ${g.n} Master Quaboll, 2 poções, uma joia e um ${S[g.premio][0]}.`+(Object.keys(J.ins).length===6?' Você é o CAMPEÃO do Arquipélago Aurora!':'');
};
const insigniasG=insignias;
insignias=function(){
 if(GER===1)return insigniasG();
 J.ins??={};const icone={g2a:'🕸',g2b:'🔥',g2c:'🌊',g2d:'🥁',g2e:'🔮',g2f:'🐉'};
 abre(`<button id="v">Voltar</button><h2>Insígnias</h2>${Object.entries(GIN).map(([k,g])=>`<p>${J.ins[k]?icone[k]:'⚪'} <b>${g.nome}</b> · ${g.cidade} · ${g.lider} (nível ${g.time.at(-1)[1]})</p>`).join('')}`);$('v').onclick=menu;
};
/* prêmio das áreas secretas */
const premioG=premio;
premio=function(id,px,py){
 premioG(id,px,py);if(id[0]!=='y')return;
 const q=['zf19_0','zf20_0','zf6_1'][+id[1]];J.quads.ouro+=2;J.time.push(novo(q,15+id[1]*8));J.vistos[q]=1;salva();msg(`Área secreta! 2 Master Quaboll e um ${S[q][0]} entrou no time.`);
};
/* cada arena da geração 2: cenário e obstáculo próprio */
let quedas=0;
const salaG=salaExtra;
salaExtra=function(c){
 const g=GIN[c.t];if(GER===1||!g)return salaG(c);
 const volta=m=>{wp={x:180,y:362};msg(m)},circ=(a,b,r,k)=>{x.fillStyle=k;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
 x.save();
 if(g.obst==='teias'){for(const[a,b]of[[130,320],[230,320],[130,232],[230,232]]){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=1.5;for(let n=0;n<8;n++){x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(n*.785)*30,b+Math.sin(n*.785)*30);x.stroke()}for(const r of[10,20,28]){x.beginPath();x.arc(a,b,r,0,7);x.stroke()}
   if(Math.hypot(wp.x-a,wp.y-b)<28){wp.x-=hx*2.1;wp.y-=dy_*2.1}}}
 if(g.obst==='lava'){for(const[a,b]of[[130,278],[230,278],[118,222],[244,335],[108,338]]){circ(a,b,21,'#7a2a1c');circ(a,b,17,'#ff7a1a');circ(a+Math.sin(t/11+a)*6,b+Math.cos(t/13+b)*5,6,'#ffd23f');if(Math.hypot(wp.x-a,wp.y-b)<19)volta('A lava queimou! Você voltou para a entrada.')}}
 if(g.obst==='correnteza'){for(const[b,d]of[[322,1],[233,-1]]){x.fillStyle='#3d9be9';x.fillRect(30,b-20,300,40);x.strokeStyle='#cdeefa';x.lineWidth=2;for(let n=0;n<7;n++){const a=30+((n*47+t*d*1.6)%280+280)%280;x.beginPath();x.moveTo(a,b-6);x.lineTo(a+10*d,b);x.lineTo(a,b+6);x.stroke()}if(Math.abs(wp.y-b)<20)wp.x=lim(wp.x+d*1.7,45,315)}}
 if(g.obst==='sacos'){for(const[b,v]of[[322,37],[232,26]]){const a=180+Math.sin(t/v)*120;x.strokeStyle='#4a2a1a';x.lineWidth=3;x.beginPath();x.moveTo(a,b-42);x.lineTo(a,b-14);x.stroke();circ(a,b,17,'#8a3a28');circ(a-5,b-6,5,'#c9684a');if(Math.hypot(wp.x-a,wp.y-b)<24){wp.y=Math.min(368,wp.y+42);msg('O saco de pancadas te empurrou!')}}}
 if(g.obst==='portais'){const p=[[[62,348],[298,214]],[[298,348],[62,214]]];for(const[n,[de,para]]of p.entries()){for(const[a,b]of[de,para]){x.strokeStyle=n?'#ffd23f':'#7ff0ff';x.lineWidth=4;x.beginPath();x.ellipse(a,b,17,9,0,0,7);x.stroke()}if(Math.hypot(wp.x-de[0],wp.y-de[1])<15){wp={x:para[0],y:para[1]+22};msg('O portal te levou!')}}
   x.fillStyle='rgba(194,74,154,.28)';x.fillRect(95,295,170,45);x.fillStyle='#7c2a68';x.font='bold 11px system-ui';x.fillText('zona invertida',140,306);if(wp.x>95&&wp.x<265&&wp.y>295&&wp.y<340){wp.x-=hx*6;wp.y-=dy_*6}}
 if(g.obst==='meteoros'){for(const[n,a]of[100,148,212,260].entries()){const f=(t+n*47)%190,b=n%2?235:322;circ(a,b,5+Math.min(f,130)/9,'rgba(40,20,90,.3)');if(f>130){const y=b-(170-f)*3;if(f<170)circ(a,y,13,'#8a6ad0');else{circ(a,b,20,'rgba(255,215,106,.8)');if(Math.hypot(wp.x-a,wp.y-b)<24)volta('Meteoro! Você voltou para a entrada.')}}}}
 x.restore();
 salaG(c);
};
const fundoG=fundo;
fundo=function(cam){
 const g=GER===2&&B&&GIN[B.lider];if(!g)return fundoG(cam);
 const[cor,,clara,escura]=TC[B.lider],gr=x.createLinearGradient(0,0,0,CHAO);gr.addColorStop(0,escura);gr.addColorStop(1,clara);x.fillStyle=gr;x.fillRect(-9,-9,378,418);
 x.strokeStyle=cor;x.fillStyle=cor;x.lineWidth=5;
 for(let n=0;n<5;n++){const a=n*90+10;x.globalAlpha=.55;x.beginPath();
  if(g.obst==='teias'){for(let k=0;k<6;k++){x.moveTo(a,90+n%2*40);x.lineTo(a+Math.cos(k*1.05)*55,90+n%2*40+Math.sin(k*1.05)*55)}x.stroke()}
  else if(g.obst==='lava'){x.moveTo(a-40,CHAO);x.quadraticCurveTo(a,120+Math.sin(t/9+n)*20,a+40,CHAO);x.fill()}
  else if(g.obst==='correnteza'){for(let k=-20;k<380;k+=8)x.lineTo(k,110+n*40+Math.sin(k/30+t/15+n)*9);x.stroke()}
  else if(g.obst==='sacos'){x.arc(a,150,34,0,7);x.stroke();x.beginPath();x.moveTo(a,0);x.lineTo(a,116);x.stroke()}
  else if(g.obst==='portais'){x.ellipse(a,130+Math.sin(t/20+n)*15,26,46,t/60+n,0,7);x.stroke()}
  else{x.moveTo(a,CHAO);x.lineTo(a+22,90+n%2*60);x.lineTo(a+44,CHAO);x.fill()}
 }
 x.globalAlpha=1;x.fillStyle=escura;x.fillRect(-9,CHAO,378,110);x.fillStyle=cor;x.fillRect(-9,CHAO,378,10);
};
/* nomes dos pontos de início ao criar servidor */
const criarG=criar;
criar=function(){
 criarG();const nomes=()=>{const l=+$('ge').value===2?['Porto Alvorada','Moinho Velho','Mentália','Mirante']:['Vila Brisa','Vila Pedra','Vila Brasa','Vila Lua'];[...$('r').options].forEach((o,i)=>o.textContent=l[i])};
 $('ge').onchange=nomes;nomes();
};
