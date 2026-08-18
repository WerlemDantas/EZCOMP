"use client";

import Link from "next/link";
import { BadgeCheck, ClipboardList, Headphones, PackageSearch } from "lucide-react";
import { useMemo, useState } from "react";
import { HomeHero } from "../site/HomeHero";
import { CategoryIcon } from "./CategoryIcon";
import { CATEGORIES, CATEGORY_COPY, PRODUCTS, SORT_OPTIONS } from "./data";
import { FeaturedProducts } from "./FeaturedProducts";
import type { SortOption } from "./types";
import { filterProducts, sortProducts } from "./utils";

export function SalesPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos os produtos");
  const [sortValue, setSortValue] = useState<SortOption>("featured");

  const visibleProducts = useMemo(
    () => sortProducts(filterProducts(PRODUCTS, "", selectedCategory), sortValue).slice(0, 8),
    [selectedCategory, sortValue],
  );

  return (
    <div className="sales-page home-page">
      <HomeHero />

      <section className="benefit-strip" aria-label="Diferenciais da EZComp">
        <div className="container benefit-grid">
          <article><PackageSearch /><div><strong>Catálogo especializado</strong><small>Componentes organizados por aplicação</small></div></article>
          <article><ClipboardList /><div><strong>Orçamento simplificado</strong><small>Monte sua lista em poucos cliques</small></div></article>
          <article><BadgeCheck /><div><strong>Seleção técnica</strong><small>Linhas para painéis e instalações</small></div></article>
          <article><Headphones /><div><strong>Atendimento especializado</strong><small>Suporte antes e depois da compra</small></div></article>
        </div>
      </section>

      <main className="home-main">
        <section className="container category-section" aria-labelledby="category-title">
          <div className="content-section-heading">
            <div><span className="eyebrow">Compre por categoria</span><h2 id="category-title">Tudo para montar e organizar seu painel</h2></div>
            <Link href="/produtos">Ver catálogo completo →</Link>
          </div>
          <div className="category-cards">
            {CATEGORIES.slice(1).map((category) => (
              <button key={category} type="button" className={selectedCategory === category ? "is-active" : ""} onClick={() => setSelectedCategory(category)}>
                <span className="category-card-icon"><CategoryIcon category={category} size={30} /></span>
                <span><strong>{category}</strong><small>{CATEGORY_COPY[category]}</small></span>
              </button>
            ))}
          </div>
        </section>

        <section className="container home-products-wrap">
          {selectedCategory !== "Todos os produtos" ? (
            <button className="show-all-products" type="button" onClick={() => setSelectedCategory("Todos os produtos")}>← Mostrar todos os destaques</button>
          ) : null}
          <FeaturedProducts products={visibleProducts} sortValue={sortValue} sortOptions={SORT_OPTIONS} onSortChange={setSortValue} compactHeading />
          <div className="catalog-more">
            <div><strong>Mais opções para o seu projeto</strong><span>Explore a linha completa com busca, filtros e categorias técnicas.</span></div>
            <Link className="primary-cta" href="/produtos">Ver todos os produtos</Link>
          </div>
        </section>
      </main>

      <section className="home-cta-section">
        <div className="container home-cta-card">
          <div><span className="eyebrow">Atendimento EZComp</span><h2>Pronto para solicitar seu orçamento?</h2><p>Adicione os produtos e quantidades. No final, envie a lista pronta pelo WhatsApp.</p></div>
          <div className="hero-actions"><Link className="primary-cta" href="/contato">Falar com a equipe</Link><Link className="secondary-cta" href="/orcamento">Montar uma lista</Link></div>
        </div>
      </section>
    </div>
  );
}
