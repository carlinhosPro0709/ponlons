"""Lista de servidores, senhas e limite de tentativas. Uso: python3 testes/servidores.py"""
import os,tempfile
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(RAIZ)
SAIDA=tempfile.mkdtemp(prefix='ponlons_')
from playwright.sync_api import sync_playwright
import subprocess,time,os
env=dict(os.environ,PORT='3178',DADOS=SAIDA+'/d2.json')
if os.path.exists(SAIDA+'/d2.json'): os.remove(SAIDA+'/d2.json')
srv=subprocess.Popen(['node','server.js'],env=env);time.sleep(1)
def ok(n,c,x=''): print(('OK ' if c else 'FALHOU ')+n,x,flush=True)
try:
 with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);errs=[]
    def joga(nome):
        g=b.new_context(viewport={'width':390,'height':844},has_touch=True).new_page();g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto('http://localhost:3178/');g.wait_for_timeout(600);g.click('[data-g="1"]');g.click('[data-i=chudar]')
        g.evaluate("J.rival='asunfler';J.rivalVisto=1;dialogo=null;cena=null;if(!$('janela').hidden)fecha()");return g
    def conta(g,nome): g.fill('#nm',nome);g.click('#ok');g.wait_for_selector('#cr')
    A=joga('Ana');A.evaluate('servidores()');conta(A,'Ana')
    def cria(nome,pub,senha):
        return A.evaluate(f"api('criar',{{nome:'{nome}',publico:{pub},senha:'{senha}',limite:4,geracao:1,regiao:'brisa',permanente:true}}).then(r=>'ok',e=>e.message)")
    r=cria('SemSenha','false','');ok('privado exige senha',r!='ok',r)
    ok('cria público',cria('Praca','true','')=='ok');ok('cria privado',cria('Clube','false','abc123')=='ok')
    B=joga('Bia')
    def tela(g):
        g.evaluate("(()=>{const c=casas.find(c=>c.t==='cura');dentro={...c};wp={x:240,y:250}})()");g.wait_for_timeout(300);g.evaluate('wp={x:292,y:200}')
    tela(B);B.wait_for_selector('#nm',timeout=20000);conta(B,'Bia');B.evaluate('fecha()');B.evaluate('wp={x:180,y:300}');B.wait_for_timeout(300);tela(B)
    B.wait_for_selector('#mais',timeout=20000);txt=B.inner_text('#janela');ok('lista público e privado',all(s in txt for s in ('Praca','Clube','Públicos','Privados')),txt[:300]);B.screenshot(path=SAIDA+'/portal.png')
    cl=B.locator('#janela p',has_text='Clube');cl.locator('button').click();B.wait_for_timeout(400);ok('privado sem senha não entra','senha' in B.inner_text('#msg').lower() and not B.evaluate('!!NET'),B.inner_text('#msg'))
    cl.locator('input').fill('errada');cl.locator('button').click();B.wait_for_timeout(800);ok('senha errada não entra','incorreta' in B.inner_text('#msg') and not B.evaluate('!!NET'),B.inner_text('#msg'))
    cl.locator('input').fill('abc123');cl.locator('button').click();B.wait_for_function("!!NET||!!$('janela').querySelector('[data-i]')",timeout=10000)
    if B.locator('[data-i=chudar]').count(): B.click('[data-i=chudar]')
    B.wait_for_timeout(1500);ok('senha certa entra',B.evaluate("NET?.nome")=='Clube',B.evaluate('NET&&NET.nome'))
    ok('não dispara rival online',B.evaluate('!dialogo&&!cena'))
    C=joga('Caio');C.evaluate('servidores()');conta(C,'Caio')
    r=C.evaluate("(async()=>{const l=(await api('lista',{busca:'Clube'})).servidores;let e='';for(let i=0;i<13;i++)e=await api('entrar',{id:l[0].id,senha:'x'+i}).then(()=>'entrou',e=>e.message);return e})()");ok('limite de tentativas',r.startswith('Muitas'),r)
    print('erros',errs[:5]);b.close()
finally: srv.terminate()
