# Journey — Controle de Gastos

App web (PWA) para anotar gastos e receitas do dia a dia por **voz** ou **texto**,
com dashboard de categorias x renda, projeções dos próximos meses e metas com
sugestões automáticas de corte de gastos.

Tudo roda **no navegador do celular**, sem servidor: os dados ficam salvos
localmente no aparelho (`localStorage`).

## Rodando localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (ex: `http://localhost:5173`) no navegador
do celular (mesma rede Wi-Fi) ou use `npm run build && npm run preview` para
testar a versão de produção.

## Instalando no celular (PWA)

O jeito mais rápido é abrir a versão publicada no GitHub Pages (veja abaixo).
Se preferir outro host (Vercel, Netlify...), gere o build com `npm run build`
e sirva a pasta `dist/` — precisa ser HTTPS para o microfone e a instalação
funcionarem.

1. Abra o link no celular:
   - **Android (Chrome)**: menu ⋮ → "Adicionar à tela inicial" / vai aparecer
     um banner de instalação automático.
   - **iPhone (Safari)**: botão de compartilhar → "Adicionar à Tela de Início".
2. O ícone abre em tela cheia, como um app nativo, e funciona offline depois
   do primeiro carregamento.

## Deploy no GitHub Pages

O repositório já tem um workflow (`.github/workflows/deploy-pages.yml`) que
builda e publica a cada push nesta branch. Para ativar (uma vez só):

1. No GitHub: **Settings → Pages → Build and deployment → Source** → escolha
   **GitHub Actions**.
2. Dê um push (ou re-rode o workflow na aba **Actions**) — em alguns minutos
   o app fica em `https://w4rl3ylima-star.github.io/Journey/`.
3. Abra esse link no celular para testar tudo, inclusive o microfone e a
   instalação na tela inicial.

## Funcionalidades

- **Entrada por voz e texto**: um único campo entende frases como *"gastei 45
  reais no mercado"*, *"paguei 120 de luz"* ou *"recebi 3000 de salário"` — o
  app extrai valor, categoria, tipo (despesa/receita) e se é recorrente
  (ex: *"netflix 39,90 assinatura mensal"`). Tudo continua editável antes de
  salvar. A voz usa a Web Speech API em pt-BR (suportada no Chrome/Android;
  em navegadores sem suporte, o campo de texto continua funcionando normalmente).
- **Dashboard**: receita, despesa e saldo do mês, gastos por categoria
  (comparados à renda) e gráfico de tendência com projeção dos próximos 3
  meses baseada na sua média recente.
- **Extrato**: lista de lançamentos por dia, com filtro por despesas/receitas.
- **Metas**: crie metas com valor alvo, acompanhe o progresso e veja em
  quantos meses chega no ritmo atual — e sugestões automáticas de corte nas
  categorias discricionárias (lazer, compras, assinaturas...) para chegar
  mais rápido.

## Jogo: Caça-Palavras

Um app separado, só com o jogo, em `public/caca-palavras/` (HTML + JS puro, sem
build). Ele é publicado junto com o Journey e fica em
`https://w4rl3ylima-star.github.io/Journey/caca-palavras/`.

- 4 telas, do fácil (6×6, palavras só → e ↓) ao muito difícil (12×12, nas 8
  direções, inclusive de trás pra frente). A grade é sorteada a cada partida.
- Arraste o dedo sobre as letras ou toque na primeira e na última letra. A
  seleção fica azul e cada palavra encontrada fica verde claro ou roxa.
- O progresso fica salvo no aparelho. Instalável na tela inicial e funciona
  offline, como o Journey.
- Para mudar as palavras, edite a lista `LEVELS` em `index.html`. Se mudar
  algum arquivo do jogo, aumente o `VERSION` em `sw.js`.

## App: CineGuia (sugestões de filmes e séries)

Outro app separado, em `public/cineguia/` (HTML + JS puro, sem build), publicado
em `https://w4rl3ylima-star.github.io/Journey/cineguia/`.

- Mostra **3 sugestões por vez**, cada uma com pôster e imagem oficiais, nota,
  resumo em português, link para a página do título no **IMDb**, trailer e
  **onde assistir** no Brasil (marcando as plataformas que você assina).
- Aprende seu gosto com:
  - **Histórico de streaming**: envie o CSV de *Atividade de visualização* da
    Netflix (séries maratonadas pesam mais), suas notas ou watchlist exportadas
    do **IMDb**, ou o export do **Letterboxd**. Prime Video, Disney+, Max e
    Globoplay não oferecem exportação, então esses títulos são marcados pela busca.
  - **Redes sociais**: as redes não liberam esses dados para outros apps, então
    você cola bio, legendas ou hashtags e o app procura pistas de gênero.
  - Botões em cada sugestão (*Quero ver*, *Já vi, curti*, *Já vi*, *Não é pra
    mim*) e gêneros escolhidos à mão.
- Dados, imagens e "onde assistir" vêm da API do **TMDB** (gratuita): cole sua
  chave em *Ajustes*. Sem chave, o app roda em **modo demonstração** com um
  catálogo pequeno embutido e sem imagens oficiais.
- Tudo fica salvo só no aparelho (`localStorage`). Se mudar algum arquivo do
  app, aumente o `VERSION` em `sw.js`.

## Stack

React + TypeScript + Vite, Tailwind CSS v4, Recharts, `vite-plugin-pwa`.
Sem backend — todo o estado vive no `localStorage` do navegador.
