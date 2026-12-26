import { instagramUrl, site, whatsappLink } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark pb-24 text-dark-foreground md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 text-sm sm:px-8 md:grid-cols-[1fr_auto] md:gap-y-12">
        <div className="text-left">
          <p className="font-sans text-xl font-semibold tracking-[-.05em]">{site.name}</p>
          <p className="opacity-70">Atendimento em {site.city}</p>
        </div>
        <ul className="flex items-center gap-8 md:justify-end">
          <li>
            <a
              href={whatsappLink("rodape")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Instagram
            </a>
          </li>
        </ul>
        <p className="opacity-60 md:col-span-2 md:border-t md:border-white/15 md:pt-5">© {site.name}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
