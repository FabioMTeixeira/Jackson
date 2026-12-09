export const BUSINESS = {
  name: "Jackson eletricista residencial e Ar condicionado",
  shortName: "Jackson Elétrica & Ar",
  category: "Eletricista Residencial e Ar-Condicionado",
  phoneDisplay: "(12) 99788-9091",
  phoneRaw: "5512997889091",
  telHref: "tel:+5512997889091",
  address: {
    street: "R. dos Amarílis, 262",
    neighborhood: "Jardim Primavera",
    city: "Jacareí",
    state: "SP",
    cep: "12306-390",
    plusCode: "P28X+HP Jardim Primavera, Jacareí - SP",
    full: "R. dos Amarílis, 262 - Jardim Primavera, Jacareí - SP, 12306-390",
  },
  hours: "Atendimento 24 horas (segunda a domingo)",
  hoursShort: "24h · Seg a Dom",
  rating: "5,0",
  reviewCount: 24,
  responseTime: "0–1h",
  mapsUrl: "https://www.google.com/maps?cid=9028458018570430677",
  ownerQuote:
    "Tento atender todos os clientes da melhor forma e fazer o melhor serviço possível, fazendo tudo dentro das normas.",
  highlightChips: [
    { label: "preço", count: 8 },
    { label: "honesto", count: 2 },
    { label: "disjuntor", count: 2 },
    { label: "educado", count: 2 },
    { label: "Resposta 0–1 h", count: null },
    { label: "Ótimo preço", count: null },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export interface ServicePillar {
  id: string;
  code: string;
  title: string;
  summary: string;
  image: string | null;
  imageAlt: string;
  items: string[];
  diagnosticLabel: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "quadros-din",
    code: "C01",
    title: "Quadros DIN & Disjuntores",
    summary:
      "Montagem, troca e upgrade de painel elétrico residencial com barramento organizado, circuito identificado e proteção adequada.",
    image: "/images/breaker-panel-din.jpg",
    imageAlt:
      "Quadro de disjuntores residencial branco com três fileiras organizadas e legenda de circuitos",
    items: [
      "Troca e upgrade de painel elétrico",
      "Substituição de disjuntores desarmando",
      "Aterramento e proteção elétrica",
      "Identificação completa dos circuitos",
    ],
    diagnosticLabel: "Quadro elétrico / Disjuntor",
  },
  {
    id: "iluminacao-arquitetonica",
    code: "C02",
    title: "Iluminação Arquitetônica & Externa",
    summary:
      "Instalação de spots embutidos, sancas de LED indiretas, lustres, arandelas externas e interruptores touch com acabamento limpo.",
    image: "/images/exterior-warm-lighting.jpg",
    imageAlt:
      "Varanda residencial ao entardecer com arandelas pretas e iluminação quente na fachada",
    items: [
      "Spots embutidos em madeira e gesso",
      "Fitas e perfis de LED em sancas",
      "Iluminação externa e arandelas",
      "Tomadas e interruptores modernos",
    ],
    diagnosticLabel: "Iluminação, spots ou tomadas",
  },
  {
    id: "ar-condicionado",
    code: "C03",
    title: "Ar-Condicionado + Circuito Dedicado",
    summary:
      "Instalação de ar-condicionado residencial aliada à preparação elétrica exclusiva com disjuntor dedicado e fiação dimensionada.",
    image: "/images/ac-dedicated-install.jpg",
    imageAlt:
      "Ambiente residencial com ar-condicionado split instalado acima da janela e interruptor touch",
    items: [
      "Instalação de ar-condicionado split",
      "Ponto exclusivo 220V e disjuntor",
      "Realocação de tomadas próximas",
      "Teste elétrico de carga e partida",
    ],
    diagnosticLabel: "Ar-condicionado + ponto elétrico",
  },
  {
    id: "inspecao-emergencia",
    code: "C04",
    title: "Inspeção, Fiação & Emergência 24h",
    summary:
      "Atendimento rápido no mesmo dia e plantão 24 horas para curtos, quedas de energia, reparo de fiação e revisão preventiva.",
    image: null,
    imageAlt: "Esquema elétrico residencial de inspeção e atendimento 24 horas",
    items: [
      "Inspeções elétricas residenciais",
      "Instalação e reparo de fiação",
      "Instalação de aparelhos elétricos",
      "Atendimento 24h com resposta 0–1 h",
    ],
    diagnosticLabel: "Emergência 24h / Falta de energia",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
  tag: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Avaliação rápida por foto",
    detail:
      "Você envia uma foto do quadro, tomada ou ambiente no WhatsApp e recebe orientação objetiva em até 1 hora.",
    tag: "Resposta 0–1h",
  },
  {
    step: "02",
    title: "Lista clara do que comprar",
    detail:
      "Sem surpresas ou peças desnecessárias: se precisar de disjuntor ou material específico, enviamos a lista exata antes da visita.",
    tag: "Preço justo",
  },
  {
    step: "03",
    title: "Execução dentro das normas",
    detail:
      "Ferramentas adequadas, pontualidade no horário combinado e instalação organizada seguindo padrões técnicos.",
    tag: "Normas técnicas",
  },
  {
    step: "04",
    title: "Entrega testada e identificada",
    detail:
      "Circuitos testados sob carga, disjuntores identificados e ambiente limpo ao final do serviço.",
    tag: "5,0 ★ no Google",
  },
];

export interface ReviewItem {
  author: string;
  time: string;
  text: string;
  tags: string[];
  priceRange?: string;
  ownerReply?: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: "Tácilla de Sousa Quaresma",
    time: "2 semanas atrás",
    text: "Excelente profissional! Serviço realizado com muita qualidade, responsabilidade e capricho. Atendimento atencioso, pontualidade e dedicação em cada detalhe. Fiquei muito satisfeita com o resultado e super recomendo o trabalho! Podem contratar sem medo.",
    tags: ["Ótimo preço", "Inspeções elétricas", "Instalação"],
  },
  {
    author: "Elvis Anton Ribeiro",
    time: "3 meses atrás",
    text: "Jackson é muito educado, executa um serviço muito bem feito, rápido e com preço justo. Avaliou o problema dos disjuntores por foto, enviou a lista do que comprar e veio finalizar o trabalho na hora marcada. Recomendo.",
    tags: ["Ótimo preço", "Reparo de painel elétrico", "Resposta: 0–1 h"],
    priceRange: "R$ 1–200",
    ownerReply:
      "Muito obrigado tento fazer o melhor e tratar bem os clientes é fundamental",
  },
  {
    author: "Alexandre Francisco Reis Silva",
    time: "3 meses atrás",
    text: "Excelente profissional, possui ferramentas adequadas, executa o serviço seguindo padrões e normas aplicados na industria que o torna um profissional diferenciado, honesto e dedicado, cumpriu todos os prazos e sempre teve comunicação clara e objetiva.",
    tags: [
      "Inspeções elétricas",
      "Instalação de fiação elétrica",
      "Realocação de tomadas",
    ],
    ownerReply:
      "Muito obrigado tento atender todos os clientes da melhor forma e fazer o melhor serviço possível, e fazendo tudo dentro das normas",
  },
  {
    author: "Cintia Bianchini",
    time: "2 meses atrás",
    text: "Estou muito satisfeita, me atendeu no mesmo dia que chamei. Muito profissional e educado, e o preço justo!",
    tags: [
      "Ótimo preço",
      "Manutenção elétrica",
      "Instalação de luminárias",
      "Resposta: 0–1 h",
    ],
    priceRange: "R$ 1–200",
  },
  {
    author: "Humberto Pupio",
    time: "3 meses atrás",
    text: "Ótimo profissional! Comprometido e focado. Resolve o problema de forma objetiva, com zêlo e capricho e por preço justo. Recomendo",
    tags: ["Aterramento", "Upgrade de painel elétrico", "Iluminação externa"],
    priceRange: "R$ 1–200",
    ownerReply: "Muito obrigado pela confiança",
  },
  {
    author: "Jeremias Moura Costa",
    time: "3 meses atrás",
    text: "Serviço muito bom, instalação de ar condicionado e troca de disjuntor.",
    tags: ["Ótimo preço", "Ar-condicionado", "Disjuntor"],
    priceRange: "R$ 1–200",
    ownerReply: "Muito obrigado",
  },
  {
    author: "Luciano Rodrigo",
    time: "3 meses atrás",
    text: "Ótimo trabalho, proficional pontual e dedicado. Excelente atendimento, super recomendado",
    tags: ["Ótimo preço"],
    ownerReply: "Obrigado pela confiança",
  },
  {
    author: "construart Preto",
    time: "3 meses atrás",
    text: "Excelente profissional, serviço rápido ,organizado , honesto e preço compatível.!",
    tags: ["Serviço rápido", "Honesto"],
    ownerReply: "Muito obrigado",
  },
];

