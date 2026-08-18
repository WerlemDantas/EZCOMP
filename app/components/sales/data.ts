import type { Product, SortOption } from "./types";

export const PRIMARY_NAV_LINKS = [
  { label: "Início", href: "/" },
  { label: "Produtos", href: "/produtos" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Contato", href: "/contato" },
];

export const TOP_NAV_LINKS = [
  { label: "Como comprar", href: "/onde-comprar" },
  { label: "Dúvidas frequentes", href: "/faq" },
];

export const CATEGORIES = [
  "Todos os produtos",
  "Blocos de distribuição",
  "Plugues e tomadas industriais",
  "Conectores multipolares",
  "Prensa-cabos",
  "Comando e sinalização",
  "Outros componentes",
];

export const CATEGORY_COPY: Record<string, string> = {
  "Todos os produtos": "A linha EZComp completa em um só catálogo.",
  "Blocos de distribuição": "Organização e distribuição para painéis elétricos.",
  "Plugues e tomadas industriais": "Conexões robustas para instalações industriais.",
  "Conectores multipolares": "Conectores, miolos, soquetes e bases multipolares.",
  "Prensa-cabos": "Fixação, vedação e acabamento para passagem de cabos.",
  "Comando e sinalização": "Botoeiras, manipuladores e sinalização industrial.",
  "Outros componentes": "Itens complementares para aplicações industriais.",
};

export const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Destaques", value: "featured" },
  { label: "Nome A–Z", value: "name-asc" },
  { label: "Por categoria", value: "category-asc" },
];

