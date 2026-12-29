// Servidor do PONLONS. Só usa módulos do próprio Node (18+). Rodar: node server.js
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PORTA=process.env.PORT||3000,ARQ=process.env.DADOS||path.join(__dirname,'dados.json');
let db={contas:{},servidores:{}};
try{db=JSON.parse(fs.readFileSync(ARQ,'utf8'))}catch(e){if(e.code!=='ENOENT'){console.error('dados.json ilegível; corrija ou renomeie o arquivo.',e.message);process.exit(1)}}
let pend;const grava=()=>{clearTimeout(pend);pend=setTimeout(()=>{fs.writeFileSync(ARQ+'.tmp',JSON.stringify(db));fs.renameSync(ARQ+'.tmp',ARQ)},300)};
const online=new Map(); // id -> {res,sala,x,y,d,saida}
const trocas=new Map(),duelos=new Map(),taxa=new Map(),chutes=new Map();
setInterval(()=>chutes.clear(),3600000).unref();
const hex=n=>crypto.randomBytes(n).toString('hex');
const hash=(s,sal)=>crypto.scryptSync(String(s),sal,32).toString('hex');
const txt=(v,n)=>String(v??'').replace(/[<>&"'`]/g,'').trim().slice(0,n);
const erro=m=>{throw new Error(m)};
const envia=(id,tipo,dados)=>{const o=online.get(id);if(o?.res)o.res.write(`event: ${tipo}\ndata: ${JSON.stringify(dados)}\n\n`)};
const naSala=s=>[...online].filter(([,o])=>o.sala===s).map(([id])=>id);
const todos=(s,tipo,dados)=>naSala(s).forEach(id=>envia(id,tipo,dados));
const jogadores=s=>naSala(s).map(id=>{const o=online.get(id);return{id,nome:db.contas[id].nome,x:o.x,y:o.y,d:o.d,r:o.r}});
const resumo=(id,s)=>({id,nome:s.nome,desc:s.desc,publico:s.publico,senha:!!s.senha,limite:s.limite,n:naSala(id).length,regiao:s.regiao,permanente:s.permanente,geracao:s.ger||1});
/* ===== batalha entre jogadores: quem calcula tudo é o servidor ===== */
const DEX=JSON.parse(fs.readFileSync([path.join(__dirname,'atributos.json'),path.join(__dirname,'public','atributos.json')].find(f=>fs.existsSync(f)),'utf8'));
const PRAZO_DESAFIO=+process.env.PRAZO_DESAFIO||30000,CONTAGEM=3,PREPARA=.35,VOO=.65,PASSO=.05,TEMPO_MAX=180,LA0=292,LA1=380,VEL=200;
const dueloDe=id=>[...duelos.values()].find(d=>d.p.includes(id));
const trocaDe=id=>[...trocas.values()].some(t=>t.a===id||t.b===id);
const multDe=(a,m)=>Math.max(.5,Math.min(2,[m.t1,m.t2].filter(Boolean).reduce((v,d)=>v*(DEX.F[a].includes(d)?1.6:DEX.F[d].includes(a)?.65:1),1)));
function timeDe(s,id){
 const t=(s.membros[id].estado?.time||[]).filter(m=>Object.hasOwn(DEX.P,m.id)).slice(0,6).map(m=>{const[nome,t1,t2,atq,def,forte]=DEX.P[m.id],max=40+m.nv*6+(forte?25:0);return{id:m.id,nv:m.nv,nome,t1,t2,atq,def,forte,max,hp:max}});
 if(!t.length)erro(db.contas[id].nome+' ainda não tem um time salvo neste servidor.');return t;
}
function fimConvite(d,texto){clearTimeout(d.prazo);if(!duelos.delete(d.k))return;d.p.forEach(p=>envia(p,'duelo',{k:d.k,fim:texto}))}
function comecaLuta(d,times){
 d.fase='luta';d.t=0;d.n=0;d.tiros=[];d.aviso='';
 d.l=d.p.map((p,n)=>({nome:db.contas[p].nome,pid:p,time:times[n],i:0,y:336,dir:0,cd:0,cdH:0,cdT:0,dano:0}));
 d.relogio=setInterval(()=>passoLuta(d),PASSO*1000);manda(d);
}
function manda(d,extra={}){
 d.p.forEach((p,eu)=>{
  const lado=n=>{const l=d.l[n];return{nome:l.nome,pid:l.pid,i:l.i,y:Math.round(l.y),dir:l.dir,time:l.time.map(m=>({id:m.id,nv:m.nv,hp:m.hp,max:m.max}))}};
  envia(p,'duelo',{k:d.k,luta:{eu:lado(eu),ele:lado(1-eu),tiros:d.tiros.map(s=>({id:s.id,meu:s.de===eu,hab:s.hab,tp:s.tp,y0:Math.round(s.y0),y:Math.round(s.y),p:+s.p.toFixed(2)})),contagem:Math.max(0,CONTAGEM-d.t),tempo:Math.max(0,Math.ceil(TEMPO_MAX+CONTAGEM-d.t)),cd:{atk:d.l[eu].cd,hab:d.l[eu].cdH,troca:d.l[eu].cdT},aviso:d.aviso},...extra});
 });
}
function fimLuta(d,vencedor,motivo){
 clearInterval(d.relogio);if(!duelos.delete(d.k))return;
 d.p.forEach((p,eu)=>envia(p,'duelo',{k:d.k,resultado:{venceu:vencedor===null?null:vencedor===eu,nome:vencedor===null?'':d.l[vencedor].nome,motivo}}));
}
let numTiro=0;
function passoLuta(d){
 d.t+=PASSO;d.n++;
 if(d.t>=CONTAGEM){
  for(const[n,l]of d.l.entries()){
   let dir=l.dir;
   if(!dir){const s=d.tiros.find(s=>s.de!==n&&s.desvia&&s.p>.1&&Math.abs(l.y-s.y)<34);if(s)dir=s.y+44<=LA1?(l.y>=s.y||s.y-44<LA0?1:-1):-1} // reflexo do Ponlon parado
   l.y=Math.max(LA0,Math.min(LA1,l.y+dir*VEL*PASSO));l.cd=Math.max(0,l.cd-PASSO);l.cdH=Math.max(0,l.cdH-PASSO);l.cdT=Math.max(0,l.cdT-PASSO);
  }
  for(const s of d.tiros){
   s.id??=++numTiro;const antes=s.p;s.p+=PASSO/(s.p<0?1:VOO);
   if(antes<0&&s.p>=0){s.p=0;s.y0=d.l[s.de].y}
   if(s.p<1)continue;
   s.fim=true;const a=d.l[s.de],z=d.l[1-s.de],m=a.time[s.dono],v=z.time[z.i];
   if(v.hp<=0||Math.abs(z.y-s.y)>(s.hab?32:25)){d.aviso=v.nome+' desviou!';continue}
   const mult=multDe(s.tp,v),dano=Math.max(1,Math.round(((s.hab?14+m.nv*2:7+m.nv)+(m.forte?5:0))*m.atq/100*mult*100/v.def));
   v.hp=Math.max(0,v.hp-dano);d.aviso=`${m.nome} causou ${dano} de dano${mult>1?' (super eficaz!)':mult<1?' (pouco eficaz)':''}`;
   if(!v.hp){const prox=z.time.findIndex(x=>x.hp>0);if(prox<0){manda(d);return fimLuta(d,s.de,'nocaute')}z.i=prox;d.aviso=`${v.nome} caiu! ${z.nome} enviou ${z.time[prox].nome}.`;d.tiros.forEach(t=>{if(t.de!==s.de)t.fim=true})}
  }
  d.tiros=d.tiros.filter(s=>!s.fim);
  if(d.t>=TEMPO_MAX+CONTAGEM){const v=d.l.map(l=>l.time.reduce((a,m)=>a+m.hp/m.max,0)/l.time.length);return fimLuta(d,Math.abs(v[0]-v[1])<.001?null:v[0]>v[1]?0:1,'tempo')}
 }
 if(d.n%2===0)manda(d);
}
function sai(id){
 const o=online.get(id);if(!o?.sala)return;const s=o.sala;o.sala=null;
 for(const[k,t]of trocas)if(t.a===id||t.b===id){trocas.delete(k);envia(t.a===id?t.b:t.a,'troca',{fim:'O outro jogador saiu.'})}
 for(const d of[...duelos.values()])if(d.p.includes(id)){if(d.fase==='convite')fimConvite(d,'O outro jogador saiu.');else fimLuta(d,1-d.p.indexOf(id),'saiu')}
 todos(s,'jogadores',jogadores(s));
 const sv=db.servidores[s];
 if(sv&&!sv.permanente&&sv.admin===id){todos(s,'expulso','O criador saiu. Este servidor temporário foi encerrado.');naSala(s).forEach(p=>online.get(p).sala=null);delete db.servidores[s];grava()}
}
const TIPOS=/^[a-z]{2,10}$/;
// cada geração tem seu prefixo de id: nada de uma entra em servidor da outra (nova geração: uma linha aqui)
const GERS={1:id=>!/^[yz]/.test(id),2:id=>id.startsWith('z')};
function limpaEstado(e,ger){
 if(!e||!Array.isArray(e.time)||!e.time.length||e.time.length>500)erro('Time inválido.');
 const vistos=new Set();
 if(e.box!==undefined&&(!Array.isArray(e.box)||e.box.length>4000||e.time.length>6))erro('Time com no máximo 6; o resto vai para a PonBox.');
 for(const m of[...e.time,...(e.box||[])]){
  if(m.id==='guardiao'||!/^[a-z0-9_]{2,20}$/.test(m.id)||!/^[a-z0-9]{6,20}$/.test(m.u)||vistos.has(m.u)||!Number.isInteger(m.nv)||m.nv<1||m.nv>100||!Number.isFinite(m.hp)||!Number.isFinite(m.xp))erro('Time inválido.');
  if(!GERS[ger](m.id))erro('Esse Ponlon é de outra geração.');
  vistos.add(m.u);
 }
 return e;
}
const membro=(id)=>{const o=online.get(id),s=o?.sala&&db.servidores[o.sala];if(!s)erro('Você não está em um servidor.');return{o,s,sid:o.sala,m:s.membros[id]}};
// aparência do avatar: só nomes curtos de cores e acessórios passam para os outros jogadores
const roupa=r=>Object.fromEntries(['c','k','h','n','b','f','m','e'].map(k=>[k,/^[a-z0-9]{0,12}$/.test(r?.[k]??'')?r?.[k]??'':'']));
const acoes={
 lista(id,b){const q=txt(b.busca,30).toLowerCase();return{meus:Object.entries(db.servidores).filter(([,s])=>(s.admin===id||Object.hasOwn(s.membros,id))&&!s.banidos.includes(id)).map(([k,s])=>({...resumo(k,s),dono:s.admin===id})).slice(0,30),servidores:Object.entries(db.servidores).filter(([,s])=>(s.publico||s.senha)&&s.nome.toLowerCase().includes(q)).map(([k,s])=>resumo(k,s)).slice(0,100)}},
 criar(id,b){
  if(Object.values(db.servidores).filter(s=>s.admin===id).length>=5)erro('Limite de 5 servidores por jogador.');
  if(!b.publico&&!b.senha)erro('Servidor privado precisa de uma senha.');
  const nome=txt(b.nome,30)||erro('Dê um nome ao servidor.'),sid=hex(6),sal=hex(8);
  db.servidores[sid]={ger:GERS[b.geracao|0]?b.geracao|0:1,nome,desc:txt(b.desc,120),publico:!!b.publico,limite:Math.min(32,Math.max(2,b.limite|0||8)),sal,senha:b.senha?hash(b.senha,sal):null,codigo:hex(3).toUpperCase(),regiao:['brisa','pedra','brasa','lua'].includes(b.regiao)?b.regiao:'brisa',permanente:!!b.permanente,admin:id,banidos:[],membros:{},chat:[]};
  grava();return{id:sid,codigo:db.servidores[sid].codigo};
 },
 entrar(id,b){
  const sid=b.id||Object.keys(db.servidores).find(k=>db.servidores[k].codigo===txt(b.codigo,10).toUpperCase()),s=Object.hasOwn(db.servidores,sid||'')&&db.servidores[sid];
  if(!s)erro('Servidor não encontrado ou indisponível.');
  if(s.banidos.includes(id))erro('Você foi bloqueado neste servidor.');
  const ja=Object.hasOwn(s.membros,id),convite=txt(b.codigo,10).toUpperCase()===s.codigo;
  if(!s.publico&&!ja&&!convite&&!s.senha)erro('Servidor privado: use o código de convite.');
  if(s.senha&&!ja&&s.admin!==id){const c='sn'+id+sid,n=(chutes.get(c)||0)+1;if(n>10)erro('Muitas tentativas de senha. Tente mais tarde.');if(hash(b.senha||'',s.sal)!==s.senha){chutes.set(c,n);erro('Senha incorreta.')}}
  const o=online.get(id);if(!o?.res)erro('Sem conexão em tempo real. Tente de novo.');
  if(o.sala!==sid){if(naSala(sid).length>=s.limite)erro('Servidor cheio.');sai(id);if(!db.servidores[sid])erro('Servidor encerrado.')}
  s.membros[id]??={estado:null,ver:0};o.sala=sid;o.x??=345;o.y??=1005;grava();
  todos(sid,'jogadores',jogadores(sid));
  return{dono:!!db.contas[id].dono,id:sid,nome:s.nome,codigo:s.codigo,regiao:s.regiao,geracao:s.ger||1,admin:s.admin===id,estado:s.membros[id].estado,ver:s.membros[id].ver,chat:s.chat,jogadores:jogadores(sid)};
 },
 sair(id){sai(id);return{}},
 sync(id,b){const{m}=membro(id);if(b.ver!==m.ver)return{conflito:true,estado:m.estado,ver:m.ver};m.estado=limpaEstado(b.estado,membro(id).s.ger||1);m.ver++;grava();return{ver:m.ver}},
 pos(id,b){const{o,sid}=membro(id);if(!Number.isFinite(b.x)||!Number.isFinite(b.y))erro('Posição inválida.');o.x=Math.max(0,Math.min(3120,b.x));o.y=Math.max(0,Math.min(3540,b.y));o.d=b.d|0;o.r=roupa(b.r);naSala(sid).forEach(p=>p!==id&&envia(p,'pos',{id,x:o.x,y:o.y,d:o.d,r:o.r}));return{}},
 dono(id,b){const k=process.env.CHAVE_DONO||'',v=String(b.chave||'');const n=(chutes.get(id)||0)+1;chutes.set(id,n);if(n>5)erro('Muitas tentativas. Tente mais tarde.');
  const h=x=>crypto.createHash('sha256').update(x).digest();if(k.length<8||!crypto.timingSafeEqual(h(k),h(v)))erro('Chave incorreta.');db.contas[id].dono=true;grava();return{dono:true}},
 chat(id,b){const{s,sid}=membro(id);const cru=String(b.texto??'').trim();
  if(cru.toLowerCase()==='max/dez'){if(!db.contas[id].dono)erro('Comando não disponível.');return{comando:'tudo'}}
  if(cru.toLowerCase()==='ponlons/max'){ // só o dono; o servidor é quem altera o time guardado
   if(!db.contas[id].dono)erro('Comando não disponível.');const m=s.membros[id];if(!m.estado?.time?.length)erro('Ainda não há um time salvo.');
   for(const p of m.estado.time){p.nv=100;p.xp=0;p.hp=665}m.ver++;grava();return{comando:'nivel100',estado:m.estado,ver:m.ver,total:m.estado.time.length}}
  if(cru.startsWith('/'))erro('Comando desconhecido.');
  const t=txt(cru,160);if(!t)return{};const msg={nome:db.contas[id].nome,t};s.chat.push(msg);s.chat=s.chat.slice(-30);grava();todos(sid,'chat',msg);return{}},
 admin(id,b){
  const{s,sid}=membro(id);if(s.admin!==id)erro('Só o administrador pode fazer isso.');
  if(b.op==='expulsar'||b.op==='bloquear'){if(b.alvo===id||!Object.hasOwn(s.membros,b.alvo))erro('Jogador inválido.');if(b.op==='bloquear')s.banidos.push(b.alvo);
   if(online.get(b.alvo)?.sala===sid){envia(b.alvo,'expulso','O administrador removeu você.');sai(b.alvo)}}
  else if(b.op==='config'){s.nome=txt(b.nome,30)||s.nome;s.desc=txt(b.desc,120);s.publico=!!b.publico;s.limite=Math.min(32,Math.max(2,b.limite|0||s.limite));if(b.senha)s.senha=hash(b.senha,s.sal);if(b.semSenha)s.senha=null}
  else if(b.op==='apagar'){todos(sid,'expulso','O servidor foi apagado.');naSala(sid).forEach(p=>online.get(p).sala=null);delete db.servidores[sid]}
  grava();return{};
 },
 troca(id,b){
  const{sid,s}=membro(id);
  if(b.op==='pedir'){if(b.nome){const n=txt(b.nome,16).toLowerCase(),mesmos=Object.keys(db.contas).filter(k=>db.contas[k].nome.toLowerCase()===n);if(!mesmos.length)erro('Não existe jogador com esse nome.');b.alvo=mesmos.find(k=>online.get(k)?.sala===sid);if(!b.alvo)erro(mesmos.some(k=>online.get(k)?.res)?'Esse jogador está em outro servidor. Entrem no mesmo para trocar.':'Esse jogador está offline.')}
   if(b.alvo===id)erro('Esse é o seu próprio nome.');if(online.get(b.alvo)?.sala!==sid)erro('Jogador indisponível.');if(trocaDe(id)||trocaDe(b.alvo))erro('Um de vocês já está numa troca.');if(dueloDe(id)||dueloDe(b.alvo))erro('Um de vocês está em um desafio ou batalha.');
   const k=hex(6);trocas.set(k,{a:id,b:b.alvo,sid,of:{},ok:{}});envia(b.alvo,'troca',{k,pedido:db.contas[id].nome});return{k}}
  const t=trocas.get(b.k);if(!t||![t.a,t.b].includes(id))erro('Troca encerrada.');
  const outro=t.a===id?t.b:t.a;
  if(b.op==='recusar'){trocas.delete(b.k);envia(outro,'troca',{fim:'Troca recusada ou cancelada.'});return{}}
  if(b.op==='aceitar'){if(id!==t.b)erro('Aguarde o outro jogador.');t.aceita=true}
  else if(!t.aceita)erro('A troca ainda não foi aceita.');
  if(b.op==='escolher'){const m=s.membros[id].estado?.time.find(m=>m.u===b.u)||erro('Ponlon não encontrado no servidor.');t.of[id]=m;t.ok={}}
  if(b.op==='confirmar'){if(!t.of[t.a]||!t.of[t.b])erro('Os dois precisam escolher.');if(t.of[outro].u!==b.u)erro('A oferta mudou. Confira de novo.');t.ok[id]=true}
  if(t.ok[t.a]&&t.ok[t.b]){
   const A=s.membros[t.a],B=s.membros[t.b],i=A.estado.time.findIndex(m=>m.u===t.of[t.a].u),j=B.estado.time.findIndex(m=>m.u===t.of[t.b].u);
   trocas.delete(b.k);if(i<0||j<0){[t.a,t.b].forEach(p=>envia(p,'troca',{fim:'Um Ponlon não está mais disponível.'}));return{}}
   const x=A.estado.time[i];A.estado.time[i]=B.estado.time[j];B.estado.time[j]=x;A.ver++;B.ver++;grava();
   for(const[p,m]of[[t.a,A],[t.b,B]]){envia(p,'estado',{estado:m.estado,ver:m.ver});envia(p,'troca',{fim:'Troca concluída!'})}
   return{};
  }
  for(const p of[t.a,t.b]){const q=p===t.a?t.b:t.a;envia(p,'troca',{k:b.k,aberta:true,meu:t.of[p]||null,dele:t.of[q]||null,ok:!!t.ok[p]})}
  return{};
 },
 duelo(id,b){
  const{sid,s}=membro(id);
  if(b.op==='pedir'){
   if(b.alvo===id||online.get(b.alvo)?.sala!==sid)erro('Jogador indisponível.');
   if(dueloDe(id))erro('Você já tem um desafio ou batalha em andamento.');
   if(dueloDe(b.alvo))erro('Esse jogador já está em outro desafio ou batalha.');
   if(trocaDe(id)||trocaDe(b.alvo))erro('Termine a troca antes de batalhar.');
   timeDe(s,id);timeDe(s,b.alvo);
   const k=hex(6),d={k,p:[id,b.alvo],sid,fase:'convite'};duelos.set(k,d);
   d.prazo=setTimeout(()=>fimConvite(d,'O desafio expirou sem resposta.'),PRAZO_DESAFIO);d.prazo.unref();
   envia(b.alvo,'duelo',{k,pedido:db.contas[id].nome});envia(id,'duelo',{k,enviado:db.contas[b.alvo].nome});return{k}}
  const d=duelos.get(b.k);if(!d||!d.p.includes(id))erro('Essa batalha já acabou.');
  const eu=d.p.indexOf(id);
  if(b.op==='recusar'){
   if(d.fase==='convite')fimConvite(d,eu?'O desafio foi recusado.':'O desafio foi cancelado.');
   else fimLuta(d,1-eu,'desistencia');
   return{}}
  if(b.op==='aceitar'){
   if(eu!==1||d.fase!=='convite')erro('Desafio inválido.');
   const times=d.p.map(p=>timeDe(s,p)); // times e atributos vêm do estado guardado no servidor
   clearTimeout(d.prazo);comecaLuta(d,times);return{}}
  if(d.fase!=='luta')erro('A batalha ainda não começou.');
  const l=d.l[eu]; // cada jogador só mexe no próprio lutador
  if(b.op==='mover'){l.dir=Math.sign(+b.dir||0);return{}}
  if(d.t<CONTAGEM)return{};
  if(b.op==='atacar'){
   const hab=b.golpe==='hab';if((hab?l.cdH:l.cd)>0)return{};
   if(hab)l.cdH=4;else l.cd=.9;
   const alvo=d.l[1-eu],m=l.time[l.i];
   d.tiros.push({de:eu,dono:l.i,hab,tp:hab?m.t1:'normal',y0:l.y,y:alvo.y,p:-PREPARA,desvia:crypto.randomInt(100)<22});return{}}
  if(b.op==='trocar'){
   const i=b.i|0;if(l.cdT>0||i===l.i||!(l.time[i]?.hp>0))return{};l.i=i;l.cdT=3;return{}}
  erro('Ação desconhecida.');
 },
 amigos(id,b){
  const c=db.contas[id];
  if(b.op==='add'){const a=Object.keys(db.contas).find(k=>db.contas[k].codigo===txt(b.codigo,10).toUpperCase());if(!a||a===id)erro('Código de amigo não encontrado.');
   if(!c.pedidos.includes(a)){if(!c.amigos.includes(a))c.amigos.push(a);const o=db.contas[a];if(!o.amigos.includes(id)&&!o.pedidos.includes(id))o.pedidos.push(id)}}
  if(b.op==='aceitar'&&c.pedidos.includes(b.alvo)){c.pedidos=c.pedidos.filter(p=>p!==b.alvo);if(!c.amigos.includes(b.alvo))c.amigos.push(b.alvo);const o=db.contas[b.alvo];if(!o.amigos.includes(id))o.amigos.push(id)}
  if(b.op==='convidar'){const{s,sid}=membro(id);if(!c.amigos.includes(b.alvo)||!db.contas[b.alvo].amigos.includes(id))erro('Só dá para convidar amigos confirmados.');if(!online.get(b.alvo)?.res)erro('Amigo offline.');envia(b.alvo,'convite',{de:c.nome,servidor:s.nome,codigo:s.codigo,senha:!!s.senha})}
  grava();
  return{codigo:c.codigo,pedidos:c.pedidos.map(p=>({id:p,nome:db.contas[p].nome})),amigos:c.amigos.map(a=>{const mutuo=db.contas[a].amigos.includes(id),o=mutuo&&online.get(a),sv=o?.sala&&db.servidores[o.sala];return{id:a,nome:db.contas[a].nome,mutuo,online:!!o?.res,sala:sv?{id:o.sala,nome:sv.nome,cheio:naSala(o.sala).length>=sv.limite,codigo:sv.publico?'':sv.codigo}:null}})};
 }
};
const json=(res,st,o)=>{res.writeHead(st,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
const conta=t=>{const[id,seg]=String(t||'').split('.');const c=Object.hasOwn(db.contas,id)&&db.contas[id];return c&&crypto.createHash('sha256').update(seg||'').digest('hex')===c.chave?id:null};
const porIP=new Map();setInterval(()=>{taxa.clear();porIP.clear()},10000).unref();
http.createServer((req,res)=>{
 const u=new URL(req.url,'http://x');
 if(u.pathname==='/api/eventos'){
  const id=conta(u.searchParams.get('t'));if(!id)return json(res,401,{erro:'Conta inválida.'});
  const o=online.get(id)||{};clearTimeout(o.saida);o.res?.end();o.res=res;online.set(id,o);
  res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','X-Accel-Buffering':'no'});res.write('retry: 2000\n\n');
  const bate=setInterval(()=>res.write(': .\n\n'),15000);
  req.on('close',()=>{clearInterval(bate);if(o.res!==res)return;o.res=null;o.saida=setTimeout(()=>{sai(id);online.delete(id)},15000)});
  return;
 }
 if(req.method==='POST'&&u.pathname.startsWith('/api/')){
  let corpo='';req.on('data',d=>{corpo+=d;if(corpo.length>600000)req.destroy()});
  req.on('end',()=>{try{
   const a=u.pathname.slice(5),b=JSON.parse(corpo||'{}');
   if(a==='conta'){const ip=req.socket.remoteAddress,n=(porIP.get(ip)||0)+1;porIP.set(ip,n);if(n>20)erro('Aguarde um pouco.');
    const nome=txt(b.nome,16);if(nome.length<3)erro('O nome precisa de pelo menos 3 letras.');if(Object.values(db.contas).some(c=>c.nome.toLowerCase()===nome.toLowerCase()))erro('Esse nome já existe. Escolha outro.');
    const id=hex(6),seg=hex(24);db.contas[id]={nome,chave:crypto.createHash('sha256').update(seg).digest('hex'),codigo:hex(3).toUpperCase(),amigos:[],pedidos:[]};grava();return json(res,200,{id,token:id+'.'+seg})}
   const id=conta(req.headers.authorization);if(!id)return json(res,401,{erro:'Conta inválida.'});
   const n=(taxa.get(id)||0)+1;taxa.set(id,n);if(n>200)return json(res,429,{erro:'Muitas ações. Aguarde.'});
   if(!Object.hasOwn(acoes,a))return json(res,404,{erro:'Ação desconhecida.'});
   json(res,200,acoes[a](id,b));
  }catch(e){json(res,400,{erro:e.message})}});
  return;
 }
 if(u.pathname==='/api/ping')return json(res,200,{ponlons:1});
 if(u.pathname!=='/'&&u.pathname!=='/index.html'){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});const pag=[path.join(__dirname,'public','index.html'),path.join(__dirname,'index.html')].find(f=>fs.existsSync(f));
 if(!pag)return res.end('Falta o arquivo index.html');fs.createReadStream(pag).pipe(res);
}).listen(PORTA,()=>console.log('PONLONS em http://localhost:'+PORTA));
