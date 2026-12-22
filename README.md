# Site do Porquinho Rosa

Landing page do app **Porquinho Rosa: Gastos e Metas** (Android, Google Play).
Site estático: HTML, CSS e JavaScript puros, sem build. Feito para o GitHub Pages.

## Arquivos
- `index.html`: a página
- `estilo.css`: cores, fontes e layout (tokens do Design System do app, temas claro e escuro)
- `script.js`: troca de tema e link da Play Store
- `favicon.png` e `img/`: logo, mascote, ícone, telas do app (claro e escuro) e imagem de compartilhamento
- `.nojekyll`: avisa o GitHub Pages para publicar os arquivos como estão

## Link da Play Store
Fica em `script.js`, na linha `LINK_PLAY_STORE`. Todos os botões "Baixar" usam esse valor.

## Publicar no GitHub Pages
1. Suba todos os arquivos desta pasta para a raiz de um repositório (ou de uma branch).
2. No repositório: Settings > Pages > Build and deployment > Source: "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. O site fica em `https://<usuario>.github.io/<repositorio>/`.

## Telas do app
As imagens em `img/telas/` foram geradas do app versão 1.5.0 com os dados de exemplo.
