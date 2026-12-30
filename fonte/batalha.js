/* ===== EXPANSÃO 3: golpes especiais, efeitos e ginásios ===== */
// efeito por tipo: [efeito, palavra do nome]
const EFT={fogo:['queima','Labareda'],gelo:['congela','Nevasca'],raio:['paralisa','Relâmpago'],planta:['drena','Seiva'],fada:['cura','Encanto'],metal:['escudo','Couraça'],terra:['escudo','Muralha'],agua:['area','Maremoto'],voador:['area','Tufão'],luz:['area','Supernova'],dragao:['area','Cataclismo'],veneno:['queima','Peçonha'],psiquico:['paralisa','Hipnose'],fantasma:['drena','Assombro'],sombrio:['drena','Eclipse'],lutador:['escudo','Guarda'],inseto:['area','Enxame'],normal:['cura','Fôlego'],veloz:['paralisa','Vendaval']};
const TXT={queima:'causa dano contínuo',congela:'faz o alvo perder a vez',paralisa:'pode fazer o alvo perder a vez',drena:'recupera vida com o dano',cura:'recupera parte da vida',escudo:'reduz os próximos 2 golpes',area:'atinge também a reserva do treinador'};
const FINAIS=['Feroz','Ancestral','Veloz','Sereno','Giratório','Profundo','Radiante','Selvagem'];
function golpeDe(id){const tp=S[id][1],[ef,p]=EFT[tp];return{nome:`${p} ${FINAIS[num(id)%8]}`,ef,tp}}
function assinatura(){
 if(!B||B.cap||B.fim||B.entra)return;
 if(J.turnos&&B.turno!=='eu')return;
 if(B.cdS>0)return msg(`Especial recarregando (${J.turnos?B.cdS+' turno(s)':'aguarde'}).`);
 const m=J.time[J.at],g=golpeDe(m.id),d=Math.hypot(B.ex-B.ax,B.ey-B.ay)||1;
 B.cdS=J.turnos?3:420;if(J.turnos)B.turno='voando';
 msg(`${S[m.id][0]} usou ${g.nome}! (${TXT[g.ef]})`);
 B.tiros.push({meu:1,x:B.ax,y:B.ay,vx:(B.ex-B.ax)/d*5,vy:(B.ey-B.ay)/d*5,tp:g.tp,ef:g.ef,dano:Math.round((12+m.nv*2)*atrM(m).atq/100),r:18});
}
function efeito(s,dano){
 const m=J.time[J.at];B.onda={f:0,cor:T[s.tp][1],x:s.x,y:s.y};
 if(s.ef==='queima')B.dot=3;
 if((s.ef==='congela'||(s.ef==='paralisa'&&Math.random()<.65))&&(!B.chefe||Math.random()<.3))B.stun=1; // chefes resistem a perder a vez
 if(s.ef==='drena')m.hp=Math.min(maxhp(m),m.hp+Math.round(dano*.5));
 if(s.ef==='cura')m.hp=Math.min(maxhp(m),m.hp+Math.round(maxhp(m)*.25));
 if(s.ef==='escudo')B.escudo=2;
 if(s.ef==='area'&&B.fila?.length){for(const r of B.fila)r.hp=Math.max(1,r.hp-Math.round(dano*.4));burst(340,CHAO-40,T[s.tp][1],30);msg('O golpe atingiu também a reserva adversária!')}
}
/* chamado quando o adversário vai atacar; true = perdeu a vez */
function impedido(){
 if(B.dot>0){B.dot--;B.ini.hp-=Math.ceil(maxhp(B.ini)*(B.chefe?.02:.06));burst(B.ex,B.ey,'#ff7a1a',12)}
 if(B.ini.hp<=0)return true;
 if(B.stun>0){B.stun--;B.ecd=110;msg(`${S[B.ini.id][0]} perdeu a vez!`);return true}
 return false;
}
let turnoAnt='';
function estados(){
 if(B.cdS>0){if(!J.turnos)B.cdS--;else if(B.turno==='eu'&&turnoAnt!=='eu')B.cdS--}turnoAnt=B.turno;
 x.font='bold 11px system-ui';x.fillStyle='#1b1a2e';
 x.fillText([B.dot>0&&'🔥 dano contínuo',B.stun>0&&'❄ sem agir'].filter(Boolean).join('  '),210,80);
 if(B.escudo>0){x.strokeStyle='#7ae0ff';x.lineWidth=3;x.beginPath();x.ellipse(B.ax,B.ay,34,38,0,0,7);x.stroke()}
 if(B.onda){const o=B.onda;o.f+=1;x.strokeStyle=o.cor;x.globalAlpha=Math.max(0,1-o.f/35);x.lineWidth=5;for(const k of[1,.65,.35]){x.beginPath();x.arc(o.x,o.y,o.f*4*k,0,7);x.stroke()}x.globalAlpha=1;if(o.f>35)B.onda=null}
}
const FORMAS={fogo:'M0-12C10-4 10 8 0 12C-10 8-8 0-4-2C-4 2-1 2 0 0C2-4-2-8 0-12Z',gelo:'M0-14L5-4L14 0L5 4L0 14L-5 4L-14 0L-5-4Z',raio:'M3-14L-8 2L-1 2L-4 14L9-3L1-3Z',planta:'M-13 6C-10-10 6-14 13-8C10 8-4 12-13 6Z',agua:'M0-13C6-4 10 2 8 7C5 14-5 14-8 7C-10 2-6-4 0-13Z',metal:'M-12 0L0-9L13 0L0 9Z',luz:'M0-14Q2-2 14 0Q2 2 0 14Q-2 2-14 0Q-2-2 0-14Z'};
function projetil(s){
 x.save();x.translate(s.x,s.y);x.scale(s.r/9,s.r/9);x.rotate(s.tp==='raio'||s.tp==='agua'?Math.atan2(s.vy,s.vx)+1.57:t/6);
 x.shadowColor=T[s.tp][1];x.shadowBlur=14;x.fillStyle=T[s.tp][1];x.strokeStyle='#fff';x.lineWidth=1.6;
 const d=pt(FORMAS[s.tp]||'M-11 0C-11-14 10-14 11-2C12 10-2 12-4 3C-5-4 5-4 4 1C6 12-12 14-11 0Z');x.fill(d);x.stroke(d);x.restore();
 if(t%3===0)parts.push({x:s.x-s.vx*2,y:s.y-s.vy*2,vx:Math.random()-.5,vy:Math.random()-.5,v:14,k:T[s.tp][1]});
}
/* ginásios */
const GIN={
 gaco:{tipo:'metal',nome:'Aço',lider:'Mestra Bigorna',time:[['q_6_3',20],['q_3_1',22],['q_10_4',24]],pre:['ga1','ga2'],item:'alavanca',ordem:[2,0,1],premio:'q_3_2',cor:'#8793a3'},
 gluz:{tipo:'luz',nome:'Luz',lider:'Guardião Hélio',time:[['q_5_4',23],['q_17_5',25],['q_13_4',27]],pre:['gl1','gl2'],item:'cristal',ordem:[1,2,0],premio:'q_5_5',cor:'#f2c200'},
 ggelo:{tipo:'gelo',nome:'Gelo',lider:'Rainha Nevina',time:[['q_2_9',26],['q_12_5',28],['q_10_7',30]],pre:['gg1','gg2'],item:'totem',ordem:[0,2,1],premio:'q_12_4',cor:'#69c8e8'}};
