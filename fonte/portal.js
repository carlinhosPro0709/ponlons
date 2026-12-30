/* ===== MÁQUINA DE SERVIDORES: a tela transparente na parede direita do Centro de Cura ===== */
let noPortal=false;
const naTela=()=>dentro?.t==='cura'&&wp.x>262&&wp.y<215;
async function telaPortal(){
 let ok=false;if(location.protocol.startsWith('http'))try{ok=(await(await fetch('api/ping')).json()).ponlons===1}catch(e){}
 if(!ok)return abre(`<button id="v">Voltar</button><h2>Máquina de servidores</h2><p>Os servidores funcionam na versão <b>online</b> do jogo (o link do Render). Nesta cópia offline a máquina fica sem sinal.</p>`),$('v').onclick=fecha;
 if(!conta_){msg('Crie seu nome de jogador para usar a máquina.');return tenta(servidores)}
 try{await conecta();await listaPortal()}catch(e){msg(e.message)}
}
async function listaPortal(){
 const{servidores:l}=await api('lista',{busca:''});
 const bloco=(titulo,itens)=>`<h3>${titulo}</h3>${itens.map(s=>`<p><b>${s.senha?'🔒 ':''}${esc(s.nome)}</b> · ${s.n}/${s.limite} · Geração ${s.geracao|0}<br><small>${esc(s.desc||'')}</small><br>${s.senha?`<input type="password" data-sn="${s.id}" placeholder="Senha" maxlength="30"> `:''}<button data-en="${s.id}" ${NET?.id===s.id||s.n>=s.limite?'disabled':''}>${NET?.id===s.id?'Você está aqui':s.n>=s.limite?'Cheio':'Entrar'}</button></p>`).join('')||'<p><small>Nenhum no momento.</small></p>'}`;
 abre(`<button id="v">Voltar</button> <button id="at">Atualizar</button> <button id="mais">Criar ou procurar</button><h2>Máquina de servidores</h2>${bloco('Públicos',l.filter(s=>s.publico))}${bloco('Privados (só com senha)',l.filter(s=>!s.publico))}`);
 $('v').onclick=fecha;liga('at',listaPortal);liga('mais',servidores);
 cada('[data-en]',async b=>{const id=b.dataset.en,campo=$('janela').querySelector(`[data-sn="${id}"]`);if(campo&&!campo.value)return msg('Digite a senha deste servidor.');await entra({id,senha:campo?.value})});
}
const interiorP=interior;
interior=function(){
 interiorP();if(dentro?.t!=='cura')return void(noPortal=false);
 // no 2D: o painel de vidro na parede direita
 x.save();x.globalAlpha=.45+Math.sin(t/10)*.1;x.fillStyle='#8ff6ff';x.beginPath();x.roundRect(270,120,54,70,10);x.fill();x.globalAlpha=1;x.strokeStyle='#e8ffff';x.lineWidth=2;x.stroke();
 for(let n=0;n<4;n++){x.fillStyle=['#5bd66f','#ffcf3f','#5bd66f','#ff7b9c'][n];x.beginPath();x.arc(278,134+n*14,3,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.9)';x.beginPath();x.moveTo(286,134+n*14);x.quadraticCurveTo(300,130+n*14+Math.sin(t/9+n)*3,316,134+n*14);x.stroke()}
 x.fillStyle='#1b1a2e';x.font='bold 9px system-ui';x.textAlign='center';x.fillText('SERVIDORES',297,200);x.textAlign='left';x.restore();
 const agora=naTela();if(agora&&!noPortal&&modo==='mundo'){noPortal=true;hx=0;dy_=0;telaPortal()}else if(!agora)noPortal=false;
};
