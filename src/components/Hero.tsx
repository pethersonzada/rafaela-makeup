import Image from "next/image";
import { hero } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-32 top-0 h-[36rem] w-[36rem] rounded-full bg-surface/70 blur-[110px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-8 sm:px-8 md:min-h-[690px] md:grid-cols-[1.02fr_.98fr] md:gap-12 md:py-16 lg:gap-20">
        <div className="relative z-10 order-1 md:py-12">
          <p className="editorial-label mb-4 flex items-center gap-4"><span className="h-px w-9 bg-accent" /> {hero.eyebrow}</p>
          <h1 className="max-w-[750px] font-serif text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.035] tracking-[-.04em] text-balance">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{hero.subtitle}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton href={whatsappLink("hero")} variant="primary" className="min-h-14 px-8">{hero.primaryCta} <span aria-hidden="true">↗</span></CtaButton>
            <a href="#portfolio" className="inline-flex min-h-14 items-center justify-center gap-3 px-5 text-sm font-semibold text-foreground underline decoration-line underline-offset-[7px] transition-colors hover:text-brand">{hero.secondaryCta} <span aria-hidden="true">↗</span></a>
          </div>
          <p className="mt-4 text-sm text-muted">{hero.note}</p>
        </div>
        <div className="relative order-2 mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-4 translate-x-3 translate-y-3 rounded-t-[16rem] rounded-b-[1.5rem] border border-accent/45 sm:-inset-5" aria-hidden="true" />
          <div className="relative aspect-[5/5.3] overflow-hidden rounded-t-[15rem] rounded-b-[1.25rem] bg-surface sm:aspect-[4/5]">
            <Image src={hero.photo} alt={hero.photoAlt} fill priority sizes="(min-width: 768px) 45vw, 95vw" className="object-cover object-top" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}