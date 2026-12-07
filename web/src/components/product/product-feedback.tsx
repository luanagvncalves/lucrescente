import Link from "next/link";
import { getTestimonialCopy, getTestimonialDate, testimonials } from "@/data/testimonials";
import { productFeedbackCopy } from "@/content/product-feedback";
import type { ProductLocale } from "@/content/product-locales";
import { ProductContact } from "./product-contact";

export function ProductFeedback({ slug, name, locale }: { slug: string; name: string; locale: ProductLocale }) {
  const copy = productFeedbackCopy[locale];
  const items = testimonials.filter((item) => item.productSlugs.includes(slug));
  const [first] = items.sort((a, b) => b.year - a.year || b.month - a.month);

  const archiveParams = new URLSearchParams({ produto: slug });
  if (locale !== "pt") archiveParams.set("idioma", locale);

  function renderFeedback(item: (typeof items)[number]) {
    const { quote, product } = getTestimonialCopy(item, locale);
    const date = getTestimonialDate(item, locale);
    return (
      <figure key={item.id} className="space-y-2 break-words">
        <p role="img" aria-label={`${item.stars}/5`} className="tracking-wide text-clay">{"★".repeat(item.stars)}<span className="opacity-35">{"★".repeat(5 - item.stars)}</span></p>
        <blockquote className="whitespace-pre-line text-[0.95rem] leading-relaxed text-ink/85">
          {item.verbatim === false ? quote : `“${quote}”`}
        </blockquote>
        <figcaption className="text-sm text-ink/70">{product} · {date}</figcaption>
      </figure>
    );
  }

  return (
    <section aria-labelledby="product-feedback-heading" className="card-brand min-w-0 space-y-4 p-5 sm:p-6">
      <h2 id="product-feedback-heading" className="text-h3 text-forest">{copy.title}</h2>
      {first ? renderFeedback(first) : <p className="text-sm text-ink/75">{copy.empty}</p>}
      {items.length > 1 ? (
        <div className="border-t border-moss/25 pt-2">
          <Link href={"/feedbacks?" + archiveParams + "#arquivo"} className="inline-flex min-h-11 items-center text-sm font-medium text-forest underline underline-offset-4">
            {{ pt: "ver mais feedbacks", en: "see more feedback", fr: "voir plus d’avis" }[locale]}
          </Link>
        </div>
      ) : null}
      <ProductContact productName={name} locale={locale} purpose="feedback" className="min-h-11 whitespace-normal" />
    </section>
  );
}
