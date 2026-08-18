"use client";

import Image from "next/image";
import Link from "next/link";
import { ClipboardPlus, Eye } from "lucide-react";
import type { Product, SortOption } from "./types";
import { getProductDescription } from "./utils";
import { useQuote } from "./QuoteContext";

type FeaturedProductsProps = {
  products: Product[];
  sortValue: SortOption;
  sortOptions: { label: string; value: SortOption }[];
  onSortChange: (value: SortOption) => void;
  compactHeading?: boolean;
};

export function FeaturedProducts({ products, sortValue, sortOptions, onSortChange, compactHeading = false }: FeaturedProductsProps) {
  const { quantities, addProduct } = useQuote();

  return (
    <section className="products-section" id="produtos" aria-label="Catálogo de produtos">
      <div className={`section-heading ${compactHeading ? "section-heading-compact" : ""}`}>
        <div><span className="eyebrow">Catálogo EZComp</span><h2>{compactHeading ? "Produtos em destaque" : "Encontre o componente certo"}</h2></div>
        <div className="catalog-tools"><label><span className="sr-only">Ordenar por</span><select value={sortValue} onChange={(event) => onSortChange(event.target.value as SortOption)}>{sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label></div>
      </div>

      {products.length === 0 ? <article className="empty-state"><h2>Nenhum produto encontrado</h2><p>Tente outro termo ou selecione uma categoria diferente.</p></article> : (
        <div className="product-grid">
          {products.map((product) => {
            const quantity = quantities[product.id] ?? 0;
            return (
              <article key={product.id} className="product-card">
                <div className="product-card-topline">{product.highlight ? <span className="bestseller-badge">Destaque</span> : <span />}{quantity > 0 ? <span className="saved-count">{quantity} na lista</span> : null}</div>
                <Link className="product-image-link" href={`/produtos/${product.id}`}><Image className="product-image" src={product.image} alt={product.name} width={520} height={520} /></Link>
                <div className="product-card-body">
                  <span className="product-category">{product.category}</span>
                  <Link className="product-title-link" href={`/produtos/${product.id}`}><h3>{product.name}</h3></Link>
                  <p className="product-description">{getProductDescription(product)}</p>
                  <div className="product-actions">
                    <button className="quote-button" type="button" onClick={() => addProduct(product.id)}><ClipboardPlus size={17} /> {quantity ? "Adicionar outra unidade" : "Adicionar à lista de orçamento"}</button>
                    <Link className="details-button" href={`/produtos/${product.id}`}><Eye size={16} /> Ver detalhes</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
