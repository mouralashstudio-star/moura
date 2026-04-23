-- =====================================================================
-- Moura Lash Studio — Setup inicial do Supabase
-- Execute uma única vez no SQL Editor do Supabase Dashboard:
-- https://supabase.com/dashboard/project/hmaxrwsdiwyokvjnfcbz/sql
-- =====================================================================

-- 1) Tabela que guarda TODO o conteúdo editável do site num único JSONB.
--    Única linha (id = 1). Facilita upsert e evita joins.
create table if not exists public.site_content (
  id int primary key default 1,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint site_content_single_row check (id = 1)
);

insert into public.site_content (id, content)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

-- 2) RLS: qualquer um pode LER (site público precisa),
--    mas só usuários autenticados podem ESCREVER (admin logado).
alter table public.site_content enable row level security;

drop policy if exists "site_content read all" on public.site_content;
create policy "site_content read all"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "site_content auth write" on public.site_content;
create policy "site_content auth write"
  on public.site_content
  for all
  to authenticated
  using (true)
  with check (true);

-- 3) (Opcional) Tabela para mensagens do formulário de contato — se um dia
--    quiser substituir o link direto pro WhatsApp por um form persistido.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "contact_messages anon insert" on public.contact_messages;
create policy "contact_messages anon insert"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "contact_messages auth read" on public.contact_messages;
create policy "contact_messages auth read"
  on public.contact_messages
  for select
  to authenticated
  using (true);

-- =====================================================================
-- DEPOIS de rodar este script:
-- 1) Authentication → Users → Add user → crie um usuário com o email
--    da Moura (ex: mouralashstudio@gmail.com) e uma senha forte.
--    MARQUE "Auto Confirm User" para não precisar confirmar por email.
-- 2) Acesse o site em /admin e faça login com esse usuário.
-- =====================================================================
