import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="editorial-label">Erro 404</p>
      <h1 className="editorial-heading mt-6">Esta página não foi encontrada.</h1>
      <p className="mt-6 max-w-lg leading-relaxed text-muted">O endereço pode ter mudado. Volte ao início para conhecer os serviços e trabalhos da Rafaela.</p>
      <Link href="/" className="mt-10 inline-flex min-h-12 items-center justify-center bg-brand px-8 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Voltar ao início</Link>
    </section>
  );
}
