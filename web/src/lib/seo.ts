import type { Metadata } from "next";
import type { ProductLocale } from "@/content/product-locales";
import { getDictionary } from "@/lib/i18n";

export const siteUrl = new URL(
  process.env.SITE_URL?.trim() ||
    (process.env.NODE_ENV === "production" ? "https://web-lucrescente.vercel.app" : "http://localhost:3000"),
).origin;

export const searchLocales = ["pt", "en", "fr"] as const;
export type SearchParams = { searchParams: Promise<{ idioma?: string }> };

export async function searchLocale({ searchParams }: SearchParams): Promise<ProductLocale> {
  const { idioma } = await searchParams;
  return idioma === "en" || idioma === "fr" ? idioma : "pt";
}

export function searchUrl(path: string, locale: ProductLocale = "pt"): string {
  const url = new URL(path, siteUrl);
  if (locale !== "pt") url.searchParams.set("idioma", locale);
  return url.href;
}

export function searchMetadata(
  path: string,
  locale: ProductLocale,
  title: string,
  description: string,
  image?: { url: string; alt: string },
): Metadata {
  const canonical = searchUrl(path, locale);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        pt: searchUrl(path),
        en: searchUrl(path, "en"),
        fr: searchUrl(path, "fr"),
        "x-default": searchUrl(path),
      },
    },
    openGraph: {
      type: "website",
      siteName: "lucrescente",
      url: canonical,
      locale: { pt: "pt_PT", en: "en_GB", fr: "fr_FR" }[locale],
      title: `${title} · lucrescente`,
      description,
      images: [image ?? { url: "/brand/logo.png", alt: getDictionary(locale).brand.name }],
    },
  };
}
