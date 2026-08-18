"use client";

import Link from "next/link";
import { ListChecks, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORIES, CATEGORY_COPY, PRODUCTS, SORT_OPTIONS } from "./data";
import { CategoryIcon } from "./CategoryIcon";
import { FeaturedProducts } from "./FeaturedProducts";
import type { SortOption } from "./types";
import { filterProducts, sortProducts } from "./utils";

type ProductsCatalogProps = {
  initialSearch?: string;
  initialCategory?: string;
};

export function ProductsCatalog({
  initialSearch = "",
  initialCategory = "Todos os produtos",
}: ProductsCatalogProps) {
  const validInitialCategory = CATEGORIES.includes(initialCategory)
    ? initialCategory
    : "Todos os produtos";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(validInitialCategory);
  const [sortValue, setSortValue] = useState<SortOption>("featured");
  const visibleProducts = useMemo(
    () => sortProducts(filterProducts(PRODUCTS, searchTerm, selectedCategory), sortValue),
    [searchTerm, selectedCategory, sortValue],
  );

  const hasFilters = searchTerm.trim() || selectedCategory !== "Todos os produtos";

  return (
    <main className="container products-page-content">
      <div className="products-page-layout">
        <aside className="filter-sidebar" aria-label="Filtros do catálogo">
          <div className="filter-sidebar-heading">
            <SlidersHorizontal size={22} />
            <div><small>Refine sua busca</small><h2>Filtros</h2></div>
          </div>

          <label className="filter-search">
            <span>Buscar produto</span>
            <div><Search size={18} /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Nome ou categoria" /></div>
          </label>

          <div className="filter-group">
            <strong>Categorias</strong>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={selectedCategory === category ? "is-active" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                <span className="filter-icon"><CategoryIcon category={category} size={20} /></span>
                <span>{category}</span>
              </button>
            ))}
          </div>

          {hasFilters ? (
            <button
              type="button"
              className="clear-filters filter-reset"
              onClick={() => { setSearchTerm(""); setSelectedCategory("Todos os produtos"); setSortValue("featured"); }}
            >
              <X size={16} /> Limpar filtros
            </button>
          ) : null}

          <Link className="filter-quote-cta" href="/orcamento">
            <ListChecks size={24} />
            <div><strong>Lista de orçamento</strong><small>Revise os produtos selecionados</small></div>
          </Link>
        </aside>

        <div className="products-page-catalog">
          <div className="products-page-summary">
            <div><span>Exibindo</span><strong>{selectedCategory}</strong><small>{CATEGORY_COPY[selectedCategory]}</small></div>
          </div>
          <FeaturedProducts products={visibleProducts} sortValue={sortValue} sortOptions={SORT_OPTIONS} onSortChange={setSortValue} />
          <p className="price-disclaimer">Não encontrou a especificação desejada? Adicione itens à lista ou fale com a equipe para solicitar um orçamento personalizado.</p>
        </div>
      </div>
    </main>
  );
}
