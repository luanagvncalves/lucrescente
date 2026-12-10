import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { getIngredientBySlug, getIngredients, getProductsForIngredient } from "@/lib/catalog";
import { getIngredientCategoryName, getIngredientCopy } from "@/content/ingredient-locales";
import { searchLocale, searchMetadata } from "@/lib/seo";
import { getProductCopy, type ProductLocale } from "@/content/product-locales";
import { ProductImage } from "@/components/ui/product-image";
import { alphabetical } from "@/lib/alphabetical";
import { ingredientIdentity } from "@/content/ingredient-identity";

export const revalidate = 300;
type Params = { params: Promise<{ slug: string }>; searchParams: Promise<{ idioma?: string }> };
export async function generateStaticParams() {
  const list = await getIngredients();
  return list.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata(props: Params): Promise<Metadata> {
  const { slug } = await props.params;
  const locale = await searchLocale(props);
  const ingredient = await getIngredientBySlug(slug);
  if (!ingredient) return {};
  const copy = getIngredientCopy(slug, locale, ingredient);
  const description = copy.origin?.split(/(?<=\.)\s/)[0]
    || getIngredientCategoryName(ingredient.category, locale, ingredient.category);
  return searchMetadata(`/ingredientes/${ingredient.slug}`, locale, copy.name, description);
}

export default async function IngredientPage({ params, searchParams }: Params) {
  const { slug } = await params;
  const { idioma } = await searchParams;
  const locale: ProductLocale = idioma === "en" || idioma === "fr" ? idioma : "pt";
  const dict = getDictionary(locale);
  const ingredient = await getIngredientBySlug(slug);
  if (!ingredient) notFound();
  const products = alphabetical(await getProductsForIngredient(slug), (p) => getProductCopy(p.slug, locale, { name: p.name }).name, locale);
  const s = dict.ingredients.sections;
  const copy = getIngredientCopy(slug, locale, ingredient);
  const scientificName = (ingredient.scientific_name ?? "")
    .replace("(folhas e ramos)", locale === "en" ? "(leaves and twigs)" : locale === "fr" ? "(feuilles et rameaux)" : "(folhas e ramos)")
    .replace("(soja)", locale === "en" ? "(soy)" : "(soja)")
    .replace("(sementes)", locale === "en" ? "(seeds)" : locale === "fr" ? "(graines)" : "(sementes)")
    .trim().replace(/[.]+$/, "");
  const categoryLabel = getIngredientCategoryName(ingredient.category, locale, ingredient.category);
  const query = locale === "pt" ? "" : `?idioma=${locale}`;
  const identity = ingredientIdentity[slug];
  const originText = identity?.origin[locale] ?? ({ pt: "país de produção por confirmar", en: "country of production to be confirmed", fr: "pays de production à confirmer" }[locale]);
  const inciText = identity?.inci || ({ pt: "designação por confirmar", en: "name to be confirmed", fr: "dénomination à confirmer" }[locale]);
  return (
    <article className="container-brand pt-8 md:pt-12">
      <nav aria-label={dict.nav.breadcrumb} className="text-[0.85rem] text-ink/70">
        <Link href={`/ingredientes${query}`} className="inline-flex min-h-11 items-center hover:underline underline-offset-4">{dict.nav.ingredients}</Link>
        <span className="mx-2">/</span><span className="lowercase">{categoryLabel}</span>
      </nav>
      <header className="mt-4">
        <h1 className="text-h2 text-forest">{copy.name}</h1>
        {scientificName ? <p className="mt-3 font-display text-[1.5rem] italic text-clay">{scientificName}</p> : null}
      </header>
      <div className="mt-8 grid divide-forest/20 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:divide-x">
        <section aria-label={s.origin + " / INCI"} className="min-w-0 py-5 md:pr-6">
          <div aria-labelledby="sec-origem">
            <h2 id="sec-origem" className="text-h3 text-forest lowercase">{s.origin}</h2>
            <p className="mt-2 text-[1rem] leading-relaxed text-ink/85">{originText}</p>
          </div>
          <div aria-labelledby="sec-inci" className="mt-5">
            <h2 id="sec-inci" className="text-h3 text-forest">INCI</h2>
            <p className="mt-2 break-words text-[1rem] leading-relaxed text-ink/85">{inciText}</p>
          </div>
        </section>
        {copy.origin || copy.properties ? (
          <section aria-labelledby={copy.properties ? "sec-propriedades" : undefined} className="min-w-0 py-5 md:pl-6">
            {copy.origin ? <p className="text-[1rem] leading-relaxed text-ink/85">{copy.origin}</p> : null}
            {copy.properties ? (
              <>
                <h2 id="sec-propriedades" className={`text-h3 text-forest lowercase${copy.origin ? " mt-5" : ""}`}>{s.properties}</h2>
                <p className="mt-3 text-[1rem] leading-relaxed text-ink/85">{copy.properties}</p>
              </>
            ) : null}
          </section>
        ) : null}
      </div>
      {products.length ? (
        <section aria-labelledby="usados" className="mt-8">
          <h2 id="usados" className="text-h3 text-forest lowercase">{dict.products.usedInTitle}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => {
              const name = getProductCopy(product.slug, locale, { name: product.name }).name;
              const image = product.images[0];
              const alternateImage = product.images.find((photo) => photo.path !== image?.path);
              return (
                <li key={product.slug} className="max-w-[260px]">
                  <Link href={`/produtos/${product.slug}${query}`} className="group block focus-visible:outline-offset-4">
                    <ProductImage
                      image={image}
                      alternateImage={alternateImage}
                      ratio="square"
                      fallbackLabel={name}
                      locale={locale}
                      sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw"
                      className="shadow-[0_3px_6px_rgb(34_57_37_/_0.16),0_12px_22px_rgb(34_57_37_/_0.14)]"
                    />
                    <div className="mt-3 flex items-start justify-between gap-3 text-forest">
                      <h3 className="font-display text-[1.25rem] leading-tight lowercase group-hover:underline underline-offset-4">{name}</h3>
                      <span aria-hidden="true" className="text-moss">→</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
      <Link href={`/ingredientes${query}`} className="mt-6 inline-flex min-h-11 items-center font-ui text-[0.92rem] font-medium text-moss hover:underline underline-offset-4">{dict.ingredients.backToIndex}</Link>
    </article>
  );
}
