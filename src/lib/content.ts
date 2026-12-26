import { cacheLife } from "next/cache";

/**
 * TODA a copy do site mora aqui. Edite os textos sem mexer nos componentes.
 * Revise tudo que for promessa de serviço (domicílio, teste, sinal, prazos)
 * e ajuste para a sua realidade antes de publicar.
 */

export const hero = {
  photo: "/rafaela-maquiadora-profissional.webp",
  photoAlt: "Rafaela com maquiagem e cabelo finalizados",
  eyebrow: "Rafaela Makeup & Beauty",
  title: "Maquiagem profissional em Bezerros, PE",
  subtitle:
    "Maquiagem para noivas, formaturas, festas e outras ocasiões. Conheça meus trabalhos e consulte valores e horários pelo WhatsApp.",
  primaryCta: "Consultar disponibilidade",
  secondaryCta: "Ver meus trabalhos",
  note: "Informe a data e o tipo de evento para consultar seu orçamento.",
};

export const trustItems = [
  "Consulta de horários",
  "Maquiagem para diferentes ocasiões",
  "Atendimento direto pelo WhatsApp",
  "Look pensado para o seu tom de pele",
];

export type Service = {
  id: string;
  title: string;
  description: string;
  cta: string;
};

const services: Service[] = [
  {
    id: "social",
    title: "Maquiagem social",
    description:
      "Para jantares, aniversários e outros eventos sociais.",
    cta: "Quero esse look",
  },
  {
    id: "noivas",
    title: "Noivas",
    description:
      "Maquiagem para o casamento, com estilo e acabamento alinhados à ocasião.",
    cta: "Quero falar sobre meu casamento",
  },
  {
    id: "formaturas",
    title: "Formaturas e debutantes",
    description:
      "Marcante sem exagero, pensado para o evento, a iluminação e o vestido.",
    cta: "Quero agendar minha data",
  },
  {
    id: "madrinhas",
    title: "Madrinhas e convidadas",
    description:
      "Um acabamento sofisticado para você celebrar o dia de alguém especial com segurança.",
    cta: "Quero agendar",
  },
  {
    id: "ensaios",
    title: "Ensaios e fotos",
    description:
      "Acabamento pensado para câmera e luz de estúdio, para sua pele aparecer do jeito que você imagina.",
    cta: "Quero para meu ensaio",
  },
  {
    id: "embelezamento",
    title: "Embelezamento e finalização",
    description:
      "Cílios, detalhes e retoques que completam o look e elevam o resultado final.",
    cta: "Quero saber mais",
  },
];

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("days");
  return services;
}

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  /** Caminho em /public. Ex.: "/portfolio/noiva-01.jpg". Sem src, não entra na galeria publicada. */
  src?: string;
  alt: string;
};

const gallery: GalleryItem[] = [
  {
    "id": "insta-01",
    "title": "Beleza sofisticada",
    "category": "Social",
    "src": "/portfolio/instagram/rafaela-01.webp",
    "alt": "Retrato com cabelo longo ondulado, sobrancelhas definidas, delineado, blush e gloss."
  },
  {
    "id": "insta-02",
    "title": "Produção para festa",
    "category": "Festas",
    "src": "/portfolio/instagram/rafaela-02.webp",
    "alt": "Retrato noturno, rabo alto, argolas douradas e top preto; sombra e gloss, olhar por cima do ombro."
  },
  {
    "id": "insta-03",
    "title": "São João em vermelho",
    "category": "Festas",
    "src": "/portfolio/instagram/rafaela-03.webp",
    "alt": "Retrato beauty em fundo claro, blusa preta de gola alta, batom vermelho marcante, delineado gatinho e blush rosado; mãos perto do ombro."
  },
  {
    "id": "insta-08",
    "title": "Glam iluminado",
    "category": "Festas",
    "src": "/portfolio/instagram/rafaela-08.webp",
    "alt": "Cabelo cacheado com mechas loiras, sombra cintilante, pele glow e gloss rosa; top preto, mão nos cachos."
  },
  {
    "id": "insta-11",
    "title": "Beauty natural",
    "category": "Social",
    "src": "/portfolio/instagram/rafaela-11.webp",
    "alt": "Maquiagem com cílios marcados, sombra cintilante, blush e gloss malva; blusa preta ombro a ombro."
  },
  {
    "id": "insta-12",
    "title": "Carnaval com personalidade",
    "category": "Festas",
    "src": "/portfolio/instagram/rafaela-12.webp",
    "alt": "Make rosa e branca com delineado, blush marcado, pedrinhas no rosto e gloss marrom-rosado; retrato frontal, top pink."
  },
  {
    "id": "insta-14",
    "title": "Social elegante",
    "category": "Social",
    "src": "/portfolio/instagram/rafaela-14.webp",
    "alt": "Produção de masterclass em maquiagem social: delineado gatinho, gloss nude, top preto tomara que caia e argolas douradas; mãos junto ao rosto."
  },
  {
    "id": "insta-17",
    "title": "Formatura em azul",
    "category": "Formaturas",
    "src": "/portfolio/instagram/rafaela-17.webp",
    "alt": "Formanda de vestido azul-marinho de cetim, penteado com trança/coque e cachos; sombra marrom, delineado e gloss rosa."
  },
  {
    "id": "insta-20",
    "title": "Esfumado marcante",
    "category": "Festas",
    "src": "/portfolio/instagram/rafaela-20.webp",
    "alt": "Esfumado marcante em tons quentes, gloss nude, rabo lateral ondulado e corset jeans; mão junto ao pescoço."
  },
  {
    "id": "insta-22",
    "title": "Pele glow",
    "category": "Social",
    "src": "/portfolio/instagram/rafaela-22.webp",
    "alt": "Resultado de curso: pele glow, sombra rosada suave, gloss rosa, cabelo preso repartido ao meio e top preto tomara que caia."
  }
];

