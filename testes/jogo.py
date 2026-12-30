"""Loja de roupas, rival, mapa, máquina de servidores, Liga e salvamento. Uso: python3 testes/jogo.py"""
import os,tempfile
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(RAIZ)
SAIDA=tempfile.mkdtemp(prefix='ponlons_')
from playwright.sync_api import sync_playwright
import os
def ok(n,c,x=''): print(('OK ' if c else 'FALHOU ')+n,x,flush=True)
REACH="""(()=>{const v=new Set(['11,33']),s=[[11,33]];while(s.length){const[i,j]=s.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b,k=mapa[y]?.[x];if(k&&!'TWH'.includes(k)&&!v.has(x+','+y)){v.add(x+','+y);s.push([x,y])}}}
 const perto=(i,j)=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>v.has((i+a)+','+(j+b)));
 return{casas:casas.filter(c=>!v.has(c.di+','+c.dj)).map(c=>c.t),npcs:npcs.concat(trein).filter(o=>!perto(o.i,o.j)).map(o=>o.id||o.nome),baus:baus.filter(o=>!perto(o.i,o.j)).length,total:v.size}})()"""
def fala(g):
    for _ in range(12):
        if not g.evaluate('!!dialogo'): return
        g.evaluate('avanca()');g.wait_for_timeout(60)
def vence(g):
    g.evaluate("new Promise(r=>{const f=()=>{if(!B)return r();if(!B.fim&&!B.festa){B.entra=0;venceu()}else{B.festa=0;if(B.fim>2)B.fim=2}setTimeout(f,40)};f()})");g.wait_for_timeout(300)
