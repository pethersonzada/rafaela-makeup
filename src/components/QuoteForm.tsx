"use client";

import { useState } from "react";
import { quoteLink } from "@/config/site";
import { CtaButton, WhatsAppIcon } from "./CtaButton";

export function QuoteForm({ services }: { services: string[] }) {
  const [occasion, setOccasion] = useState("");
  const [date, setDate] = useState("");
  const [reference, setReference] = useState("");
  const field = "mt-2 block min-h-12 w-full min-w-0 rounded-[3px] border border-line bg-background px-3 py-3 text-base text-foreground";
  return (
    <section id="orcamento" aria-labelledby="quote-title" className="mt-16 scroll-mt-28 border-t-2 border-brand bg-surface p-5 sm:p-10">
      <h3 id="quote-title" className="font-sans text-3xl font-semibold tracking-[-.055em]">Consulte seu orçamento</h3>
      <p className="mt-3 text-sm leading-6 text-muted">Preencha o que já souber. Todos os campos são opcionais.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Ocasião
          <select className={field} value={occasion} onChange={e => setOccasion(e.target.value)}>
            <option value="">Ainda não decidi</option>
            {services.map(s => <option key={s}>{s}</option>)}
            <option>Outra ocasião</option>
          </select>
        </label>
        <label className="min-w-0 text-sm font-medium">Data do evento
          <input type="date" className={field} value={date} onChange={e => setDate(e.target.value)} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Estilo ou referência
          <textarea rows={3} maxLength={300} className={field} value={reference} onChange={e => setReference(e.target.value)} placeholder="Ex.: pele natural, olhos marcantes..." />
        </label>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">Os dados ficam nesta página até você abrir o WhatsApp. Você poderá revisar a mensagem antes de enviá-la.</p>
      <CtaButton href={quoteLink({ occasion, date, reference })} variant="whatsapp" className="mt-5 w-full sm:w-auto"><WhatsAppIcon /> Abrir orçamento no WhatsApp</CtaButton>
    </section>
  );
}
