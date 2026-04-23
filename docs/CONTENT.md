# Guia de Conteúdo — Como atualizar o site

Manual rápido para mudar textos, preços, imagens e dados de contato sem precisar entender de código.

> Todos os arquivos são editáveis em qualquer editor de texto (VS Code, Notepad++). Depois de salvar, rode `pnpm run build` e `git push` — o site atualiza sozinho em ~1 minuto.

## 1. Dados de contato

Arquivo: **[client/src/components/ContactSection.tsx](../client/src/components/ContactSection.tsx)** no topo:

```ts
const ADDRESS = "Rua Farmacêutico Antônio Magazoni, 225 - Bonfim Paulista, Ribeirão Preto - SP, 14110-000";
```

Telefone/WhatsApp aparecem como `5516994586124` (formato internacional sem + nem traços) em vários arquivos:

- `HeroSection.tsx`
- `Header.tsx`
- `ServicesSection.tsx`
- `ContactSection.tsx`
- `Footer.tsx`

Para trocar o telefone, busque `5516994586124` e substitua em todos. O número `(16) 99458-6124` (formato visual) aparece em `ContactSection.tsx` — mudar junto.

**Email** aparece em `ContactSection.tsx` como `mouralashstudio@gmail.com`.

**Instagram handle** aparece como `mouralashstudio` em vários arquivos. Buscar e substituir.

**Horário** está em `ContactSection.tsx`: "Segunda a Sábado · 9h às 19h".

## 2. Preços e descrições dos serviços

Arquivo: **[client/src/components/ServicesSection.tsx](../client/src/components/ServicesSection.tsx)**

```ts
const services = [
  {
    name: 'Extensão Clássica',
    tagline: 'Para despertar linda.',
    image: 'https://images.unsplash.com/photo-1570172619644-...',
    description: 'Fio a fio, delicado e natural — ...',
    price: 'A partir de R$ 150',
  },
  // ...
];
```

Editar texto entre aspas. Para adicionar um 4º serviço, duplicar um objeto e alterar.

## 3. Imagens

### Opção A — Manter Unsplash (fácil, grátis)

Buscar uma foto nova em https://unsplash.com, copiar a URL da imagem no formato:

```
https://images.unsplash.com/photo-<ID>?auto=format&fit=crop&w=1200&q=80
```

Substituir a URL antiga no arquivo correspondente.

**Onde ficam as imagens:**
- Hero: `HeroSection.tsx` (`backgroundImage`)
- Sobre: `AboutSection.tsx`
- 3 serviços: `ServicesSection.tsx`
- Galeria: `GallerySection.tsx` (6 imagens)
- OG image (preview no WhatsApp/Facebook): `client/index.html` (`<meta property="og:image">`)

### Opção B — Fotos próprias (recomendado quando a Moura tiver as fotos reais)

1. Colocar as fotos em `client/public/images/` (ex: `hero.jpg`, `servico-classico.jpg`, etc.)
2. Referenciar como `/images/hero.jpg` nos componentes.
3. **Otimizar antes de subir**: comprimir com https://squoosh.app (max 300KB, largura 1600px).

### Opção C — Supabase Storage (quando for escalar)

Ver [SUPABASE.md](SUPABASE.md#storage).

## 4. Textos das seções

| Seção | Arquivo | Dica |
|---|---|---|
| Hero (título grande) | `HeroSection.tsx` | `<h1>` e `<p>` — manter frases curtas |
| Sobre | `AboutSection.tsx` | Dois parágrafos de texto |
| Serviços | `ServicesSection.tsx` | Array `services` |
| Galeria (não tem texto) | — | — |
| Depoimentos | `TestimonialsSection.tsx` | Array `testimonials` — trocar por depoimentos reais das clientes |
| FAQ | `FaqSection.tsx` | Array `faqItems` — adicionar/remover perguntas |
| Contato | `ContactSection.tsx` | Texto fixo |

## 5. Cores e fontes

Ver [BRAND.md](BRAND.md). Arquivo: `client/src/index.css`.

## 6. Meta tags / SEO

Arquivo: `client/index.html`. Ver [SEO.md](SEO.md).

## Workflow completo de uma alteração

```bash
# 1. Editar o arquivo no VS Code
# 2. Testar localmente
pnpm run dev            # abrir http://localhost:3000

# 3. Confirmar que ficou bom
# 4. Build para validar
pnpm run build

# 5. Publicar
git add .
git commit -m "update: preço da manutenção"
git push                # Vercel deploya sozinho em ~1 min
```
