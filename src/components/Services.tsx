import { getServices } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export async function Services() {
  const services = await getServices();
  return (
    <section id="servicos" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <div className="grid items-end gap-7 md:grid-cols-[1fr_.55fr]">
        <div>
          <p className="editorial-label mb-5">01 / Experiências</p>
          <h2 className="editorial-heading max-w-2xl">Cada ocasião merece <span className="italic text-brand">sua melhor versão.</span></h2>
        </div>
        <p className="max-w-sm pb-2 text-sm leading-8 text-muted md:justify-self-end">Uma beleza que respeita seus traços, seu estilo e o momento que você vai viver. Encontre a produção ideal para você.</p>
      </div>
      <ul className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <li key={s.id} className="group flex min-h-[310px] flex-col bg-background p-8 transition-colors duration-300 hover:bg-surface/75 sm:p-10">
            <span className="font-serif text-3xl italic text-accent">{String(i + 1).padStart(2, "0")}.</span>
            <h3 className="mt-8 font-serif text-[1.65rem] leading-tight tracking-tight">{s.title}</h3>
            <p className="mt-4 flex-1 text-sm leading-7 text-muted">{s.description}</p>
            <a href={whatsappLink("servicos")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex self-start items-center gap-3 border-b border-brand pb-2 text-xs font-semibold uppercase tracking-[.11em] text-brand transition-all group-hover:gap-5">
              Consultar disponibilidade <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center"><CtaButton href={whatsappLink("servicos")} variant="primary">Fale comigo sobre sua ocasião ↗</CtaButton></div>
    </section>
  );
}