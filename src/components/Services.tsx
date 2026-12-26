import { getServices } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { QuoteForm } from "./QuoteForm";

export async function Services() {
  const services = await getServices();
  return (
    <section id="servicos" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      <div className="grid items-end gap-7 md:grid-cols-[1fr_.55fr]">
        <div>
          
          <h2 className="editorial-heading max-w-2xl">Serviços de maquiagem</h2>
        </div>
        <p className="max-w-sm pb-2 text-sm leading-8 text-muted md:justify-self-end">Escolha o serviço ou consulte um orçamento personalizado abaixo.</p>
      </div>
      <ul className="mt-9 grid gap-x-8 border-t border-line md:grid-cols-2">
        {services.map((s) => (
          <li key={s.id} className="group flex flex-col border-b border-line py-6 transition-colors duration-300 hover:bg-surface/40 sm:px-3">
            <h3 className="font-sans text-xl font-semibold leading-tight tracking-[-.035em]">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">{s.description}</p>
            <a href={whatsappLink("servicos", s.title)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex self-start items-center gap-3 border-b border-brand pb-2 text-sm font-semibold text-brand transition-all group-hover:gap-5">
              {s.cta} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <QuoteForm services={services.map(s => s.title)} />
    </section>
  );
}