const RAW_PRODUCTS: [string, string][] = [
  ["mlb2746034864","Bloco De Distribuição Modular 80a 1 Entrada 16mm² / 6 Saídas"],
  ["mlb5470002838","Bloco de Distribuição Modular 2P 125A JNG 500V para Trilho DIN"],
  ["mlb1878062519","Botão De Emergência Gira-destrava 1nf 22mm + Identificador"],
  ["mlb3158309946","Prensa Cabo 3/4 Bsp Cinza P/ Cabos 13-18mm (10 Unidades)"],
  ["mlb3022170712","Tomada De Sobrepor + Plugue 3p+t / 32a / 220v / 9h / Azul"],
  ["mlb2963854463","Tomada De Sobrepor + Plugue 2p+t / 32a / 220v / 6h / Azul"],
  ["mlb2946775691","Prensa Cabo Pg11 Preto P/ Cabos 6-10mm (10 Unidades)"],
  ["mlb2986496209","Prensa Cabo Pg16 Preto P/ Cabos 8,5-14mm (10 Unidades)"],
  ["mlb2896906115","Prensa Cabo Pg13,5 Preto P/ Cabos 7-12,5mm (10 Unidades)"],
  ["mlb2970234374","Tomada De Sobrepor + Plugue 3p+t / 32a / 380v / 6h/ Vermelho"],
  ["mlb3158227157","Prensa Cabo 1/2 Bsp Cinza P/ Cabos 8-11mm (10 Unidades)"],
  ["mlb3023648825","Tomada De Sobrepor + Plugue 2p+t / 16a / 220v / 6h / Azul"],
  ["mlb3541867103","Prensa Cabo 3/4 Bsp Preto P/ Cabos 13-18mm (10 Unidades)"],
  ["mlb3023661833","Tomada De Sobrepor + Plugue 3p+t / 16a / 220v / 9h / Azul"],
  ["mlb1939762608","Bloco De Distribuição 2 Barramentos 11 Conexões - 211"],
  ["mlb2220315415","Manipulador Joystick 2 Posições C/ Retorno 2na - Mod. Pa22"],
  ["mlb2936511291","Botoeira Pendente 2 Botões + Emergência 5a/250vca Ip65"],
  ["mlb2936650737","Botoeira Pendente 4 Botões + Emergência 5a/250vca Ip65"],
  ["mlb2617980313","Tomada Multipolar 5 Pinos (4+1) / Completa Macho - Fêmea"],
  ["mlb1991437049","Conector Multipolar 6 Polos + Terra / Completo Macho Fêmea"],
  ["mlb1938005350","Tomada Industrial Multipolar 6 Pinos + Terra / Completa"],
  ["mlb1991432433","Conector Multipolar 10 Polos + Terra / Completo Macho Fêmea"],
  ["mlb4474369790","Prensa Cabo Pg16 Cinza P/ Cabos 8,5-14mm (10 Unidades)"],
  ["mlb1928692991","Tomada Multipolar 10 Pinos + Terra / Completa Macho - Fêmea"],
  ["mlb2936723773","Botoeira Pendente 6 Botões + Emergência 5a/250vca Ip65"],
  ["mlb2986488192","Prensa Cabo Pg7 Preto P/ Cabos 3-5,5mm (10 Unidades)"],
  ["mlb1861976325","Manipulador Joystick 2 Posições C/ Retorno 2na Hb2pa22 - Bhs"],
  ["mlb3609300633","Prensa Cabo 1/4 Bsp Cinza P/ Cabos 3-6,5mm (10 Unidades)"],
  ["mlb4377929348","Prensa Cabo 1 Bsp Cinza P/ Cabos 18-25mm (10 Unidades)"],
  ["mlb1872611223","Manipulador Joystick 4 Posicões C/ Retorno 4na Hb2pa24 / Bhs"],
  ["mlb5388595974","Soquete Inserto Fêmea 6 Pinos 16a P/ Tomada Multipolar"],
  ["mlb5388672902","Soquete Inserto Macho 6 Pinos 16a P/ Tomada Multipolar"],
  ["mlb3608522231","Prensa Cabo Pg13,5 Cinza P/ Cabos 7-12,5mm (10 Unidades)"],
  ["mlb2200892190","Miolo Fêmea 24 Pinos 16a P/ Tomada Multipolar"],
  ["mlb2215708252","Bloco De Distribuição Modular 80a P/ Trilho Din"],
  ["mlb3608520585","Prensa Cabo Pg11 Cinza P/ Cabos 6-10mm (10 Unidades)"],
  ["mlb1872609715","Manipulador Joystick 4 Posicões Fixas 4na Hb2pa14 / Bhs"],
  ["mlb3541919891","Prensa Cabo 1/2 Bsp Preto P/ Cabos 8-11mm (10 Unidades)"],
  ["mlb2200815930","Miolo Macho 16 Pinos 16a P/ Tomada Multipolar"],
  ["mlb2618027761","Conector Multipolar 5 Pinos (4+1) / Completo Macho - Fêmea"],
  ["mlb1884230164","Botoeira Metálica 1 Furo 22mm / Laranja"],
  ["mlb3022037724","Plugue Industrial 3p+t / 32a / 220v / 9h / Azul - Ip44"],
  ["mlb2902207008","Caixa / Botoeira Metálica Alumínio Laranja 3 Furos 22mm Ip66"],
  ["mlb2200149835","Miolo Macho 10 Pinos 16a P/ Tomada Multipolar"],
  ["mlb5724849272","Conector Multipolar 6 Polos + Terra / Completo Macho Fêmea"],
  ["mlb1930735745","Tomada Industrial Multipolar 10 Pinos + Terra / Completa"],
  ["mlb2200859897","Miolo Macho 24 Pinos 16a P/ Tomada Multipolar"],
  ["mlb2975823477","Plugue Industrial 3p+t / 16a / 220v / 9h / Azul - Ip44"],
  ["mlb2902188420","Caixa / Botoeira Metálica Alumínio Laranja 2 Furos 22mm Ip66"],
  ["mlb5746828188","Caixa / Botoeira Metálica Alumínio Laranja 1 Furo 22mm Ip66"],
  ["mlb2220313517","Manipulador Joystick 4 Posicões C/ Retorno 4na - Mod. Pa24"],
  ["mlb2200182499","Miolo Macho 6 Pinos 16a P/ Tomada Multipolar"],
  ["mlb1795030650","Caixa / Botoeira Metálica Alumínio Laranja 1 Furo 22mm Ip66"],
  ["mlb2975751839","Plugue Industrial 2p+t / 32a / 220v / 6h / Azul - Ip44"],
  ["mlb4212965985","Tomada Multipolar 6 Polos + Terra / Completa Base Alta"],
  ["mlb1873686584","Bloco De Distribuição 2 Polos/125a 11 Conexões - 211"],
  ["mlb2820897755","Tomada Multipolar 10 Pinos + Terra / Acoplador Extensão"],
  ["mlb1930693035","Tomada Multipolar 24 Pinos + Terra / Completa Macho - Fêmea"],
  ["mlb2815946636","Conector Multipolar 10 Polos + Terra / Completo - Base Alta"],
  ["mlb2200121904","Miolo Fêmea 10 Pinos 16a P/ Tomada Multipolar"],
  ["mlb2200201904","Miolo Fêmea 6 Pinos 16a P/ Tomada Multipolar"],
  ["mlb3280309160","Acoplamento Fêmea 3p+t / 32a / 380v / 6h / Vermelho - Ip44"],
  ["mlb1939745520","Bloco De Distribuição 4 Barramentos 125a 15 Conexões - 415"],
  ["mlb3023640375","Tomada De Sobrepor 3p+t / 16a / 220v / 9h / Azul - Ip44"],
  ["mlb2821023186","Tomada Multipolar 6 Pinos + Terra / Acoplador Extensão"],
  ["mlb2975572143","Plugue Industrial 3p+t / 32a / 380v / 6h / Vermelho - Ip44"],
  ["mlb5388454642","Soquete Inserto Macho 10 Pinos 16a P/ Tomada Multipolar"],
  ["mlb2120294301","Botoeira Pendente 4 Botões + Emergência"],
  ["mlb5415901418","Acoplamento Extensão + Plugue 3p+t / 32a / 220v / 9h / Azul"],
  ["mlb5388636386","Soquete Inserto Macho 16 Pinos 16a P/ Tomada Multipolar"],
  ["mlb1947006562","Tomada Multipolar 32 Pinos + Terra / Completa Macho - Fêmea"],
  ["mlb1866206565","Prensa Cabo 1/2 Bsp Cz S852ci - Steck (50 Unidades)"],
  ["mlb3505960671","Tomada Multipolar 10 Polos + Terra / Completo - Base Alta"],
  ["mlb5709727414","Tomada Multipolar 5 Pinos (4+1) / Acoplador Extensão"],
  ["mlb1887905291","Bloco De Distribuição Modular 125a P/ Trilho Din"],
  ["mlb2739839884","Conector Multipolar 6 Polos + Terra / Completo - Base Alta"],
  ["mlb2817029201","Conector Multipolar 5 Pinos (4+1) / Completo Macho Fêmea"],
  ["mlb2212496742","Tomada Multipolar 48 Pinos + Terra / Completa Macho - Fêmea"],
  ["mlb1873685474","Bloco De Distribuição 2 Polos/125a 7 Conexões - 207"],
  ["mlb4176843767","Tomada Multipolar 24 Pinos + Terra / Completa Base Alta"],
  ["mlb4226354519","Caixa / Botoeira Metálica Alumínio Laranja 3 Furos 22mm Ip66"],
  ["mlb1873416415","Botoeira Pendente 2 Botões + Emergência Cobp1 / Bhs"],
  ["mlb3995348947","Tomada Multipolar 24 Pinos + Terra / Acoplador Extensão"],
  ["mlb5388455920","Soquete Inserto Macho 24 Pinos 16a P/ Tomada Multipolar"],
  ["mlb2748024648","Botoeira Pendente 4 Botões + Emergência 5a/250v Ip65"],
  ["mlb2745861742","Bloco De Distribuição 2 Barramentos 125a 7 Conexões - 207"],
  ["mlb4226354903","Caixa / Botoeira Metálica Alumínio Laranja 2 Furos 22mm Ip66"],
  ["mlb1991434998","Conector Multipolar 24 Polos + Terra / Completo Macho Fêmea"],
  ["mlb5415783260","Acoplamento Extensão + Plugue 2p+t / 16a / 220v / 6h / Azul"],
  ["mlb5415874930","Acoplamento Extensão + Plugue 2p+t / 32a / 220v / 6h / Azul"],
  ["mlb4149068867","Prensa Cabo 3/4 Bsp Cinza P/ Cabos 13-18mm (50 Unidades)"],
  ["mlb1878607391","Prensa Cabo Pg13,5 Cinza / Bhs (50 Unidades)"],
  ["mlb1939717837","Bloco De Distribuição Modular 250a P/ Trilho Din"],
  ["mlb1939710053","Bloco De Distribuição Modular 160a P/ Trilho Din"],
  ["mlb1874297185","Bloco De Distribuição Modular 250a P/ Trilho Din"],
  ["mlb4213058343","Tomada Multipolar 6 Pinos + Terra / Acoplador Extensão"],
  ["mlb2675797946","Bloco De Distribuição Modular 400a P/ Trilho Din"],
  ["mlb3443844644","Tomada De Sobrepor 2p+t / 32a / 380v / 9h / Vermelha - Ip44"],
  ["mlb1878589502","Prensa Cabo Pg7 Cinza / Bhs (50 Unidades)"],
  ["mlb2946686467","Prensa Cabo Pg9 Cinza P/ Cabos 4,5-8mm (10 Unidades)"],
  ["mlb5388506498","Soquete Inserto Fêmea 10 Pinos 16a P/ Tomada Multipolar"],
  ["mlb1878609751","Prensa Cabo Pg16 Cinza / Bhs (50 Unidades)"],
  ["mlb1873555253","Bloco De Distribuição 4 Polos/125a 15 Conexões - 415"],
  ["mlb2975668300","Plugue Industrial 2p+t / 16a / 220v / 6h / Azul - Ip44"],
  ["mlb5709791604","Conector Multipolar 5 Pinos (4+1) / Completo Macho - Fêmea"],
  ["mlb4903527032","Acoplamento Fêmea 2p+t / 32a / 220v / 6h / Azul - Ip44"],
  ["mlb5388507666","Soquete Inserto Fêmea 24 Pinos 16a P/ Tomada Multipolar"],
  ["mlb4085284627","Prensa Cabo 1/2 Bsp Cinza P/ Cabos 8-11mm (50 Unidades)"],
  ["mlb2063265886","Prensa Cabo Pg13,5 Preto / Bhs (50 Unidades)"],
  ["mlb5541480556","Prensa Cabo 1/2 Bsp Preto P/ Cabos 8-11mm (50 Unidades)"],
  ["mlb2986528263","Prensa Cabo Pg16 Preto P/ Cabos 8,5-14mm (50 Unidades)"],
  ["mlb2970111632","Prensa Cabo Pg7 Cinza P/ Cabos 3-5,5mm (10 Unidades)"],
  ["mlb1878601406","Prensa Cabo Pg9 Cinza / Bhs (50 Unidades)"],
  ["mlb3853509757","Kit 5 Uni Coluna Luminosa 2 Cores Vm/vd Led 220v C/ Alarme"],
  ["mlb1878602129","Prensa Cabo Pg11 Cinza / Bhs (50 Unidades)"],
  ["mlb2946788617","Prensa Cabo Pg11 Preto P/ Cabos 6-10mm (50 Unidades)"],
  ["mlb4084307219","Acoplamento Extensão + Plugue 3p+t / 16a / 220v / 9h / Azul"],
  ["mlb5541442484","Prensa Cabo 1/2 Bsp Preto P/ Cabos 8-11mm (100 Unidades)"],
  ["mlb4149015119","Prensa Cabo 1/2 Bsp Cinza P/ Cabos 8-11mm (100 Unidades)"],
  ["mlb4051642622","Base Alta Trava Lateral 24 Pinos P/ Tomada Multipolar"],
  ["mlb5263091826","Kit Miolo Macho / Fêmea 24 Pinos 16a P/ Tomada Multipolar"],
  ["mlb4693012931","Kit Tomada Multipolar 10 Polos"],
  ["mlb6038417276","Caixa / Botoeira Metálica Alumínio Lj 2 Furos 22mm Kit 35un"],
  ["mlb3023503398","Tomada De Sobrepor 2p+t / 16a / 220v / 6h / Azul - Ip44"],
  ["mlb1861992249","Manipulador Joystick 2 Posições Fixas 2na Hb2pa12 / Bhs"],
];

function categorizeProduct(name: string): string {
  const normalized = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (normalized.includes("prensa cabo")) return "Prensa-cabos";
  if (normalized.includes("bloco de distribuicao")) return "Blocos de distribuição";
  if (/botoeira|manipulador|coluna luminosa|botao de emergencia/.test(normalized)) return "Comando e sinalização";
  if (/multipolar|miolo|soquete inserto|base alta/.test(normalized)) return "Conectores multipolares";
  if (/plugue industrial|tomada de sobrepor|acoplamento/.test(normalized)) return "Plugues e tomadas industriais";
  return "Outros componentes";
}

function createProductSlug(name: string, index: number): string {
  const slug = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);

  return `${slug}-${String(index + 1).padStart(3, "0")}`;
}

export const PRODUCTS: Product[] = RAW_PRODUCTS.map(([imageId, name], index) => ({
  id: createProductSlug(name, index),
  name,
  category: categorizeProduct(name),
  image: `/products/catalog/${imageId}.webp`,
  highlight: index < 8,
}));

export const BRAND = { short: "EZCOMP", subtitle: "componentes industriais" };