export async function getGallery(): Promise<GalleryItem[]> {
  "use cache";
  cacheLife("days");
  return gallery;
}

export const about = {
  title: "Oi, eu sou a Rafaela.",
  paragraphs: [
    "Maquiagem, para mim, não é máscara. É ferramenta para você se sentir bem na sua própria pele, com a intenção certa para cada ocasião.",
    "Antes de pegar no pincel, eu escuto: o evento, o vestido, o seu estilo e o que você NÃO quer. É assim que o resultado fica com a sua cara, só que mais bonito.",
    "Se você chegou até aqui, já sabe como é: a gente quer ficar linda, mas sem perder a naturalidade. Vem comigo.",
  ],
  // Se tiver outra foto sua (de rosto, sorrindo), troque o nome aqui
  photo: "/rafaela-maquiadora-profissional.webp" as string | undefined,
  photoAlt: "Rafaela, maquiadora",
};

export const steps = [
  {
    title: "Chame no WhatsApp",
    text: "Conte a data, o tipo de evento e o look que você imagina. Pode mandar foto de referência.",
  },
  {
    title: "A gente alinha o look",
    text: "Conversamos sobre estilo, referências e horário.",
  },
  {
    title: "Horário reservado",
    text: "Confirme a disponibilidade e as condições de reserva pelo WhatsApp.",
  },
  {
    title: "Dia de brilhar",
    text: "Você chega, relaxa e sai pronta para o seu momento.",
  },
];

export type Testimonial = {
  name: string;
  context: string;
  text: string;
};

/**
 * Depoimentos: use APENAS relatos reais de clientes (com autorização).
 * Enquanto esta lista estiver vazia, a seção não aparece no site.
 */
export const testimonials: Testimonial[] = [];

export type FaqItem = { q: string; a: string };

export const faq: FaqItem[] = [
  {
    q: "Como consultar valores e reservar uma data?",
    a: "Informe a ocasião e a data pelo WhatsApp. Valores, disponibilidade, pagamento e condições de reserva são combinados diretamente na conversa.",
  },
  {
    q: "Quanto tempo dura o atendimento e a maquiagem?",
    a: "O tempo de atendimento depende do serviço. A duração da maquiagem varia conforme a pele, os produtos e as condições do evento. Consulte uma estimativa antes de reservar.",
  },
  {
    q: "É possível fazer um teste de maquiagem para noivas?",
    a: "Consulte a disponibilidade, os valores e as condições do teste pelo WhatsApp.",
  },
  {
    q: "Posso levar uma foto de referência?",
    a: "Sim. Envie uma referência pelo WhatsApp para conversarmos sobre o estilo e a ocasião.",
  },
  {
    q: "Tenho pele sensível ou alergia. Como proceder?",
    a: "Informe suas alergias e sensibilidades antes de agendar, para conversarmos sobre os produtos utilizados. Não é possível garantir ausência de reações.",
  },
];

export const finalCta = {
  title: "Seu próximo look começa numa mensagem.",
  text: "Conte a data e o tipo de evento para consultar horários e valores.",
  button: "Consultar disponibilidade pelo WhatsApp",
};