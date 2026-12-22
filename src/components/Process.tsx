import { steps } from "@/lib/content";

export function Process() {
  return (
    <section id="como-funciona" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="editorial-label mb-5">04 / Sua experiência</p>
        <h2 className="editorial-heading max-w-2xl">Do primeiro contato ao <span className="italic text-brand">último detalhe.</span></h2>
        <ol className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => <li key={s.title} className="relative">
            <span className="font-serif text-5xl italic text-accent/70">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 font-serif text-2xl tracking-tight">{s.title}</h3>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">{s.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}