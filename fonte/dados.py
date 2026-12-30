# Gera atributos.json a partir do jogo montado (o servidor usa nas batalhas entre jogadores).
# Rodar depois de montar.py: python3 fonte/dados.py
import json,os
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--disable-webgl','--disable-3d-apis']);g=b.new_page()
    g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(1000)
    d=g.evaluate('''()=>{const P={};for(const n of[1,2]){usaGeracao(n);for(const id of Object.keys(S)){if(id==='guardiao')continue;const a=atr(id);P[id]=[S[id][0],S[id][1],S[id][2]||null,a.atq,a.def,forte(id)?1:0]}}return{F,P}}''')
    b.close()
open('atributos.json','w',encoding='utf8').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
print(len(d['P']),'Ponlons')
