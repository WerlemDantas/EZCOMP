import type { Metadata } from "next";
import { SITE_COMPANY, SITE_CONTACT } from "./site-config";

export const SITE_URL = SITE_CONTACT.websiteHref;
export const SITE_NAME = "EZComp Componentes Elétricos";
export const DEFAULT_DESCRIPTION =
  "Componentes elétricos e industriais para painéis, máquinas e instalações. Consulte o catálogo da EZComp e solicite seu orçamento pelo WhatsApp.";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — componentes elétricos e industriais`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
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
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_COMPANY.tradeName,
      alternateName: "EZComp",
      legalName: SITE_COMPANY.legalName,
      taxID: SITE_COMPANY.taxId,
      description: DEFAULT_DESCRIPTION,
      url: SITE_URL,
      logo: absoluteUrl("/brand/ezcomp-logo-transparent.png"),
      image: absoluteUrl("/opengraph-image"),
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
        email: SITE_CONTACT.email,
        contactType: "sales",
        areaServed: "BR",
        availableLanguage: "pt-BR",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "EZComp",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "pt-BR",
    },
  ],
};
