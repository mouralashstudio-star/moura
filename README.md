# Moura Lash Studio — Site Institucional

> Olhares que Hipnotizam. Extensão de cílios, Volume Russo e Lash Lifting em Ribeirão Preto.

Landing page single-page com identidade "Pétala" — orgânico-feminino, rose gold (#B76E79), blush pink e tipografia editorial (Cormorant Garamond + Lato).

## Stack

- **React 19** + **Vite 7** + **TypeScript 5.6**
- **Tailwind CSS 4** (via plugin oficial `@tailwindcss/vite`) + **shadcn/ui** (Radix)
- **Framer Motion** para animações
- **wouter** para routing
- Ícones: **lucide-react**
- Deploy: **Vercel** (build estático)

## Rodando localmente

```bash
pnpm install
pnpm run dev        # http://localhost:3000
pnpm run check      # typecheck
pnpm run build      # build para dist/public/
pnpm run preview    # preview do build
```

Se `pnpm` não estiver instalado:

```bash
npm install -g pnpm@10.4.1
```

## Estrutura

```
moura-lash-site/
├── client/
│   ├── public/              # assets estáticos (favicon, etc.)
│   └── src/
│       ├── components/      # Seções + componentes shadcn/ui
│       │   ├── HeroSection.tsx
│       │   ├── AboutSection.tsx
│       │   ├── ServicesSection.tsx
│       │   ├── GallerySection.tsx
│       │   ├── TestimonialsSection.tsx
│       │   ├── FaqSection.tsx
│       │   ├── ContactSection.tsx
│       │   ├── Header.tsx
│       │   ├── Footer.tsx
│       │   └── ui/          # Componentes shadcn
│       ├── contexts/
│       ├── hooks/
│       ├── lib/
│       ├── pages/
│       │   ├── Home.tsx
│       │   └── NotFound.tsx
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css
├── shared/
├── docs/                    # Documentação (como manter, deploy, etc.)
├── index.html
├── vercel.json              # config de deploy + SPA rewrites
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .env.local               # secrets (GITIGNORED)
```

## Docs

- [docs/DEPLOY.md](docs/DEPLOY.md) — como publicar/atualizar na Vercel e no GitHub
- [docs/CONTENT.md](docs/CONTENT.md) — como trocar preços, textos, imagens e contatos
- [docs/BRAND.md](docs/BRAND.md) — identidade visual (cores, tipografia, voz)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — decisões técnicas
- [docs/SUPABASE.md](docs/SUPABASE.md) — integração futura (formulário, admin, storage)
- [docs/SEO.md](docs/SEO.md) — otimizações de SEO e performance

## Contato do negócio

- **Endereço:** Rua Farmacêutico Antônio Magazoni, 225 — Bonfim Paulista, Ribeirão Preto/SP — CEP 14110-000
- **Telefone/WhatsApp:** (16) 99458-6124
- **Email:** mouralashstudio@gmail.com
- **Instagram:** [@mouralashstudio](https://instagram.com/mouralashstudio)
