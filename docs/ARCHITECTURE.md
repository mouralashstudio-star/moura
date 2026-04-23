# Arquitetura Técnica

## Visão de 30 segundos

**Single-page application estática** em React + Vite. Renderiza no browser, servida como arquivos estáticos pela CDN da Vercel. Sem backend, sem banco (por enquanto).

```
Usuário → Vercel CDN → HTML/JS/CSS estático → React hidrata → Interativo
```

## Decisões de stack

| Escolha | Por quê |
|---|---|
| **React 19** | Última major, compatível com toda a lib shadcn/ui |
| **Vite 7** | Dev server rápido, build otimizado, HMR instantâneo |
| **Tailwind 4** via `@tailwindcss/vite` | Plugin novo (não PostCSS), mais rápido |
| **TypeScript** | Segurança em refactors e autocomplete |
| **Framer Motion** | Animações complexas (hover, scroll-triggered, stagger) com pouco código |
| **wouter** em vez de react-router | Bundle minúsculo (~1KB), API simples; SPA de 2 rotas não precisa de mais |
| **shadcn/ui (Radix)** | Componentes acessíveis, customizáveis, copia-cola (não é lib externa) |
| **Lucide** | Ícones leves e consistentes |
| **Vercel** | Deploy automático via Git, CDN global, HTTPS, zero-config |
| **pnpm** | Instalação rápida, node_modules enxuto |

## Estrutura de renderização

```
main.tsx
 └── App.tsx (ErrorBoundary + ThemeProvider + TooltipProvider + Toaster)
      └── Router (wouter)
           ├── "/" → Home.tsx
           │         ├── Header
           │         ├── HeroSection
           │         ├── AboutSection
           │         ├── ServicesSection
           │         ├── GallerySection
           │         ├── TestimonialsSection
           │         ├── FaqSection
           │         ├── ContactSection
           │         └── Footer
           └── "*" → NotFound.tsx
```

Toda a landing é **uma única página** — o Header só faz `scrollIntoView` para âncoras `#inicio`, `#sobre`, etc.

## Fluxo de build

```
pnpm run build
 └── vite build
      ├── Transforma TS/TSX → JS
      ├── Processa Tailwind (via @tailwindcss/vite)
      ├── Tree-shaking
      ├── Minificação (esbuild)
      ├── Code-splitting automático
      └── Output em dist/public/
            ├── index.html
            ├── assets/index-[hash].js
            └── assets/index-[hash].css
```

A Vercel executa esse build e serve `dist/public/` como raiz.

## Rewrites e SPA routing

O `vercel.json` tem:

```json
"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
```

Qualquer URL → serve `index.html`. O React/wouter decide o que renderizar no cliente. Sem isso, `/qualquer-coisa` dava 404 do servidor.

## Imagens

- **Hoje**: URLs públicas do Unsplash (CDN deles).
- **Problema**: se o Unsplash tirar a foto do ar, quebra. Mitigação: baixar localmente quando tiver as fotos reais da Moura.
- **Otimização automática**: a Vercel suporta `/_vercel/image` API, mas estamos servindo direto do Unsplash (que já é CDN otimizada com params `?auto=format&w=X&q=80`).

## Performance

Métricas do build atual:
- JS inicial: **476 KB** raw / **152 KB** gzip
- CSS: **124 KB** raw / **19 KB** gzip
- HTML: **2 KB** / **0.8 KB** gzip

Pode ser melhorado com:
- Code-splitting por seção (lazy-load FAQ, Testimonials)
- Substituir `framer-motion` por `motion` (versão enxuta) — gain de ~30KB
- Purge de componentes shadcn não usados (tem vários em `ui/` sem uso)

Só vale a pena se o site crescer.

## Acessibilidade

- Todas as imagens têm `alt`.
- Links externos têm `rel="noopener noreferrer"`.
- Ícones decorativos usam `aria-label` quando o botão não tem texto (social).
- Contrastes checados nas seções escuras (contato/footer).
- Respeita `prefers-reduced-motion`? **Hoje não.** Melhoria futura: envolver animações em `useReducedMotion()`.

## Segurança

- Nenhum segredo no cliente.
- `.env.local` contém chaves do Supabase mas **só as `VITE_*`** (públicas por design) são expostas no bundle.
- `SUPABASE_SERVICE_ROLE_KEY` existe no `.env.local` mas **nunca é importado em código do client**. Só seria usado em Edge Functions.
- CSP: não configurado. Quando ligar Supabase, adicionar headers em `vercel.json`.

## O que NÃO está aqui (e por quê)

- **Backend/API routes**: não preciso — o site é informativo. WhatsApp e Instagram levam o agendamento para fora.
- **Banco de dados**: ídem. Se um dia tiver formulário de contato persistido ou sistema de agendamento, ligar Supabase (ver [SUPABASE.md](SUPABASE.md)).
- **Auth**: não tem área logada.
- **Testes**: não há testes. Site pequeno e sem lógica complexa — QA manual no `pnpm run dev` basta. Se surgir funcionalidade real (form, dashboard), adicionar Vitest.
- **i18n**: só português. Se um dia for atender turistas/estrangeiros, adicionar i18next.

## Manutenção

- **Dependências**: rodar `pnpm outdated` a cada 3 meses. Atualizar major versions só quando houver motivo (segurança, feature necessária).
- **Fotos reais**: substituir Unsplash assim que a Moura tiver fotos profissionais.
- **Depoimentos**: trocar os fictícios por reais (com permissão das clientes).
- **Galeria**: hoje com 6 fotos; quando tiver 20+ resultados reais, considerar lightbox ou carousel.
