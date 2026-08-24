import type { Metadata } from "next";
import { QuoteProvider } from "./components/sales/QuoteContext";
import { FloatingWhatsApp } from "./components/site/FloatingWhatsApp";
import { SiteFooter } from "./components/site/SiteFooter";
import { SiteHeader } from "./components/site/SiteHeader";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "./seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "EZComp | Componentes Elétricos e Industriais",
    template: "%s | EZComp",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "componentes elétricos",
    "componentes industriais",
    "material elétrico",
    "tomadas industriais",
    "conectores multipolares",
    "blocos de distribuição",
    "prensa-cabos",
    "botoeiras industriais",
    "Carapicuíba",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Comércio de materiais elétricos",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: "EZComp | Componentes Elétricos e Industriais",
    description: DEFAULT_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "EZComp | Componentes Elétricos e Industriais",
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-full flex flex-col">
        <QuoteProvider>
          <SiteHeader />
          <div className="site-content">{children}</div>
          <SiteFooter />
          <FloatingWhatsApp />
        </QuoteProvider>
      </body>
    </html>
  );
}
