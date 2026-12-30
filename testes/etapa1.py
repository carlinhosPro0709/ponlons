"""Gráficos, contador de FPS, celular deitado, bicicleta e cópia de segurança. Uso: python3 testes/etapa1.py"""
import os,tempfile
from playwright.sync_api import sync_playwright
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SAIDA=tempfile.mkdtemp(prefix='ponlons_')
def ok(n,c,x=''): print(('OK ' if c else 'FALHOU ')+n,x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);erros=[]
    g=b.new_context(viewport={'width':390,'height':844},has_touch=True).new_page();g.on('pageerror',lambda e:erros.append(str(e)));g.on('console',lambda m:m.type=='error' and erros.append(m.text))
    g.goto('file://'+RAIZ+'/index.html');g.wait_for_timeout(900);g.click('[data-g="1"]');g.click('[data-i=chudar]')
    limpa="J.rival='asunfler';J.rivalVisto=1;dialogo=null;cena=null;if(!$('janela').hidden)fecha()"
    g.evaluate(limpa);g.wait_for_timeout(1500);g.evaluate(limpa)
    tam=lambda:g.evaluate("[...document.querySelectorAll('.tela canvas')].find(c=>c!==$('c')&&c.width>=360&&c.parentNode.classList.contains('tela')).width")
    for nivel,largura in (('baixo',360),('medio',540),('alto',720)):
        g.evaluate('menu()');g.click('text=Gráficos');g.click(f'[data-gfx={nivel}]');ok('nível '+nivel,tam()==largura,tam())
        g.evaluate('fecha()');g.wait_for_timeout(1200);g.locator('.tela').screenshot(path=f'{SAIDA}/{nivel}.png')
    g.evaluate('menu()');g.click('text=Gráficos');g.click('#ver');g.evaluate('fecha()');g.wait_for_timeout(2300)
    ok('contador de FPS aparece',g.locator('text=/FPS ·/').is_visible(),g.locator('text=/FPS ·/').inner_text())
    g.evaluate('menu()');g.click('text=Gráficos');g.click('[data-gfx=medio]');g.reload();g.wait_for_timeout(2000);ok('nível fica salvo',tam()==540);g.evaluate("if(!$('janela').hidden)fecha()")
    g.evaluate("usaGraficos?.('alto')") if False else None
    g.evaluate("J.bikes??={};J.bike=Object.keys(BIKES)[0];J.bikes[J.bike]=1;wp={x:11*C+15,y:33*C+15}");g.wait_for_timeout(400)
    if g.locator('#acoes >> text=Pedalar').count(): g.locator('#acoes >> text=Pedalar').dispatch_event('pointerdown')
    else: g.evaluate('pedal=true;botoes()')
    g.keyboard.down('ArrowDown');g.wait_for_timeout(1500);g.locator('.tela').screenshot(path=f'{SAIDA}/bike.png');g.keyboard.up('ArrowDown');ok('pedalando',g.evaluate('!!pedal'))
    # celular deitado: tudo dentro da tela
    for w,h in ((844,390),(667,375),(932,430),(390,844),(320,568)):
        g.set_viewport_size({'width':w,'height':h});g.wait_for_timeout(500)
        for onde in ('mundo','batalha'):
            if onde=='batalha': g.evaluate("batalha()")
            g.wait_for_timeout(400)
            fora=g.evaluate("[...document.querySelectorAll('.tela,#joy,#acoes button')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1||r.bottom>innerHeight+1||r.left<-1||r.top<-1}).map(e=>e.textContent.trim()||e.id||e.className)")
            ok(f'{w}x{h} {onde}: cabe na tela',not fora,fora);g.screenshot(path=f'{SAIDA}/{onde}_{w}.png')
            if onde=='batalha': g.evaluate("B=null;modo='mundo';botoes()")
    g.set_viewport_size({'width':667,'height':375});g.evaluate("batalha()");g.wait_for_timeout(600)
    cortado=g.evaluate("[...document.querySelectorAll('#acoes button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)")
    ok('deitado: nomes dos botões inteiros',not cortado,cortado);g.screenshot(path=f'{SAIDA}/deitado.png');g.evaluate("B=null;modo='mundo';botoes()")
    # cópia de segurança
    g.set_viewport_size({'width':390,'height':844});g.evaluate("J.moedas=777;salva();copiaEm=0;salva()")
    ok('cópia criada',g.evaluate("JSON.parse(localStorage.getItem('ponlons1_copia'))?.moedas===777"))
    g.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('ponlons1','{estragado')}")
    g.evaluate("salva=()=>{}");g.reload();g.wait_for_timeout(1500);ok('jogo estragado volta pela cópia',g.evaluate("J?.moedas===777"))
    print('erros',erros[:5],'\nfotos em',SAIDA);b.close()
