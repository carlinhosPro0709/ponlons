/* ===== NOVO VISUAL: cada Ponlon é um bicho inspirado num animal, desenhado só com curvas ===== */
const ESPECIE_FAM=['raposa','cobra','passaro','tartaruga','peixe','cervo','besouro','borboleta','sapo','gato','lagarto','aguaviva','urso','coruja','escorpiao','morcego','caranguejo','cavalo','ourico','polvo'];
const POR_TIPO={fogo:['lagarto','raposa','leao','macaco','galo'],agua:['axolote','foca','baleia','pinguim','pato','tubarao','polvo','peixe'],planta:['ourico','sapo','macaco','coelho','cervo','tartaruga'],raio:['gato','esquilo','abelha','leao','rato'],
 normal:['coelho','urso','porco','rato','ovelha','esquilo'],metal:['tartaruga','caranguejo','besouro','rinoceronte','pinguim'],veloz:['gato','lobo','coelho','cavalo','raposa'],lutador:['urso','macaco','canguru','porco','caranguejo'],gelo:['foca','pinguim','urso','lobo','ovelha'],
 veneno:['cobra','sapo','escorpiao','aguaviva','abelha'],voador:['passaro','coruja','morcego','borboleta','pato'],terra:['rinoceronte','elefante','ourico','porco','tartaruga'],dragao:['lagarto','cobra','axolote','cavalo'],psiquico:['gato','coruja','aguaviva','polvo','elefante'],
 fantasma:['polvo','aguaviva','morcego','axolote','gato'],fada:['coelho','borboleta','ovelha','cervo','passaro'],sombrio:['lobo','morcego','gato','coruja','raposa'],inseto:['besouro','borboleta','abelha','escorpiao'],luz:['cervo','passaro','borboleta','cavalo','ovelha']};
