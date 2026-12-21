import { finalCta } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton, WhatsAppIcon } from "./CtaButton";

export function FinalCta() {
  return <section className="relative overflow-hidden bg-dark text-dark-foreground">
    <div className="pointer-events-none absolute -right-40 -top-40 size-[35rem] rounded-full border border-white/10" aria-hidden="true" />
    <div className="pointer-events-none absolute -right-20 -top-20 size-[25rem] rounded-full border border-white/10" aria-hidden="true" />
    <div className="relative mx-auto max-w-4xl px-5 py-24 text-center md:py-36">
      <p className="mb-7 text-[11px] font-semibold uppercase tracking-[.3em] text-[#d7b7a4]">Seu momento começa aqui</p>
      <h2 className="font-serif text-[clamp(2.8rem,6vw,5.7rem)] leading-[1.1] tracking-[-.05em] text-balance">{finalCta.title}</h2>
      <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-dark-foreground/75">{finalCta.text}</p>
      <CtaButton href={whatsappLink("final")} variant="light" className="mt-10 min-h-14 px-8"><WhatsAppIcon /> {finalCta.button} ↗</CtaButton>
    </div>
  </section>;
}