/* ===== Geração 2: coleção Constelação (40 linhas, 120 espécies novas) ===== */
// Para acrescentar mais: uma linha em NOVAS2 = 'tipo|Nome1,Nome2,Nome3'. Corpo e enfeite saem da posição na lista.
const NOVAS2=[
'agua|Gelimba,Medulume,Abissária','terra|Lagartijo,Dunalagarto,Terrarca','fogo|Brasotim,Flamegota,Incendor','voador|Pipilo,Vendavim,Zefirante','agua|Lambarito,Cardumar,Oceanarca',
'planta|Brotinho,Umbrela,Florestim','inseto|Zunito,Zangarra,Imperazum','metal|Cubito,Blocante,Titaferro','veneno|Fiapeto,Visgorro,Peçonarca','psiquico|Ronrim,Mentigato,Oniralis',
'raio|Fagulhim,Voltargueta,Tempestrela','dragao|Escaminho,Dracorrente,Wyrmastro','gelo|Flocotim,Gelágua,Glaciarca','fada|Plumica,Fadárvore,Celestine','luz|Lumipeixe,Faroluz,Solmarino',
'sombrio|Breuzelo,Penumbrago,Noctarbo','fantasma|Assombrito,Espectroz,Almarante','lutador|Soquete,Murralho,Colossoco','normal|Minhoco,Serpentil,Longarino','veloz|Ligeiro,Corrisco,Meteolince',
'planta|Orvalim,Orvalume,Prismalga','fogo|Braselho,Salamito,Vulcarato','terra|Argilim,Barrogota,Monólito','gelo|Pinguito,Nevoante,Boreálion','metal|Sardinox,Cromarim,Leviatron',
'sombrio|Fungrino,Sombrumelo,Trevarvore','luz|Vagalim,Lampirídio,Auroptero','terra|Seixito,Rochedor,Montanarca','agua|Enguito,Correntia,Maremestre','raio|Gatilampo,Faiscuar,Trovelino',
'dragao|Ovelume,Astrodusa,Cosmarinha','veneno|Toxito,Peçonhardo,Miasmodrilo','psiquico|Ideola,Sinapsa,Cerebrion','voador|Peninha,Albatroz-Rei,Nimbogaro','fada|Coralim,Recifada,Sereluz',
'inseto|Larvitim,Casulenta,Borbolore','fantasma|Velinha,Candeeira,Lanternário','lutador|Pugnito,Karatouro,Campeatlas','veloz|Raspito,Dardante,Flechastro','fogo|Fagulêo,Jubardente,Solfelino'];
// 10 corpos: [partes, extra do 2º estágio, extra do 3º, olhos, jeito, topo da cabeça, onde vive]
const CORPOS=[
 [[`<M-24 6C-30 30-20 36-24 48M-8 10C-6 30-16 34-8 48M8 10C6 30 18 34 8 48M24 6C30 30 20 36 24 48|t`,`M-32 6C-32-42 32-42 32 6C20 14 10 2 0 12C-10 2-20 14-32 6Z|c`,E2(0,-24,14,5)+'|l'],[`<${O(-36,20,6)}|a`,`<${O(36,20,6)}|a`],[`<${E2(0,-6,46,12)}|g`],[-11,-10,6,22,0],'flutua',[0,-32],'boiando sobre o lago'],
 [[`<^M22 24C44 22 46 2 36-4C40 14 30 16 16 16Z|d`,`M-20 36L-24 48L-12 48L-10 36ZM16 36L14 48L28 48L26 34Z|d`,E2(4,26,28,17)+'|c',O(-22,6,19)+'|c',E2(6,34,18,7)+'|l'],[`M0 12L6-2L12 12ZM16 14L24 2L28 18Z|a`],[`<M-4 14C-6-14 28-18 40 6C24 0 12 6 8 14Z|b`],[-31,2,5,15,0],'anda',[-22,-12],'entre as pedras mornas'],
 [[`M-26 30C-30 2-10-14 0-34C10-14 30 2 26 30C22 48-22 48-26 30Z|c`,E2(0,30,15,12)+'|l',E2(-14,47,9,4)+'|d',E2(14,47,9,4)+'|d',`M-26 18C-40 18-40 34-30 34ZM26 18C40 18 40 34 30 34Z|c`],[`<M-18-6C-38-14-36-28-24-30C-26-18-18-14-10-14ZM18-6C38-14 36-28 24-30C26-18 18-14 10-14Z|a`],[`<*M0-46C26-30 40-8 34 20C26-6 14-20 0-34C-14-20-26-6-34 20C-40-8-26-30 0-46Z|a`],[-9,8,6,18,0],'pula',[0,-28],'nas trilhas ensolaradas'],
 [[`M-10 38L-14 48M10 38L14 48|t`,`<^M18 18L44 8L40 24L46 34L18 30Z|d`,O(0,10,28)+'|c',E2(-2,22,16,13)+'|l',`M-26 6L-42 12L-26 18Z|a`,`~M6 6C24-8 42 4 40 22C30 14 22 24 12 20Z|d`],[`<~M-18 0C-42-18-46 6-38 12C-34 2-26 8-18 12Z|c`],[`<M14-12C30-44 48-34 46-22C36-30 28-20 26-6Z|b`],[-16,0,6,18,0],'voa',[0,-18],'nas correntes de vento'],
 [[`<^M22 8L46-12L40 8L46 28Z|d`,`<M-10-10C0-30 16-26 22-10Z|d`,E2(-4,10,32,22)+'|c',E2(-8,20,22,9)+'|l',`~M0 12C14 8 20 20 12 28C8 20 2 20 0 12Z|a`,`M-35 16C-30 20-26 20-22 18|t`],[`<M-4 30C4 46 18 44 16 28Z|a`],[`<M-18-8L-14-30L-4-14L4-34L12-12L22-26L22-6Z|b`],[-22,4,6,0,0],'nada',[-12,-14],'nos remansos'],
 [[`M-14 12C-18 34-18 44-24 48L24 48C18 44 18 34 14 12Z|l`,`M-38 12C-38-34 38-34 38 12C24 22-24 22-38 12Z|c`,O(-18,-8,6)+'|w',O(16,-12,8)+'|w'],[`M-16 34C-32 28-34 18-30 14C-22 16-16 24-16 34ZM16 34C32 28 34 18 30 14C22 16 16 24 16 34Z|b`],[`<${E2(0,-6,48,30)}|g`],[-7,30,4.5,14,0],'balanca',[0,-22],'nas clareiras úmidas'],
 [[`<~M-4-6C-30-36-48-18-40-6C-30 6-14 6-4 0ZM10-6C36-36 54-18 46-6C36 6 20 6 10 0Z|l`,`M-18 30L-24 46M0 34L0 48M16 30L24 46|t`,O(24,22,15)+'|d',O(6,14,17)+'|c',O(-18,4,19)+'|c',`M-28-12C-32-26-40-30-44-26M-10-14C-8-28 0-30 4-26|t`],[O(24,22,6)+'|a'],[`M34 30L50 42L32 38Z|a`],[-27,2,6,17,2],'voa',[-18,-16],'entre as flores altas'],
 [[`M-22 36L-24 48L-6 48L-8 36ZM8 36L6 48L24 48L22 36Z|d`,`M-26-10L26-10L30 38L-30 38Z|c`,`M-30-6L-44-2L-44 30L-30 28ZM30-6L44-2L44 30L30 28Z|d`,`M-18-32L18-32L20-10L-20-10Z|c`,`M-10 6L10 6L8 24L-8 24Z|a`],[`<M-42-14L-30-24L-24-6ZM42-14L30-24L24-6Z|b`],[`<M-48 10L-56-20L-38-14L-30 4ZM48 10L56-20L38-14L30 4Z|a`],[-8,-21,4.5,16,1],'respira',[0,-32],'nas minas antigas'],
 [[`<^M-6 40C30 52 48 30 30 18C16 10 32-2 44 4C32-18 2-6 10 16C16 30 0 32-6 28Z|d`,`M-30 46C-44 36-14 30-14 8L2 8C4 36 16 44-8 48Z|c`,E2(-10,0,21,17)+'|c',`M-30 4L-44 8M-44 8L-48 4M-44 8L-48 12|t`],[`M-14 14L-2 16L-4 26L-14 24ZM-16 30L-4 34L-8 40L-18 36Z|l`],[`<M-26-6C-44-24-30-40-16-30C-10-42 12-36 8-20C22-18 18 2 6 2Z|b`],[-20,-4,5.5,17,1],'anda',[-10,-16],'enrolado junto às raízes'],
 [[`<^M18 34C44 40 48 10 34 6C40 22 30 28 16 24Z|d`,`M-18 14C-28 30-26 44-20 48L20 48C26 44 28 30 18 14Z|c`,E2(0,32,11,13)+'|l',`M-24-16L-28-40L-8-26ZM24-16L28-40L8-26Z|c`,O(0,-6,25)+'|c',`M-4 4L4 4L0 8Z|n`,`M-12 6L-32 4M-12 10L-30 14M12 6L32 4M12 10L30 14|t`],[`M-22-30L-22-24L-16-26ZM22-30L22-24L16-26Z|a`],[`<M-24 0L-44 6L-30 12L-40 24L-18 18ZM24 0L44 6L30 12L40 24L18 18Z|b`],[-10,-9,6,20,2],'respira',[0,-30],'nos telhados e muros']];
