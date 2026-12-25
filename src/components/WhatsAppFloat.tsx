import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./CtaButton";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("flutuante")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar agora pelo WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 inline-flex min-h-14 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(0,0,0,.2)] transition-colors hover:bg-whatsapp-strong"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden sm:inline">Agendar agora</span>
    </a>
  );
}
