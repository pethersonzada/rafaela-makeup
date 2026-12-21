import Image from "next/image";
import { about } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 md:grid-cols-2 md:gap-20 md:py-32">
      <div className="relative mx-auto w-full max-w-[540px]">
        <div className="absolute -left-4 -top-4 h-full w-full border border-accent/50" aria-hidden="true" />
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          {about.photo ? <Image src={about.photo} alt={about.photoAlt} fill sizes="(min-width: 768px) 45vw, 95vw" className="object-cover object-top" /> : <div className="grid h-full place-items-center text-muted">Rafaela</div>}
        </div>
        <div className="absolute -bottom-5 right-0 bg-brand px-8 py-5 text-dark-foreground sm:right-[-20px]"><span className="font-serif text-xl italic">Prazer, Rafaela.</span></div>
      </div>
      <div className="pt-8">
        <p className="editorial-label mb-6">03 / Por trás dos pincéis</p>
        <h2 className="editorial-heading">{about.title}</h2>
        <div className="mt-8 max-w-xl space-y-5 text-[15px] leading-[1.95] text-muted">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <CtaButton href={whatsappLink("sobre")} variant="primary" className="mt-10">Vamos conversar ↗</CtaButton>
      </div>
    </section>
  );
}