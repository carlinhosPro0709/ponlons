"""Batalha entre dois jogadores. Uso: python3 testes/batalha_online.py"""
import os,tempfile
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(RAIZ)
SAIDA=tempfile.mkdtemp(prefix='ponlons_')
from playwright.sync_api import sync_playwright
import subprocess,time,os
env=dict(os.environ,PORT='3177',DADOS=SAIDA+'/d.json',PRAZO_DESAFIO='8000')
if os.path.exists(SAIDA+'/d.json'): os.remove(SAIDA+'/d.json')
srv=subprocess.Popen(['node','server.js'],env=env);time.sleep(1)
def ok(n,c,x=''): print(('OK ' if c else 'FALHOU ')+n,x)
try:
 with sync_playwright() as p:
    b3=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);b2=p.chromium.launch(args=['--disable-webgl','--disable-3d-apis']);errs=[]
    def joga(br,nome,ini,vp):
        g=br.new_context(viewport=vp,has_touch=vp['width']<500).new_page();g.on('pageerror',lambda e:errs.append(nome+': '+str(e)));g.on('console',lambda m:m.type=='error' and errs.append(nome+' console: '+m.text))
        g.goto('http://localhost:3177/');g.click('[data-g="1"]');g.click(f'[data-i={ini}]');g.evaluate('servidores()');g.fill('#nm',nome);g.click('#ok');g.wait_for_selector('#cr');return g
    A=joga(b3,'Ana','chudar',{'width':390,'height':844});B=joga(b2,'Bia','asunfler',{'width':1200,'height':800})
    A.click('#cr');A.fill('#n','Arena');A.click('#ok');A.wait_for_selector('[data-i=chudar]');A.click('[data-i=chudar]');A.wait_for_timeout(800);cod=A.evaluate('NET.codigo')
    B.click('#bb');B.fill('#cod',cod);B.click('#ec');B.wait_for_selector('[data-i=asunfler]');B.click('[data-i=asunfler]');B.wait_for_timeout(1500)
    A.wait_for_timeout(500)
    ok('botão de interação ao lado',any('Bia' in t for t in A.locator('#acoes button').all_inner_texts()),A.locator('#acoes button').all_inner_texts())
    pos=A.evaluate('[wp.x,wp.y]')
    # cancelar
    A.locator('#acoes button',has_text='Bia').click();A.click('#ds_');B.wait_for_selector('#sim');A.wait_for_selector('#cd_');A.click('#cd_');B.wait_for_timeout(600)
    ok('cancelar antes de aceitar',B.evaluate("$('janela').hidden"),B.inner_text('#msg'))
    # recusar
    A.evaluate('desafiar(Object.keys(outros)[0])');B.wait_for_selector('#nao');
    r=B.evaluate("api('duelo',{op:'pedir',alvo:Object.keys(outros)[0]}).then(()=>'aceitou',e=>e.message)");ok('um desafio por vez',r!='aceitou',r)
    B.click('#nao');A.wait_for_timeout(600);ok('recusar',A.evaluate("$('janela').hidden"),A.inner_text('#msg'))
    # expirar
    A.evaluate('desafiar(Object.keys(outros)[0])');B.wait_for_selector('#sim');A.wait_for_timeout(8800);ok('desafio expira',A.evaluate("$('janela').hidden") and B.evaluate("$('janela').hidden"))
    # batalha
    A.evaluate("J.time.push(novo('normi',5))");
    A.evaluate('desafiar(Object.keys(outros)[0])');B.wait_for_selector('#sim');B.click('#sim')
    A.wait_for_function('B&&B.pvp',timeout=8000);B.wait_for_function('B&&B.pvp',timeout=8000)
    ok('os dois na arena',True,(A.locator('#acoes button').all_inner_texts(),B.locator('#acoes button').all_inner_texts()))
    a0=A.evaluate('B.srv.eu.time.map(m=>m.id)');b0=B.evaluate('B.srv.ele.time.map(m=>m.id)');ok('cada um com o seu time',a0==b0,(a0,B.evaluate('B.srv.eu.time.map(m=>m.id)')))
    r=B.evaluate("api('troca',{op:'pedir',alvo:B.srv.ele.pid}).then(()=>'ok',e=>e.message)");ok('sem troca durante batalha',r!='ok',r)
    r=B.evaluate("api('duelo',{op:'pedir',alvo:B.srv.ele.pid}).then(()=>'ok',e=>e.message)");ok('sem outra batalha',r!='ok',r)
    A.wait_for_timeout(3500)
    A.keyboard.down('ArrowUp');A.wait_for_timeout(700);A.keyboard.up('ArrowUp');B.wait_for_timeout(600)
    ya,yb=A.evaluate('B.srv.eu.y'),B.evaluate('B.srv.ele.y');ok('movimento sincronizado',ya==yb and ya<336,(ya,yb))
    ok('não mexe no adversário',B.evaluate('B.srv.eu.y')==336)
    for i in range(10):
        A.locator('#acoes button',has_text='Ataque').dispatch_event('pointerdown');B.locator('#acoes button',has_text='Ataque').dispatch_event('pointerdown')
        A.wait_for_timeout(500)
        if i==2: A.screenshot(path=SAIDA+'/a.png');B.screenshot(path=SAIDA+'/b.png')
        A.wait_for_timeout(500)
    hpA=A.evaluate('B.srv.eu.time.map(m=>m.hp)');hpA2=B.evaluate('B.srv.ele.time.map(m=>m.hp)');hpB=B.evaluate('B.srv.eu.time.map(m=>m.hp)')
    ok('vida sincronizada',hpA==hpA2,(hpA,hpB));ok('houve dano',sum(hpA)<sum(A.evaluate('B.srv.eu.time.map(m=>m.max)')) or sum(hpB)<sum(B.evaluate('B.srv.eu.time.map(m=>m.max)')))
    A.locator('#acoes button',has_text='Trocar').dispatch_event('pointerdown');A.wait_for_timeout(600);ok('trocar Ponlon',B.evaluate('B.ini.id')=='normi' or B.evaluate('B.srv.ele.time.filter(m=>m.hp>0).length')<2,B.evaluate('B.ini.id'))
    for i in range(60):
        if not A.evaluate('!!(B&&B.pvp&&!B.fim)'): break
        for g in (A,B):
            if g.evaluate('!!(B&&B.pvp&&!B.fim)'):
                g.evaluate("golpear(B.srv.cd.hab>0?'atk':'hab')")
        A.wait_for_timeout(950)
    A.wait_for_selector('#vr_',timeout=15000);B.wait_for_selector('#vr_',timeout=15000)
    ta,tb=A.inner_text('#janela'),B.inner_text('#janela');ok('resultado',('venceu' in ta.lower() or 'Empate' in ta),(ta.split('\n')[0],tb.split('\n')[0]))
    A.screenshot(path=SAIDA+'/fim.png')
    A.click('#vr_');B.click('#vr_');A.wait_for_timeout(500)
    ok('volta ao mesmo lugar',A.evaluate('[wp.x,wp.y]')==pos and A.evaluate("modo==='mundo'&&!!NET"),A.evaluate('modo'))
    ok('time real intacto',A.evaluate('J.time.every(m=>m.hp===maxhp(m))'))
    # desistir e saída do adversário
    for how in ('desistir','sair'):
        A.evaluate('desafiar(Object.keys(outros)[0])');B.wait_for_selector('#sim');B.click('#sim');A.wait_for_function('B&&B.pvp');A.wait_for_timeout(500)
        if how=='desistir':
            B.locator('#acoes button',has_text='Desistir').dispatch_event('pointerdown');B.locator('#acoes button',has_text='Desistir').dispatch_event('pointerdown')
        else: B.evaluate("api('sair')")
        A.wait_for_selector('#vr_',timeout=9000);ok(how,'venceu' in A.inner_text('#janela').lower(),A.inner_text('#janela').split('\n')[:2]);A.click('#vr_')
        if how=='desistir': B.wait_for_selector('#vr_');B.click('#vr_')
    print('erros',errs)
finally: srv.kill()
