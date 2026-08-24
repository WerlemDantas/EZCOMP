import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/site/PageHero";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata({
  title: "Dúvidas sobre Componentes e Orçamentos",
  description: "Veja respostas sobre o catálogo EZComp, seleção de componentes elétricos, quantidades, atendimento e solicitação de orçamento pelo WhatsApp.",
  path: "/faq",
});

const FAQS = [
  ["O site mostra preços?", "Não. O catálogo apresenta a linha de produtos e suas especificações principais. Os valores são informados em um orçamento personalizado."],
  ["Como solicito um orçamento?", "Adicione os produtos à lista, ajuste as quantidades e prepare a mensagem pelo WhatsApp na página Minha lista."],
  ["Posso solicitar vários produtos de uma vez?", "Sim. A lista reúne quantos produtos forem necessários e envia tudo em uma única solicitação."],
  ["Como encontro um produto específico?", "Use a busca por nome e os filtros de categoria disponíveis na página Produtos."],
  ["Posso alterar a quantidade depois?", "Sim. Na lista de orçamento você pode aumentar, diminuir ou remover cada produto antes de preparar a mensagem."],
  ["Posso tirar uma dúvida técnica antes de solicitar?", "Sim. Use a página de contato e descreva a aplicação e a especificação que procura."],
];

export default function FaqPage() {
  return <div className="inner-page"><PageHero eyebrow="Central de ajuda" title="Dúvidas frequentes" description="Informações rápidas sobre catálogo, lista de produtos, orçamento e atendimento." cta={{ label: "Falar com a equipe", href: "/contato" }} /><main className="container content-page faq-page"><div className="faq-list">{FAQS.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{question}</span><b>+</b></summary><p>{answer}</p></details>)}</div><aside className="faq-aside"><span className="eyebrow">Ainda com dúvidas?</span><h2>Estamos prontos para ajudar.</h2><p>Envie o nome do produto ou conte um pouco sobre sua aplicação.</p><Link className="primary-cta" href="/contato">Entrar em contato</Link></aside></main></div>;
}
