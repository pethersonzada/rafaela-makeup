import { getGallery } from "@/lib/content";
import { instagramUrl } from "@/config/site";
import { PortfolioGallery } from "./PortfolioGallery";

export async function Portfolio() {
  const items = await getGallery();

  return (
    <section id="portfolio" className="bg-surface py-20 md:py-28" aria-labelledby="portfolio-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)]">
          <div>
            <h2 id="portfolio-heading" className="editorial-heading">Meus trabalhos</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              Encontre uma maquiagem para sua ocasião. Toque em uma foto para ver os detalhes.
            </p>
          </div>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-strong md:justify-self-end">
            Mais trabalhos no Instagram <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </div>
        <PortfolioGallery items={items} />
      </div>
    </section>
  );
}
