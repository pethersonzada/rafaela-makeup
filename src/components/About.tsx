import Image from "next/image";
import { about } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:gap-24 md:py-36">
      <div className="relative mx-auto w-full max-w-[500px] md:-translate-y-8">
        <div className="absolute -left-4 -top-4 h-full w-full border border-accent/50" aria-hidden="true" />
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          {about.photo ? <Image src={about.photo} alt={about.photoAlt} fill sizes="(min-width: 768px) 45vw, 95vw" className="object-cover object-top" /> : <div className="grid h-full place-items-center text-muted">Rafaela</div>}
        </div>
        <div className="absolute -bottom-5 right-0 bg-brand px-7 py-4 text-dark-foreground sm:right-[-20px]"><span className="font-serif text-xl italic">Prazer, Rafaela.</span></div>
      </div>
      <div className="pt-8 md:pt-0">
        
        <h2 className="editorial-heading">{about.title}</h2>
        <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.85] text-muted">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <CtaButton href={whatsappLink("sobre")} variant="primary" className="mt-10">Vamos conversar ↗</CtaButton>
      </div>
    </section>
  );
}