import type { Metadata } from "next";
import { searchLocale, searchMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { eventOrders, eventPageCopy, keepsakeOrders, keepsakesEvent } from "@/data/events";
import { EventGallery } from "@/components/ui/event-gallery";
import { ProductContact } from "@/components/product/product-contact";
import { AnchorButton } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ idioma?: string; conjunto?: string }> };
const eventProfiles = [...eventOrders, ...keepsakeOrders];

export function generateStaticParams() { return [...eventProfiles, keepsakesEvent].map(({ slug }) => ({ slug })); }
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const locale = await searchLocale(props);
  const event = slug === keepsakesEvent.slug ? keepsakesEvent : eventProfiles.find(order => order.slug === slug);
  if (!event) return {};
  const photo = "photo" in event ? event.photo : event.photos[0];
  const copy = event.copy[locale];
  return searchMetadata(`/eventos/${slug}`, locale, copy.title, copy.intro, {
    url: `/images/eventos/${photo}.jpg`,
    alt: copy.alt,
  });
}

export default async function EventOrderPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { idioma, conjunto } = await searchParams;
  const locale = idioma === "en" || idioma === "fr" ? idioma : "pt";
  const isKeepsakes = slug === keepsakesEvent.slug;
  const query = locale === "pt" ? "" : `?idioma=${locale}`;
  const previousSelection = isKeepsakes && keepsakeOrders.find(order => order.selection === conjunto);
  if (previousSelection) permanentRedirect(`/eventos/${previousSelection.slug}${query}`);
  const event = eventProfiles.find(order => order.slug === slug);
  if (!event && !isKeepsakes) notFound();
  const copy = event?.copy[locale], page = eventPageCopy[locale], t = getDictionary(locale);
  const hubCopy = keepsakesEvent.copy[locale];
  const isKeepsakeProfile = event && "selection" in event;
  const orderName = isKeepsakeProfile && copy ? `${hubCopy.title} · ${copy.title}` : copy?.title;
  const backPath = isKeepsakeProfile ? `/eventos/${keepsakesEvent.slug}` : "/eventos";
  const backLabel = isKeepsakeProfile ? page.backToKeepsakes : page.back;
  return <article className="container-brand py-10 md:py-12">
    <Link href={`${backPath}${query}`} className="inline-flex min-h-11 items-center text-moss hover:underline underline-offset-4">← {backLabel}</Link>
    {isKeepsakes ? (
      <section className="mt-6">
        <h1 className="text-h1 text-forest lowercase">{hubCopy.title}</h1>
        <p className="mt-4 text-body-lg">{hubCopy.intro}</p>
        <ul className="mt-6 grid max-w-2xl grid-cols-2 gap-4 sm:gap-6">
          {keepsakeOrders.map((order) => {
            const option = order.copy[locale];
            return (
              <li key={order.slug} className="min-w-0">
                <Link
                  href={`/eventos/${order.slug}${query}`}
                  className="card-brand group flex h-full flex-col overflow-hidden bg-white"
                >
                  <div className="relative aspect-square">
                    <Image src={`/images/eventos/${order.photos[0]}.jpg`} alt={option.alt} fill sizes="(min-width:768px) 320px, 50vw" className="object-cover" />
                    <Image
                      src={`/images/eventos/${order.photos[1]}.jpg`}
                      alt=""
                      fill
                      sizes="(min-width:768px) 320px, 50vw"
                      className="pointer-events-none object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    />
                  </div>
                  <span className="flex flex-1 items-center justify-center bg-white p-3 text-center font-display text-lg leading-tight text-forest">{option.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    ) : null}
    {event && copy && orderName ? <div id="galeria" className="mt-6 grid scroll-mt-24 items-start gap-8 md:grid-cols-[minmax(0,min(50%,60vh))_minmax(0,1fr)]" data-event-order>
      <EventGallery key={event.slug} photos={[...event.photos]} alt={copy.alt} locale={locale} />
      <div className="min-w-0 md:pt-3">
        <h1 className="text-h1 text-forest lowercase">{copy.title}</h1>
        <p className="mt-5 text-body-lg measure">{copy.intro}</p>
        <p className="mt-6 text-body-lg measure">{copy.description}</p>
        <section className="mt-8 border-t border-moss/25 pt-6">
          <h2 data-wrap-heading className="text-h3 text-forest lowercase">{page.plan}</h2>
          <p className="mt-4 text-body-lg measure">{copy.details}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <AnchorButton href={`${t.brand.whatsapp}?text=${encodeURIComponent(t.products.orderMessage(orderName))}`} target="_blank" rel="noreferrer">{t.products.talkToUs}</AnchorButton>
            <ProductContact productName={orderName} locale={locale} className="min-h-11" />
          </div>
        </section>
      </div>
    </div> : null}
  </article>;
}
