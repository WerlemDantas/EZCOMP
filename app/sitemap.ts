import type { MetadataRoute } from "next";
import { PRODUCTS } from "./components/sales/data";
import { absoluteUrl } from "./seo";

const LAST_MODIFIED = new Date("2026-08-24T12:00:00-03:00");

const staticPages: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/produtos", changeFrequency: "weekly", priority: 0.95 },
  { path: "/solucoes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/quem-somos", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contato", changeFrequency: "monthly", priority: 0.75 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.65 },
  { path: "/onde-comprar", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticPages.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));

  const products = PRODUCTS.map((product) => ({
    url: absoluteUrl(`/produtos/${product.id}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [absoluteUrl(product.image)],
  }));

  return [...pages, ...products];
}
