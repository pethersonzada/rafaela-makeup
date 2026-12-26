"use client";

import { useState } from "react";
import { quoteLink } from "@/config/site";
import { CtaButton, WhatsAppIcon } from "./CtaButton";

export function QuoteForm({ services }: { services: string[] }) {
  const [occasion, setOccasion] = useState("");
  const [date, setDate] = useState("");
  const [reference, setReference] = useState("");
  const [showReference, setShowReference] = useState(false);
  const field = "mt-2 block min-h-12 w-full min-w-0 rounded-[3px] border border-line bg-background px-3 py-3 text-base text-foreground";
  return (
    <section id="orcamento" aria-labelledby="quote-title" className="mt-10 scroll-mt-28 border border-line bg-surface p-5 sm:p-8">
      <h3 id="quote-title" className="font-serif text-[1.75rem] leading-tight">Consulte seu orçamento</h3>
      <p className="mt-3 text-sm leading-6 text-muted">Informe a ocasião e a data, se já souber. A mensagem será preparada no WhatsApp.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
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

      </div>
      <button type="button" aria-expanded={showReference} aria-controls="quote-reference" onClick={() => setShowReference(value => !value)} className="mt-4 min-h-11 text-left text-sm font-medium text-brand underline underline-offset-4">{showReference ? "Ocultar referência" : "Adicionar estilo ou referência (opcional)"}</button>
      <div id="quote-reference" hidden={!showReference} className="mt-2">
        <label className="block text-sm font-medium">Estilo ou referência
          <textarea rows={2} maxLength={300} className={field} value={reference} onChange={e => setReference(e.target.value)} placeholder="Ex.: pele natural, olhos marcantes..." />
        </label>
      </div>
      <CtaButton href={quoteLink({ occasion, date, reference })} variant="whatsapp" className="mt-4 w-full sm:w-auto"><WhatsAppIcon /> Abrir orçamento no WhatsApp</CtaButton>
    </section>
  );
}