// 4 enfeites, presos no topo da cabeça
const enfeite=(v,[a,b],g)=>{const P=(d,k)=>d.replace(/(-?\d+) (-?\d+)/g,(_,u,w)=>`${+u+a} ${+w+b}`)+'|'+k;
 return[[P('M-12 0L-18 -16L-4 -5Z','a'),P('M12 0L18 -16L4 -5Z','a')],[P('M0 0C-2 -12 4 -20 16 -20C16 -8 10 -2 0 0Z','b'),P('M0 0L10 -12','t')],[P('M-6 -2L-2 -18L4 -2Z','a'),P('M2 -2L12 -12L10 2Z','b')],[`*${P('M-8 -2C-14 -12 -2 -14 0 -24C10 -14 14 -8 8 -2Z','a')}`]][v].concat(g>2?[P('M-14 -26a14 4 0 1 0 28 0a14 4 0 1 0 -28 0Z','g')]:[])};
const CONSTELA=[];
NOVAS2.forEach((linha,k)=>{const[tp,ns]=linha.split('|'),nomes=ns.split(','),corpo=CORPOS[k%10],v=Math.floor(k/10);
 const[p,p2,p3,o,m,topo,onde]=corpo;
 nomes.forEach((n,e)=>{const id=`zx${k}_${e}`;
  const partes=[[...p,...(e?enfeite(v,topo,e+1):[])],...(e>0?[p2]:[]),...(e>1?[p3]:[])];
  const cor=misturaCor(T[tp][1],[0,-.18,.14,-.08][v]);
  const raro=k%13===7&&e===2?'l':e===0?(k%9===4?'r':'c'):'r';
  prop(id,n,tp,{parts:partes,o,cor,k:[misturaCor(T[tp][1],.55),misturaCor(T[tp][1],-.35)],m,st:e+1,nova:{onde,k}},raro);
  if(e<2)EVO2[id]={para:`zx${k}_${e+1}`,como:(k%7===3)?'joia':'nivel',v:(k%7===3)?0:[[12,26],[16,32],[10,24],[18,34]][v][e]};
  CONSTELA.push(id)})});
