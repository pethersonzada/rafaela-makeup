import { faq } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="md:sticky md:top-32 md:self-start">
        
        <h2 className="editorial-heading">
          Perguntas frequentes
        </h2>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {faq.map((f) => (
          <details key={f.q} className="group py-7">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden="true"
                className="text-xl text-accent transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>

      <div className="md:col-start-2">
        <p className="mb-4 text-muted">Ainda ficou com alguma dúvida?</p>
        <CtaButton href={whatsappLink("faq")} variant="whatsapp">
          Tirar dúvida no WhatsApp
        </CtaButton>
      </div>
    </section>
  );
}
