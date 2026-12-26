import { about } from "@/lib/content";

export function About() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="border-b border-line bg-background">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-10 sm:px-8 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:items-center md:gap-14 md:py-14">
        <div>
          <p className="editorial-label mb-2">Por trás dos pincéis</p>
          <h2 id="about-title" className="font-serif text-[clamp(2.4rem,4vw,4rem)] font-medium leading-none tracking-[-.035em]">{about.title}</h2>
        </div>
        <div className="max-w-xl space-y-2 text-sm leading-7 text-muted sm:text-base">
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
