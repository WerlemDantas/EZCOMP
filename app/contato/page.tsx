import type { Metadata } from "next";
import Link from "next/link";
import { ListChecks, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "../components/site/ContactForm";
import { PageHero } from "../components/site/PageHero";
import { createWhatsAppUrl, SITE_CONTACT } from "../site-config";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contato e Orçamento de Material Elétrico",
  description: "Fale com a EZComp em Carapicuíba por WhatsApp, telefone ou e-mail para tirar dúvidas e solicitar orçamento de componentes elétricos.",
  path: "/contato",
});

export default function ContactPage() {
  return (
    <div className="inner-page">
      <PageHero eyebrow="Atendimento" title="Como podemos ajudar no seu projeto?" description="Envie sua dúvida, lista ou necessidade diretamente para o WhatsApp oficial da EZComp." />
      <main className="container content-page contact-page-layout">
        <section className="contact-info">
          <span className="eyebrow">Fale com a EZComp</span>
          <h2>Atendimento direto e objetivo</h2>
          <p>Informe o produto, a aplicação ou a especificação que procura para facilitar o atendimento.</p>
          <div className="contact-cards">
            <a href={createWhatsAppUrl("Olá! Gostaria de falar com a equipe EZComp.")} target="_blank" rel="noreferrer"><MessageCircle /><div><strong>WhatsApp</strong><small>{SITE_CONTACT.whatsappDisplay}</small></div></a>
            <a href={SITE_CONTACT.phoneHref}><Phone /><div><strong>Telefone fixo</strong><small>{SITE_CONTACT.phoneDisplay}</small></div></a>
            <a href={SITE_CONTACT.emailHref}><Mail /><div><strong>E-mail</strong><small>{SITE_CONTACT.email}</small></div></a>
            <article><MapPin /><div><strong>Endereço</strong><small>{SITE_CONTACT.addressLine}<br />{SITE_CONTACT.neighborhood}, {SITE_CONTACT.cityState}<br />CEP {SITE_CONTACT.postalCode}</small></div></article>
            <Link href="/orcamento"><ListChecks /><div><strong>Lista de orçamento</strong><small>Reúna produtos e quantidades antes de enviar</small></div></Link>
          </div>
        </section>
        <ContactForm />
      </main>
    </div>
  );
}
