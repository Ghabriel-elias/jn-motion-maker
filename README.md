# JN Motion Maker

[![CI/CD](https://github.com/Ghabriel-elias/jn-motion-maker/actions/workflows/ci.yml/badge.svg)](https://github.com/Ghabriel-elias/jn-motion-maker/actions/workflows/ci.yml)

Site institucional da JN Motion Maker, de Jhennifer Brasil, storymaker e videomaker em Boa Vista-RR. Feito como projeto de extensão universitária (UniSantacruz).

Produção: [jnmotionmaker.vercel.app](https://jnmotionmaker.vercel.app)

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 e Ant Design 6
- Vitest + Testing Library
- oxlint + Prettier
- GitHub Actions + Vercel

## Estrutura

```
src/
├── app/                 rotas: _layout.tsx (providers) e index.tsx (tela inicial)
├── screens/
│   └── home/
│       ├── index.tsx    composição da tela
│       ├── useHome.ts   estado da tela
│       ├── style.ts
│       └── components/  uma pasta por seção (index.tsx, style.ts, use<Nome>.ts, components/)
├── components/ui/       componentes reutilizáveis
├── hooks/               hooks compartilhados
├── constants/           textos, contatos, navegação e opções do formulário
├── style/               tema do Ant Design, tokens e CSS global
├── types/
├── utils/
├── assets/
└── test/                setup dos testes
```

Cada componente fica em uma pasta com `index.tsx` só de apresentação, `style.ts` com as classes e `use<Nome>.ts` quando tem lógica. Os testes ficam ao lado do arquivo testado (`*.test.ts(x)`). As importações usam o alias `@/` para `src/`.

## Scripts

```bash
npm install
npm run dev           # servidor de desenvolvimento
npm run build         # typecheck + build de produção
npm run preview       # serve o build
npm run lint          # oxlint
npm run typecheck     # tsc
npm test              # testes unitários
npm run test:watch    # testes em modo watch
npm run format        # prettier
```

## CI/CD

O workflow `.github/workflows/ci.yml` roda em todo push e pull request para `master`: lint, formatação, typecheck, testes e build. Em push para `master`, depois do CI, faz o deploy de produção na Vercel.

Secrets necessários no repositório: `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`.

O atendimento é todo pelo WhatsApp (sem endereço físico) e os textos vieram do Instagram [@jnmotionmaker](https://www.instagram.com/jnmotionmaker/).
