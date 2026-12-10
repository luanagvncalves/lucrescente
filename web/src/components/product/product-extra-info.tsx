import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import type { Product } from "@/lib/types";
import type { ProductLocale } from "@/content/product-locales";
import { isSkinSafe } from "@/content/skin-safe-locales";
import { faqHref, type FaqAnchor } from "@/content/faq-anchors";

/**
 * Every extra claim on a product page, in one row of boxes shaped exactly like
 * the format pills in the panel below: same height, same radius, same type.
 *
 * Each box is a link to the question that explains it on the FAQ page, which
 * arrives with that answer already open. The claims used to carry their own
 * text — some as panels that opened in place, most with nothing behind them at
 * all — so the same explanation lived in two places and only one of them was
 * findable by search or by someone who had not thought to click a green pill.
 *
 * Which question each box points at is named in `faq-anchors.ts`; this file
 * never spells out a position in the FAQ.
 *
 * `sage` is the brand's own green, sampled from the logotype. White on it
 * measures 6.79:1, well past the 4.5:1 that text this size needs.
 */

const topics = {
  pt: { skin: "pele", bleached: "cabelos descolorados", treated: "cabelos com tratamento", children: "bebés e crianças", sensitive: "pele/couro cabeludo sensíveis", suitable: "seguro para" },
  en: { skin: "skin", bleached: "bleached hair", treated: "treated hair", children: "babies and children", sensitive: "sensitive skin/scalp", suitable: "safe for" },
  fr: { skin: "peau", bleached: "cheveux décolorés", treated: "cheveux traités", children: "bébés et enfants", sensitive: "peaux/cuirs chevelus sensibles", suitable: "convient pour" },
};

const BOX =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-sage bg-sage px-4 py-2 font-ui text-[0.92rem] font-medium text-white transition-colors hover:border-forest hover:bg-forest";

export function ProductExtraInfo({ product, locale = "pt" }: { product: Product; locale?: ProductLocale }) {
  const t = getDictionary(locale);
  const query = locale === "pt" ? "" : `?idioma=${locale}`;

  const topic = topics[locale];
  const claims: { label: string; anchor?: FaqAnchor; suitable?: boolean; mark?: "!" }[] = [];

  if (product.is_deodorant) {
    // all three are answered by the same question, which is the one that says
    // the deodorants have neither aluminium nor alcohol
    claims.push(
      { label: t.productInfo.notAntiperspirant, anchor: "desodorizantes-antitranspirantes" },
      { label: t.productInfo.aluminiumFree, anchor: "desodorizantes-antitranspirantes" },
      { label: t.productInfo.alcoholFree, anchor: "desodorizantes-antitranspirantes" },
    );
  }
  // every product can be adapted to what someone needs, not only the deodorants
  claims.push({ label: t.productInfo.customisable, anchor: "produto-personalizado" });

  if (product.slug === "vela-colorida") {
    claims.push({ label: topic.skin, anchor: "usar-na-pele", suitable: false });
  } else if (product.category.slug !== "champos" && isSkinSafe(product.slug, product.category.slug)) {
    // one answer for every product now: the shampoos' own question, about
    // doubling as a body wash, was folded into it
    claims.push({ label: topic.skin, anchor: "usar-na-pele", suitable: true });
  }

  if (product.category.slug === "champos") {
    claims.push({ label: topic.bleached, suitable: false }, { label: topic.treated, suitable: true });
    if (product.slug === "champo-neutro-para-criancas") {
      claims.push({ label: topic.children, suitable: true }, { label: topic.sensitive, suitable: true });
    }
  }

  if (product.ingredients.some(({ slug }) => slug === "alcool-96")) {
    claims.push({ label: t.products.flammable, mark: "!" });
  }

  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {claims.map(({ label, anchor, suitable, mark }) => {
        const content = mark ? (
          <>
            <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full border border-current leading-none">{mark}</span>
            {label}
          </>
        ) : suitable === undefined ? label : (
          <>
            <span aria-hidden="true" className="shrink-0 text-base leading-none">{suitable ? "✓" : "✕"}</span>
            <span><span className="sr-only">{suitable ? topic.suitable : t.products.notRecommendedFor} </span>{label}</span>
          </>
        );
        return (
          <li key={label}>
            {anchor ? <Link href={faqHref(anchor, query)} className={BOX}>{content}</Link> : <span className={BOX}>{content}</span>}
          </li>
        );
      })}
    </ul>
  );
}
