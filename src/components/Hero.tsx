import Image from "next/image";
import { hero } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-background">
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-8 sm:px-8 md:min-h-[590px] md:grid-cols-[.92fr_1.08fr] md:gap-12 md:py-16 lg:gap-16">
        <div className="editorial-enter relative z-10 order-1 md:py-12">
          <p className="editorial-label mb-4 flex items-center gap-4"><span className="h-px w-9 bg-accent" /> {hero.eyebrow}</p>
          <h1 className="max-w-[750px] font-serif text-[clamp(2.75rem,6.2vw,6rem)] font-medium leading-[1.08] tracking-[-.055em] text-balance">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{hero.subtitle}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton href={whatsappLink("hero")} variant="primary" className="min-h-14 px-8">{hero.primaryCta} <span aria-hidden="true">↗</span></CtaButton>
            <a href="#portfolio" className="inline-flex min-h-14 items-center justify-center gap-3 px-5 text-sm font-semibold text-foreground underline decoration-line underline-offset-[7px] transition-colors hover:text-brand">{hero.secondaryCta} <span aria-hidden="true">↗</span></a>
          </div>
          <p className="mt-4 text-sm text-muted">{hero.note}</p>
        </div>
        <div className="editorial-enter-delayed relative order-2 mx-auto w-full max-w-[420px] md:max-w-[460px] md:translate-y-6">
          <div className="pointer-events-none absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[48%] border border-accent/50 sm:-inset-5" aria-hidden="true" />
          <div className="relative aspect-[5/5.3] overflow-hidden rounded-t-[48%] bg-surface sm:aspect-[4/5]">
            <Image src={hero.photo} alt={hero.photoAlt} fill priority sizes="(min-width: 768px) 45vw, 95vw" className="editorial-photo-enter object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  );
}