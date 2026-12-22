import Image from "next/image";
import { getGallery } from "@/lib/content";
import { instagramUrl, site, whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export async function Portfolio() {
  const items = await getGallery();
  return (
    <section id="portfolio" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="editorial-label mb-5">02 / Meu trabalho</p>
            <h2 className="editorial-heading max-w-2xl">Beleza que se <span className="italic text-brand">sente.</span><br />Resultados que se veem.</h2>
          </div>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="border-b border-foreground pb-2 text-xs font-semibold uppercase tracking-[.13em] transition-colors hover:text-brand">Acompanhe no Instagram ↗</a>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {items.map((item, index) => (
            <li key={item.id} className={`group relative overflow-hidden bg-background ${index === 0 ? "col-span-2 aspect-[1.08/1] md:col-span-2 md:row-span-2 md:aspect-auto" : "aspect-[3/4]"}`}>
              {item.src ? <Image src={item.src} alt={item.alt} fill sizes={index === 0 ? "(min-width: 768px) 66vw, 95vw" : "(min-width: 768px) 33vw, 50vw"} className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]" /> : <div className="absolute inset-0 grid place-items-center text-muted">{item.title}</div>}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-transparent to-transparent opacity-85 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-dark-foreground sm:p-7">
                <p className="text-[10px] font-medium uppercase tracking-[.21em] opacity-80">{item.category}</p>
                <h3 className="mt-1 font-serif text-lg tracking-tight sm:text-2xl">{item.title}</h3>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton href={whatsappLink("portfolio")} variant="primary">Quero uma produção assim ↗</CtaButton>
          <CtaButton href={instagramUrl} variant="outline">Mais fotos no @{site.instagram}</CtaButton>
        </div>
      </div>
    </section>
  );
}