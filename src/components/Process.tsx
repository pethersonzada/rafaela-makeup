import { steps } from "@/lib/content";

export function Process() {
  return (
    <section id="como-funciona" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        
        <h2 className="editorial-heading max-w-2xl">Do primeiro contato ao <span className="italic text-brand">último detalhe.</span></h2>
        <ol className="mt-10 grid gap-0 border-t border-line md:grid-cols-2">
          {steps.map((s, i) => <li key={s.title} className="relative border-b border-line py-6 md:pr-12">
            <span className="font-sans text-sm font-semibold tracking-[.18em] text-brand">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-sans text-xl font-semibold tracking-[-.045em]">{s.title}</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{s.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}