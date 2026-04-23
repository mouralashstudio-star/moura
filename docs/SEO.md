# SEO e Performance

## Estado atual

Implementado:
- `<title>` descritivo com marca + proposta de valor + cidade
- `<meta description>` com palavras-chave (extensão de cílios, Ribeirão Preto, etc.)
- Open Graph (og:title, og:description, og:image, og:locale) para preview bonito no WhatsApp, Facebook, LinkedIn
- Twitter Cards
- `lang="pt-BR"` no `<html>`
- Favicon SVG (escalável, leve)
- `theme-color` meta tag (rose gold na barra do browser)
- Google Fonts com `preconnect`

Não implementado (melhorias futuras):
- `sitemap.xml`
- `robots.txt`
- Structured data (Schema.org LocalBusiness)
- Múltiplas imagens OG para diferentes seções
- Lazy-loading explícito em todas as imagens

## Palavras-chave principais

Priorizar nos textos e metadados:

| Primárias (alta intenção) | Secundárias | Long-tail |
|---|---|---|
| extensão de cílios ribeirão preto | volume russo | extensão de cílios bonfim paulista |
| lash studio ribeirão preto | lash lifting | cílios fio a fio ribeirão preto |
| cílios postiços ribeirão preto | design de olhar | quanto custa extensão de cílios |

## Adicionar `robots.txt`

Criar `client/public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /admin

Sitemap: https://SEU-DOMINIO/sitemap.xml
```

Bloqueia indexação do painel admin (que não queremos que apareça no Google).

## Adicionar `sitemap.xml`

Criar `client/public/sitemap.xml` (manual por enquanto, site é só uma rota):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://SEU-DOMINIO/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

## Schema.org LocalBusiness

Melhora MUITO o SEO local (Google Meu Negócio, Maps). Adicionar em `client/index.html` antes do `</head>`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "name": "Moura Lash Studio",
  "image": "https://SEU-DOMINIO/og-image.jpg",
  "telephone": "+5516994586124",
  "email": "mouralashstudio@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Farmacêutico Antônio Magazoni, 225",
    "addressLocality": "Ribeirão Preto",
    "addressRegion": "SP",
    "postalCode": "14110-000",
    "addressCountry": "BR"
  },
  "openingHours": ["Mo-Sa 09:00-19:00"],
  "priceRange": "$$",
  "sameAs": [
    "https://instagram.com/mouralashstudio"
  ]
}
</script>
```

## Google Meu Negócio (prioridade alta)

Fora do site: criar perfil em https://business.google.com para aparecer no Google Maps e nas buscas locais ("lash studio perto de mim"). É grátis e **o fator mais importante** pra conversão local.

Informações a cadastrar:
- Mesmo endereço, telefone, horário do site
- 10+ fotos do estúdio e de resultados
- Link pro site
- Categoria: Salão de beleza / Depilação / Maquiagem
- Coletar **avaliações** de clientes — idealmente 5-10 nos primeiros meses

## Performance — métricas de hoje

Build atual:
- JS: 152 KB gzip
- CSS: 19 KB gzip
- HTML: 0.8 KB gzip
- **Total first-load**: ~170 KB gzip
- Images: carregadas sob demanda (Unsplash CDN)

**Core Web Vitals** esperados (Vercel CDN + imagens CDN):
- LCP: < 2.5s ✅ (hero é a primeira imagem)
- FID: < 100ms ✅ (pouco JS)
- CLS: < 0.1 ✅ (imagens com aspect-ratio)

Para melhorar ainda mais:
1. Pré-carregar a imagem do hero via `<link rel="preload">` no HTML
2. Otimizar imagens Unsplash usando tamanhos menores para mobile (ex: `?w=800` pra telas pequenas)
3. Code-splitting por seção (lazy-load FAQ, Testimonials — já dá pra fazer com React.lazy)
4. Considerar `loading="lazy"` nos `<img>` fora do viewport

## Checklist pós-deploy

- [ ] Rodar https://pagespeed.web.dev/ na URL da Vercel — mira acima de 90 em Performance/SEO/Accessibility.
- [ ] Testar preview de link: colar URL no WhatsApp e conferir preview.
- [ ] Submeter URL no Google Search Console (quando tiver domínio próprio).
- [ ] Verificar Mobile Friendly: https://search.google.com/test/mobile-friendly
