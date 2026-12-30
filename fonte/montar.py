# Monta o jogo a partir de fonte/. Rodar de qualquer lugar: python3 fonte/montar.py
# Gera index.html (o jogo publicado), construido/ponlons.html (versão sem cabeçalho) e construido/p.js (para conferir a sintaxe).
import os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s=open('fonte/base.html',encoding='utf8').read()
extra=''.join(open(f'fonte/{n}.js',encoding='utf8').read() for n in ['criaturas','mundo','batalha','visual','dono','geracoes','arte2','arte2b','gen2','natal','dex2','minimapa','evolucao','eventos','controles','lendas','mega','guardiao','equipe','roupa','vida','pesca','salvar','pvp','loja','boutique','portal','liga','ilhas','animais','clima','tres','correcoes'])
s=s.replace('</script>','</script>\n<script>\n'+extra+'</script>',1)
os.makedirs('construido',exist_ok=True)
open('construido/ponlons.html','w',encoding='utf8').write(s)
open('index.html','w',encoding='utf8').write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}[hidden]{display:none!important}</style></head><body>'+s+'</body></html>')
open('construido/p.js','w',encoding='utf8').write('\n'.join(b.split('</script>')[0] for b in s.split('<script>')[1:]))
