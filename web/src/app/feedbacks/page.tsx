import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { products } from "@/data/catalog";
import { getTestimonialCopy, getTestimonialDate, testimonials, type Testimonial } from "@/data/testimonials";
import { getProductCopy, type ProductLocale } from "@/content/product-locales";
import { LinkButton } from "@/components/ui/button";
import { Label } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "feedbacks",
  robots: { index: true },
};

const archiveCopy = {
  pt: { folders: "pastas por produto", all: "ver todos", recent: "feedbacks recentes", archive: "todos os feedbacks", count: (n: number) => `${n} feedback${n === 1 ? "" : "s"}` },
  en: { folders: "folders by product", all: "see all", recent: "recent feedback", archive: "all feedback", count: (n: number) => `${n} review${n === 1 ? "" : "s"}` },
  fr: { folders: "dossiers par produit", all: "voir tous les avis", recent: "avis récents", archive: "tous les avis", count: (n: number) => `${n} avis` },
};

const reviewsByDate = [...testimonials].sort((a, b) => b.year - a.year || b.month - a.month);
const reviewedProducts = products.filter((product) =>
  reviewsByDate.some((review) => review.productSlugs.includes(product.slug)),
);

function TestimonialCard({ item, locale }: { item: Testimonial; locale: ProductLocale }) {
  const copy = getTestimonialCopy(item, locale);
  const { stars } = item;
  const month = String(item.month).padStart(2, "0");

  return (
    <figure className="card-brand flex flex-col gap-4 p-6">
      {stars ? <p role="img" aria-label={`${stars}/5`} className="tracking-wide text-clay">{"★".repeat(stars)}</p> : null}
      <blockquote className="whitespace-pre-line font-display text-[1.1rem] leading-snug text-forest">
        {item.verbatim === false ? copy.quote : `“${copy.quote}”`}
      </blockquote>
      <figcaption className="text-sm text-ink/75">
        <p className="font-medium">{copy.product}</p>
        <time dateTime={`${item.year}-${month}`}>{getTestimonialDate(item, locale)}</time>
      </figcaption>
    </figure>
  );
}

export default async function FeedbacksPage({ searchParams }: { searchParams: Promise<{ idioma?: string; produto?: string }> }) {
  const { idioma, produto } = await searchParams;
  const locale: ProductLocale = idioma === "en" || idioma === "fr" ? idioma : "pt";
  const t = getDictionary(locale);
  const copy = archiveCopy[locale];
  const folders = reviewedProducts.map((product) => ({
    slug: product.slug,
    name: getProductCopy(product.slug, locale, { name: product.name }).name,
    reviews: reviewsByDate.filter((review) => review.productSlugs.includes(product.slug)),
  })).sort((a, b) => a.name.localeCompare(b.name, locale));
  const folder = folders.find((entry) => entry.slug === produto);
  const all = produto === "todos";
  const visible = folder?.reviews ?? (all ? reviewsByDate : reviewsByDate.slice(0, 3));

  function archiveLink(slug: string) {
    const params = new URLSearchParams({ produto: slug });
    if (locale !== "pt") params.set("idioma", locale);
    return `/feedbacks?${params}#arquivo`;
  }

  return (
    <article className="container-brand section-gap">
      <header className="max-w-3xl">
        <Label>{t.home.testimonialsLabel}</Label>
        <h1 data-fit-line className="mt-4 text-h1 text-forest lowercase">{t.home.testimonialsTitle}</h1>
        <p className="mt-6 text-body-lg measure">{t.home.testimonialsSubtitle}</p>
      </header>

      <nav aria-labelledby="pastas-feedbacks" className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 id="pastas-feedbacks" className="text-h3 text-forest">{copy.folders}</h2>
          <LinkButton href={archiveLink("todos")} aria-current={all ? "page" : undefined}>{copy.all}</LinkButton>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {folders.map(({ slug, name, reviews }) => (
            <li key={slug}>
              <Link
                href={archiveLink(slug)}
                aria-current={folder?.slug === slug ? "page" : undefined}
                className="card-brand flex min-h-20 items-center gap-3 px-4 py-3 hover:border-forest aria-[current=page]:border-forest aria-[current=page]:bg-forest/5"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5 shrink-0 text-moss">
                  <path d="M3 19V6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11H3Z" strokeLinejoin="round" />
                </svg>
                <span className="min-w-0">
                  <span className="block font-medium text-forest">{name}</span>
                  <span className="text-sm text-ink/70">{copy.count(reviews.length)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section id="arquivo" aria-labelledby="arquivo-titulo" className="mt-12 scroll-mt-24">
        <h2 id="arquivo-titulo" className="mb-5 text-h3 text-forest">{folder?.name ?? (all ? copy.archive : copy.recent)}</h2>
        <ul className="columns-1 gap-5 md:columns-2 xl:columns-3">
          {visible.map((item) => (
            <li key={item.id} className="mb-5 break-inside-avoid">
              <TestimonialCard item={item} locale={locale} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
