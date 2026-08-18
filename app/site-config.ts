export const SITE_CONTACT = {
  whatsappDisplay: "(11) 95374-3034",
  whatsappNumber: "5511953743034",
  phoneDisplay: "(11) 4374-0863",
  phoneHref: "tel:+551143740863",
  registrationPhoneDisplay: "(11) 5374-3034",
  registrationPhoneHref: "tel:+551153743034",
  email: "contato@ezcomp.com.br",
  emailHref: "mailto:contato@ezcomp.com.br",
  websiteDisplay: "www.ezcomp.com.br",
  websiteHref: "https://www.ezcomp.com.br",
  addressLine: "Estrada Aldeinha, 1142",
  neighborhood: "Jardim Marilu",
  cityState: "Carapicuíba - SP",
  postalCode: "06343-040",
} as const;

export const SITE_COMPANY = {
  legalName: "EZCOMP LTDA - ME",
  tradeName: "Ezcomp Componentes Elétricos",
  taxId: "41.278.903/0001-16",
  foundingDate: "2021-03-19",
  foundingDateDisplay: "19 de março de 2021",
  status: "Ativa",
  primaryActivity: "Comércio varejista de material elétrico",
} as const;

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