const ESPECIE_FIXA={chudar:'lagarto',asunfler:'axolote',plomodov:'ourico',piero:'passaro',normi:'coelho',rairuzen:'leao',suicuve:'cervo',guara:'lobo',zjiogra:'baleia',zquasar:'lagarto',zkrique:'elefante',jingle:'cervo',zjingle:'cervo'};
/* a linha evolutiva inteira usa o mesmo animal */
const linhaRaiz={};
function raizDe(id){
 if(linhaRaiz[id])return linhaRaiz[id];
 let raiz=id,passos=0;
 for(;passos<4;passos++){const antes=Object.keys(S).find(k=>requisito(k)?.para===raiz);if(!antes)break;raiz=antes}
 return linhaRaiz[id]={raiz,passos};
}
function fichaAnimal(id){
 const{raiz,passos}=raizDe(id),h=num(raiz),q=/^q_(\d+)_/.exec(id),tp=S[id][1];
 const especie=ESPECIE_FIXA[raiz]||(q?ESPECIE_FAM[+q[1]]:POR_TIPO[tp][h%POR_TIPO[tp].length]);
 const est=1+Math.min(2,passos||(forte(id)?1:0));
 return{especie,est,h:num(id),tp,tp2:S[id][2]};
}
const cacheFicha={};
function paleta(F_,branco){
 const h=F_.h,base0=T[F_.tp][1],base=misturaCor(base0,[0,.14,-.14,.26,-.06,.08][h%6]);
 const acento=F_.tp2?T[F_.tp2][1]:['#fff1d6','#ffd45c','#ff9ab8','#9ff0e0','#c8b6ff','#ffb070'][(h>>3)%6];
 return branco?{b:'#fff',e:'#fff',c:'#fff',a:'#fff'}:{b:base,e:misturaCor(base,-.36),c:misturaCor(base,.62),a:acento};
}
function animal(c,id,px,py,r,f=1,branco,mega){
 const chave=GER+id+S[id][1],F_=cacheFicha[chave]??=fichaAnimal(id),P=paleta(F_,branco),h=F_.h,est=F_.est,esp=F_.especie;
 const bal=Math.sin(t/15+h),abana=Math.sin(t/9+h),pisca=(t+h%150)%190<7;
 c.save();c.translate(px,py);c.scale(f*r/40*(mega?1.08:[.86,.97,1.06][est-1]),r/40*(mega?1.08:[.86,.97,1.06][est-1]));
 c.lineJoin='round';c.lineCap='round';c.lineWidth=2.4;c.strokeStyle='#22203a';
 const enche=(cor,traco=true)=>{c.fillStyle=cor;c.fill();if(traco)c.stroke()};
 /* bola macia com volume */
 const gota=(cx,cy,rx,ry,cor=P.b,rot=0,traco=true)=>{c.beginPath();c.ellipse(cx,cy,rx,ry,rot,0,7);
  if(!branco&&cor===P.b){const g=c.createRadialGradient(cx-rx*.35,cy-ry*.45,1,cx,cy,Math.max(rx,ry)*1.25);g.addColorStop(0,P.c);g.addColorStop(.42,P.b);g.addColorStop(1,P.e);enche(g,traco)}else enche(cor,traco)};
 const curva=(d,cor,traco=true)=>{const p=pt(d);if(cor){c.fillStyle=cor;c.fill(p)}if(traco)c.stroke(p)};
 const fio=(d,cor,w)=>{const p=pt(d);c.lineWidth=w+3.6;c.stroke(p);c.strokeStyle=cor;c.lineWidth=w;c.stroke(p);c.strokeStyle='#22203a';c.lineWidth=2.4};
 const lados=fn=>{for(const s of[-1,1]){c.save();c.scale(s,1);fn(s);c.restore()}};
 const olho=(ox,oy,o=6.2)=>lados(()=>{
  if(pisca){curva(`M${ox-o} ${oy}Q${ox} ${oy+o*.8} ${ox+o} ${oy}`);return}
  gota(ox,oy,o,o*1.14,'#fff');gota(ox-.6,oy+1,o*.66,o*.82,branco?'#999':misturaCor(P.a,-.6),0,false);gota(ox-2,oy-o*.4,o*.3,o*.32,'#fff',0,false);gota(ox+1.6,oy+o*.45,o*.14,o*.14,'#fff',0,false)});
 const boca=(y,w=5)=>curva(`M${-w} ${y}Q${-w/2} ${y+4} 0 ${y}Q${w/2} ${y+4} ${w} ${y}`);
 const bochechas=(x_=17,y=-2)=>lados(()=>gota(x_,y,4.6,2.8,'rgba(255,110,140,.5)',0,false));
 const patas=(x_=13,y=42,cor=P.e)=>lados(()=>{gota(x_,y,9,6.5,cor);curva(`M${x_-3} ${y+2}Q${x_-3} ${y+6} ${x_-2} ${y+6}M${x_+3} ${y+2}Q${x_+3} ${y+6} ${x_+4} ${y+5}`)});
 const bracos=(x_=21,y=22,cor=P.b)=>lados(s=>gota(x_,y+Math.sin(t/12+s)*1.5,6,11,cor,-.45));
 const tronco=(rx=21,ry=21,cy=23)=>{gota(0,cy,rx,ry);gota(0,cy+4,rx*.62,ry*.62,P.c,0,false)};
 const cabeca=(rx=25,ry=22,cy=-11)=>gota(0,cy,rx,ry);
 const cauda=(d,w,ponta)=>{c.save();c.translate(14,30);c.rotate(abana*.16);fio(d,P.b,w);if(ponta)ponta();c.restore()};
 /* sombra */
 gota(0,49,33,5.5,'rgba(0,0,0,.2)',0,false);
 /* enfeites grandes das evoluções e da Mega, por trás do corpo */
 if(est===3&&!mega)lados(()=>{c.save();c.rotate(bal*.04);curva('M12 -6C34-34 56-30 52-12C48-18 46-10 40-10C46-2 36 2 30-2C34 8 20 10 12 6Z',P.a);c.restore()});
 if(mega){const k=h%3;lados(()=>{c.save();c.rotate(Math.sin(t/11)*.09);
   if(k===0)curva('M12-4C30-52 62-56 66-24C58-30 58-18 50-20C56-8 46-6 40-10C46 4 32 6 26 0C28 14 14 14 10 8Z',P.a);
   if(k===1)curva('M14 18C44 20 64-4 56-34C52-18 44-22 40-14C50-34 40-44 32-48C38-30 26-26 24-18C20-10 16-4 12 2Z',P.a);
   if(k===2){curva('M10 30C36 52 64 34 58 6C54 24 44 24 38 20C46 40 28 40 18 30Z',P.a);curva('M14-18C24-48 48-54 60-40C46-44 46-32 40-30C46-22 32-18 26-22C28-12 18-10 14-12Z',P.c)}
   c.restore()})}
 c.save();c.translate(0,bal*1.3);
 const flutua=['aguaviva','polvo','borboleta','abelha','morcego','peixe','tubarao','baleia'].includes(esp);if(flutua)c.translate(0,Math.sin(t/13+h)*3-3);
 const padrao=(cx,cy)=>{if(branco)return;const k=(h>>2)%4;c.save();c.globalAlpha=.8;c.fillStyle=c.strokeStyle=(h&1)?P.e:P.a;
  if(k===0)for(const[a,b,s]of[[-13,-6,4],[14,2,3],[-6,11,2.4]]){c.beginPath();c.moveTo(cx+a,cy+b-s);c.bezierCurveTo(cx+a+s*1.6,cy+b-s,cx+a+s,cy+b+s*1.2,cx+a,cy+b+s);c.bezierCurveTo(cx+a-s*1.4,cy+b+s*.6,cx+a-s,cy+b-s,cx+a,cy+b-s);c.fill()}
  if(k===1){c.lineWidth=3.2;for(const n of[-1,0,1]){c.beginPath();c.moveTo(cx+n*8-3,cy-19);c.quadraticCurveTo(cx+n*9+1,cy-14,cx+n*7,cy-8);c.stroke()}}
  if(k===2){c.lineWidth=2.6;lados(()=>{c.beginPath();c.moveTo(19,cy+1);c.quadraticCurveTo(13,cy+4,20,cy+8);c.stroke()})}
  if(k===3){c.globalAlpha=.55;c.beginPath();c.moveTo(cx,cy-18);c.bezierCurveTo(cx+10,cy-6,cx+4,cy-2,cx,cy-3);c.bezierCurveTo(cx-4,cy-2,cx-10,cy-6,cx,cy-18);c.fill()}
  c.restore()};
 switch(esp){
 case'gato':case'leao':case'raposa':case'lobo':{
  cauda(esp==='raposa'||esp==='lobo'?'M0 4C22 6 30-8 24-22':'M0 6C24 14 32-6 20-14C16-20 24-26 28-22',esp==='raposa'?13:esp==='lobo'?10:6,()=>gota(esp==='raposa'||esp==='lobo'?24:27,-22,7,8,P.c));
  tronco(19,20);patas();bracos(16,27);
  if(esp==='leao')for(let n=0;n<13;n++){const a=n*.483+.1;gota(Math.cos(a)*25,-10+Math.sin(a)*23,9,9,P.a)}
  lados(()=>{const alto=esp==='raposa'?-52:esp==='lobo'?-48:-43;curva(`M7-28C12-38 18 ${alto+4} 24 ${alto}C30 ${alto+12} 28-24 24-16Z`,P.b);curva(`M14-28C16-34 20 ${alto+12} 23 ${alto+9}C25-34 24-28 22-24Z`,P.a,false)});
  if(esp!=='gato')lados(()=>curva('M16-6C24-8 32-4 34 2C28 0 28 5 22 5C24 9 17 10 12 8Z',P.b));
  cabeca(esp==='gato'?25:23,21);padrao(0,-11);gota(0,0,10,7,P.c,0,false);olho(10,-13);gota(0,-3,3.2,2.3,'#22203a');boca(1);
  if(esp==='gato'||esp==='leao')lados(()=>curva('M13 0Q22-2 30-4M13 3Q22 4 29 6'));else bochechas();break}
 case'coelho':case'rato':case'esquilo':{
  if(esp==='esquilo')cauda('M2 8C30 8 34-18 24-30C18-40 4-36 10-28',17,()=>gota(10,-28,6,6,P.c));
  else if(esp==='rato')cauda('M0 8C18 18 30 8 24-4C22-10 28-14 32-10',4);
  else gota(22,30,10,10,P.c);
  tronco(18,19);patas(14,42);bracos(14,26);
  lados(s=>{c.save();c.translate(13,-27);c.rotate(.22+(s>0?abana*.07:0));
   if(esp==='coelho'){gota(0,-17,8,23,P.b);gota(0,-16,3.8,16,P.a,0,false)}else if(esp==='rato'){gota(6,-5,14,14,P.b);gota(6,-5,8,8,P.a,0,false)}else{curva('M-6 4C-8-12 2-20 8-24C10-12 12-4 8 6Z',P.b);gota(7,-24,2.6,4,P.e)}c.restore()});
  cabeca(24,21);padrao(0,-11);olho(10,-12);gota(0,-4,2.8,2,'#ff7a9c');boca(-1,4);if(esp!=='coelho')curva('M-3 3Q-3 9 0 9Q3 9 3 3',"#fff");bochechas();break}
 case'urso':case'porco':case'ovelha':case'macaco':case'canguru':{
  if(esp==='macaco')cauda('M0 8C30 20 38-10 24-16C16-20 16-8 24-8',5);
  if(esp==='canguru')cauda('M-2 8C18 18 30 16 38 4',11);
  if(esp==='ovelha')for(let n=0;n<11;n++){const a=n*.571;gota(Math.cos(a)*19,22+Math.sin(a)*17,10,10,P.c)}
  patas(esp==='canguru'?18:13,43);tronco(esp==='canguru'?17:23,21);
  if(esp==='canguru'){curva('M-12 24C-10 40 10 40 12 24Q0 30-12 24Z',P.c);gota(0,24,6,5,P.b);gota(-2,23,1.2,1.4,'#22203a');gota(2,23,1.2,1.4,'#22203a')}
  bracos(22,23,esp==='ovelha'?P.e:P.b);
  lados(()=>{if(esp==='porco')curva('M12-28C14-44 26-46 28-42C30-34 28-26 24-20Z',P.a);else if(esp==='canguru'){gota(15,-35,6,15,P.b,.4);gota(15,-35,2.8,10,P.a,.4,false)}else if(esp==='ovelha')gota(27,-12,11,5.5,P.e,.45);else{gota(esp==='macaco'?26:19,esp==='macaco'?-12:-29,9,9,P.b);gota(esp==='macaco'?26:19,esp==='macaco'?-12:-29,4.6,4.6,P.a,0,false)}});
  cabeca(24,22);
  if(esp==='ovelha')for(const[a,b,s]of[[-13,-29,8],[0,-33,10],[13,-29,8]])gota(a,b,s,s*.8,P.c);
  if(esp==='macaco')curva('M0-22C10-32 26-18 17-6C24 8-24 8-17-6C-26-18-10-32 0-22Z',P.c);
  padrao(0,-11);if(esp==='urso')gota(0,0,11,8,P.c);olho(9.5,-13,5.6);
  if(esp==='porco'){gota(0,0,11,8,P.a);lados(()=>gota(4,0,1.8,2.8,'#22203a'))}else{gota(0,-3,3.8,2.8,'#22203a');boca(2,5)}bochechas();break}
 case'cervo':case'cavalo':{
  cauda(esp==='cavalo'?'M0 0C18-4 30 8 26 24':'M0 2Q10-4 12-10',esp==='cavalo'?11:7);
  lados(()=>{gota(8,36,5.5,13,P.e);gota(19,33,6,14,P.b);gota(19,45,6.5,4,'#4a3428')});tronco(20,18,18);
  if(esp==='cavalo')curva(`M6-32C30-38 ${34+abana*2}-16 26-2C34 2 30 16 20 18C26 4 14 0 14-8Z`,P.a);
  else lados(()=>{fio('M9-28C10-40 18-42 16-54M13-40C20-40 24-46 28-44',branco?'#fff':'#e8d2a0',3.4)});
  lados(()=>gota(21,-24,11,5.5,P.b,-.5));
  gota(0,-12,18,22);padrao(0,-14);gota(0,3,12,10,P.c);olho(9,-17,5.6);lados(()=>gota(4,2,1.6,2.2,'#22203a'));boca(8,4);
  if(esp==='cavalo')curva('M-8-31C-6-44 8-44 10-34C4-38 4-30-2-28C-2-34-6-32-8-31Z',P.a);break}
 case'elefante':case'rinoceronte':{
  cauda('M2 4Q16 6 18 18',4);patas(16,42,P.e);tronco(25,21,22);
  if(esp==='elefante')lados(()=>{c.save();c.translate(19,-14);c.rotate(bal*.05);curva('M0-8C16-28 34-18 30 0C28 18 12 24 2 10Z',P.b);curva('M5-4C16-16 26-10 24 0C22 12 12 14 5 6Z',P.a,false);c.restore()});
  else lados(()=>gota(19,-29,6,10,P.b,.5));
  cabeca(23,22);padrao(0,-12);olho(11,-15,5.4);
  if(esp==='elefante'){fio(`M0-4C0 10 ${abana*7} 14 ${10+abana*8} 14`,P.b,9);lados(()=>curva('M9 0C12 12 17 12 19 6C15 8 15 2 14-2Z','#fff'))}
  else{gota(0,4,13,9,P.c);curva('M-5 2C-4-12 0-18 4-20C3-12 7-6 6 2Q0 6-5 2Z','#fff4d6');lados(()=>gota(8,4,1.6,2,'#22203a'));boca(9,6)}
  bochechas(19,-4);break}
 case'passaro':case'coruja':case'pinguim':case'pato':case'galo':{
  const coruja=esp==='coruja',ping=esp==='pinguim';
  curva(`M6 34C26 30 36 36 ${40+abana*3} 30C36 42 40 44 ${34+abana*2} 46C24 46 14 44 6 40Z`,esp==='galo'?P.a:P.e);
  if(esp==='galo')fio(`M10 28C30 24 40 6 ${34+abana*3}-6M12 32C34 34 46 22 46 10`,P.a,6);
  lados(()=>curva('M6 44C4 48 2 50 4 51C8 48 10 52 12 50C14 52 17 49 18 51C18 46 14 44 12 42Z','#ffab3d'));
  gota(0,13,coruja?27:24,32);gota(0,22,16,21,P.c,0,false);
  lados(()=>{c.save();c.translate(21,6);c.rotate(-.25-(ping?0:Math.abs(Math.sin(t/10))*.55));curva('M0-4C16-6 24 14 18 32C14 24 12 30 8 24C6 28 0 22-2 16Z',P.b);curva('M5 8Q12 12 13 20');c.restore()});
  if(coruja){lados(()=>curva('M10-22C14-34 24-40 28-40C28-30 26-22 22-16Z',P.b));lados(()=>gota(10,-7,11.5,12.5,P.c))}
  else fio(`M0-17C${-4+abana*2}-28 4-32 8-30M0-18C6-26 14-24 14-22`,esp==='galo'?'#ff4f4f':P.a,esp==='galo'?6:3.4);
  if(ping)curva('M0-10C8-22 22-10 16 4C10 14-10 14-16 4C-22-10-8-22 0-10Z','#fff',false);
  padrao(0,-6);olho(10,-7,coruja?8:6);
  if(esp==='pato')curva('M-11 3C-8-3 8-3 11 3C10 11-10 11-11 3Z','#ffab3d'),curva('M-9 5Q0 9 9 5');else curva('M-6 2Q0-2 6 2Q3 9 0 11Q-3 9-6 2Z','#ffab3d');
  bochechas(18,2);break}
 case'peixe':case'tubarao':case'baleia':case'foca':{
  c.save();c.translate(esp==='foca'?18:24,esp==='foca'?38:6);c.rotate(abana*.2);curva('M0 0C10-6 16-22 28-20C24-10 24-4 20 0C26 4 28 12 30 18C16 20 10 8 0 6Z',P.a);c.restore();
  if(esp==='foca'){gota(0,22,23,23);gota(0,28,15,15,P.c,0,false);lados(s=>gota(23,36+Math.sin(t/10+s)*2,12,6,P.e,.45));cabeca(24,21,-8);padrao(0,-9);gota(0,3,12,8,P.c);olho(10,-10);gota(0,-1,3.4,2.4,'#22203a');boca(5,5);lados(()=>curva('M8 3Q18 2 26 0M8 6Q18 7 25 9'));break}
  curva(esp==='tubarao'?'M-6-22C0-44 12-50 22-48C16-38 18-28 18-18Z':'M-14-22C-10-38 12-42 20-22C10-28 0-28-14-22Z',P.a);
  gota(0,6,esp==='baleia'?36:29,esp==='baleia'?29:26);
  curva(esp==='baleia'?'M-35 12C-22 40 22 40 35 12C16 24-16 24-35 12Z':'M-27 14C-16 34 16 34 27 14C12 22-12 22-27 14Z',P.c,false);
  if(esp==='baleia'){curva('M-16 27Q-14 31-11 33M0 29L0 34M16 27Q14 31 11 33');fio(`M2-23C0-32-6-36 ${-11+abana*2}-36M2-24C6-34 12-36 ${15-abana*2}-34`,'#bfe9ff',3)}
  lados(s=>{c.save();c.translate(26,14);c.rotate(.3+Math.sin(t/9+s)*.3);curva('M0-2C12-4 18 8 14 16C8 14 2 8-2 4Z',P.b);c.restore()});
  padrao(0,0);olho(12,-4,7);
  if(esp==='tubarao'){curva('M-13 11Q0 24 13 11Q0 15-13 11Z','#7a2a3a');curva('M-8 13Q-6 18-4 14M4 14Q6 18 8 13','#fff')}else boca(11,7);
  bochechas(21,7);break}
 case'axolote':{
  cauda('M-2 4C20 14 36 4 32-12',9);patas(15,42,P.b);tronco(19,19,25);bracos(17,29);
  lados(s=>{for(const[y,a]of[[-24,-.55],[-11,-.05],[2,.45]]){c.save();c.translate(23,y);c.rotate(a+Math.sin(t/11+y+s)*.12);fio('M0 0Q10-3 17 1',P.a,5.5);for(const k of[6,12])gota(k,-4,2.4,3.4,P.a);c.restore()}});
  cabeca(28,21);padrao(0,-11);olho(14,-13,5.4);curva('M-11 0Q0 10 11 0');bochechas(18,-2);break}
 case'sapo':{
  lados(()=>{gota(24,33,12,13,P.e,-.4);gota(28,45,11,5,P.b);gota(8,45,7,4.5,P.b)});gota(0,20,27,24);gota(0,28,18,15,P.c,0,false);
  lados(()=>gota(15,-16,13,13));olho(15,-18,8);curva(`M-18 6Q0 ${18+bal*2} 18 6`);lados(()=>gota(3,-1,1,1.6,'#22203a'));padrao(0,17);bochechas(21,6);break}
 case'lagarto':{
  cauda('M-2 4C24 16 40 0 30-20',10,()=>{const k=Math.sin(t/6)*3;curva(`M30-16C20-22 24-32 ${30+k}-42C32-32 42-34 38-24C46-24 40-14 30-16Z`,branco?'#fff':F_.tp==='fogo'?'#ffcf3f':P.a)});
  patas(13,42);tronco(18,20);bracos(17,24);
  for(const[a,b]of[[-8,-31],[2,-35],[12,-30]])curva(`M${a-6} ${b+6}Q${a-2} ${b-10} ${a+4} ${b-8}Q${a+4} ${b} ${a+7} ${b+5}Z`,P.a);
  cabeca(23,21);padrao(0,-11);gota(0,0,15,9,P.c,0,false);olho(10,-14);lados(()=>gota(4,-2,1.3,1.8,'#22203a'));curva('M-12 2Q0 11 12 2');curva('M5 6Q6 10 8 5','#fff');break}
 case'cobra':{
  fio('M22 40C36 30 34 18 26 14',P.b,9);gota(0,37,30,11);gota(-2,29,23,9);curva('M-24 38Q0 46 22 40');
  fio(`M2 26C-14 18-12 4 ${bal*3} -4`,P.b,17);curva(`M-6 22C-10 14-8 8-2 2`);
  c.translate(bal*3,0);if(F_.tp==='dragao'||est>1)lados(()=>curva('M12-22C24-38 34-36 34-30C28-30 28-22 22-16Z',P.a));
  cabeca(22,18,-14);padrao(0,-14);olho(10,-18);lados(()=>gota(3,-7,1,1.5,'#22203a'));boca(-3,7);
  fio(`M0 1Q0 8 ${abana*3} 9M0 7Q-3 10-5 12M0 7Q3 10 5 12`,'#ff5a7a',1.6);bochechas(16,-8);break}
 case'tartaruga':{
  lados(()=>{gota(22,40,10,8,P.c);gota(9,44,8,6,P.c)});cauda('M6 6Q16 8 20 2',6);
  gota(0,17,33,28,branco?'#fff':P.a);curva('M-32 24C-18 40 18 40 32 24C18 30-18 30-32 24Z',P.e);
  for(const[a,b,s]of[[-20,12,8],[20,12,8],[0,2,9],[-13,-4,5],[13,-4,5]])gota(a,b,s,s*.85,misturaCor(branco?'#ffffff':P.a,.3));
  c.translate(0,Math.sin(t/21)*1.5);gota(0,18,19,17,P.c);olho(8,13,5.4);boca(25,6);bochechas(13,21);break}
 case'ourico':{
  for(let n=0;n<17;n++){const a=Math.PI*.72+n*.29,R=30+(n%2)*7+est*2;c.save();c.translate(Math.cos(a)*22,8+Math.sin(a)*22);c.rotate(a);curva(`M-4-8Q${R*.3}-6 ${R*.55} 0Q${R*.3} 6-4 8Z`,branco?'#fff':n%3?P.e:P.a);c.restore()}
  patas(13,42,P.c);gota(0,17,26,26,P.c);lados(()=>gota(20,-7,7,7,P.e));bracos(20,27,P.c);
  olho(10,9);gota(0,19,4,3,'#22203a');boca(24,5);bochechas(17,20);
  if(F_.tp==='planta')fio(`M0-20C0-28 ${abana*3}-30 4-34`,'#3a9a48',3),curva('M2-33C10-46 24-40 22-34C14-28 6-28 2-33Z','#63c25a');break}
 case'besouro':case'abelha':{
  const ab=esp==='abelha';
  lados(()=>{c.save();c.translate(14,0);c.rotate(Math.sin(t/(ab?2:7))*.18);if(ab||est>1){gota(20,-12,18,11,'rgba(220,245,255,.8)',-.5);gota(17,4,13,8,'rgba(220,245,255,.7)',.3)}c.restore()});
  lados(()=>fio('M12 30Q28 30 30 42M10 38Q18 42 20 49',P.e,3.4));
  gota(0,24,23,22,ab?(branco?'#fff':'#ffd23f'):P.b);
  if(ab){fio('M-20 18Q0 26 20 18M-20 32Q0 41 20 32','#3a2a20',5.5);curva('M-3 45Q0 54 3 45Z',P.e)}else{curva('M0 6Q4 24 0 46');for(const[a,b]of[[-11,20],[11,20],[-9,34],[9,34]])gota(a,b,3.6,4.4,P.a)}
  cabeca(21,18,-9);
  lados(()=>{fio(`M8-23Q${12+abana}-40 24-42`,P.e,3);gota(24+abana*.5,-42,4.5,4.5,P.a)});
  if(!ab&&(est>1||F_.tp==='metal'))curva('M-4-26C-6-40 2-50 12-50C6-44 6-36 6-26Z',P.e);
  olho(10,-10);boca(0,5);bochechas(15,-3);break}
 case'borboleta':{
  lados(()=>{c.save();c.scale(.82+Math.abs(Math.sin(t/8))*.2,1);curva('M6-2C14-44 54-48 50-18C48-2 26 4 6 6Z',P.b);curva('M6 8C34 2 52 20 38 34C26 44 10 28 6 14Z',P.a);gota(32,-20,8,9,P.c);gota(32,-20,3.6,4,P.e);gota(28,20,6,6,P.c);c.restore()});
  gota(0,19,11,23,P.e);curva('M-10 16Q0 20 10 16M-9 27Q0 31 9 27');cabeca(20,18,-11);
  lados(()=>{fio(`M6-27Q10-44 ${22+abana}-44`,P.e,2.6);gota(22+abana,-44,4,4,P.a)});olho(9,-12,6.4);boca(-1,4);bochechas(14,-5);break}
 case'aguaviva':case'polvo':{
  const pv=esp==='polvo',n=pv?6:7;
  for(let k=0;k<n;k++){const a=-24+k*48/(n-1),o=Math.sin(t/9+k*1.3)*7;fio(`M${a*.8} 6C${a+o} 22 ${a*1.3-o} 32 ${a*(pv?1.55:1.15)+o} ${pv?44:48}`,k%2?P.b:pv?P.b:P.a,pv?8:4)}
  if(pv){gota(0,-9,28,28);padrao(0,-9);for(const[a,b]of[[-14,-28],[12,-31],[18,-20]])gota(a,b,3,2.6,P.c)}
  else{curva('M-31 6C-34-44 34-44 31 6Q24 14 16 7Q8 15 0 8Q-8 15-16 7Q-24 14-31 6Z',P.b);gota(-13,-23,8,5,P.c,-.5,false);gota(8,-12,3,3,P.a,0,false);gota(18,-22,2.4,2.4,P.a,0,false)}
  olho(11,-7,6.6);boca(5,5);bochechas(19,1);break}
 case'morcego':{
  lados(()=>{c.save();c.translate(15,4);c.rotate(Math.sin(t/7)*.24);curva('M0-4C10-30 34-34 46-22C36-20 40-10 42-4C32-10 28-4 30 4C22-4 16 2 18 10C12 4 6 8 0 12Z',P.e);curva('M4-2Q22-20 44-22M6 2Q18-6 29 3');c.restore()});
  patas(8,40);gota(0,19,17,21);gota(0,24,11,13,P.c,0,false);
  lados(()=>{curva('M10-24C14-44 24-52 30-52C32-38 28-22 22-14Z',P.b);curva('M17-24C20-36 24-42 27-43C27-34 25-28 22-22Z',P.a,false)});
  cabeca(22,19,-10);padrao(0,-10);olho(9,-11);gota(0,-3,2.6,2,'#ff7a9c');boca(1,6);lados(()=>curva('M2 2Q4 8 6 2Z','#fff'));bochechas(15,-3);break}
 case'caranguejo':{
  lados(()=>fio('M20 30Q36 30 40 44M16 38Q26 40 28 49',P.e,5));
  lados(s=>{c.save();c.translate(24,12);c.rotate(Math.sin(t/13+s*2)*.18);fio('M0 6Q14 0 14-14',P.b,8);curva(`M8-14C0-28 8-42 20-42C16-36 16-30 20-28C24-32 26-38 24-42C36-34 34-16 22-12Q14-8 8-14Z`,P.b);c.restore()});
  gota(0,25,30,20);gota(0,32,19,10,P.c,0,false);padrao(0,22);lados(()=>fio('M9 8Q10-2 11-8',P.b,5));olho(11,-11,7.4);curva('M-9 27Q0 35 9 27');bochechas(19,24);break}
 case'escorpiao':{
  fio(`M8 34C40 40 50 6 36-22C28-38 ${12+abana*3}-38 ${10+abana*3}-28`,P.b,10);curva(`M${4+abana*3}-29C${6+abana*3}-16 ${12+abana*3}-12 ${18+abana*3}-14C${12+abana*3}-20 ${16+abana*3}-26 ${16+abana*3}-31Z`,P.a);
  lados(()=>fio('M16 34Q30 34 32 46M10 40Q18 44 18 49',P.e,4));
  lados(()=>{fio('M18 26Q32 28 34 18',P.b,7);curva('M28 18C24 6 30-2 38-2C35 4 36 8 39 10C41 6 43 4 44 2C49 12 44 22 35 22Q30 22 28 18Z',P.b)});
  gota(-2,28,23,17);cabeca(19,15,13);padrao(0,14);olho(8,11,5.6);boca(20,5);break}
 }
 /* detalhes do tipo (crescem com a evolução) */
 if((est>1||mega)&&!branco){
  if(F_.tp==='fogo'&&esp!=='lagarto')lados(()=>{const k=Math.sin(t/5)*2;curva(`M18 16C28 12 30 2 ${30+k}-6C34 2 42 4 38 14C34 24 24 22 18 16Z`,'#ffb02e')});
  if(F_.tp==='raio'||F_.tp==='luz')for(let n=0;n<3;n++){const a=t/16+n*2.1;gota(Math.cos(a)*40,Math.sin(a)*24,3.2,3.2,'#fff27a',0,false)}
  if(F_.tp==='agua'||F_.tp==='gelo')for(let n=0;n<3;n++){const v=(t/2+n*30)%90;gota((n-1)*30+Math.sin(v/9)*4,40-v,3.4,3.4,'rgba(200,238,255,.75)')}
  if(F_.tp==='planta'&&esp!=='ourico')curva(`M0-32C-6-46 -20-46-22-42C-18-34-8-30 0-32C4-46 18-50 22-46C20-36 10-30 0-32Z`,'#63c25a');
  if(F_.tp==='fantasma'||F_.tp==='sombrio')for(const s of[-1,1])curva(`M${s*34} 30C${s*46} 22 ${s*38} 14 ${s*44} ${6+bal*3}C${s*32} 12 ${s*30} 22 ${s*34} 30Z`,'rgba(150,110,220,.6)',false);
  if(F_.tp==='fada'||F_.tp==='psiquico')for(let n=0;n<3;n++){const a=-t/20+n*2.1,ex=Math.cos(a)*42,ey=Math.sin(a)*28-4;curva(`M${ex} ${ey-6}Q${ex+1.5} ${ey-1.5} ${ex+6} ${ey}Q${ex+1.5} ${ey+1.5} ${ex} ${ey+6}Q${ex-1.5} ${ey+1.5} ${ex-6} ${ey}Q${ex-1.5} ${ey-1.5} ${ex} ${ey-6}Z`,'#ffe0f4',false)}
 }
 if(mega&&!branco)fio(`M-13-36C-18-50-8-52-7-44C-6-58 6-58 7-44C8-52 18-50 13-36Q0-42-13-36Z`,MEGAS[id]?.cor||'#ffe66d',3);
 c.restore();c.restore();
}
const bichoAn=bicho;
bicho=function(c,id,px,py,r,f=1,branco){if(id==='guardiao'||!S[id])return bichoAn(c,id,px,py,r,f,branco);animal(c,id,px,py,r,f,branco)};
desenhaMega=function(c,id,px,py,r,f=1,branco){
 if(!S[id])return;const m=MEGAS[id];
 c.save();const g=c.createRadialGradient(px,py,r*.2,px,py,r*1.9);g.addColorStop(0,m.cor+'88');g.addColorStop(1,m.cor+'00');c.fillStyle=g;c.beginPath();c.arc(px,py,r*1.9,0,7);c.fill();c.restore();
 animal(c,id,px,py,r*1.08,f,branco,true);
};
