import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ClipboardList, Headphones, PackageCheck } from "lucide-react";
import { AddToQuoteButton } from "../../components/sales/AddToQuoteButton";
import { CategoryIcon } from "../../components/sales/CategoryIcon";
import { PRODUCTS } from "../../components/sales/data";
import { getProductDescription } from "../../components/sales/utils";
import { JsonLd } from "../../components/site/JsonLd";
import { absoluteUrl, SITE_NAME, SITE_URL } from "../../seo";

type ProductDetailPageProps = { params: Promise<{ id: string }> };
const findProduct = (id: string) => PRODUCTS.find((product) => product.id.toLowerCase() === id.toLowerCase());

export function generateStaticParams() { return PRODUCTS.map((product) => ({ id: product.id })); }

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const product = findProduct((await params).id);
  if (!product) return { title: "Produto não encontrado", robots: { index: false, follow: false } };

  const path = `/produtos/${product.id}`;
  const description = `${getProductDescription(product)} Consulte a linha EZComp e solicite um orçamento personalizado.`;

  return {
    title: product.name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${product.name} | EZComp`,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type: "website",
      images: [{ url: product.image, width: 780, height: 780, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | EZComp`,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = findProduct((await params).id);
  if (!product) notFound();
  const relatedProducts = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const pageUrl = absoluteUrl(`/produtos/${product.id}`);
  const description = `${getProductDescription(product)} Consulte a linha EZComp e solicite um orçamento personalizado.`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${pageUrl}#product`,
        name: product.name,
        description,
        image: absoluteUrl(product.image),
        category: product.category,
        url: pageUrl,
        brand: { "@type": "Brand", name: "EZComp" },
        manufacturer: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Produtos", item: absoluteUrl("/produtos") },
          { "@type": "ListItem", position: 3, name: product.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="inner-page product-detail-page">
      <JsonLd data={productJsonLd} />
      <div className="container breadcrumb"><Link href="/">Início</Link><span>/</span><Link href="/produtos">Produtos</Link><span>/</span><strong>{product.category}</strong></div>
      <section className="container product-detail-card">
        <div className="detail-product-visual"><span className="detail-image-badge">Imagem do produto</span><Image src={product.image} alt={product.name} width={780} height={780} priority /></div>
        <div className="detail-product-content">
          <span className="eyebrow"><CategoryIcon category={product.category} size={17} /> {product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-rating"><BadgeCheck size={18} /><small>Produto da linha EZComp</small></div>
          <p>{getProductDescription(product)}</p>
          <dl className="detail-specs-card"><div><dt>Linha</dt><dd>EZComp Componentes</dd></div><div><dt>Categoria</dt><dd>{product.category}</dd></div><div><dt>Atendimento</dt><dd>Venda consultiva por orçamento</dd></div><div><dt>Aplicação</dt><dd>Painéis, máquinas e instalações industriais</dd></div></dl>
          <ul className="detail-benefits"><li><PackageCheck /> Linha especializada</li><li><ClipboardList /> Orçamento personalizado</li><li><Headphones /> Atendimento consultivo</li><li><BadgeCheck /> Seleção para uso industrial</li></ul>
          <AddToQuoteButton productId={product.id} />
        </div>
      </section>
      <section className="container related-products"><div className="content-section-heading"><div><span className="eyebrow">Explore a linha</span><h2>Produtos relacionados</h2></div><Link href={`/produtos?categoria=${encodeURIComponent(product.category)}`}>Ver categoria completa →</Link></div><div className="related-grid">{relatedProducts.map((item) => <Link key={item.id} className="related-card" href={`/produtos/${item.id}`}><Image src={item.image} alt={item.name} width={96} height={96} /><div><small>{item.category}</small><strong>{item.name}</strong></div></Link>)}</div></section>
    </main>
  );
}
