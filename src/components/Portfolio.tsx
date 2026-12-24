import { getGallery } from "@/lib/content";
import { instagramUrl } from "@/config/site";
import { PortfolioGallery } from "./PortfolioGallery";

export async function Portfolio() {
  const items = await getGallery();

  return (
    <section id="portfolio" className="bg-surface py-16 md:py-24" aria-labelledby="portfolio-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 id="portfolio-heading" className="editorial-heading">Meus trabalhos</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              Encontre uma maquiagem para sua ocasião. Toque em uma foto para ver os detalhes.
            </p>
          </div>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-strong">
            Mais trabalhos no Instagram <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </div>
        <PortfolioGallery items={items} />
      </div>
    </section>
  );
}
