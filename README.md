# PayGold — landing page de gold e itens para MMORPGs

Landing page estática, escura e nostálgica para venda de gold e itens em **15 MMORPGs**: Priston Tale, Cabal, Tibia, WoW, Lineage 2, Metin 2, Ragnarok, Mu Online, Flyff, Perfect World, Aion, Black Desert, Lost Ark, New World e Albion Online.

Todos os botões de compra e o formulário abrem o WhatsApp com mensagem pré-preenchida. Os "personagens" são silhuetas SVG originais em gradiente (uma combinação de arma/acessório para cada jogo) — sem imagens de terceiros, sem peso extra de download.

## Stack

- **Astro 5** com output `static` (HTML pronto no `dist/`)
- **React 19** em duas ilhas apenas: botão flutuante de WhatsApp e accordion do FAQ
- **Tailwind CSS 3** via PostCSS (JIT + purge automático)
- **TypeScript strict**
- **Lucide React** nos ícones das ilhas (tree-shakable)
- **Framer Motion** nas animações das ilhas (`LazyMotion` + `m` para reduzir o bundle)

## Começando

Requisitos: Node `18.20.8+`, `20.3+` ou `22+` e npm.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/
npm run preview  # serve o dist/ localmente
npm run check    # valida Astro + TypeScript
```

## Trocar o número do WhatsApp

Edite **`src/data/site.ts`**:

```ts
export const siteConfig = {
  brand: 'PayGold',
  whatsapp: '5533998036068', // <-- aqui
  ...
} as const;
```

Use o formato `DDI + DDD + número`, sem `+`, espaço ou hífen. O número atual é `5533998036068` (Brasil, DDD 33).

Todos os links da página são gerados a partir dessa única constante por `src/utils/whatsapp.ts`, incluindo:

- botão flutuante fixo no canto inferior direito;
- botão **Comprar agora** de cada card (cada um com mensagem própria: `Olá, tenho interesse em gold e itens de [JOGO]...`);
- botões do cabeçalho, do "como funciona", do FAQ e do CTA final;
- formulário de contato (nome + jogo + quantidade + WhatsApp vão escritos na mensagem);
- `availableChannel.servicePhone` do JSON-LD.

Depois de alterar, rode `npm run build` para atualizar o `dist/`.

## Adicionar ou remover jogos

Tudo vem de **`src/data/games.ts`**. Para adicionar, copie um objeto do array `games` e preencha:

| Campo | O que faz |
| --- | --- |
| `id` | identificador único, sem espaços (ex.: `meu-jogo`) |
| `name` | nome exibido e usado na mensagem do WhatsApp |
| `tagline` | frase curta no card |
| `emoji` | ícone do card, sem custo de JS |
| `from` / `to` | cores hex do gradiente do personagem e do card |
| `weapon` | `sword`, `staff`, `bow`, `dagger`, `axe`, `scythe`, `orb` ou `spear` |
| `accessory` | `hood`, `crown`, `horns`, `wings`, `halo`, `helmet` ou `none` |
| `tags` | três palavras-chave mostradas no card |

Para remover, apague o objeto correspondente. O card, o herói, os links de WhatsApp, as keywords de SEO e a lista de jogos do FAQ são gerados automaticamente a partir desse array.

Exemplo:

```ts
{
  id: 'meu-jogo',
  name: 'Meu Jogo',
  tagline: 'Sua aventura começa aqui.',
  emoji: '✨',
  from: '#22d3ee',
  to: '#7c3aed',
  weapon: 'sword',
  accessory: 'crown',
  tags: ['PvP', 'PvE', 'Nostalgia'],
}
```

## Outras personalizações

| O que mudar | Onde editar |
| --- | --- |
| Textos do FAQ | `src/data/faq.ts` |
| Depoimentos fictícios (formato WhatsApp, com imagens borradas) | bloco `testimonials` em `src/pages/index.astro` |
| Título, descrição, Open Graph e JSON-LD | `src/layouts/BaseLayout.astro` |
| URL canônica / domínio | `site` em `astro.config.mjs` |
| Imagem de compartilhamento (1200x630) | `public/og-image.svg` |
| Cores, fontes e utilitários | `tailwind.config.mjs` e `src/styles/global.css` |
| Fundo de furinhos (dot grid / halftone) | regras `body` e `.grid-bg` em `src/styles/global.css` |
| Texto das animações/ilhas | `src/components/WhatsAppButton.tsx` e `src/components/FAQAccordion.tsx` |
| Preço mínimo usado no JSON-LD (`9.90`, valor ilustrativo) | `lowPrice` em `src/layouts/BaseLayout.astro` |

## Usar imagens reais de personagens

As silhuetas SVG em gradiente continuam como fallback para jogos sem imagem. Atualmente **todos os 15 jogos** usam imagens reais de `public/imagens/`:

| Jogo | Arquivo |
| --- | --- |
| Priston Tale | `priston-tale.jpg` |
| Cabal | `cabal.jpg` |
| Tibia | `tibia.jpg` |
| Lineage 2 | `lineage-2.jpg` |
| WoW | `world-of-warcraft.jpg` |
| Metin 2 | `metin-2.jpg` |
| Ragnarok | `ragnarok.jpg` |
| Mu Online | `mu-online.jpg` |
| Flyff | `flyff.jpg` |
| Perfect World | `perfect-world.png` |
| Aion | `aion.jpg` |
| Black Desert | `black-desert.jpg` |
| Lost Ark | `lost-ark.jpg` |
| New World | `new-world.jpg` |
| Albion Online | `albion-online.jpg` |

Para trocar ou adicionar:

1. Salve o arquivo em **`public/imagens/`** com nome simples (sem acento/espaço).
2. Ajuste o campo `image` do jogo em `src/data/games.ts`:

```ts
{ id: 'tibia', name: 'Tibia', image: '/imagens/tibia.jpg', /* ...demais campos */ }
```

3. Rode `npm run build`. Se `image` não existir, a silhueta SVG é usada automaticamente.

**Efeitos aplicados:** no hero, as imagens ficam sobrepostas em leque (embaralhadas, umas sobre as outras) com deriva suave vertical + lateral e rotação (`hero-drift` em `src/styles/global.css`, posições em `src/components/HeroCollage.astro`). Cada imagem recebe um tratamento de cor com as cores do seu jogo (`mix-blend-soft-light`, saturação/contraste e glow). Nos cards, a arte preenche o topo com o mesmo tratamento e zoom suave no hover.

Use apenas imagens que você tenha direito de utilizar.

## SEO incluído

- `<title>`, `meta description`, keywords geradas pelo catálogo, `robots`, canonical e `theme-color`;
- Open Graph completo + Twitter card com `public/og-image.svg`;
- JSON-LD no formato `@graph` com `WebSite`, `Service` (canal WhatsApp) e `Product` (oferta em BRL);
- `public/robots.txt` e `public/favicon.svg`;
- HTML semântico, `lang="pt-BR"`, link de accessibility "pular para o conteúdo" e `aria-*` no accordion.

## Deploy

O site é 100% estático: publique o conteúdo da pasta **`dist/`**.

**Netlify / Vercel / Cloudflare Pages**

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `20` ou `22`
- Configure o domínio final em `site` (`astro.config.mjs`) antes de publicar.

**GitHub Pages**

1. Coloque `base: '/nome-do-repositorio'` no `astro.config.mjs` (se o site não estiver na raiz do domínio).
2. Ajuste `site` para `https://<usuario>.github.io/<nome-do-repositorio>/`.
3. Use um workflow com `npm ci`, `npm run build` e publish de `./dist`. O arquivo `public/.nojekyll` já evita que o GitHub ignore a pasta `_astro`.

