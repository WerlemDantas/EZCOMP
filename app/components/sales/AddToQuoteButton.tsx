"use client";

import Link from "next/link";
import { ClipboardPlus, ListChecks } from "lucide-react";
import { useQuote } from "./QuoteContext";

export function AddToQuoteButton({ productId }: { productId: string }) {
  const { quantities, addProduct } = useQuote();
  const quantity = quantities[productId] ?? 0;

  return (
    <div className="detail-quote-actions">
      <button type="button" className="primary-cta" onClick={() => addProduct(productId)}><ClipboardPlus size={18} />{quantity ? "Adicionar mais uma unidade" : "Adicionar ao orçamento"}</button>
      {quantity > 0 ? <Link className="secondary-cta" href="/orcamento"><ListChecks size={17} /> Ver lista ({quantity})</Link> : <Link className="secondary-cta" href="/contato">Tirar uma dúvida</Link>}
    </div>
  );
}
