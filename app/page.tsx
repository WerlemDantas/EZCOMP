import type { Metadata } from "next";
import { SalesPage } from "./components/sales";
import { JsonLd } from "./components/site/JsonLd";
import { createPageMetadata, organizationJsonLd } from "./seo";

export const metadata: Metadata = createPageMetadata({
  title: "Componentes Elétricos e Industriais em Carapicuíba",
  description: "Encontre componentes para distribuição elétrica, conexão, comando e sinalização. Catálogo EZComp com orçamento personalizado pelo WhatsApp.",
  path: "/",
});

export default function Home() {
  return <><JsonLd data={organizationJsonLd} /><SalesPage /></>;
}
