import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ClipboardList, Headphones, PackageCheck } from "lucide-react";
import { AddToQuoteButton } from "../../components/sales/AddToQuoteButton";
import { CategoryIcon } from "../../components/sales/CategoryIcon";
import { PRODUCTS } from "../../components/sales/data";
import { getProductDescription } from "../../components/sales/utils";

type ProductDetailPageProps = { params: Promise<{ id: string }> };
const findProduct = (id: string) => PRODUCTS.find((product) => product.id.toLowerCase() === id.toLowerCase());

export function generateStaticParams() { return PRODUCTS.map((product) => ({ id: product.id })); }

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const product = findProduct((await params).id);
  return product ? { title: product.name, description: getProductDescription(product) } : { title: "Produto não encontrado" };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = findProduct((await params).id);
  if (!product) notFound();
  const relatedProducts = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  return (
    <main className="inner-page product-detail-page">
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
      <section className="container related-products"><div className="content-section-heading"><div><span className="eyebrow">Explore a linha</span><h2>Produtos relacionados</h2></div><Link href={`/produtos?categoria=${encodeURIComponent(product.category)}`}>Ver categoria completa →</Link></div><div className="related-grid">{relatedProducts.map((item) => <Link key={item.id} className="related-card" href={`/produtos/${item.id}`}><Image src={item.image} alt="" width={96} height={96} /><div><small>{item.category}</small><strong>{item.name}</strong></div></Link>)}</div></section>
    </main>
  );
}
