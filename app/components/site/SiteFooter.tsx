import Image from "next/image";
import Link from "next/link";
import { Globe2, Headphones, MapPin, MessageCircle, Phone } from "lucide-react";
import { CATEGORIES, PRIMARY_NAV_LINKS, TOP_NAV_LINKS } from "../sales/data";
import { CategoryIcon } from "../sales/CategoryIcon";
import { createWhatsAppUrl, SITE_COMPANY, SITE_CONTACT } from "../../site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="rodape">
      <div className="container footer-cta">
        <div><MessageCircle size={28} /><span><small>Precisa de ajuda para escolher?</small><strong>Conte seu projeto para nossa equipe.</strong></span></div>
        <a className="primary-cta" href={createWhatsAppUrl("Olá! Gostaria de falar com um especialista da EZComp.")} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="footer-logo" href="/" aria-label="EZComp — página inicial"><Image src="/brand/ezcomp-logo-transparent.png" alt="EZComp" width={190} height={82} /></Link>
          <p>Soluções para distribuição, conexão, comando e proteção de instalações elétricas.</p>
          <small className="footer-company-registration">{SITE_COMPANY.legalName}<br />CNPJ {SITE_COMPANY.taxId}</small>
          <div className="footer-proof"><Headphones size={18} /><span>Atendimento consultivo<br /><small>Orçamento personalizado</small></span></div>
        </div>
        <nav aria-label="Mapa do site"><h2>Navegação</h2>{PRIMARY_NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
        <nav aria-label="Categorias"><h2>Categorias</h2>{CATEGORIES.slice(1).map((category) => <Link key={category} href={`/produtos?categoria=${encodeURIComponent(category)}`}><CategoryIcon category={category} size={15} />{category}</Link>)}</nav>
        <nav aria-label="Atendimento">
          <h2>Atendimento</h2>
          {TOP_NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          <a href={createWhatsAppUrl("Olá! Gostaria de falar com a equipe EZComp.")} target="_blank" rel="noreferrer"><MessageCircle size={15} /> {SITE_CONTACT.whatsappDisplay}</a>
          <a href={SITE_CONTACT.phoneHref}><Phone size={15} /> {SITE_CONTACT.phoneDisplay}</a>
          <a href={SITE_CONTACT.emailHref}>{SITE_CONTACT.email}</a>
          <span><MapPin size={15} /> {SITE_CONTACT.addressLine}, {SITE_CONTACT.neighborhood}<br />{SITE_CONTACT.cityState} — CEP {SITE_CONTACT.postalCode}</span>
          <a href={SITE_CONTACT.websiteHref} target="_blank" rel="noreferrer"><Globe2 size={15} /> {SITE_CONTACT.websiteDisplay}</a>
        </nav>
      </div>
      <div className="footer-bottom"><div className="container"><span>© 2026 EZComp Componentes. Todos os direitos reservados.</span><Link href="/orcamento">Monte sua lista e solicite um orçamento</Link></div></div>
    </footer>
  );
}
