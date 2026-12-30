/* ===== comando secreto do dono ===== */
// Só vale para quem foi confirmado: no servidor (chave CHAVE_DONO) ou, no link do Claude, o dono da página.
let autorizado=false;
const podeTudo=()=>autorizado&&!!J?.tudo;
function marcaTudo(){J.vistos??={};for(const id of Object.keys(S))J.vistos[id]=1}
function liberaTudo(){
 if(!autorizado||!J)return msg('Comando não disponível.');
 J.tudo=true;marcaTudo();salva();msg(`Comando aceito! ${Object.keys(S).length} Ponlons desbloqueados na Ponlondex.`);
}
async function comando(t){
 if(!t)return;
 if(t.toLowerCase().startsWith('/dono ')){await api('dono',{chave:t.slice(6).trim()});autorizado=true;msg('Você foi reconhecido como dono.');return}
 // comandos que mudam o time: envia antes o que falta salvar, e quem aplica é o servidor
 if(t.toLowerCase()==='ponlons/max'){sincroniza();await fila_}
 const r=await api('chat',{texto:t});if(r.comando==='tudo')liberaTudo();
 if(r.comando==='nivel100'){adota(r.estado,r.ver);msg(`Comando aceito! ${r.total} Ponlons do time agora estão no nível 100.`)}
}
function telaComando(){
 abre(`<button id="v">Voltar</button><h2>Comando</h2><input id="cm" maxlength="20" placeholder="Digite o comando"> <button id="ok">Enviar</button>`);
 $('v').onclick=menu;$('ok').onclick=()=>{if($('cm').value.trim().toLowerCase()==='max/dez'){fecha();liberaTudo()}else msg('Comando desconhecido.')};
}
// Ponlons de futuras atualizações entram sozinhos para o dono
const dexBase=dex;dex=function(){if(podeTudo())marcaTudo();dexBase()};
(async()=>{try{const u=await window.claude?.use?.('user');if(u&&await u.isOwner())autorizado=true}catch(e){}})();
