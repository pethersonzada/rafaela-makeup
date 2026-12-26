import Image from "next/image";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-16 md:py-24">
      <div className="relative mx-auto w-full max-w-[540px]">
        <div className="absolute -left-4 -top-4 h-full w-full border border-accent/50" aria-hidden="true" />
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          {about.photo ? <Image src={about.photo} alt={about.photoAlt} fill sizes="(min-width: 768px) 45vw, 95vw" className="object-cover object-top" /> : <div className="grid h-full place-items-center text-muted">Rafaela</div>}
        </div>
        <div className="absolute -bottom-5 right-0 bg-brand px-8 py-5 text-dark-foreground sm:right-[-20px]"><span className="font-serif text-xl italic">Prazer, Rafaela.</span></div>
      </div>
      <div className="pt-8">
        
        <h2 className="editorial-heading">{about.title}</h2>
        <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-[1.8] text-muted">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </section>
  );
}