export type ProductFaq = {
  question: string;
  answer: string;
};

export type Product = {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  specifications: Record<string, string>;
  price: number;
  image: string;
  badge: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  relatedProducts: string[];
  faq: ProductFaq[];
  segment: "performance" | "definition" | "oral" | "metabolic";
  summaryTag: string;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "durateston-plus-250mg",
    code: "DURATEST-250",
    name: "Durateston Plus 250mg",
    shortDescription: "Solução Oleosa Injetável 10 mL - Testosterona 250 mg/ml",
    fullDescription:
      "O Durateston Plus 250mg é uma formulação injetável com éster misto de testosterona, desenvolvida pela Landerlan para máxima eficácia e tolerância. Cada ampola de 10mL contém 250mg/mL de testosterona em forma de éster de propionato, isocaproato, decanoato e fenilpropionato, proporcionando ação imediata e prolongada.\n\nIndicado para tratamentos de reposição hormonal e otimização de desempenho, o Durateston oferece absorção rápida com efeitos sustentados. A formulação premium Gold Series garante pureza máxima e compatibilidade tecidual superior.\n\nApresentação: Frasco ampola com 10mL de solução oleosa injetável.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "250 mg/mL",
      volume: "10 mL por ampola",
      forma: "Solução oleosa injetável",
      via: "Intramuscular",
      composicao: "Éster misto de testosterona",
      linha: "Gold Premium Series",
      origem: "Indústria Paraguaia",
      armazenamento: "15-25°C, proteger da luz",
      validade: "3 anos",
    },
    price: 149.9,
    image: "/images/products/durateston.jpeg",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.8,
    reviewCount: 142,
    relatedProducts: ["3", "4", "7"],
    faq: [
      {
        question: "Qual a frequência de aplicação?",
        answer: "A frequência varia conforme orientação profissional, geralmente entre 1 e 2 semanas.",
      },
      {
        question: "Precisa de receita?",
        answer: "Sim, este produto requer acompanhamento médico especializado.",
      },
      {
        question: "Como armazenar?",
        answer: "Manter em temperatura ambiente entre 15 e 25°C, protegido da luz direta.",
      },
    ],
    segment: "performance",
    summaryTag: "Reposição e performance",
  },
  {
    id: "2",
    slug: "stanozolol-depot-50mg",
    code: "STANO-50",
    name: "Stanozolol Depot 50mg/ml",
    shortDescription: "Solução Injetável 15 mL - V.I.P. Multidobra",
    fullDescription:
      "O Stanozolol Depot é um derivado da testosterona com estrutura modificada, oferecendo propriedades anabolizantes superiores com redução de efeitos androgênicos. Formulado em solução aquosa de rápida absorção, é voltado para ciclos de definição muscular.\n\nA linha V.I.P. Multidobra da Landerlan representa excelência em pureza e padronização. Cada injeção fornece 50mg de stanozolol ativo, mantendo consistência em todos os lotes produzidos.\n\nApresentação: Frasco com 15mL de solução injetável estéril.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "50 mg/mL",
      volume: "15 mL por frasco",
      forma: "Solução aquosa injetável",
      via: "Intramuscular profunda",
      composicao: "Stanozolol micronizado",
      linha: "V.I.P. Multidobra Gold Premium",
      origem: "Indústria Paraguaia",
      armazenamento: "15-25°C, em lugar protegido",
      validade: "3 anos",
    },
    price: 95,
    image: "/images/products/stanozolol-depot.jpeg",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.9,
    reviewCount: 198,
    relatedProducts: ["1", "6", "7"],
    faq: [
      {
        question: "É solução aquosa ou oleosa?",
        answer: "Solução aquosa de rápida absorção.",
      },
      {
        question: "Qual o volume total?",
        answer: "Cada frasco contém 15 mL de solução.",
      },
      {
        question: "Indicado para definição?",
        answer: "Sim, é um produto frequentemente associado a fases de definição muscular.",
      },
    ],
    segment: "definition",
    summaryTag: "Definição e acabamento",
  },
  {
    id: "3",
    slug: "metandrostenolona-10mg",
    code: "METAND-10",
    name: "Metandrostenolona 10mg",
    shortDescription: "Via Oral - 100 Comprimidos - Indústria Paraguaia",
    fullDescription:
      "A Metandrostenolona é um esteroide anabólico oral de ação rápida, derivado da testosterona com modificação estrutural que amplia a atividade anabolizante. Sua formulação 17-alfa-metilada favorece absorção via oral mantendo biodisponibilidade elevada.\n\nCada comprimido contém 10mg de metandrostenolona pura, com dosagem precisa e consistente. A apresentação foi desenhada para ganho de massa muscular e força em ciclos curtos.\n\nApresentação: Frasco com 100 comprimidos de 10mg cada.\nFabricante: Landerlan - Paraguai (Indústria Certificada)",
    specifications: {
      concentracao: "10 mg por comprimido",
      volume: "100 comprimidos",
      forma: "Comprimido oral",
      via: "Oral (tomar com água)",
      composicao: "Metandrostenolona (17-alfa-metiltestosterona)",
      linha: "Landerlan Standard Quality",
      origem: "Indústria Paraguaia",
      armazenamento: "Temperatura ambiente, local seco",
      validade: "3 anos",
    },
    price: 69.9,
    image: "/images/products/metandrostenolona.jpeg",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.7,
    reviewCount: 256,
    relatedProducts: ["1", "4", "5"],
    faq: [
      {
        question: "Como tomar?",
        answer: "Via oral com água, conforme orientação profissional.",
      },
      {
        question: "Quantos comprimidos vêm?",
        answer: "Cada frasco contém 100 comprimidos de 10 mg.",
      },
      {
        question: "É indicado para ganho de massa?",
        answer: "Sim, é um produto conhecido pelo foco em ganho de massa e força.",
      },
    ],
    segment: "oral",
    summaryTag: "Oral para ganho rápido",
  },
  {
    id: "4",
    slug: "trembolona-hexahidroxibencil-51mg",
    code: "TREMB-51",
    name: "Trembolona Hexahidroxibencil 51mg/ml",
    shortDescription: "Solução Oleosa Injetável 10 mL - Multidobra",
    fullDescription:
      "A Trembolona é um esteroide anabólico de alta potência. A forma Hexahidroxibencil Carbonato oferece ação rápida com picos plasmáticos elevados, ideal para ciclos de ganho máximo em curto período.\n\nFormulada em solução oleosa de absorção rápida, cada mL contém 51mg de trembolona ativa. É um item direcionado a usuários experientes e a contextos de performance elevada.\n\nApresentação: Frasco com 10mL de solução oleosa injetável multidobra.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "51 mg/mL",
      volume: "10 mL por frasco",
      forma: "Solução oleosa injetável",
      via: "Intramuscular profunda",
      composicao: "Trembolona hexahidroxibencil carbonato",
      linha: "Gold Premium Series Multidobra",
      origem: "Indústria Paraguaia",
      armazenamento: "15-25°C, proteger da luz",
      validade: "3 anos",
      aviso: "Indicado apenas para usuários avançados",
    },
    price: 189.9,
    image: "/images/products/trembolona.jpeg",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.9,
    reviewCount: 87,
    relatedProducts: ["1", "2", "7"],
    faq: [
      {
        question: "É indicado para iniciantes?",
        answer: "Não, é um produto recomendado apenas para usuários experientes.",
      },
      {
        question: "Qual a potência comparada à testosterona?",
        answer: "A comunicação do produto destaca potência anabolizante bastante elevada.",
      },
      {
        question: "Qual a forma de aplicação?",
        answer: "Aplicação intramuscular profunda, sempre com orientação profissional.",
      },
    ],
    segment: "performance",
    summaryTag: "Alta potência",
  },
  {
    id: "5",
    slug: "metenolona-enantato-injetavel",
    code: "METENO-INJ",
    name: "Metenolona Enantato Injetável",
    shortDescription: "Solução Injetável de Alta Qualidade - Pureza Garantida",
    fullDescription:
      "A Metenolona Enantato é um esteroide anabólico derivado da dehidrotestosterona, com alteração estrutural para aumento de potência e estabilidade. O éster Enantato assegura ação prolongada com picos estáveis e menor frequência de injeções.\n\nÉ um produto associado a ganho limpo e definição, com perfil androgênico reduzido e baixa retenção hídrica.\n\nApresentação: Frasco com 10mL de solução injetável.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "100 mg/mL",
      volume: "10 mL por frasco",
      forma: "Solução oleosa injetável",
      via: "Intramuscular",
      composicao: "Metenolona enantato",
      linha: "Gold Premium Series",
      origem: "Indústria Paraguaia",
      armazenamento: "15-25°C",
      validade: "3 anos",
    },
    price: 299.9,
    image: "/images/products/primobolan.webp",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.6,
    reviewCount: 64,
    relatedProducts: ["2", "6", "7"],
    faq: [
      {
        question: "Causa retenção de água?",
        answer: "A proposta comercial do produto é voltada a ganhos limpos, com baixa retenção hídrica.",
      },
      {
        question: "Qual a frequência de aplicação?",
        answer: "Geralmente semanal, conforme protocolo profissional.",
      },
      {
        question: "É indicado para definição?",
        answer: "Sim, é frequentemente associado a definição e qualidade muscular.",
      },
    ],
    segment: "definition",
    summaryTag: "Ganho limpo",
  },
  {
    id: "6",
    slug: "drostanolona-masteron-100mg",
    code: "DROST-MAST",
    name: "Drostanolona (Masteron) 100mg/ml",
    shortDescription: "Solução Injetável 10 mL - Esteroide de Corte",
    fullDescription:
      "O Masteron é um esteroide anabólico não aromatizável, derivado da dehidrotestosterona, com efeitos androgênicos moderados. É comumente associado a fases de definição e perda de gordura, com ganho muscular firme e baixa retenção hídrica.\n\nO éster Propionato favorece ação rápida com picos entre 24 e 48 horas.\n\nApresentação: Frasco com 10mL de solução oleosa injetável.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "100 mg/mL",
      volume: "10 mL por frasco",
      forma: "Solução oleosa injetável",
      via: "Intramuscular",
      composicao: "Drostanolona propionato",
      linha: "Gold Premium Series",
      origem: "Indústria Paraguaia",
      armazenamento: "15-25°C",
      validade: "3 anos",
    },
    price: 149.9,
    image: "/images/products/masteron.jpeg",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.8,
    reviewCount: 112,
    relatedProducts: ["2", "5", "7"],
    faq: [
      {
        question: "Aromatiza?",
        answer: "Não, é comunicado como um produto não aromatizável.",
      },
      {
        question: "Indicado para pré-competição?",
        answer: "Sim, costuma ser associado a dureza e vascularidade.",
      },
      {
        question: "Qual a meia-vida?",
        answer: "Ação rápida com picos entre 24 e 48 horas.",
      },
    ],
    segment: "definition",
    summaryTag: "Corte e acabamento",
  },
  {
    id: "7",
    slug: "decaland-depot-200mg",
    code: "DECAL-200",
    name: "Decaland Depot 200mg/10ml",
    shortDescription: "Solução Injetável - Nandrolona Decanoato",
    fullDescription:
      "O Decaland Depot é uma solução injetável de Nandrolona Decanoato, um esteroide anabólico de ação prolongada com efeitos androgênicos mínimos. O éster Decanoato assegura liberação lenta e constante, com meia-vida estendida.\n\nÉ um item associado a ganho muscular progressivo, recuperação articular e ciclos de volume.\n\nApresentação: Frasco com 10mL de solução oleosa injetável.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "200 mg/mL",
      volume: "10 mL por frasco",
      forma: "Solução oleosa injetável",
      via: "Intramuscular",
      composicao: "Nandrolona decanoato",
      linha: "Gold Premium Series",
      origem: "Indústria Paraguaia",
      armazenamento: "15-25°C",
      validade: "3 anos",
    },
    price: 149.9,
    image: "/images/products/decaland.png",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.7,
    reviewCount: 178,
    relatedProducts: ["1", "4", "5"],
    faq: [
      {
        question: "Qual a meia-vida?",
        answer: "A comunicação comercial destaca ação prolongada devido ao éster Decanoato.",
      },
      {
        question: "Ajuda na recuperação articular?",
        answer: "Sim, esse é um dos benefícios mais associados ao produto.",
      },
      {
        question: "Indicado para ganho de massa?",
        answer: "Sim, é um produto voltado a fases de volume.",
      },
    ],
    segment: "performance",
    summaryTag: "Volume e recuperação",
  },
  {
    id: "8",
    slug: "lipoland-tirzepatida-15mg",
    code: "LIPO-15",
    name: "Lipoland Tirzepatida 15mg/0,5ml",
    shortDescription: "Solução Injetável 4 Viales x 0,5mL - Controle de Peso e Diabetes",
    fullDescription:
      "O Lipoland Tirzepatida 15mg é uma solução injetável formulada para controle avançado de peso e diabetes mellitus tipo 2. A tirzepatida é um agonista duplo de receptores GLP-1 e GIP, com mecanismo que auxilia perda de peso e controle glicêmico.\n\nA apresentação reúne 4 viales de 0,5mL para ciclo completo de tratamento. A comunicação do produto destaca uso semanal via subcutânea conforme protocolo profissional.\n\nApresentação: 4 viales com 0,5mL cada de solução injetável estéril.\nFabricante: Landerlan - Paraguai",
    specifications: {
      concentracao: "15 mg por vial (30 mg/mL)",
      volume: "4 viales de 0,5mL",
      forma: "Solução injetável estéril",
      via: "Subcutânea",
      composicao: "Tirzepatida",
      linha: "Gold Premium Series",
      origem: "Indústria Paraguaia",
      armazenamento: "2-8°C (refrigerado)",
      validade: "2 anos",
    },
    price: 799.9,
    image: "/images/products/lipoland.png",
    badge: "Gold Premium Series",
    inStock: true,
    rating: 4.9,
    reviewCount: 94,
    relatedProducts: ["1", "3", "5"],
    faq: [
      {
        question: "Qual a indicação principal?",
        answer: "Controle de peso e suporte ao tratamento de diabetes tipo 2 em adultos, conforme avaliação médica.",
      },
      {
        question: "Como é administrado?",
        answer: "Via subcutânea semanal, conforme orientação profissional.",
      },
      {
        question: "Como deve ser armazenado?",
        answer: "Manter refrigerado entre 2 e 8°C, protegido da luz e sem congelar.",
      },
    ],
    segment: "metabolic",
    summaryTag: "Metabólico premium",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product) {
  return product.relatedProducts
    .map((relatedId) => products.find((item) => item.id === relatedId))
    .filter((item): item is Product => Boolean(item));
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
