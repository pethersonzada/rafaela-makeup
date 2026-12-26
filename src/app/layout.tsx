import type { Metadata, Viewport } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { site } from "@/config/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.displayName} | Maquiagem em Bezerros, PE`,
    template: `%s | ${site.displayName}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], shortcut: "/icon.svg" },
  openGraph: {
    title: `${site.displayName} | Maquiagem em Bezerros, PE`,
    description: site.description,
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.displayName,
    images: [{ url: "/og-rafaela-makeup.png", width: 1200, height: 630, alt: "Rafaela Makeup & Beauty, maquiagem profissional em Bezerros, PE" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.displayName} | Maquiagem em Bezerros, PE`,
    description: site.description,
    images: ["/og-rafaela-makeup.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f9f5f0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-background focus:p-4">Ir para o conteúdo</a>
        <Header />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
