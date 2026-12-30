# Ponlons: como o projeto está organizado

- `fonte/`: o código. `base.html` mais um arquivo por sistema.
- `index.html` e `atributos.json`: gerados. Não editar à mão.
- `server.js`: o servidor online.
- `testes/`: verificações automáticas (precisam de Python com Playwright).

Montar o jogo: `python3 fonte/montar.py && python3 fonte/dados.py`