with sync_playwright() as p:
  for modo,args in (('3d',['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']),('2d',['--disable-webgl','--disable-3d-apis'])):
    b=p.chromium.launch(args=args);errs=[]
    g=b.new_context(viewport={'width':390,'height':844},has_touch=True).new_page();g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:m.type=='error' and errs.append(m.text))
    g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(800)
    for ger in (1,2):
        T=f'{modo} G{ger}'
        if ger==1: g.click('[data-g="1"]');g.click('[data-i=chudar]')
        else: g.evaluate('comecaGeracao(2)');g.wait_for_timeout(400);g.evaluate("$('janela').querySelector('[data-i]')?.click()")
        g.wait_for_timeout(500);g.evaluate("if(!$('janela').hidden)fecha()")
        g.wait_for_function('!!dialogo',timeout=20000);meu=g.evaluate('meuInicial()');riv=g.evaluate('J.rival')
        ok(T+' rival com vantagem',g.evaluate('mult(S[J.rival][1],S[meuInicial()][1])>1'),(meu,riv))
        g.wait_for_timeout(500);g.screenshot(path=f'{SAIDA}/rival_{modo}{ger}.png');fala(g)
        ok(T+' rival desafia',g.evaluate("!!B&&B.liga?.nome===RIVAL&&B.ini.id===J.rival"))
        g.wait_for_timeout(2500);g.screenshot(path=f'{SAIDA}/bat_{modo}{ger}.png');vence(g);g.wait_for_function('!!dialogo',timeout=20000);fala(g);g.wait_for_function('!cena',timeout=30000)
        ok(T+' rival vai embora, sem insígnia',g.evaluate('!cena&&J.rivalVisto===1&&!J.insignia&&!J.fogo'))
        r=g.evaluate(REACH);ok(T+' tudo alcançável (fora a caverna secreta por água)',r['casas']==['sino'] and r['baus']==3 and not r['npcs'],r)
        g.wait_for_timeout(200);g.screenshot(path=f'{SAIDA}/mapa_{modo}{ger}.png')
        # loja de roupas
        g.evaluate("(()=>{const c=casas.find(c=>c.t==='roupas');wp={x:c.di*C+15,y:(c.dj+2)*C+10};fecha()})()");g.wait_for_timeout(1200);g.screenshot(path=f'{SAIDA}/rfora_{modo}{ger}.png')
        g.keyboard.down('ArrowUp');g.wait_for_function("dentro&&dentro.t==='roupas'",timeout=20000);g.keyboard.up('ArrowUp');g.wait_for_timeout(600);g.screenshot(path=f'{SAIDA}/rdentro_{modo}{ger}.png')
        g.keyboard.down('ArrowUp');g.wait_for_selector('#cp_',timeout=20000);g.keyboard.up('ArrowUp');ok(T+' balcão abre loja de roupas',True)
        g.click('#cp_');g.wait_for_timeout(300);g.screenshot(path=f'{SAIDA}/vitrine_{modo}{ger}.png')
        g.evaluate('J.moedas=50;vitrine()');g.locator('[data-cr]').first.click();g.wait_for_timeout(100);ok(T+' sem moedas não compra','Faltam' in g.inner_text('#msg'))
        g.evaluate('J.moedas=90000;vitrine()');n=g.locator('[data-cr]').count()
        for k in range(n): g.locator('[data-cr]').first.click()
        ok(T+' comprou tudo',g.locator('[data-cr]').count()==0,n)
        g.click('#v');g.click('#tr_');g.wait_for_timeout(300);g.screenshot(path=f'{SAIDA}/troca_{modo}{ger}.png');ok(T+' trocar abre guarda-roupa',g.locator('#janela canvas').count()>0)
        g.evaluate("J.roupa={c:'',k:'',h:'mago',n:'gravata',b:'asas',f:'bigode',e:'estrela',m:''};fecha()");g.keyboard.down('ArrowDown');g.wait_for_function('!dentro',timeout=20000);g.keyboard.up('ArrowDown');g.wait_for_timeout(700);g.screenshot(path=f'{SAIDA}/vestido_{modo}{ger}.png')
        # máquina de servidores
        g.evaluate("(()=>{const c=casas.find(c=>c.t==='cura');wp={x:c.di*C+15,y:(c.dj+2)*C+10};fecha()})()");g.wait_for_timeout(400)
        g.keyboard.down('ArrowUp');g.wait_for_function("dentro&&dentro.t==='cura'",timeout=20000);g.keyboard.up('ArrowUp');g.wait_for_timeout(400)
        g.evaluate('wp={x:240,y:200}');g.wait_for_timeout(600);g.screenshot(path=f'{SAIDA}/cura_{modo}{ger}.png')
        g.evaluate('wp={x:290,y:200}');g.wait_for_function("$('janela').innerText.includes('Máquina de servidores')",timeout=20000);ok(T+' tela abre a máquina (offline avisa)',True)
        g.evaluate('fecha()');g.wait_for_timeout(500);ok(T+' não reabre em laço',g.evaluate("$('janela').hidden"))
        g.evaluate("dentro=null;wp={x:11*C+15,y:33*C+15}")
        # liga
        g.evaluate("(()=>{const c=casas.find(c=>c.t==='estadio');wp={x:c.di*C+15,y:(c.dj+2)*C+20};fecha()})()");g.wait_for_timeout(1200);g.screenshot(path=f'{SAIDA}/estadio_{modo}{ger}.png')
        g.keyboard.down('ArrowUp');g.wait_for_function("dentro&&dentro.t==='estadio'",timeout=20000);g.keyboard.up('ArrowUp');g.wait_for_timeout(600);g.screenshot(path=f'{SAIDA}/edentro_{modo}{ger}.png')
        g.keyboard.down('ArrowUp');g.wait_for_function('!!dialogo',timeout=20000);g.keyboard.up('ArrowUp');ok(T+' sem insígnias não entra',g.evaluate("dialogo.nome==='Recepcionista'"),g.evaluate('dialogo.linhas[1]'));fala(g)
        g.evaluate("J.insignia=J.fogo=true;J.ins??={};for(const k in GIN)J.ins[k]=1")
        falta=g.evaluate("listaInsignias().filter(([,o])=>!o).map(([n])=>n)")
        g.evaluate('ligaEntrada()')
        if not g.locator('#s').count(): ok(T+' insígnias completas',False,(falta,g.evaluate('dialogo&&dialogo.linhas')));fala(g)
        else:
            ok(T+' insígnias completas',True);g.screenshot(path=f'{SAIDA}/liga_{modo}{ger}.png')
            times=g.evaluate("LIGA.map(e=>equipeElite(e).map(m=>[m.id,m.nv,S[m.id][1]===e.tp||S[m.id][2]===e.tp]))")
            ok(T+' 4 elites, 6 do tipo',all(len(t)==6 and all(x[2] for x in t) for t in times),[[x[0] for x in t] for t in times])
            # perder volta do começo
            g.click('#s');g.wait_for_function('!!dialogo',timeout=20000);fala(g);g.wait_for_timeout(300)
            g.evaluate("J.time.forEach(m=>m.hp=0)");g.wait_for_function('!B',timeout=30000);g.wait_for_timeout(500);ok(T+' derrota sai do estádio',g.evaluate('!dentro&&!J.campeao'))
            g.evaluate("(()=>{dentro={...casas.find(c=>c.t==='estadio')};wp={x:180,y:300};J.time.forEach(m=>m.hp=maxhp(m));ligaEntrada()})()");g.click('#s')
            seq=[]
            for k in range(5):
                g.wait_for_function('!!dialogo',timeout=20000);seq.append(g.evaluate('dialogo.nome'));fala(g);g.wait_for_function('!!B',timeout=20000)
                seq.append(g.evaluate('1+B.fila.length'))
                if k in (0,4): g.wait_for_timeout(2500);g.screenshot(path=f'{SAIDA}/liga{k}_{modo}{ger}.png')
                vence(g)
            g.wait_for_timeout(600);ok(T+' campeão',g.evaluate('J.campeao===1'),seq);g.screenshot(path=f'{SAIDA}/camp_{modo}{ger}.png')
        g.evaluate('fecha();dentro=null;wp={x:11*C+15,y:33*C+15}')
    g.reload();g.wait_for_timeout(1200);ok(modo+' salvo após recarregar',g.evaluate("!!J.tem?.hmago&&J.rivalVisto===1&&J.campeao===1"));g.wait_for_timeout(800)
    ok(modo+' sem rival repetido',g.evaluate('!dialogo&&!cena'))
    print('erros',errs[:8]);b.close()
