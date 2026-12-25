import { trustItems } from "@/lib/content";
export function TrustBar() {
  return <section aria-label="Diferenciais" className="border-y border-line bg-background"><ul className="mx-auto grid max-w-7xl gap-5 px-5 py-9 text-sm font-medium text-foreground sm:grid-cols-2 sm:px-8 lg:grid-cols-4">{trustItems.map((item) => <li key={item} className="flex items-center gap-3"><span aria-hidden="true" className="h-px w-5 shrink-0 bg-accent" />{item}</li>)}</ul></section>;
}