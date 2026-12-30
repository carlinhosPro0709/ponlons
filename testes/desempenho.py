"""Conta os comandos de desenho por quadro e tira fotos de cenas fixas. Uso: python3 testes/desempenho.py [arquivo.html] [prefixo]"""
import os,sys,tempfile
from playwright.sync_api import sync_playwright
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQ=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else os.path.join(RAIZ,'index.html')
PRE=sys.argv[2] if len(sys.argv)>2 else os.path.join(tempfile.gettempdir(),'cena')
ROUPA="{c:'',k:'',h:'mago',n:'cachecol',b:'capa',f:'oculos',e:'estrela',m:''}"
M="""()=>new Promise(r=>{let n=0;const a=N.d,q=t;(function f(){if(++n<60)requestAnimationFrame(f);else r(Math.round((N.d-a)/Math.max(1,Math.min(n,t-q))))})()})"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_context(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2).new_page();erros=[]
    g.on('pageerror',lambda e:erros.append(str(e)));g.on('console',lambda m:m.type=='error' and erros.append(m.text))
    g.add_init_script("window.N={d:0};{const P=WebGLRenderingContext.prototype,o=P.drawArrays;P.drawArrays=function(...a){N.d++;return o.apply(this,a)}}")
    g.add_init_script("if(!localStorage.getItem('ponlons_gfx'))localStorage.setItem('ponlons_gfx','alto')")
    g.goto('file://'+ARQ);g.wait_for_timeout(900);g.click('[data-g="1"]');g.click('[data-i=chudar]')
    fecha="J.rival='asunfler';J.rivalVisto=1;dialogo=null;cena=null;if(!$('janela').hidden)fecha()"
    g.evaluate(fecha);g.wait_for_timeout(1500);g.evaluate(fecha)
    def cena(nome,js):
        g.evaluate(js);g.wait_for_timeout(2500);g.evaluate("if(!$('janela').hidden)fecha()");g.wait_for_timeout(500)
        print(nome,g.evaluate(M),'desenhos por quadro',flush=True);g.locator('.tela').screenshot(path=f'{PRE}_{nome}.png')
    cena('comeco',f"J.roupa={ROUPA}")
    cena('treinadores',"(()=>{const o=trein[0]||npcs[0];wp={x:o.i*C+15,y:(o.j+2)*C+10}})()")
    cena('bike',"wp={x:11*C+15,y:33*C+15};J.bikes??={};J.bike=Object.keys(BIKES)[0];pedal=true")
    cena('liga',"pedal=false;batalha(equipeElite(LIGA[0]),'liga');B.liga={nome:'x',cor:'#9fe3f5'};J.turnos=true")
    print('erros',erros[:5]);b.close()
