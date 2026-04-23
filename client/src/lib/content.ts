/**
 * Site content — defaults codificados.
 * O hook useSiteContent() faz merge com overrides vindos do Supabase (tabela site_content).
 * Esses valores são o fallback quando o banco não está configurado ou não responde.
 */

export type Service = {
  name: string;
  tagline: string;
  description: string;
  price: string;
  image: string;
};

export type Testimonial = {
  name: string;
  quote: string;
  stars: number;
  initials: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  span?: string;
};

export type ScheduleDay = {
  day: string;
  hours: string;
};

export type SiteContent = {
  brand: {
    name: string;
    tagline: string;
    heroTitleA: string;
    heroTitleB: string;
    heroSubtitle: string;
    heroCta: string;
    heroLocation: string;
    heroImage: string;
  };
  contact: {
    whatsapp: string;
    phoneDisplay: string;
    email: string;
    instagram: string;
    addressLine1: string;
    addressLine2: string;
    cep: string;
    scheduleSummary: string;
    scheduleDetailed: ScheduleDay[];
  };
  about: {
    headline: string;
    paragraph1: string;
    paragraph2: string;
    stat: string;
    statLabel: string;
    image: string;
  };
  services: Service[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  faq: FaqItem[];
};

export const DEFAULT_CONTENT: SiteContent = {
  brand: {
    name: "Moura Lash Studio",
    tagline: "Olhares que Hipnotizam",
    heroTitleA: "Olhares que",
    heroTitleB: "Hipnotizam",
    heroSubtitle:
      "Desperte o poder do seu olhar. Cílios que marcam presença, mesmo sem você dizer uma palavra.",
    heroCta: "Quero Ser Notada",
    heroLocation: "Ribeirão Preto · Bonfim Paulista",
    heroImage:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1920&q=80",
  },
  contact: {
    whatsapp: "5516994586124",
    phoneDisplay: "(16) 99458-6124",
    email: "mouralashstudio@gmail.com",
    instagram: "mouralashstudio",
    addressLine1: "Rua Farmacêutico Antônio Magazoni, 225",
    addressLine2: "Bonfim Paulista · Ribeirão Preto - SP",
    cep: "14110-000",
    scheduleSummary: "Segunda a Sábado · 9h às 19h",
    scheduleDetailed: [
      { day: "Segunda-feira", hours: "9h às 19h" },
      { day: "Terça-feira", hours: "9h às 19h" },
      { day: "Quarta-feira", hours: "9h às 19h" },
      { day: "Quinta-feira", hours: "9h às 19h" },
      { day: "Sexta-feira", hours: "9h às 19h" },
      { day: "Sábado", hours: "9h às 19h" },
      { day: "Domingo", hours: "Fechado" },
    ],
  },
  about: {
    headline: "Seu olhar é sua <em>assinatura</em>.",
    paragraph1:
      "No Moura Lash Studio, cada olhar conta uma história — e a sua merece ser contada com intensidade. Criamos looks sob medida, com a delicadeza de quem entende que beleza é detalhe, e a ousadia de quem acredita que você foi feita pra ser notada.",
    paragraph2:
      "Técnica impecável. Ambiente exclusivo. E aquela sensação, depois, de que você nunca mais quer sair daqui sem ser admirada.",
    stat: "+500",
    statLabel: "olhares transformados",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
  },
  services: [
    {
      name: "Extensão Clássica",
      tagline: "Para despertar linda.",
      description:
        "Fio a fio, delicado e natural — o charme de quem acorda bonita todos os dias, sem parecer que fez.",
      price: "A partir de R$ 150",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Volume Russo",
      tagline: "Para quem não passa despercebida.",
      description:
        "Leques ultrafinos criam um olhar cheio, marcante e magnético. Você entra, ninguém ignora.",
      price: "A partir de R$ 200",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Lash Lifting",
      tagline: 'O segredo das bonitas "sem esforço".',
      description:
        "Realçamos a curvatura natural dos seus cílios. Olhar mais aberto, desperto e sensual — sem extensão.",
      price: "A partir de R$ 120",
      image:
        "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=80",
    },
  ],
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
      alt: "Olhar com cílios volumosos",
      span: "row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80",
      alt: "Extensão de cílios fio a fio",
    },
    {
      src: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=900&q=80",
      alt: "Close macro de cílios",
    },
    {
      src: "https://images.unsplash.com/photo-1592621385612-4d7129426394?auto=format&fit=crop&w=900&q=80",
      alt: "Ambiente aconchegante do estúdio",
    },
    {
      src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
      alt: "Resultado de extensão natural",
      span: "row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?auto=format&fit=crop&w=900&q=80",
      alt: "Detalhe do olhar final",
    },
  ],
  testimonials: [
    {
      name: "Ana Silva",
      quote:
        "Saí de lá me sentindo outra mulher. O olhar muda, a postura muda — e o jeito como os outros te olham também.",
      stars: 5,
      initials: "AS",
    },
    {
      name: "Juliana Santos",
      quote:
        "Ambiente perfeito, mãos de anjo. Fecho os olhos, relaxo, e abro me sentindo a versão mais linda de mim.",
      stars: 5,
      initials: "JS",
    },
    {
      name: "Carla Oliveira",
      quote:
        "Virei fiel. Não passo mais nenhum mês sem voltar. Meu marido nota toda vez — e eu também.",
      stars: 5,
      initials: "CO",
    },
  ],
  faq: [
    {
      question: "Quanto tempo dura a extensão de cílios?",
      answer:
        "A durabilidade da extensão de cílios varia de acordo com o ciclo de vida natural dos seus cílios, que é de 4 a 6 semanas. Recomendamos manutenções a cada 2 ou 3 semanas para manter o volume e a aparência sempre impecáveis.",
    },
    {
      question: "Dói fazer extensão de cílios?",
      answer:
        "Não. O procedimento é indolor e relaxante. Muitas clientes aproveitam para descansar e até dormem durante a aplicação, que é feita com todo o cuidado e precisão por nossas especialistas.",
    },
    {
      question: "Posso molhar os cílios após a aplicação?",
      answer:
        "Sim, mas é fundamental aguardar as primeiras 24 horas para garantir a cura completa do adesivo. Após esse período, você pode e deve higienizar seus cílios diariamente com produtos adequados para garantir a saúde ocular e a durabilidade da extensão.",
    },
    {
      question: "De quanto em quanto tempo preciso fazer manutenção?",
      answer:
        "A manutenção é recomendada a cada 15 ou 21 dias. Nesse procedimento, removemos os fios que cresceram e aplicamos novas extensões nos cílios que nasceram, garantindo que seu olhar continue preenchido e harmonioso.",
    },
    {
      question: "Qual a diferença entre a técnica clássica e o volume russo?",
      answer:
        "Na técnica Clássica, aplicamos um fio sintético em cada fio natural, criando um efeito mais natural, similar ao de máscara de cílios. Já no Volume Russo, criamos leques com 2 ou mais fios ultrafinos e os aplicamos em cada fio natural, proporcionando um resultado de maior volume, densidade e glamour.",
    },
  ],
};

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function mergeContent(
  base: SiteContent,
  override: Partial<SiteContent> | null | undefined,
): SiteContent {
  if (!override) return base;
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override) as Array<keyof SiteContent>) {
    const src = override[key];
    const target = base[key];
    if (src === undefined || src === null) continue;
    if (Array.isArray(src)) {
      out[key] = src;
    } else if (isObject(src) && isObject(target)) {
      out[key] = { ...target, ...(src as Record<string, unknown>) };
    } else {
      out[key] = src;
    }
  }
  return out as SiteContent;
}
