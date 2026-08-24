import type { Metadata } from "next";
import { ProductsCatalog } from "../components/sales/ProductsCatalog";
import { PageHero } from "../components/site/PageHero";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Catálogo de Componentes Elétricos e Industriais",
  description: "Consulte blocos de distribuição, tomadas industriais, conectores, prensa-cabos, botoeiras e outros componentes elétricos da EZComp.",
  path: "/produtos",
});

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    categoria?: string | string[];
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = Array.isArray(params.q) ? params.q[0] : params.q;
  const category = Array.isArray(params.categoria)
    ? params.categoria[0]
    : params.categoria;

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Catálogo completo"
        title="Componentes para cada etapa do seu projeto"
        description="Pesquise pelo nome, filtre por família e adicione os itens desejados à sua lista de orçamento."
        cta={{ label: "Ver minha lista", href: "/orcamento" }}
      />
      <ProductsCatalog initialSearch={search} initialCategory={category} />
    </div>
  );
}
