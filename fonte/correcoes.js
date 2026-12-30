/* ===== correções e início do jogo (sempre o ÚLTIMO módulo) ===== */
// Conserta saves antigos ou incompletos sem apagar o que dá para aproveitar
function conserta(s){
 if(!s||!Array.isArray(s.time))return null;
 s.time=s.time.filter(m=>m&&m.id!=='guardiao'&&Object.hasOwn(S,m.id));
 if(!s.time.length)return null;
 for(const m of s.time){m.nv=Number.isFinite(m.nv)?lim(Math.round(m.nv),1,100):5;m.xp=Number.isFinite(m.xp)?m.xp:0;m.hp=Number.isFinite(m.hp)?lim(m.hp,0,maxhp(m)):maxhp(m)}
 arruma(s);
 const padrao={at:0,quad:12,ping:{},baus:[],moedas:100,quads:{prata:0,ouro:0},pocoes:2,vistos:{},vencidos:{},turnos:true,usados:{},missoes:{},vit:0,capt:0,ins:{},puz:{}};
 for(const k in padrao)s[k]??=padrao[k];
 s.gen=GER;
 s.at=Number.isInteger(s.at)?lim(s.at,0,s.time.length-1):0;
 return s;
}
function socorro(e){
 abre(`<h2>Algo deu errado</h2><p>Seu jogo salvo continua guardado. Tire um print desta tela para pedir o conserto.</p><p><small>${String(e?.message||e).replace(/[<>&]/g,'')}</small></p><button id="v">Voltar para a Vila Brisa</button>`);
 $('v').onclick=()=>{falhas=0;B=null;dentro=null;dialogo=null;voando=false;wp={x:345,y:1005};fecha()};
}
try{iniciar()}catch(e){console.error(e);try{socorro(e)}catch(_){msg('Erro ao abrir: '+e.message)}requestAnimationFrame(loop)}
