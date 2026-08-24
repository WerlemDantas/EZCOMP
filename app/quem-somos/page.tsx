import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Boxes, ClipboardList, Headphones } from "lucide-react";
import { PageHero } from "../components/site/PageHero";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sobre a EZComp Componentes Elétricos",
  description: "Conheça a EZComp, loja de componentes elétricos e industriais em Carapicuíba com catálogo organizado e atendimento consultivo.",
  path: "/quem-somos",
});

export default function AboutPage() {
  return (
    <div className="inner-page">
      <PageHero eyebrow="Sobre a EZComp" title="Soluções elétricas para projetos que precisam avançar" description="Conectamos profissionais e empresas aos componentes certos com um catálogo organizado, atendimento próximo e orçamento sob medida." cta={{ label: "Conhecer o catálogo", href: "/produtos" }} />
      <main className="container content-page">
        <section className="split-story">
          <div className="story-visual"><div className="story-logo"><Image src="/brand/ezcomp-logo-transparent.png" alt="Ezcomp Componentes Elétricos" width={360} height={155} /></div><small>Componentes elétricos e industriais</small></div>
          <div>
            <span className="eyebrow">Nossa forma de trabalhar</span>
            <h2>Escolher componentes elétricos pode ser mais simples</h2>
            <p>A EZComp nasceu para facilitar a rotina de quem projeta, instala e mantém sistemas elétricos. Reunimos componentes para distribuição, conexão, comando e sinalização em uma vitrine clara, organizada por aplicação e fácil de consultar.</p>
            <p>Mais do que apresentar produtos, ajudamos cada cliente a montar uma lista coerente com sua necessidade. Nosso atendimento é direto e próximo, desde a pesquisa no catálogo até a solicitação do orçamento.</p>
            <p>Assim, profissionais, empresas e integradores ganham agilidade para comparar opções, reunir quantidades e seguir com seus projetos.</p>
            <Link className="text-link" href="/contato">Converse com nossa equipe →</Link>
          </div>
        </section>
        <section className="values-section"><div><span className="eyebrow">Por que escolher a EZComp</span><h2>Uma experiência feita para a rotina técnica</h2></div><div className="value-cards"><article><span><Boxes /></span><h3>Catálogo bem organizado</h3><p>Produtos separados por categoria para você encontrar o componente certo com rapidez.</p></article><article><span><Headphones /></span><h3>Atendimento próximo</h3><p>Um canal direto para entender sua aplicação e apoiar cada etapa da escolha.</p></article><article><span><ClipboardList /></span><h3>Orçamento descomplicado</h3><p>Monte uma única lista, ajuste as quantidades e envie tudo pelo WhatsApp.</p></article><article><span><BadgeCheck /></span><h3>Foco em aplicações reais</h3><p>Componentes pensados para painéis, máquinas, instalações e manutenção elétrica.</p></article></div></section>
      </main>
    </div>
  );
}
