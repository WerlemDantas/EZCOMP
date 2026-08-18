import { createWhatsAppUrl, SITE_CONTACT } from "../../site-config";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={createWhatsAppUrl("Olá! Gostaria de falar com a equipe EZComp.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`Falar com a EZComp pelo WhatsApp ${SITE_CONTACT.whatsappDisplay}`}
      title="Falar com a EZComp pelo WhatsApp"
    >
      <WhatsAppIcon size={29} />
      <span>Fale conosco</span>
    </a>
  );
}
