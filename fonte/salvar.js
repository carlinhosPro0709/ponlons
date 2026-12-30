/* ===== SALVAR: guarda também o lugar onde você parou ===== */
let lugarPronto=false; // só grava o lugar depois de devolver o jogador para onde estava
function guardaLugar(){
 J.pos={x:Math.round(wp.x),y:Math.round(wp.y),casa:dentro?casas.indexOf(dentro):-1,voo:!!voando,nado:!!nadando};
}
const salvaSv=salva;
let copiaEm=0;
function copiaSeguranca(){ // guarda o último jogo bom antes de gravar por cima (no máximo a cada minuto)
 if(Date.now()-copiaEm<60000)return;
 try{const cru=localStorage.getItem(chaveSave());if(cru&&JSON.parse(cru)?.time?.length){localStorage.setItem(chaveSave()+'_copia',cru);copiaEm=Date.now()}}catch(e){}
}
salva=()=>{if(J&&!NET){copiaSeguranca();if(lugarPronto)guardaLugar()}salvaSv()};
function voltaAoLugar(){
 const p=J?.pos;lugarPronto=true;
 if(!p||NET||!Number.isFinite(p.x)||!Number.isFinite(p.y))return;
 if(p.casa>=0){const c=casas[p.casa];if(!c)return;dentro=c;wp={x:lim(p.x,45,315),y:lim(p.y,150,368)};perto=true;botoes();return}
 const x_=lim(p.x,C,(W-1)*C),y_=lim(p.y,C,(H-1)*C-20),k=mapa[Math.floor((y_+8)/C)]?.[Math.floor(x_/C)];
 if(p.voo&&voador()){voando=true;destino=null}
 else if(p.nado&&nadador()&&mapa[Math.floor(y_/C)]?.[Math.floor(x_/C)]==='W')nadando=true;
 else if(!k||solido(x_,y_+8)||k==='D')return;
 wp={x:x_,y:y_};
 npcPerto=npcs.find(n=>Math.hypot(n.i*C+15-x_,n.j*C+15-y_)<30)||null;trPerto=trein.find(n=>Math.hypot(n.i*C+15-x_,n.j*C+15-y_)<30)||null;
 botoes();
}
function salvarAgora(){
 if(!J)return;
 if(NET){salva();return msg('Jogo online: o progresso é guardado no servidor. ✓')}
 let ok=false;try{lugarPronto=true;salva();ok=JSON.parse(localStorage.getItem(chaveSave()))?.pos?.x===Math.round(wp.x)}catch(e){}
 if(ok){tom(660,.1);tom(990,.14,'triangle',.08);msg('✅ Jogo salvo! Quando voltar, você continua daqui.')}
 else msg('⚠ Não consegui salvar neste aparelho. Verifique se o navegador não está em modo anônimo.');
}
// entrar no jogo, trocar de geração ou sair do servidor devolve ao lugar salvo
const iniciarSv=iniciar;iniciar=function(){lugarPronto=false;iniciarSv();voltaAoLugar()};
const comecaSv=comecaGeracao;comecaGeracao=function(n){lugarPronto=false;comecaSv(n);voltaAoLugar()};
const deixaSv=deixa;deixa=function(){const estava=!!NET;if(estava)lugarPronto=false;deixaSv();if(estava)voltaAoLugar()};
// salvamento automático: ao fechar ou minimizar o jogo e a cada poucos segundos
const guardaSozinho=()=>{if(J&&!NET&&lugarPronto&&modo!=='batalha')salva()};
addEventListener('pagehide',()=>{if(J&&!NET&&lugarPronto)salva()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&J&&!NET&&lugarPronto)salva()});
setInterval(guardaSozinho,5000);
const botoesSv=botoes;
botoes=function(){
 botoesSv();if(dialogo||modo==='batalha'||!J)return;
 const b=document.createElement('button');b.textContent='Salvar 💾';b.onpointerdown=e=>{e.preventDefault();salvarAgora()};b.onkeydown=e=>{if(e.key==='Enter')salvarAgora()};$('acoes').append(b);
};
const menuSv=menu;
menu=function(){menuSv();if(!J)return;const g=$('janela').querySelector('.g'),b=document.createElement('button');b.textContent='💾 Salvar jogo';b.onclick=()=>{fecha();salvarAgora()};g.insertBefore(b,g.children[0])};
