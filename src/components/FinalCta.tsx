import { finalCta } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton, WhatsAppIcon } from "./CtaButton";

export function FinalCta() {
  return <section className="relative overflow-hidden bg-dark text-dark-foreground">
    <div className="pointer-events-none absolute right-0 top-0 h-px w-1/2 bg-white/15" aria-hidden="true" />
    <div className="pointer-events-none absolute bottom-0 left-0 h-px w-1/3 bg-white/15" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-24 sm:px-8 md:grid-cols-[1.2fr_.8fr] md:items-end md:gap-20 md:py-36">
      <p className="mb-7 text-[11px] font-semibold uppercase tracking-[.3em] text-[#d7b7a4]">Seu momento começa aqui</p>
      <h2 className="font-sans text-[clamp(2.5rem,5.5vw,5.2rem)] font-semibold leading-[1.06] tracking-[-.065em] text-balance">{finalCta.title}</h2>
      <div className="md:pb-2"><p className="max-w-md text-base leading-8 text-dark-foreground/75">{finalCta.text}</p>
      <CtaButton href={whatsappLink("final")} variant="light" className="mt-7 min-h-14 px-8"><WhatsAppIcon /> {finalCta.button} ↗</CtaButton></div>
    </div>
  </section>;
}