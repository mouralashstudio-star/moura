# Supabase — Integração Futura

> Status atual: **credenciais configuradas, não integrado ao site ainda.** O site hoje é puramente estático.

## Quando faz sentido usar Supabase neste projeto

Quatro cenários possíveis, em ordem de utilidade provável:

1. **Storage de fotos da galeria** — Moura posta novas fotos pelo dashboard ou por um painel; site atualiza sozinho.
2. **Formulário de contato persistido** — mensagens salvas + notificação por email, em vez de só WhatsApp.
3. **Agenda online** — cliente escolhe horário pelo site.
4. **Admin simples** — Moura edita preços/textos sem mexer no código.

## Credenciais (já configuradas)

Arquivo **[.env.local](../.env.local)** (gitignored):

| Variável | Para quê | Público/Privado |
|---|---|---|
| `VITE_SUPABASE_URL` | URL do projeto | Público (vai no bundle) |
| `VITE_SUPABASE_ANON_KEY` | Chave de leitura pública com RLS | Público |
| `SUPABASE_SERVICE_ROLE_KEY` | **Acesso total** — bypass RLS | **SECRETO** — nunca expor no front |
| `SUPABASE_ACCESS_TOKEN` | Token pessoal (CLI / management API) | **SECRETO** |

**Project ref:** `hmaxrwsdiwyokvjnfcbz`
**Dashboard:** https://supabase.com/dashboard/project/hmaxrwsdiwyokvjnfcbz

## Storage — receita para mover imagens para o Supabase

### 1. Criar bucket

Dashboard → Storage → New bucket → nome `public-images` → **Public bucket**.

### 2. Subir imagens

Via dashboard (drag-and-drop) ou CLI:

```bash
npx supabase storage cp ./foto.jpg supabase://public-images/gallery/foto.jpg --project-ref hmaxrwsdiwyokvjnfcbz
```

### 3. Referenciar no código

URL pública:
```
https://hmaxrwsdiwyokvjnfcbz.supabase.co/storage/v1/object/public/public-images/gallery/foto.jpg
```

Criar helper em `client/src/lib/supabase.ts`:

```ts
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
export const storageUrl = (path: string) =>
  `${SUPABASE_URL}/storage/v1/object/public/${path}`;
```

Usar: `<img src={storageUrl('public-images/gallery/foto.jpg')} />`

## Formulário de contato — receita

### 1. Instalar cliente

```bash
pnpm add @supabase/supabase-js
```

### 2. Criar tabela

No Dashboard → SQL Editor:

```sql
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  message text not null,
  created_at timestamptz default now()
);

alter table public.contact_messages enable row level security;

-- permite que qualquer um (anônimo) crie mensagens
create policy "anon can insert" on public.contact_messages
  for insert to anon with check (true);

-- ninguém anônimo pode ler
```

### 3. Cliente Supabase

```ts
// client/src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### 4. Formulário

Transformar `ContactSection` em form controlado:

```tsx
const { error } = await supabase
  .from("contact_messages")
  .insert({ name, phone, email, message });
```

### 5. Notificação por email

Opções:
- **Resend** + Edge Function (5min de setup)
- **Supabase Auth webhooks** + trigger (só em certos casos)
- **Zapier / n8n** listening em webhooks do DB

## Variáveis de ambiente na Vercel

Ao integrar, adicionar no **Vercel → Project → Settings → Environment Variables**:

| Name | Value | Environments |
|---|---|---|
| `VITE_SUPABASE_URL` | `https://hmaxrwsdiwyokvjnfcbz.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | ver `.env.local` | Production, Preview, Development |

**NÃO** colocar `SUPABASE_SERVICE_ROLE_KEY` na Vercel a menos que seja para serverless functions isoladas.

## Segurança — leitura obrigatória

1. **Row Level Security (RLS) ligado SEMPRE** em tabelas acessíveis com anon key. Default-deny, policies explícitas.
2. **Service role nunca no front.** Se aparecer num bundle, vazou.
3. **Rotacionar chaves** se suspeitar de vazamento: Dashboard → Settings → API → **Regenerate**.
4. **JWT keys** (o ECC P-256 recente) ficam rotacionáveis em Settings → API → JWT Signing Keys. Legacy HS256 ainda ativo como fallback até tokens antigos expirarem — pode revogar após ~1h.

## Gestão via CLI

```bash
# Login com o Access Token
export SUPABASE_ACCESS_TOKEN=sbp_...
npx supabase login --token $SUPABASE_ACCESS_TOKEN

# Listar projetos
npx supabase projects list

# Puxar schema do projeto remoto
npx supabase db pull --project-ref hmaxrwsdiwyokvjnfcbz

# Rodar migration
npx supabase db push --project-ref hmaxrwsdiwyokvjnfcbz
```
