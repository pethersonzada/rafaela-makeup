"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { GalleryItem } from "@/lib/content";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

type Photo = GalleryItem & { src: string };

export function PortfolioGallery({ items }: { items: GalleryItem[] }) {
  const photos = items.filter((item): item is Photo => Boolean(item.src));
  const categories = [...new Set(photos.map((item) => item.category))];
  const [category, setCategory] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const visible = category ? photos.filter((item) => item.category === category) : photos;
  const displayed = category || showAll ? visible : visible.slice(0, 6);
  const activeIndex = displayed.findIndex((item) => item.id === activeId);
  const active = displayed[activeIndex];

  function openPhoto(id: string, trigger: HTMLButtonElement) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current = trigger;
    setActiveId(id);
    dialog.showModal();
    closeRef.current?.focus();
  }

  function closePhoto() {
    setActiveId(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }

  function navigate(direction: number) {
    if (displayed.length < 2 || activeIndex < 0) return;
    const nextIndex = (activeIndex + direction + displayed.length) % displayed.length;
    setActiveId(displayed[nextIndex].id);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <div role="group" aria-label="Filtrar por ocasião" className="mt-7 flex flex-wrap gap-2">
        {["", ...categories].map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={category === value}
            onClick={() => { setCategory(value); setShowAll(false); }}
            className={`min-h-11 rounded-sm border px-4 text-sm font-medium transition-colors duration-200 ${category === value ? "border-brand bg-brand text-brand-foreground" : "border-line bg-background text-foreground hover:border-brand hover:text-brand"}`}
          >
            {value || "Todas"}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{visible.length} trabalhos disponíveis</p>
      <ul aria-label="Trabalhos de maquiagem" className="mt-7 grid grid-cols-2 items-start gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3">
        {displayed.map((item) => (
          <li key={item.id} className="min-w-0">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => openPhoto(item.id, event.currentTarget)}
              className="group block w-full cursor-zoom-in text-left focus-visible:outline-offset-4"
            >
              <span className="relative block aspect-[3/4] overflow-hidden rounded-sm bg-background">
                <Image src={item.src} alt="" fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 50vw" className="object-cover object-top transition-transform duration-200 group-hover:scale-[1.025]" />
              </span>
              <span className="mt-2 block text-sm font-medium leading-snug text-foreground group-hover:text-brand">{item.title}</span>
              <span className="sr-only">{item.category} Ampliar foto</span>
            </button>
          </li>
        ))}
      </ul>
      {!visible.length && <p className="mt-6 text-base text-muted">Nenhuma foto disponível nesta ocasião.</p>}
      {!category && visible.length > 6 && (
        <div className="mt-9 flex justify-center">
          <button type="button" aria-expanded={showAll} onClick={() => setShowAll((current) => !current)} className="min-h-11 rounded-sm border border-line px-7 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand">
            {showAll ? "Mostrar menos" : `Ver todos os ${visible.length} trabalhos`}
          </button>
        </div>
      )}
      <div className="mt-8 flex justify-center">
        <CtaButton href={whatsappLink("portfolio")} variant="primary">Consultar disponibilidade</CtaButton>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="portfolio-photo-title"
        onClose={closePhoto}
        onKeyDown={handleKeys}
        className="portfolio-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-sm bg-background p-0 text-foreground shadow-xl backdrop:bg-dark/85"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
          <h3 id="portfolio-photo-title" aria-live="polite" className="text-base font-semibold leading-snug">{active?.title ?? "Detalhes do trabalho"}</h3>
          <button ref={closeRef} type="button" onClick={() => dialogRef.current?.close()} className="min-h-11 px-3 text-sm font-semibold text-brand hover:underline">Fechar</button>
        </div>
        {active && (
          <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="relative h-[min(48dvh,420px)] min-h-48 bg-dark md:h-[min(65dvh,580px)]">
              <Image key={active.id} src={active.src} alt={active.alt} fill sizes="(min-width: 768px) 55vw, 95vw" className="object-contain" />
            </div>
            <div className="flex flex-col justify-center gap-4 p-5 sm:p-6">
              <div>
                <p className="text-sm text-muted">{active.category}</p>
                <p className="mt-3 text-sm text-muted">{activeIndex + 1} de {displayed.length}</p>
              </div>
              {displayed.length > 1 && (
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => navigate(-1)} className="min-h-11 border border-line px-2 text-sm font-semibold hover:border-brand">Anterior</button>
                  <button type="button" onClick={() => navigate(1)} className="min-h-11 border border-line px-2 text-sm font-semibold hover:border-brand">Próxima</button>
                </div>
              )}
              <CtaButton href={whatsappLink("portfolio", active.title)} variant="primary" className="w-full px-3 text-center">Pedir orçamento para este look</CtaButton>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
