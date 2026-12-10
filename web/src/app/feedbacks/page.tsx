import { searchLocale, searchMetadata, type SearchParams } from "@/lib/seo";
import { getDictionary } from "@/lib/i18n";
import { products } from "@/data/catalog";
import { getTestimonialCopy, getTestimonialDate, testimonials, type Testimonial } from "@/data/testimonials";
import { getProductCopy, type ProductLocale } from "@/content/product-locales";
import { FeedbackFilter } from "./feedback-filter";
import { Label } from "@/components/ui/typography";

export async function generateMetadata(props: SearchParams) {
  const locale = await searchLocale(props);
  const d = getDictionary(locale);
  return searchMetadata("/feedbacks", locale, d.home.testimonialsTitle, d.home.testimonialsSubtitle);
}

const archiveTitle = { pt: "todos os feedbacks", en: "all feedback", fr: "tous les avis" };

const reviewsByDate = [...testimonials].sort((a, b) => b.year - a.year || b.month - a.month);
const reviewedProducts = products.filter((product) =>
  reviewsByDate.some((review) => review.productSlugs.includes(product.slug)),
);

function TestimonialCard({ item, locale, showProduct }: { item: Testimonial; locale: ProductLocale; showProduct: boolean }) {
  const copy = getTestimonialCopy(item, locale);
  const { stars } = item;
  const month = String(item.month).padStart(2, "0");

  return (
    <figure className="card-brand flex flex-col gap-3 p-5">
      {stars ? <p role="img" aria-label={`${stars}/5`} className="tracking-wide text-clay">{"★".repeat(stars)}<span className="opacity-35">{"★".repeat(5 - stars)}</span></p> : null}
      <blockquote className="whitespace-pre-line font-display text-[1.1rem] leading-snug text-forest">
        {item.verbatim === false ? copy.quote : `“${copy.quote}”`}
      </blockquote>
      <figcaption className="text-sm text-ink/75">
        {showProduct ? <p className="font-medium">{copy.product}</p> : null}
        <time dateTime={`${item.year}-${month}`}>{getTestimonialDate(item, locale)}</time>
      </figcaption>
    </figure>
  );
}

export default async function FeedbacksPage({ searchParams }: { searchParams: Promise<{ idioma?: string; produto?: string }> }) {
  const { idioma, produto } = await searchParams;
  const locale: ProductLocale = idioma === "en" || idioma === "fr" ? idioma : "pt";
  const t = getDictionary(locale);
  const folders = reviewedProducts.map((product) => ({
    slug: product.slug,
    name: getProductCopy(product.slug, locale, { name: product.name }).name,
    reviews: reviewsByDate.filter((review) => review.productSlugs.includes(product.slug)),
  })).sort((a, b) => a.name.localeCompare(b.name, locale));
  const folder = folders.find((entry) => entry.slug === produto);
  const visible = folder?.reviews ?? reviewsByDate;
  const options = [
    { key: "", label: archiveTitle[locale], count: reviewsByDate.length },
    ...folders.map(({ slug, name, reviews }) => ({ key: slug, label: name, count: reviews.length })),
  ];

  return (
    <article className="container-brand section-gap">
      <header className="max-w-3xl">
        <Label>{t.home.testimonialsLabel}</Label>
        <h1 data-fit-line className="mt-4 text-h1 text-forest lowercase">{t.home.testimonialsTitle}</h1>
        <p className="mt-6 text-body-lg measure">{t.home.testimonialsSubtitle}</p>
      </header>

      <FeedbackFilter options={options} active={folder?.slug ?? ""} locale={locale} />

      <section id="arquivo" aria-labelledby="arquivo-titulo" className="mt-12 scroll-mt-24">
        <h2 id="arquivo-titulo" className="mb-5 text-h3 text-forest">{folder?.name ?? archiveTitle[locale]}</h2>
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item) => (
            <li key={item.id} className="break-inside-avoid pb-4">
              <TestimonialCard item={item} locale={locale} showProduct={!folder} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
