/**
 * Dados do negócio. Troque tudo que estiver marcado com "TROQUE".
 */
export const site = {
  name: "rafaela.makeupbeauty",
  displayName: "Rafaela Makeup & Beauty",
  // TROQUE: DDI + DDD + número, só dígitos. Ex.: 5581999999999
  whatsappNumber: "5581989839680",
  // TROQUE: Instagram sem o @
  instagram: "rafaela.makeupbeauty",
  // TROQUE: cidade/UF onde atende
  city: "Bezerros - PE",
  // TROQUE: URL final do site (usada em SEO)
  url: "https://rafaela-makeup.vercel.app",
  description:
    "Maquiagem profissional em Bezerros, Pernambuco, para noivas, formaturas, festas e ensaios. Veja o portfólio e consulte valores e horários pelo WhatsApp.",
} as const;

export type CtaContext =
  | "hero"
  | "header"
  | "servicos"
  | "portfolio"
  | "sobre"
  | "faq"
  | "final"
  | "flutuante"
  | "rodape";

/** Mensagem pré-preenchida por contexto: ajuda a saber de onde o lead veio. */
const messages: Record<CtaContext, string> = {
  hero: "Oi, Rafaela! Vi seu site e gostaria de consultar valores e disponibilidade para uma maquiagem.",
  header: "Oi, Rafaela! Gostaria de consultar valores e disponibilidade para uma maquiagem.",
  servicos: "Oi, Rafaela! Tenho interesse em um dos seus serviços. Pode me ajudar a escolher?",
  portfolio: "Oi, Rafaela! Vi seu portfólio e quero um look parecido. Como funciona?",
  sobre: "Oi, Rafaela! Queria conversar sobre uma maquiagem.",
  faq: "Oi, Rafaela! Ainda tenho uma dúvida sobre o atendimento.",
  final: "Oi, Rafaela! Gostaria de consultar valores e disponibilidade para meu evento.",
  flutuante: "Oi, Rafaela! Gostaria de consultar valores e disponibilidade para uma maquiagem.",
  rodape: "Oi, Rafaela! Gostaria de agendar uma maquiagem.",
};

export function whatsappLink(context: CtaContext = "hero", referenceTitle?: string): string {
  const message = context === "servicos" && referenceTitle
    ? `Oi, Rafaela! Tenho interesse no serviço de ${referenceTitle}. Pode me informar a disponibilidade e os valores?`
    : context === "portfolio" && referenceTitle
      ? `Oi, Rafaela! Vi a maquiagem "${referenceTitle}" no seu portfólio. Pode me informar a disponibilidade e os valores para um look parecido?`
      : messages[context];
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export const instagramUrl = `https://instagram.com/${site.instagram}`;

/** Gera uma mensagem sem armazenar ou transmitir dados antes do clique. */
export function quoteLink({ occasion, date, reference }: { occasion: string; date: string; reference: string }): string {
  const formattedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? date.split("-").reverse().join("/") : "";
  const lines = [
    "Oi, Rafaela! Gostaria de consultar valores e disponibilidade para uma maquiagem.",
    occasion.trim() && "Ocasião: " + occasion.trim(),
    formattedDate && "Data: " + formattedDate,
    reference.trim() && "Referência: " + reference.trim(),
  ].filter(Boolean);
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
