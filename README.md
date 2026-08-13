# Reforma360

Aplicação web de simulação e análise de impacto da Reforma Tributária (HTML, CSS e JavaScript vanilla).

## Executar localmente

```bash
python -m http.server 8765
```

Abra [http://127.0.0.1:8765/pages/dashboard.html](http://127.0.0.1:8765/pages/dashboard.html) ou use `start-server.bat` no Windows.

## Deploy na Vercel

1. Importe este repositório em [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other** (site estático).
3. Root Directory: `.` (raiz do repo).
4. Build Command: deixe vazio.
5. Output Directory: deixe vazio (arquivos estáticos na raiz).

A rota `/` redireciona para `/pages/dashboard.html` via `vercel.json` e `index.html`.

## Estrutura

- `pages/` — views da aplicação
- `components/` — componentes reutilizáveis
- `styles/` — layouts globais
- `data/` — JSON mock para gráficos e tabelas
- `scripts/` — helpers compartilhados
