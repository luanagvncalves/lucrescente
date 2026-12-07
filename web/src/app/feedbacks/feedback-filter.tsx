"use client";

import { useRouter } from "next/navigation";
import { FilterBar, type FilterOption } from "@/components/ui/filter-bar";
import { getDictionary } from "@/lib/i18n";
import type { ProductLocale } from "@/content/product-locales";

export function FeedbackFilter({ options, active, locale }: { options: FilterOption[]; active: string; locale: ProductLocale }) {
  const router = useRouter();
  const t = getDictionary(locale);
  const label = { pt: "filtrar feedbacks por produto", en: "filter feedback by product", fr: "filtrer les avis par produit" }[locale];

  function select(key: string) {
    const params = new URLSearchParams();
    if (key) params.set("produto", key);
    if (locale !== "pt") params.set("idioma", locale);
    router.push(params.size ? `/feedbacks?${params}` : "/feedbacks", { scroll: false });
  }

  return (
    <div className="sticky top-[72px] z-30 -mx-5 mt-10 bg-white/95 px-5 py-3 backdrop-blur-sm md:-mx-8 md:px-8 xl:-mx-16 xl:px-16">
      <FilterBar ariaLabel={label} options={options} activeKey={active} onSelect={select} labels={{ previous: t.products.scrollLeft, next: t.products.scrollRight }} />
    </div>
  );
}
