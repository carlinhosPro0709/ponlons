"""Fotos do 3D de manhã, ao entardecer, à noite e com chuva, nos três níveis. Uso: python3 testes/visual3d.py"""
import os,tempfile,sys
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SAIDA=sys.argv[1] if len(sys.argv)>1 else tempfile.mkdtemp(prefix='ponlons_3d_')
os.makedirs(SAIDA,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);erros=[]
    g=b.new_context(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2).new_page();g.on('pageerror',lambda e:erros.append(str(e)));g.on('console',lambda m:m.type in('error','warning') and 'GPU stall' not in m.text and erros.append(m.text))
    g.add_init_script("if(!localStorage.getItem('ponlons_gfx'))localStorage.setItem('ponlons_gfx','alto')")
    g.goto('file://'+RAIZ+'/index.html');g.wait_for_timeout(900);g.click('[data-g="1"]');g.click('[data-i=chudar]')
    limpa="J.rival='asunfler';J.rivalVisto=1;dialogo=null;cena=null;if(!$('janela').hidden)fecha()"
    g.evaluate(limpa);g.wait_for_timeout(1500);g.evaluate(limpa);fotos=[]
    def foto(n,espera=2500):
        g.wait_for_timeout(espera);g.evaluate("if(!$('janela').hidden&&!dialogo)fecha()");g.wait_for_timeout(400);g.locator('.tela').screenshot(path=f'{SAIDA}/{n}.png');fotos.append(n);print(n,flush=True)
    g.evaluate("horaFixa=11;chuvaFixa=0");foto('manha',4000)
    g.evaluate("horaFixa=17.8");foto('tarde')
    g.evaluate("horaFixa=23");foto('noite')
    g.evaluate("horaFixa=13;chuvaFixa=1");foto('chuva')
    g.evaluate("chuvaFixa=0;(()=>{for(let j=30;j<50;j++)for(let i=14;i<40;i++)if(mapa[j][i]==='.'&&mapa[j][i+1]==='W'&&mapa[j-1][i]!=='W'){wp={x:i*C+15,y:j*C+8};return}})()");foto('agua')
    g.evaluate("(()=>{const c=casas.find(c=>c.t==='estadio');wp={x:c.di*C+15,y:(c.dj+2)*C+20}})()");foto('estadio')
    g.evaluate("(()=>{const c=casas.find(c=>c.t==='cura');wp={x:c.di*C+15,y:(c.dj+2)*C+10}})()");foto('casa')
    g.evaluate("dentro={...casas.find(c=>c.t==='cura')};wp={x:180,y:300};botoes()");foto('dentro')
    g.evaluate("dentro=null;wp={x:11*C+15,y:33*C+15};batalha()");foto('batalha',3500)
    g.evaluate("B=null;modo='mundo';botoes()")
    for n in ('medio','baixo'):
        g.evaluate('menu()');g.click('text=Gráficos');g.click(f'[data-gfx={n}]');g.evaluate('fecha()');foto(n)
    g.evaluate("abre('<div></div>')")
    print('erros',erros[:6]);b.close()
ims=[Image.open(f'{SAIDA}/{n}.png').convert('RGB').resize((390,434)) for n in fotos]
for k in range(0,len(ims),8):
    G=Image.new('RGB',(4*400,2*444),'white')
    for i,(n,im) in enumerate(zip(fotos[k:k+8],ims[k:k+8])):
        G.paste(im,((i%4)*400,(i//4)*444))
    G.save(f'{SAIDA}/folha{k//8}.png')
print(SAIDA)
