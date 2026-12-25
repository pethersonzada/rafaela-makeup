import { finalCta } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton, WhatsAppIcon } from "./CtaButton";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-dark text-dark-foreground">
      <div className="pointer-events-none absolute right-0 top-0 h-px w-1/2 bg-white/15" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] md:items-end md:gap-16 md:py-36">
        <div>
          <p className="mb-7 text-xs font-semibold uppercase tracking-[.2em] text-[#d7b7a4]">Seu momento começa aqui</p>
          <h2 className="max-w-3xl font-sans text-[clamp(2.5rem,5.5vw,5.2rem)] font-semibold leading-[1.06] tracking-[-.065em] text-balance">{finalCta.title}</h2>
        </div>
        <div className="md:pb-2">
          <p className="max-w-md text-base leading-8 text-dark-foreground/75">{finalCta.text}</p>
          <CtaButton href={whatsappLink("final")} variant="light" className="mt-7 min-h-14 px-8"><WhatsAppIcon /> {finalCta.button} ↗</CtaButton>
        </div>
      </div>
    </section>
  );
}
