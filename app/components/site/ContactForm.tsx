"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { createWhatsAppUrl, SITE_CONTACT } from "../../site-config";

function formatCnpj(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = [
      "Olá! Gostaria de falar com a equipe EZComp.",
      `Nome: ${name}`,
      company ? `Empresa: ${company}` : "",
      cnpj ? `CNPJ: ${cnpj}` : "",
      `Contato: ${contact}`,
      `Mensagem: ${message}`,
    ].filter(Boolean).join("\n");

    window.open(
      createWhatsAppUrl(text),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Nome<input value={name} onChange={(event) => setName(event.target.value)} required /></label>
        <label>Empresa<input value={company} onChange={(event) => setCompany(event.target.value)} /></label>
      </div>
      <label>CNPJ <span className="optional-field">(opcional)</span><input value={cnpj} onChange={(event) => setCnpj(formatCnpj(event.target.value))} placeholder="00.000.000/0000-00" inputMode="numeric" autoComplete="off" pattern="\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}" title="Informe o CNPJ completo" /></label>
      <label>Telefone ou e-mail<input value={contact} onChange={(event) => setContact(event.target.value)} required /></label>
      <label>Como podemos ajudar?<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={6} required /></label>
      <button className="primary-cta" type="submit">Enviar mensagem pelo WhatsApp</button>
      <small>A mensagem será enviada para a EZComp no número {SITE_CONTACT.whatsappDisplay}.</small>
    </form>
  );
}
