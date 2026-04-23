# Identidade de Marca — Moura Lash Studio

## Conceito: "Pétala" — Orgânico Feminino

Design editorial inspirado em revistas de beleza, com formas orgânicas, curvas suaves e paleta quente. A intenção é **sedução sofisticada** — um espaço íntimo, acolhedor, e ao mesmo tempo confiante e magnético.

## Paleta

| Nome | Hex | OKLCH | Uso |
|---|---|---|---|
| Rose Gold | `#B76E79` | `oklch(0.62 0.08 15)` | Cor-marca. CTAs, acentos, destaques |
| Rose Gold Light | `—` | `oklch(0.72 0.06 15)` | Hover secundário |
| Blush Pink | `#FDF2F0` | `oklch(0.97 0.01 15)` | Fundos de seção (`bg-secondary`) |
| Preto Profundo | `#1A1A1A` | `oklch(0.2 0.01 65)` | Textos principais, fundo da seção Contato/Footer |
| Branco | `#FFFFFF` | `oklch(1 0 0)` | Fundos |

Tudo está definido em variáveis CSS em [client/src/index.css](../client/src/index.css). Para alterar globalmente, mexer em `:root` e `@theme inline`.

## Tipografia

| Fonte | Uso | Pesos |
|---|---|---|
| **Cormorant Garamond** | Títulos, "tagline", eyebrows. Estilo editorial, serifa clássica. | 400, 500, 600, 700 (+ itálicos) |
| **Lato** | Corpo de texto, botões, navegação | 300, 400, 700 |

Importadas no [client/index.html](../client/index.html) via Google Fonts.

### Hierarquia

- **H1 (Hero)**: `clamp(3rem, 8vw, 6rem)`, Cormorant, weight 600
- **H2 (Seções)**: `text-4xl sm:text-5xl md:text-6xl`, Cormorant, weight 600
- **H3 (Cards)**: `text-2xl`, Cormorant, weight 600
- **Eyebrow (microheader)**: `text-xs tracking-[0.3em] uppercase text-[#B76E79]`
- **Body**: Lato, weight 300, `text-lg leading-relaxed`
- **Caption/italic**: Cormorant itálico, usado em taglines e destaques sedutores

## Voz e tom

**O que somos:**
- Sedutoras sem serem vulgares
- Confiantes sem serem arrogantes
- Poéticas sem serem rebuscadas
- Específicas sem serem técnicas

**Fórmula de copy:**
> [Promessa emocional] + [Benefício sensorial] + [Convite à ação]

**Exemplos do site:**
- ❌ "Extensão de cílios fio a fio com técnica profissional" (técnico demais)
- ✅ "Para despertar com olhar de quem já foi amada." (sensorial + promessa)

- ❌ "Agende seu horário" (genérico)
- ✅ "Quero ser notada" (desejo explícito)

- ❌ "Cílios volumosos" (descritivo)
- ✅ "Olhares que hipnotizam" (efeito no outro)

**Palavras-chave da marca:** olhar, presença, magnético, sedutora, assinatura, desperta, hipnotiza, brilha, intensidade, delicadeza, ritual, exclusivo, notada, admirada.

**Palavras a evitar:** básico, simples, rápido, barato, pacote, promoção gritante.

## Formas e shapes

- **Bordas**: arredondamentos orgânicos e **assimétricos** — ex: `rounded-[2rem_0.5rem_2rem_0.5rem]` (como uma pétala). Evitar cantos 100% retos.
- **Cards**: `rounded-2xl` com sombras suaves e hover que eleva (`hover:-translate-y-2`).
- **Divisores**: linha fina (`h-[1px]`) em rose gold.

## Animações

- **Entrada**: `initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}`, duração 600-800ms, easing `easeOut`.
- **Hover em cards**: elevação + scale da imagem interna (`group-hover:scale-110`).
- **Stagger**: crianças animam em sequência (`staggerChildren: 0.1-0.3`).
- **Scroll indicator no hero**: loop `y: [0, 8, 0]`.

Framework: **Framer Motion** (`framer-motion`).

## Iconografia

**Lucide React** (`lucide-react`). Estilo stroke fino (`strokeWidth={1.5}`). Ícones principais:

- `Sparkles` → logo
- `MessageCircle` → WhatsApp
- `Instagram` → IG
- `MapPin`, `Phone`, `Clock`, `Mail` → contato
- `Navigation` → "Como chegar"
- `ArrowRight` → CTAs
- `Star`, `Quote` → depoimentos

## Logo

Hoje o logo é **tipográfico + ícone**: `Sparkles` (rose gold) + "MOURA" em Cormorant + "lash" em itálico.

Quando houver um logotipo oficial em SVG/PNG:
1. Subir em `client/public/logo.svg` (preferir SVG)
2. Substituir no `Header.tsx` e `Footer.tsx`
3. Adicionar variações clara (fundo escuro) e escura (fundo claro)
