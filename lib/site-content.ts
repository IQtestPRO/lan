export type HeroSlide = {
  src: string;
  alt: string;
  title: string;
  eyebrow: string;
  description: string;
};

export type ProcessVideo = {
  title: string;
  handle: string;
  summary: string;
  embedUrl: string;
  thumbnailUrl: string;
};

export type BrandValue = {
  title: string;
  description: string;
};

export type FaqEntry = {
  question: string;
  answer: string;
};

export const brand = {
  name: "LANDERLAN",
  line: "Gold Premium Series",
  whatsappNumber: "5521988734263",
  whatsappDisplay: "+55 21 98873-4263",
  email: "contato@landerlan.com",
  hours: "Seg-Sex, 9h às 18h",
  instagramUrl: "#",
  facebookUrl: "#",
};

export function createWhatsAppLink(message: string) {
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero/hero-slide-1.jpeg",
    alt: "Landerlan Lipoland Tirzepatida - Lançamento",
    eyebrow: "Lançamento premium",
    title: "Uma vitrine mais premium para a Gold Series",
    description:
      "Nova leitura visual, navegação mais clara e páginas de produto com foco em confiança, autenticidade e conversão.",
  },
  {
    src: "/images/hero/hero-slide-2.jpeg",
    alt: "Novas Etiquetas - Redesign das Etiquetas Gold",
    eyebrow: "Redesign visual",
    title: "Mais clareza para destacar linha, produto e diferenciais",
    description:
      "A experiência foi reorganizada para valorizar a linha Gold Premium, os detalhes técnicos e os pontos de prova da marca.",
  },
  {
    src: "/images/hero/hero-slide-3.jpeg",
    alt: "Atenção - Alerta de Falsificação",
    eyebrow: "Autenticidade em destaque",
    title: "Sinais de confiança visíveis desde a primeira dobra",
    description:
      "Certificação, rastreabilidade, segurança e contato direto aparecem de forma mais objetiva ao longo da jornada.",
  },
];

export const heroMetrics = [
  { value: "8", label: "produtos em destaque" },
  { value: "3", label: "blocos de prova e processo" },
  { value: "24h", label: "canal de resposta consultiva" },
];

export const processVideos: ProcessVideo[] = [
  {
    title: "Controle Visual e Embalagem",
    handle: "@drgustavolmarques",
    summary: "Inspeção detalhada de cada lote produzido e acabamento final da apresentação premium.",
    embedUrl: "https://www.youtube.com/embed/8iReuN7N6UQ?start=10",
    thumbnailUrl: "/images/video/process-1.jpg",
  },
  {
    title: "Elaboração",
    handle: "@drgustavolmarques",
    summary: "Etapas internas do processo produtivo com foco em consistência e padronização.",
    embedUrl: "https://www.youtube.com/embed/8pWNd1VYbtQ?start=1",
    thumbnailUrl: "/images/video/process-2.jpg",
  },
  {
    title: "Padrão de Matéria-Prima",
    handle: "@drgustavolmarques",
    summary: "Análise de insumos, qualidade de origem e critérios de pureza aplicados à linha.",
    embedUrl: "https://www.youtube.com/embed/_yLdCnFImIs",
    thumbnailUrl: "/images/video/process-3.jpg",
  },
];

export const brandValues: BrandValue[] = [
  {
    title: "Qualidade",
    description:
      "Nossa missão é entregar a melhor qualidade de produtos farmacêuticos por meio de processos alinhados aos padrões exigidos pelo M.S.P. e B.S.",
  },
  {
    title: "Autenticidade",
    description:
      "Cada produto conta com sistemas de autenticação e rastreabilidade para proteger consumidores e reforçar a procedência.",
  },
  {
    title: "Tecnologia",
    description:
      "A plataforma de produção reúne tecnologia industrial para manter consistência, estabilidade e eficácia em cada lote.",
  },
];

export const whyHighlights = [
  {
    title: "Certificação GMP",
    subtitle: "(Good Manufacturing Practice)",
    description:
      "Os produtos são fabricados e controlados de forma consistente com normas rigorosas de qualidade e segurança.",
  },
  {
    title: "Eficácia de Produtos",
    description:
      "A qualidade, segurança e eficácia são sustentadas por processos de fabricação rigorosos no Paraguai e operação comercial no Brasil.",
  },
  {
    title: "Trajetória",
    description:
      "Com mais de 10 anos de atuação no mercado paraguaio, a marca amplia presença com uma linha premium voltada ao público brasileiro.",
  },
];

export const faqEntries: FaqEntry[] = [
  {
    question: "Como faço para verificar a autenticidade?",
    answer:
      "Você pode confirmar a procedência pelos canais oficiais de autenticação e pelos contatos divulgados no site. Sempre priorize distribuidores e atendimentos verificados.",
  },
  {
    question: "Onde posso comprar com segurança?",
    answer:
      "Os canais oficiais disponíveis nesta página ajudam a direcionar para atendimento validado e distribuidores autorizados na sua região.",
  },
  {
    question: "Como falar com um especialista?",
    answer:
      "O atendimento por WhatsApp está disponível ao longo de toda a experiência para dúvidas sobre linha, disponibilidade e orientação comercial.",
  },
  {
    question: "Quais são as formas de envio e pagamento?",
    answer:
      "A operação trabalha com envio nacional por parceiros logísticos e negociação comercial conduzida pelo atendimento oficial.",
  },
];

export const certificationData = {
  image: "/images/certification/certificate.jpeg",
  title: "Certificado GMP",
  description:
    "Certificado de Cumplimiento de Buenas Prácticas de Fabricación y Control (B.P.F. y C.) emitido pela Direção Nacional de Vigilância Sanitária do Paraguai.",
  facts: [
    { label: "Razão Social", value: "FARMACO S.A." },
    { label: "Nº de Autorização", value: "066/2014" },
    { label: "Validade", value: "18 meses" },
  ],
  scope:
    "Produtos hormonais: sólidos orais (comprimidos) e produtos autorizados para venda e distribuição no país.",
};

export const securityPoints = [
  {
    title: "Navegação SSL/HTTPS",
    description: "Dados criptografados em trânsito.",
  },
  {
    title: "Política de Privacidade Clara",
    description: "Dados protegidos e nunca compartilhados.",
  },
  {
    title: "Suporte Direto e Transparente",
    description: "Atendimento consultivo por WhatsApp com respostas verificadas.",
  },
];

export const offerConditions = [
  "1 combo por usuário com condição promocional exclusiva.",
  "Sujeito à disponibilidade de estoque.",
  "Preço válido por tempo limitado e confirmação comercial.",
];

export const certificateStatement = `Landerpharma Indústria Farmacêutica
CERTIFICADO DE BOAS PRÁTICAS DE FABRICAÇÃO (GMP)

Certificamos que a empresa Landerpharma Indústria Farmacêutica atende aos requisitos das Boas Práticas de Fabricação (GMP), conforme as normas vigentes e padrões internacionais de qualidade.

Após auditoria técnica e avaliação documental, constatou-se que os processos produtivos, controles de qualidade, rastreabilidade e sistemas de gestão estão em conformidade com os critérios regulatórios aplicáveis.

Número do certificado: GMP-LL-2026-001
Data de emissão: 15 de janeiro de 2026
Validade: 24 meses
Local de fabricação: Paraguai`;
