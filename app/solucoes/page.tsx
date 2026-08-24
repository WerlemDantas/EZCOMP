import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { CATEGORIES, CATEGORY_COPY } from "../components/sales/data";
import { CategoryIcon } from "../components/sales/CategoryIcon";
import { PageHero } from "../components/site/PageHero";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Soluções em Componentes Elétricos Industriais",
  description: "Soluções EZComp para distribuição elétrica, tomadas industriais, conexões multipolares, prensa-cabos, comando e sinalização.",
  path: "/solucoes",
});

export default function SolutionsPage() {
  return (
    <div className="inner-page">
      <PageHero eyebrow="Soluções EZComp" title="A linha certa para cada parte da instalação" description="Navegue por aplicações e encontre componentes compatíveis com a necessidade do seu painel, máquina ou projeto elétrico." cta={{ label: "Ver produtos", href: "/produtos" }} />
      <main className="container content-page">
        <section className="solution-grid">
          {CATEGORIES.slice(1).map((category, index) => <article key={category}><span className="solution-number">0{index + 1}</span><span className="solution-icon"><CategoryIcon category={category} size={30} /></span><h2>{category}</h2><p>{CATEGORY_COPY[category]}</p><Link href={`/produtos?categoria=${encodeURIComponent(category)}`}>Ver produtos →</Link></article>)}
          <article><span className="solution-number">05</span><span className="solution-icon"><ClipboardList size={30} /></span><h2>Lista personalizada</h2><p>Salve diferentes itens e prepare uma mensagem única para a equipe.</p><Link href="/orcamento">Montar lista →</Link></article>
        </section>
        <section className="process-section"><div><span className="eyebrow">Como solicitar</span><h2>Da pesquisa ao orçamento em três passos</h2></div><ol><li><span>1</span><div><strong>Encontre</strong><p>Use busca e categorias para localizar os itens.</p></div></li><li><span>2</span><div><strong>Selecione</strong><p>Adicione produtos e ajuste as quantidades.</p></div></li><li><span>3</span><div><strong>Envie</strong><p>Compartilhe a lista pronta pelo WhatsApp.</p></div></li></ol></section>
      </main>
    </div>
  );
}
