import type { Product, SortOption } from "./types";

export function normalizeText(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function filterProducts(products: Product[], searchTerm: string, selectedCategory: string): Product[] {
  const normalizedSearch = normalizeText(searchTerm);
  return products.filter((product) => {
    const matchesCategory = selectedCategory === "Todos os produtos" || product.category === selectedCategory;
    const matchesSearch = !normalizedSearch || normalizeText(`${product.name} ${product.category}`).includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products];
  if (sortBy === "name-asc") return sorted.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  if (sortBy === "category-asc") return sorted.sort((a, b) => a.category.localeCompare(b.category, "pt-BR") || a.name.localeCompare(b.name, "pt-BR"));
  return sorted;
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "Blocos de distribuição": "Solução para organizar e distribuir circuitos em painéis e instalações elétricas.",
  "Plugues e tomadas industriais": "Conexão robusta para aplicações industriais em diferentes correntes e tensões.",
  "Conectores multipolares": "Conjunto modular para conexões elétricas multipolares práticas e organizadas.",
  "Prensa-cabos": "Componente para fixação, vedação e acabamento da passagem de cabos.",
  "Comando e sinalização": "Componente para operação, acionamento ou sinalização de máquinas e painéis.",
  "Outros componentes": "Componente selecionado para aplicações elétricas e industriais.",
};

export function getProductDescription(product: Product): string {
  return CATEGORY_DESCRIPTIONS[product.category] ?? CATEGORY_DESCRIPTIONS["Outros componentes"];
}
