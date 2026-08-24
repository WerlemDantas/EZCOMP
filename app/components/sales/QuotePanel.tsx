"use client";

import Image from "next/image";
import Link from "next/link";
import { ListChecks, Minus, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { createWhatsAppUrl, SITE_CONTACT } from "../../site-config";
import { WhatsAppIcon } from "../site/WhatsAppIcon";
import { PRODUCTS } from "./data";
import { useQuote } from "./QuoteContext";

type QuotePanelProps = { variant?: "compact" | "full" };

function formatCnpj(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

export function QuotePanel({ variant = "compact" }: QuotePanelProps) {
  const { quantities, itemCount, updateQuantity, clearQuote } = useQuote();
  const [contactName, setContactName] = useState("");
  const [contactChannel, setContactChannel] = useState("");
  const [customerCnpj, setCustomerCnpj] = useState("");
  const selectedProducts = useMemo(() => PRODUCTS.filter((product) => quantities[product.id]), [quantities]);
  const quoteMessage = useMemo(() => {
    const lines = selectedProducts.map((product) => `- ${quantities[product.id]}x ${product.name}`);
    return ["Olá! Gostaria de solicitar um orçamento para os produtos abaixo:", "", ...lines, "", contactName ? `Nome: ${contactName}` : "", customerCnpj ? `CNPJ: ${customerCnpj}` : "", contactChannel ? `Contato: ${contactChannel}` : ""].filter(Boolean).join("\n");
  }, [contactChannel, contactName, customerCnpj, quantities, selectedProducts]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(createWhatsAppUrl(quoteMessage), "_blank", "noopener,noreferrer");
  }

  return (
    <aside className={`quote-panel ${variant === "full" ? "quote-panel-full" : ""}`} id="orcamento" aria-label="Sua lista de interesse">
      <div className="quote-panel-header"><span className="quote-panel-icon"><ListChecks size={24} /></span><div><span>Produtos salvos</span><h2>Minha lista de interesse</h2></div><strong className="quote-count">{itemCount}</strong></div>

      {selectedProducts.length === 0 ? (
        <div className="quote-empty"><ListChecks size={42} /><strong>Sua lista está vazia</strong><p>Salve produtos para comparar e preparar uma mensagem para a equipe.</p><Link className="primary-cta" href="/produtos">Explorar catálogo</Link></div>
      ) : (
        <>
          <ul className="quote-list">
            {selectedProducts.map((product) => {
              const quantity = quantities[product.id];
              return (
                <li key={product.id}>
                  <Image className="quote-item-visual" src={product.image} alt="" width={84} height={84} />
                  <div className="quote-item-info"><strong>{product.name}</strong><div className="quantity-control" aria-label={`Quantidade de ${product.name}`}><button type="button" onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="Diminuir"><Minus size={14} /></button><span>{quantity}</span><button type="button" onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="Aumentar"><Plus size={14} /></button></div></div>
                  <button type="button" className="remove-quote-item" onClick={() => updateQuantity(product.id, 0)} aria-label={`Remover ${product.name}`}><Trash2 size={17} /></button>
                </li>
              );
            })}
          </ul>
          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="quote-summary"><span>Total da lista</span><strong>{itemCount} item(ns)</strong><small>A equipe retornará com valores e disponibilidade.</small></div>
            <div className="form-row"><label>Seu nome<input value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Como podemos chamar você?" required /></label><label>Telefone ou e-mail<input value={contactChannel} onChange={(e) => setContactChannel(e.target.value)} placeholder="Seu melhor contato" required /></label></div>
            <label>CNPJ <span className="optional-field">(opcional)</span><input value={customerCnpj} onChange={(e) => setCustomerCnpj(formatCnpj(e.target.value))} placeholder="00.000.000/0000-00" inputMode="numeric" autoComplete="off" pattern="\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}" title="Informe o CNPJ completo" /></label>
            <button type="submit" className="send-quote-button"><WhatsAppIcon size={18} /> Solicitar Orçamento</button>
            <small className="quote-whatsapp-destination">Destino: EZComp — {SITE_CONTACT.whatsappDisplay}</small>
            <button type="button" className="clear-quote-button" onClick={clearQuote}><Trash2 size={15} /> Limpar lista</button>
          </form>
        </>
      )}
    </aside>
  );
}