export const FAQS = [
  {
    question: "Vocês realmente atendem 24 horas e no mesmo dia em Jacareí?",
    answer:
      "Sim. O atendimento funciona 24 horas por dia, de segunda a domingo, com tempo médio de resposta de 0 a 1 hora pelo WhatsApp (12) 99788-9091 para emergências e agendamentos no mesmo dia.",
  },
  {
    question: "Posso enviar uma foto do disjuntor ou local antes da visita?",
    answer:
      "Sim! Como vários clientes destacam nas avaliações do Google, você pode enviar fotos do quadro de disjuntores ou do ambiente pelo WhatsApp para uma avaliação prévia e orientação sobre os materiais necessários.",
  },
  {
    question: "Fazem a instalação do ar-condicionado e do disjuntor dedicado juntos?",
    answer:
      "Sim. Realizamos a instalação de ar-condicionado residencial junto com a preparação elétrica completa — incluindo circuito exclusivo, fiação dimensionada e troca ou adição de disjuntor no quadro.",
  },
  {
    question: "Quais serviços de iluminação e acabamento vocês realizam?",
    answer:
      "Instalação de spots embutidos, fitas e sancas de LED, lustres, arandelas externas, luminárias de fachada, além de realocação de tomadas e interruptores comuns ou touch.",
  },
  {
    question: "Onde fica a base de atendimento em Jacareí?",
    answer:
      "A base fica na R. dos Amarílis, 262 - Jardim Primavera, Jacareí - SP (CEP 12306-390), com deslocamento rápido para os bairros residenciais da cidade.",
  },
];

export const NEIGHBORHOOD_PRESETS = [
  "Jardim Primavera",
  "Centro",
  "Villa Branca",
  "Cidade Jardim",
  "Parque Meia Lua",
  "São João",
];