for(const id of CONSTELA)GERACOES[2].S[id]=S2[id];
const fichaX=ficha;
ficha=function(id){
 const d=DEF2[id];if(!d?.nova)return fichaX(id);const g=golpeDe(id);
 return{jeito:temperos[num(id)%10].toLowerCase(),historia:`${S[id][0]} vive ${d.nova.onde} e ${habitos[num(id)%10]}. Faz parte da coleção Constelação.`,hab:`Toque Estelar · ${g.nome} (${TXT[g.ef]})`,...atr(id)};
};
/* Ponlondex numerada, com salto de página */
const numeroDex=id=>'#'+String(Object.keys(S).indexOf(id)+1).padStart(3,'0');
const POR_PAGINA=12;
dex=function(){
 const todos=Object.keys(S),ids=todos.filter(i=>!filtro||S[i][1]===filtro||S[i][2]===filtro),max=Math.max(1,Math.ceil(ids.length/POR_PAGINA));pag=lim(pag,0,max-1);
 const sabe=i=>podeTudo()||tenho(i)||J.vistos[i];
 abre(`<button id="v">Voltar</button><h2>Ponlondex</h2><p>Geração ${GER} · Vistos: ${todos.filter(i=>J.vistos[i]||tenho(i)).length}/${todos.length}</p>
 ${podeTudo()?'<b>Todos desbloqueados ★</b> ':''}<select id="ft" aria-label="Filtrar por tipo" style="padding:9px"><option value="">Todos os tipos</option>${Object.keys(T).map(k=>`<option value="${k}" ${k===filtro?'selected':''}>${T[k][0]}</option>`).join('')}</select> <select id="pg" aria-label="Ir para a página">${Array.from({length:max},(_,n)=>`<option value="${n}" ${n===pag?'selected':''}>Página ${n+1}</option>`).join('')}</select>
 <div class="g" style="margin-top:8px">${ids.slice(pag*POR_PAGINA,(pag+1)*POR_PAGINA).map(i=>sabe(i)?`<button class="card" data-f="${i}"><small>${numeroDex(i)}</small>${card(i,tenho(i)?'<small>No time ✓</small>':'')}</button>`:`<button class="card" disabled><small>${numeroDex(i)}</small><b style="font-size:40px">?</b><small>Ainda não visto</small></button>`).join('')}</div>
 <p>Página ${pag+1} de ${max}</p><div class="g"><button id="an">◀ Anterior</button><button id="px">Próxima ▶</button></div>`);
 $('v').onclick=menu;$('ft').onchange=e=>{filtro=e.target.value;pag=0;dex()};$('pg').onchange=e=>{pag=+e.target.value;dex()};
 $('an').onclick=()=>{pag--;dex()};$('px').onclick=()=>{pag++;dex()};
 $('janela').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>detalhe(b.dataset.f));
};
