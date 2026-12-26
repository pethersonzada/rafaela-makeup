import { steps } from "@/lib/content";

export function Process() {
  return (
    <section id="como-funciona" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        
        <h2 className="editorial-heading max-w-2xl">Do primeiro contato ao <span className="italic text-brand">último detalhe.</span></h2>
        <ol className="mt-16 grid gap-0 border-t border-line md:grid-cols-2">
          {steps.map((s, i) => <li key={s.title} className="relative border-b border-line py-9 md:pr-12">
            <span className="font-sans text-sm font-semibold tracking-[.18em] text-brand">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 font-serif text-[1.8rem] font-medium tracking-[-.035em]">{s.title}</h3>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">{s.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}