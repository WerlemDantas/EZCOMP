import type { Metadata } from "next";
import { QuoteProvider } from "./components/sales/QuoteContext";
import { FloatingWhatsApp } from "./components/site/FloatingWhatsApp";
import { SiteFooter } from "./components/site/SiteFooter";
import { SiteHeader } from "./components/site/SiteHeader";
import { SITE_COMPANY, SITE_CONTACT } from "./site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONTACT.websiteHref),
  applicationName: "EZComp Componentes",
  title: {
    default: "EZComp | Componentes Industriais",
    template: "%s | EZComp",
  },
  description:
    "Componentes industriais para distribuição elétrica, conexão, comando e sinalização.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "EZComp Componentes",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE_COMPANY.tradeName,
  legalName: SITE_COMPANY.legalName,
  taxID: SITE_COMPANY.taxId,
  foundingDate: SITE_COMPANY.foundingDate,
  description: SITE_COMPANY.primaryActivity,
  url: SITE_CONTACT.websiteHref,
  email: SITE_CONTACT.email,
  telephone: "+55 11 5374-3034",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONTACT.addressLine,
    addressLocality: "Carapicuíba",
    addressRegion: "SP",
    postalCode: SITE_CONTACT.postalCode,
    addressCountry: "BR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55 11 95374-3034",
    contactType: "sales",
    availableLanguage: "Portuguese",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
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
