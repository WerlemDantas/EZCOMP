"use client";

import Image from "next/image";
import Link from "next/link";
import { ListChecks, MessageCircle, Search, ShieldCheck } from "lucide-react";
import { PRIMARY_NAV_LINKS, TOP_NAV_LINKS } from "../sales/data";
import { useQuote } from "../sales/QuoteContext";
import { createWhatsAppUrl } from "../../site-config";

export function SiteHeader() {
  const { itemCount } = useQuote();

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <p><ShieldCheck size={15} /> Loja especializada em componentes industriais</p>
          <nav className="top-links" aria-label="Links de atendimento">
            {TOP_NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
        </div>
      </div>

      <div className="container header-main">
        <Link className="brand-block" href="/" aria-label="EZComp — página inicial">
          <Image src="/brand/ezcomp-logo-transparent.png" alt="EZComp" width={210} height={90} priority />
        </Link>

        <form className="search-block" role="search" action="/produtos">
          <label htmlFor="site-search" className="sr-only">Buscar produtos</label>
          <Search size={20} />
          <input id="site-search" name="q" placeholder="O que você está procurando?" />
          <button type="submit">Buscar</button>
        </form>

        <div className="header-actions">
          <Link className="quote-shortcut" href="/orcamento" aria-label={`Lista com ${itemCount} itens`}>
            <span className="header-action-icon"><ListChecks size={22} /></span>
            <span><small>Minha lista</small><strong>{itemCount} item(ns)</strong></span>
          </Link>
          <a className="marketplace-shortcut" href={createWhatsAppUrl("Olá! Gostaria de falar com a equipe EZComp.")} target="_blank" rel="noreferrer"><span>Falar com a equipe</span><MessageCircle size={16} /></a>
        </div>
      </div>

      <div className="main-nav-wrap">
        <div className="container main-nav-inner">
          <nav className="main-navigation" aria-label="Navegação principal">
            {PRIMARY_NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
          <span className="nav-proof">Orçamento personalizado pelo WhatsApp</span>
        </div>
      </div>
    </header>
  );
}
