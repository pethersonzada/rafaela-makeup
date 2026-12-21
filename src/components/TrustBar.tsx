import { trustItems } from "@/lib/content";
export function TrustBar() {
  return <section aria-label="Diferenciais" className="border-y border-line bg-surface/70"><ul className="mx-auto grid max-w-7xl gap-5 px-5 py-8 text-center text-xs font-medium tracking-wide text-foreground sm:grid-cols-2 sm:px-8 lg:grid-cols-4">{trustItems.map((item) => <li key={item} className="flex items-center justify-center gap-3"><span aria-hidden="true" className="font-serif text-xl text-accent">✳</span>{item}</li>)}</ul></section>;
}