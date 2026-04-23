# Painel Admin — `/admin`

Painel de edição de conteúdo do site, sem precisar mexer em código.

URL: **https://SEU-DOMINIO/admin** (substitua pelo domínio da Vercel ou o customizado).

## O que dá pra editar pelo painel

- **Marca e Hero** — título, subtítulo, texto do botão, imagem de fundo
- **Contato** — WhatsApp, telefone visual, email, Instagram, endereço, CEP
- **Horários** — horário de cada dia da semana, incluindo "Fechado"
- **Sobre** — títulos, parágrafos, estatística de destaque, imagem
- **Serviços** — adicionar/remover/editar serviços (nome, preço, descrição, imagem)
- **Galeria** — adicionar/remover fotos, marcar destaques
- **Depoimentos** — adicionar/remover depoimentos de clientes
- **FAQ** — adicionar/remover perguntas

Tudo que aparece no site público vem deste painel (com fallback pros defaults do código se a tabela do banco estiver vazia).

## Primeira vez — Setup (só precisa fazer uma vez)

### 1. Rodar o SQL de setup

1. Abra https://supabase.com/dashboard/project/hmaxrwsdiwyokvjnfcbz/sql/new
2. Copie e cole todo o conteúdo de [`supabase/init.sql`](../supabase/init.sql)
3. Clique em **Run**. Deve aparecer "Success. No rows returned" ou similar.

Isso cria:
- `public.site_content` — tabela que guarda todo o conteúdo
- `public.contact_messages` — tabela opcional p/ formulário de contato
- Policies de RLS (leitura pública, escrita só p/ admin)

### 2. Criar usuário admin

1. Abra https://supabase.com/dashboard/project/hmaxrwsdiwyokvjnfcbz/auth/users
2. **Add user → Create new user**
3. Email: o email da Moura (ex: `mouralashstudio@gmail.com`)
4. Senha: **uma senha forte** (anota num gerenciador de senhas).
5. **Auto Confirm User** → ligar (ou ela precisaria confirmar por email).
6. **Create user**.

Pode criar quantos usuários admin quiser — todos têm o mesmo poder de edição.

### 3. Configurar env vars na Vercel

No dashboard da Vercel → Project → Settings → Environment Variables, adicione:

| Name | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://hmaxrwsdiwyokvjnfcbz.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | (copiar do `.env.local` ou do Dashboard → Project Settings → API) |

Apply to: **Production, Preview, Development**. Depois de adicionar, **redeploy** o site (Deployments → ⋮ → Redeploy).

## Dia-a-dia — Como usar

### Entrar

1. Abra `https://SEU-SITE/admin`
2. Digite email + senha do usuário criado acima
3. Pronto, está dentro

### Editar

1. Expanda a seção que quer mudar
2. Mude os campos
3. No topo ou no fim da página, clique em **Salvar**
4. O site público reflete a mudança em até ~30 segundos (o hook busca o conteúdo toda vez que alguém abre o site)

> Dica: ao clicar em **Ver site** no topo, abre o site em outra aba. Atualize (F5) pra ver as mudanças.

### Adicionar um serviço / foto / depoimento / FAQ

Na seção correspondente, botão **+ Adicionar ...** no final. Preencha e salve.

### Remover

Ícone de lixeira no canto superior direito de cada item.

### Voltar ao conteúdo de fábrica

Botão ↻ no topo do painel. Confirma, depois clica em Salvar. Restaura tudo pros textos originais do código.

## Resetar senha do admin

Se esquecer a senha: Dashboard Supabase → Authentication → Users → clicar no usuário → **Send magic link** ou **Reset password**. Chega por email.

## Problemas comuns

**"Painel indisponível"**
As env vars do Supabase não foram configuradas na Vercel. Ver seção 3 acima.

**"Login falhou: Invalid login credentials"**
- Email ou senha errados.
- OU usuário ainda não foi confirmado (desligou o Auto Confirm no setup) — vai no Dashboard Supabase → Users → clicar no usuário → Confirm email.

**"Erro ao salvar: permission denied for table site_content"**
O SQL de setup não foi rodado (ou faltaram as policies). Rode `supabase/init.sql` de novo.

**Mudei mas o site não atualiza**
- Ctrl+F5 pra limpar cache do browser.
- Confirma no Supabase Table Editor → `site_content` → `id=1` → a coluna `content` está populada?

## Upload de imagens

Por enquanto o painel aceita só **URLs** de imagens (Unsplash, links externos, Supabase Storage manual). Para upload direto pelo painel, ver [SUPABASE.md](SUPABASE.md#storage) e depois pode-se adicionar um botão de upload no `Admin.tsx` (roadmap).

### Fluxo recomendado enquanto não tem upload

1. Tirar foto com celular
2. Subir em https://imgur.com (grátis, sem conta)
3. Copiar link direto da imagem
4. Colar no campo URL do serviço/galeria
5. Salvar

OU, mais profissional:

1. Dashboard Supabase → Storage → bucket `public-images` (criar se não existir, marcar público)
2. Upload da foto
3. Copiar a public URL
4. Colar no campo do painel

## Segurança

- A senha do admin **só existe na sua cabeça e no gerenciador de senhas**. Ninguém recupera a menos que tenha acesso ao email cadastrado.
- Qualquer tentativa de editar sem estar logado retorna erro (policy RLS `authenticated` only).
- O conteúdo é público por design — qualquer um que saiba o URL do Supabase e a anon key consegue LER. Não coloque informação sensível aqui (senhas, CPFs, dados de cliente).
- Se achar que o admin foi comprometido: Dashboard Supabase → Users → deletar o usuário, criar novo com senha nova. E regenerar as API keys.
