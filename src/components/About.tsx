import Image from "next/image";
import { about } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:gap-24 md:py-36">
      <div className="group relative mx-auto w-full max-w-[380px] md:max-w-[420px] md:-translate-y-8">
        <div className="pointer-events-none absolute -left-4 -top-4 h-full w-full border border-accent/40" aria-hidden="true" />
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          {about.photo ? <Image src={about.photo} alt={about.photoAlt} fill sizes="(min-width: 768px) 45vw, 95vw" className="editorial-photo-hover object-cover object-top" /> : <div className="grid h-full place-items-center text-muted">Rafaela</div>}
        </div>
      </div>
      <div className="pt-2 md:pt-0">
        
        <p className="mb-5 font-serif text-2xl italic text-brand">Prazer, Rafaela.</p>
        <h2 className="editorial-heading">{about.title}</h2>
        <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.85] text-muted">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <CtaButton href={whatsappLink("sobre")} variant="primary" className="mt-10">Vamos conversar ↗</CtaButton>
      </div>
    </section>
  );
}