TC.gaco=['#8793a3','GINÁSIO AÇO','#c8ced8','#59616d','Ginásio de Aço'];
TC.gluz=['#f2c200','GINÁSIO LUZ','#fff4bd','#b88a00','Ginásio de Luz'];
TC.ggelo=['#69c8e8','GINÁSIO GELO','#e4f8ff','#3f8fb0','Ginásio de Gelo'];
constroi(91,12,'gaco','',7,3);constroi(68,23,'gluz','',7,3);constroi(66,1,'ggelo','',7,3);
const tr=(id,nome,i,j,cor,frase,time,moedas)=>{mapa[j][i]='.';trein.push({id,nome,i,j,cor,frase,time,moedas})};
tr('ga1','Aprendiz Rebite',92,16,'#8793a3','Só chega à Mestra quem dobra o meu metal!',[['q_6_2',18],['q_14_4',18]],250);
tr('ga2','Soldadora Liga',97,15,'#59616d','A pista das alavancas: direita, esquerda, meio.',[['q_3_0',19],['q_16_3',19]],260);
tr('gl1','Vela',68,28,'#f2c200','Meus olhos já se acostumaram ao brilho. E os seus?',[['q_4_8',20],['q_17_4',21]],280);
tr('gl2','Monge Prisma',74,27,'#b88a00','Os cristais: meio, direita, esquerda.',[['q_7_5',21],['q_19_3',22]],290);
tr('gg1','Esquiador Flocão',66,7,'#69c8e8','O frio não perdoa quem hesita!',[['q_3_8',23],['q_2_8',23]],300);
tr('gg2','Escultora Cristal',73,5,'#3f8fb0','Os totens: esquerda, direita, meio.',[['q_5_6',24],['q_12_4',25]],320);
let seq=[],pisou=-1,desliza=[0,0];
function salaExtra(c){
 const g=GIN[c.t];if(!g){desliza=[0,0];return}
 J.puz??={};
 if(c.t==='ggelo'){desliza=[desliza[0]*.95+hx*.16,desliza[1]*.95+dy_*.16];wp.x=lim(wp.x+desliza[0],45,315);wp.y=lim(wp.y+desliza[1],150,372);x.fillStyle='rgba(255,255,255,.6)';for(let n=0;n<14;n++)x.fillRect((n*73+t)%300+30,(n*41+t*2)%280+115,3,3)}
 bicho(x,g.time[0][0],70,180,20);bicho(x,g.time[2][0],290,180,20,-1);
 const feito=J.puz[c.t];let sobre=-1;
 [80,180,280].forEach((px,n)=>{const aceso=feito||seq.includes(n);x.fillStyle=aceso?g.cor:'#6b6f80';x.strokeStyle='#1b1a2e';x.lineWidth=2;x.beginPath();x.moveTo(px-18,285);x.quadraticCurveTo(px-14,238+(aceso?Math.sin(t/8+n)*3:0),px,246);x.quadraticCurveTo(px+16,238,px+18,285);x.quadraticCurveTo(px,296,px-18,285);x.fill();x.stroke();if(Math.hypot(wp.x-px,wp.y-275)<22)sobre=n});
 x.fillStyle='#1b1a2e';x.font='bold 11px system-ui';x.textAlign='center';x.fillText(feito?'Desafio concluído ✓':`Ative os 3 ${g.item}s na ordem certa`,180,318);x.textAlign='left';
 if(!feito&&sobre>=0&&sobre!==pisou){if(sobre===g.ordem[seq.length]){seq.push(sobre);if(seq.length===3){J.puz[c.t]=1;seq=[];salva();msg('Desafio concluído! Fale com o líder.')}else msg('Certo! Continue.')}else{seq=[];msg('Ordem errada. Os treinadores de fora sabem a ordem.')}}
 pisou=sobre;
}
function lider(tipo){
 const g=GIN[tipo];J.puz??={};J.ins??={};
 if(!g.pre.every(id=>J.vencidos[id]))return fala(g.lider,['Vença primeiro os meus dois treinadores que estão lá fora.']);
 if(!J.puz[tipo])return fala(g.lider,[`Antes, resolva o desafio dos ${g.item}s aqui no salão.`]);
 fala(g.lider,[J.ins[tipo]?'Veio para a revanche?':`Então você quer a Insígnia de ${g.nome}?`],()=>{
  abre(`<h2>${g.lider}</h2><p>Time de ${g.nome}, níveis ${g.time.map(a=>a[1]).join(', ')}. Fraco contra ${Object.keys(F).filter(a=>F[a].includes(g.tipo)).map(a=>T[a][0]).join(', ')}.</p><div class="g"><button id="v">Agora não</button><button id="s">Desafiar</button></div>`);
  $('v').onclick=fecha;$('s').onclick=()=>{fecha();batalhaBase(g.time.map(([i,n])=>novo(i,n)),tipo)}});
}
function premiaGinasio(tipo){
 const g=GIN[tipo];J.ins??={};
 if(J.ins[tipo]){J.moedas+=150;return' Revanche: +150 moedas.'}
 J.ins[tipo]=1;J.moedas+=900;J.quads.ouro+=3;J.time.push(novo(g.premio,g.time[0][1]));J.vistos[g.premio]=1;
 return` Insígnia de ${g.nome}! +900 moedas, 3 Master Quaboll e um ${S[g.premio][0]}.`;
}
function insignias(){
 J.ins??={};const l=[['Terra',J.insignia],['Fogo',J.fogo],...Object.entries(GIN).map(([k,g])=>[g.nome,J.ins[k]])];
 abre(`<button id="v">Voltar</button><h2>Insígnias</h2>${l.map(([n,ok])=>`<p>${ok?'🏅':'⚪'} <b>${n}</b></p>`).join('')}`);$('v').onclick=menu;
}
