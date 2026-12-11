import type { MetadataRoute } from "next";
import { getIngredients, getProducts } from "@/lib/catalog";
import { searchLocales, searchUrl } from "@/lib/seo";
import { eventOrders, keepsakeOrders, keepsakesEvent } from "@/data/events";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, ingredients] = await Promise.all([getProducts(), getIngredients()]);
  const paths = [
    "/",
    "/produtos",
    "/ingredientes",
    "/sobre",
    "/eventos",
    "/feedbacks",
    "/perguntas-frequentes",
    "/devolucoes",
    `/eventos/${keepsakesEvent.slug}`,
    ...[...eventOrders, ...keepsakeOrders].map(({ slug }) => `/eventos/${slug}`),
    ...products.map(({ slug }) => `/produtos/${slug}`),
    ...ingredients.map(({ slug }) => `/ingredientes/${slug}`),
  ];
  return paths.flatMap((path) => searchLocales.map((locale) => ({ url: searchUrl(path, locale) })));
}
