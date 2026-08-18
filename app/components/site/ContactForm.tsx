"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { createWhatsAppUrl, SITE_CONTACT } from "../../site-config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = [
      "Olá! Gostaria de falar com a equipe EZComp.",
      `Nome: ${name}`,
      company ? `Empresa: ${company}` : "",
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
      <label>Telefone ou e-mail<input value={contact} onChange={(event) => setContact(event.target.value)} required /></label>
      <label>Como podemos ajudar?<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={6} required /></label>
      <button className="primary-cta" type="submit">Enviar mensagem pelo WhatsApp</button>
      <small>A mensagem será enviada para a EZComp no número {SITE_CONTACT.whatsappDisplay}.</small>
    </form>
  );
}
