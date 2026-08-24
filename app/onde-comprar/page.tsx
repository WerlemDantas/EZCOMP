import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, Headphones, Search, Send } from "lucide-react";
import { PageHero } from "../components/site/PageHero";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Como Solicitar seu Orçamento",
  description: "Saiba como escolher componentes elétricos no catálogo EZComp, montar sua lista e enviar uma solicitação de orçamento pelo WhatsApp.",
  path: "/onde-comprar",
});

export default function HowToBuyPage() {
  return <div className="inner-page"><PageHero eyebrow="Como comprar" title="Do catálogo ao orçamento em poucos passos" description="Escolha os produtos, informe as quantidades e envie a lista pronta para nossa equipe." /><main className="container content-page buy-page"><section className="buy-official-card"><div><span className="official-badge"><Headphones /> Atendimento consultivo</span><h2>Seu projeto começa com uma lista bem organizada</h2><p>O catálogo foi pensado para apresentar a linha EZComp e simplificar a solicitação de vários componentes em um único orçamento.</p><Link className="primary-cta" href="/produtos">Começar pelo catálogo</Link></div></section><section className="buy-steps"><article><Search /><span>1</span><h2>Encontre</h2><p>Use a busca e os filtros por categoria.</p></article><article><ClipboardList /><span>2</span><h2>Selecione</h2><p>Adicione produtos e defina quantidades.</p></article><article><Send /><span>3</span><h2>Envie</h2><p>Prepare a solicitação pelo WhatsApp.</p></article></section><div className="buy-help"><div><strong>Já sabe o que precisa?</strong><span>Acesse sua lista e finalize a solicitação.</span></div><Link className="secondary-cta" href="/orcamento">Ver minha lista</Link></div></main></div>;
}
