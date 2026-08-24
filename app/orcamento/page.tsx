import type { Metadata } from "next";
import Link from "next/link";
import { QuotePanel } from "../components/sales/QuotePanel";
import { PageHero } from "../components/site/PageHero";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Minha Lista de Orçamento",
  description: "Revise os produtos selecionados e prepare uma mensagem para a equipe EZComp.",
  path: "/orcamento",
  noIndex: true,
});

export default function QuotePage() {
  return (
    <div className="inner-page">
      <PageHero
        eyebrow="Produtos salvos"
        title="Sua lista de interesse, organizada"
        description="Ajuste as quantidades, informe seu contato e prepare a solicitação para enviar pelo WhatsApp."
        cta={{ label: "Adicionar mais produtos", href: "/produtos" }}
      />
      <main className="container quote-page-content">
        <div className="quote-process">
          <article><span>1</span><div><strong>Salve</strong><small>Escolha os produtos do projeto.</small></div></article>
          <article><span>2</span><div><strong>Revise</strong><small>Confirme itens e quantidades.</small></div></article>
          <article><span>3</span><div><strong>Converse</strong><small>Prepare a mensagem para atendimento.</small></div></article>
        </div>
        <QuotePanel variant="full" />
        <Link className="back-catalog-link" href="/produtos">← Voltar ao catálogo</Link>
      </main>
    </div>
  );
}
