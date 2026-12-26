"use client";

import { useRef, useState } from "react";
import { whatsappLink } from "@/config/site";
import { CtaButton } from "./CtaButton";

const links = [
  { href: "#portfolio", label: "Portfólio" },
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre mim" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#faq", label: "Dúvidas" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  function closeMenu() { setOpen(false); }
  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (!open) return;
    if (event.key === "Escape") { event.preventDefault(); closeMenu(); toggle.current?.focus(); return; }
    if (event.key !== "Tab") return;
    const focusable = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    if (!focusable.length) return;
    if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); toggle.current?.focus(); }
  }
  return (
    <header onKeyDown={handleMenuKeyDown} className="sticky top-0 z-40 border-b border-line/75 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] lg:h-[82px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <a href="#inicio" className="group flex flex-col leading-none" aria-label="Rafaela Makeup & Beauty, início">
          <span className="font-serif text-[1.85rem] italic tracking-[-.055em] text-foreground group-hover:text-brand">Rafaela<span className="not-italic text-accent">.</span></span>
          <span className="mt-1 text-[8px] font-semibold uppercase tracking-[.32em] text-muted">makeup & beauty</span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="text-[13px] font-medium text-muted transition-colors hover:text-brand">{l.label}</a>)}
        </nav>
        <div className="hidden lg:block"><CtaButton href={whatsappLink("header")} variant="primary" className="min-h-11 px-6">Consultar disponibilidade <span aria-hidden="true">↗</span></CtaButton></div>
        <button ref={toggle} type="button" className="flex size-11 items-center justify-center border border-line transition-colors hover:bg-surface lg:hidden" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((v) => !v)}>
          <span aria-hidden="true" className="text-xl leading-none">{open ? "×" : "☰"}</span>
        </button>
      </div>
      <nav ref={menuRef} hidden={!open} id="menu-mobile" aria-label="Menu mobile" className="border-t border-line bg-background px-5 pb-6 shadow-[0_16px_25px_rgba(48,37,31,.08)] lg:hidden">
          <ul>{links.map((l) => <li key={l.href}><a href={l.href} onClick={closeMenu} className="block border-b border-line py-4 text-sm">{l.label}</a></li>)}</ul>
          <CtaButton href={whatsappLink("header")} variant="primary" className="mt-5 w-full">Agendar pelo WhatsApp ↗</CtaButton>
        </nav>
    </header>
  );
}