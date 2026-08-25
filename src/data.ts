import type { ServiceItem, GalleryItem, FaqItem } from './types';
export const COMPANY_NAME = "Martins Rodrigues";
export const COMPANY_SUBTITLE = "Pinturas e Soluções";
export const PROFESSIONAL_NAME = "Genilson Martins Rodrigues";

export const WHATSAPP_NUMBER = "556196751127";
export const FORMATTED_PHONE = "(61) 9675-1127";
export const INSTAGRAM_URL = "https://www.instagram.com/martinsrodriguesmr/";
export const BASE_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const HERO_IMAGE = "/images/hero-genilson.webp";

export const SERVICES: ServiceItem[] = [
  {
    id: "pintura-predial-altura",
    icon: "Paintbrush",
    title: "Pintura Predial e Trabalho em Altura",
    description: "Pintura externa e interna de edifícios, condomínios, casas e fachadas com acesso por corda (rapel), cinto de segurança e total conformidade com as normas (NR-35).",
    tags: ["Pintura em Altura", "Fachadas", "Condomínios", "Restauração"]
  },
  {
    id: "pequenos-reparos",
    icon: "Wrench",
    title: "Pequenos Reparos e Manutenção",
    description: "Consertos rápidos em portas, janelas, fechaduras, maçanetas, armários, suportes de TV, cortinas e ajustes gerais para residências e escritórios.",
    tags: ["Fechaduras", "Portas", "Suportes de TV", "Ajustes Rápidos"]
  },
  {
    id: "montagem-moveis",
    icon: "PackageCheck",
    title: "Montagem de Móveis",
    description: "Montagem, desmontagem e reinstalação de móveis convencionais e planejados, fixação de armários de cozinha, estantes, prateleiras, painéis e nichos.",
    tags: ["Móveis Planejados", "Armários", "Prateleiras", "Painéis"]
  },
  {
    id: "hidraulica-desentupimento",
    icon: "Droplets",
    title: "Hidráulica e Reparo em Pias",
    description: "Instalação e troca de torneiras, reparos sob pias de cozinha e lavatórios, caixas acopladas, válvulas Hydra, sifões, eliminação de vazamentos e desentupimentos.",
    tags: ["Pias e Torneiras", "Vazamentos", "Caixa Acoplada", "Sifões"]
  },
  {
    id: "instalacoes-eletricas",
    icon: "Zap",
    title: "Instalações Elétricas",
    description: "Troca e instalação de luminárias, lustres, spots de LED, interruptores, tomadas 110/220V, disjuntores, chuveiros elétricos e ventiladores de teto com segurança.",
    tags: ["Chuveiros", "Luminárias LED", "Tomadas 110/220V", "Ventiladores"]
  },
  {
    id: "reformas-pedreiro",
    icon: "Hammer",
    title: "Reformas e Alvenaria",
    description: "Serviços de pedreiro, reformas de banheiros, cozinhas, assentamento de pisos, porcelanatos, reboco, emassamento e reparos em alvenaria e drywall.",
    tags: ["Pisos", "Porcelanato", "Banheiros", "Drywall"]
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "1",
    src: "/images/genilson-pintura-altura-v2.webp",
    title: "Pintura Predial e Trabalho em Altura (Rapel)",
    category: "Pintura e Fachadas",
    alt: "Genilson realizando pintura predial externa em altura com equipamento de segurança e rapel"
  },
  {
    id: "2",
    src: "/images/genilson-pequenos-reparos-v2.webp",
    title: "Pequenos Reparos com Ferramentas Profissionais",
    category: "Marido de Aluguel",
    alt: "Genilson com ferramentas profissionais para pequenos reparos residenciais em Brasília"
  },
  {
    id: "3",
    src: "/images/genilson-hidraulica-v2.webp",
    title: "Instalações Hidráulicas e Reparo sob Pias",
    category: "Hidráulica e Pias",
    alt: "Genilson realizando manutenção e conserto sob a pia de cozinha com ferramentas completas"
  },
  {
    id: "4",
    src: "/images/genilson-montagem-moveis-v2.webp",
    title: "Montagem Precisa de Móveis e Armários",
    category: "Montagem de Móveis",
    alt: "Montagem técnica de armários, estantes e móveis planejados"
  },
  {
    id: "5",
    src: "/images/hero-genilson.webp",
    title: "Genilson Martins — Atendimento Direto",
    category: "Profissional de Confiança",
    alt: "Retrato de Genilson Martins Rodrigues, profissional de manutenção, reformas e pinturas no Distrito Federal"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "O que faz um marido de aluguel?",
    answer: "Um marido de aluguel é um profissional versátil e qualificado que realiza pequenos reparos, instalações, hidráulica, elétrica, pintura, montagem de móveis e reformas leves. É a solução ideal para resolver múltiplas demandas da sua casa ou empresa de forma ágil, sem a necessidade de contratar vários profissionais diferentes."
  },
  {
    question: "Quais regiões de Brasília e DF o Genilson atende?",
    answer: "Atendimento em todo o Distrito Federal e entorno: Plano Piloto (Asa Sul, Asa Norte), Lago Sul, Lago Norte, Sudoeste, Noroeste, Cruzeiro, Águas Claras, Taguatinga, Guará, Vicente Pires, Candangolândia, Park Way, Riacho Fundo, Samambaia, Sobradinho e Jardim Botânico."
  },
  {
    question: "Como solicitar um orçamento rápido?",
    answer: "Basta clicar em qualquer botão do WhatsApp ou preencher o formulário na página. Informe o serviço que precisa e, se puder, envie fotos ou um áudio breve explicando. O orçamento é gratuito, sem compromisso e respondido com rapidez."
  },
  {
    question: "O serviço prestado possui garantia?",
    answer: "Sim! Todos os serviços são executados com capricho técnico, responsabilidade e atenção aos detalhes. Caso ocorra qualquer ajuste necessário referente ao serviço prestado, retorno prontamente para solucionar."
  },
  {
    question: "Quais são os dias e horários de atendimento?",
    answer: "O atendimento regular ocorre de Segunda a Sábado, das 08h às 18h. Para demandas urgentes ou horários especiais (finais de semana e feriados), consulte a disponibilidade via WhatsApp."
  },
  {
    question: "Quais são as formas de pagamento aceitas?",
    answer: "O pagamento é combinado diretamente com total transparência após o orçamento: aceitamos Pix, dinheiro e transferência bancária."
  }
];

export const COVERAGE_AREAS = [
  "Asa Sul", "Asa Norte", "Águas Claras", "Sudoeste", "Noroeste",
  "Lago Sul", "Lago Norte", "Taguatinga", "Guará", "Vicente Pires",
  "Cruzeiro", "Park Way", "Jardim Botânico", "Região do DF e Entorno"
];
