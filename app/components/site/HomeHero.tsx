import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardList, Headphones, PackageSearch } from "lucide-react";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="container home-hero-grid">
        <div className="home-hero-content">
          <span className="eyebrow hero-eyebrow"><BadgeCheck size={17} /> Linha completa de componentes industriais</span>
          <h1 id="home-hero-title">Componentes industriais para projetos que <strong>não podem parar.</strong></h1>
          <p>Blocos de distribuição, tomadas industriais, conectores, prensa-cabos, comando e sinalização em um catálogo técnico com atendimento em Carapicuíba e orçamento pelo WhatsApp.</p>
          <div className="hero-actions">
            <Link className="primary-cta" href="/produtos">Explorar produtos <ArrowRight size={18} /></Link>
            <Link className="secondary-cta" href="/orcamento">Montar orçamento <ClipboardList size={17} /></Link>
          </div>
          <ul className="hero-trust-list" aria-label="Diferenciais">
            <li><PackageSearch size={18} /> Catálogo especializado</li>
            <li><ClipboardList size={18} /> Lista personalizada</li>
            <li><Headphones size={18} /> Atendimento consultivo</li>
          </ul>
        </div>

        <div className="hero-showcase" aria-label="Seleção de produtos EZComp">
          <div className="hero-showcase-header"><span>Linha profissional</span><strong>Pronta para instalar</strong></div>
          <div className="hero-product hero-product-main">
            <Image src="/products/catalog/mlb2970234374.webp" alt="Tomada industrial EZComp" width={520} height={520} priority />
          </div>
          <div className="hero-product hero-product-top">
            <Image src="/products/catalog/mlb5470002838.webp" alt="Bloco de distribuição EZComp" width={300} height={300} priority />
          </div>
          <div className="hero-product hero-product-bottom">
            <Image src="/products/catalog/mlb1878062519.webp" alt="Botão de emergência EZComp" width={300} height={300} priority />
          </div>
          <div className="hero-rating"><span>Linha industrial</span><small>organizada por categoria</small></div>
        </div>
      </div>
    </section>
  );
}
