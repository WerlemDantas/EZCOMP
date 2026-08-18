export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  highlight?: boolean;
};

export type SortOption = "featured" | "name-asc" | "category-asc";
