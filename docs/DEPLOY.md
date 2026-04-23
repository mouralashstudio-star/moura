# Deploy

O site é 100% estático (SPA React) — publicado na **Vercel** a partir do repositório GitHub. Cada push em `main` dispara deploy automático.

## Stack de hospedagem

| Serviço | Uso | URL |
|---|---|---|
| GitHub | Código-fonte | https://github.com/mouralashstudio-star/mouralashstudio-gmail.com |
| Vercel | Hospedagem + CDN + HTTPS | https://vercel.com/mouralashstudio-stars-projects |
| Supabase | (Futuro) Storage de imagens / formulário | https://supabase.com/dashboard/project/hmaxrwsdiwyokvjnfcbz |

## Deploy na Vercel

### Primeira vez (setup)

1. Em https://vercel.com/mouralashstudio-stars-projects clique em **Add New... → Project**
2. Selecione o repositório `mouralashstudio-star/mouralashstudio-gmail.com`
3. A Vercel detecta automaticamente as configs de `vercel.json`:
   - Framework: *None* (usa Vite)
   - Build command: `pnpm run build`
   - Output: `dist/public`
   - Install: `pnpm install --no-frozen-lockfile`
4. **Environment variables** (opcional, só se usar Supabase no front):
   - `VITE_SUPABASE_URL` — ver `.env.local`
   - `VITE_SUPABASE_ANON_KEY` — ver `.env.local`
   - **NÃO** colocar o `SUPABASE_SERVICE_ROLE_KEY` aqui (é secreto; só usar em Edge Functions do Supabase).
5. Clicar em **Deploy**. Pronto, `https://<projeto>.vercel.app` está no ar.

### Atualizações

Qualquer push em `main` deploya automaticamente. Para pular CI, use `[skip ci]` no commit message.

```bash
git add .
git commit -m "update: novo preço do Volume Russo"
git push
```

### Domínio próprio (opcional)

Quando quiser trocar `.vercel.app` por `mouralashstudio.com.br`:

1. Compre o domínio em registro.br, GoDaddy ou similar.
2. Na Vercel → Project Settings → Domains → **Add Domain**.
3. Configure os registros DNS indicados pela Vercel (`A` para o root, `CNAME` para `www`).
4. Aguardar propagação (minutos a 24h). HTTPS é automático.

## CLI local da Vercel (opcional)

```bash
npm install -g vercel
vercel login           # autentica com GitHub
vercel                 # deploy preview
vercel --prod          # deploy para produção
```

## Troubleshooting

**Build falha com "Cannot find module '@tailwindcss/postcss'"**
Existe um `postcss.config.mjs` na raiz do projeto vazio justamente para anular um config parent quebrado. Não apague esse arquivo.

**Imagens do Unsplash não carregam**
As URLs são CDN públicas do Unsplash. Se alguma 404, trocar pelo ID de outra foto em `HeroSection.tsx` / `GallerySection.tsx` / etc. Ver [CONTENT.md](CONTENT.md).

**SPA dá 404 em rotas como `/404`**
O `vercel.json` já tem rewrites para servir `index.html` em qualquer path. Se alguém editou isso, restaurar:

```json
"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
```

## Secrets

- Nenhum secret no código. Tudo em `.env.local` (gitignored) e nas Environment Variables da Vercel.
- Se um secret vazar (commit, screenshot, etc.), **rotacione imediatamente** no dashboard do serviço correspondente (Supabase → Settings → API; Vercel → Settings → Tokens).