**Qualquer hospedagem estática**

```bash
npm run build
# envie apenas o conteúdo de dist/ (ex.: rsync, scp, FTP)
```

## Sobre o tamanho do JavaScript

A página inteira é HTML/CSS estático; só duas áreas são hidratadas. O alvo "~10KB de JS" não é atingível mantendo **React + Framer Motion** — o runtime do React sozinho já ocupa boa parte disso. O build atual gera aproximadamente:

| Arquivo | gzip |
| --- | --- |
| runtime React/Astro + ilhas | ~72 KB |
| Framer Motion (`LazyMotion`/`domAnimation`) | ~29 KB |
| formulário (JS vanilla) | ~0,4 KB |
| **Total** | **~102 KB** |

Se precisar de ~10KB de forma absoluta, remova as duas ilhas React e recreate o botão e o accordion com CSS/JS vanilla. Para manter a stack pedida, o caminho adotado foi minimizar o runtime: `client:load` apenas nas duas ilhas, ícones estáticos em SVG inline no restante da página e `LazyMotion` com `m` no lugar de `motion`.

## Aviso

Projeto demonstrativo. A venda de gold e itens virtuais pode violar os termos de uso de alguns jogos — use por sua conta e risco e substitua os depoimentos fictícios por conversas/avaliações reais antes de publicar.
