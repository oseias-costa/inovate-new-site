# Inovate — Landing Page

Landing page da **Inovate — Soluções em Processos Ambientais e Industriais**, construída com Next.js 14 (App Router), TypeScript e Tailwind CSS.

## Requisitos

- Node.js 18.17+ (recomendado 20+)

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Outros comandos:

```bash
npm run build   # build de produção
npm run start   # servir o build de produção
```

## Estrutura

```
.
├── app/
│   ├── globals.css        # Tailwind + resets + token de cor de acento (--accent)
│   ├── layout.tsx         # <html>, fontes (Sora + Manrope via next/font), metadata
│   └── page.tsx           # composição da página (importa todas as seções)
├── components/            # uma seção da landing por arquivo
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── StatsBar.tsx
│   ├── ValueProp.tsx
│   ├── Pain.tsx
│   ├── Solution.tsx
│   ├── Benefits.tsx
│   ├── SocialProof.tsx
│   ├── Offer.tsx
│   ├── Objections.tsx
│   ├── GuaranteeUrgency.tsx
│   ├── Faq.tsx            # "use client" — acordeão com useState
│   ├── FinalCta.tsx
│   ├── Postscript.tsx
│   ├── Footer.tsx
│   └── FloatingCta.tsx
├── public/assets/         # logos (versão navy e branca)
├── tailwind.config.ts     # cores da marca + fontes + animação
├── next.config.mjs
├── postcss.config.mjs
└── tsconfig.json
```

## Personalização

- **Cores da marca**: definidas em `tailwind.config.ts` (`navy`, `accent`, `ink`, `muted`, `soft`, `line`). O acento também está como variável CSS em `app/globals.css` (`--accent`).
- **Fontes**: Sora (títulos) e Manrope (corpo), carregadas via `next/font/google` em `app/layout.tsx`.
- **Texto e conteúdo**: cada seção é um componente independente em `components/`. Listas (dores, benefícios, FAQ, objeções) estão em arrays no topo de cada arquivo — edite ali.
- **Imagens**: os blocos com moldura tracejada e texto `[ foto ... ]` são placeholders. Substitua por fotos reais (parque industrial, estação de tratamento, técnico em vistoria) em `Hero.tsx` e `ValueProp.tsx`. Considere usar `next/image`.

## Pendências de conteúdo

- Inserir os 3 depoimentos reais em `components/SocialProof.tsx`.
- Substituir os placeholders de imagem por fotos reais.
- Conectar os CTAs (`href="#contato"`) a um formulário ou fluxo de contato real.
