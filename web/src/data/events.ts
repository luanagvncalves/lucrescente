import type { ProductLocale } from "@/content/product-locales";

export const eventOrders = [
  {
    slug: "crisma",
    photos: ["20250526_164056", "20250526_164106", "20250526_164453", "20250526_164609", "20250526_164747"],
    copy: {
      pt: { title: "crisma", intro: "velas personalizadas para guardar e partilhar um dia especial.", description: "estas fotografias mostram uma encomenda de velas para um crisma, em frascos de vidro com laços violeta. uma lembrança preparada para celebrar em conjunto.", details: "para falarmos da tua encomenda, diz-nos a data da celebração, a quantidade de lembranças e as tuas ideias para as cores e a apresentação. podemos partir deste exemplo e conversar sobre os detalhes do teu evento.", alt: "velas personalizadas para um crisma, em frascos de vidro com laços violeta" },
      en: { title: "confirmation", intro: "personalised candles to remember and share a special day.", description: "these photographs show a candle order for a confirmation, in glass jars with violet ribbons. keepsakes prepared for a shared celebration.", details: "tell us the celebration date, the number of keepsakes and your ideas for colours and presentation. we can use this example to discuss the details of your event.", alt: "personalised confirmation candles in glass jars with violet ribbons" },
      fr: { title: "confirmation", intro: "des bougies personnalisées pour garder et partager un jour spécial.", description: "ces photographies présentent une commande de bougies pour une confirmation, en pots de verre avec des rubans violets. des souvenirs préparés pour célébrer ensemble.", details: "indique-nous la date de la célébration, le nombre de souvenirs et tes idées de couleurs et de présentation. cet exemple peut servir de point de départ pour parler des détails de ton événement.", alt: "bougies personnalisées pour une confirmation, en pots de verre avec rubans violets" },
    },
  },
  {
    slug: "prenda-de-grupo",
    photos: ["ano-novo-capa", "20251220_145853", "20251220_150227", "20251220_150615", "20251220_150624", "20251220_150635"],
    copy: {
      pt: { title: "ano novo", intro: "um conjunto de presentes com uma intenção em comum e detalhes diferentes.", description: "nesta encomenda, as velas foram reunidas para celebrar o ano novo. flores secas, conchas e laços de várias cores dão a cada uma a sua própria combinação, mantendo uma apresentação em conjunto.", details: "conta-nos a ocasião, a data, quantas pessoas vão receber a prenda e as tuas ideias para as cores ou a mensagem. falamos contigo sobre as opções, as quantidades e os detalhes da encomenda.", alt: "velas decoradas com flores secas, conchas e laços coloridos para celebrar o ano novo" },
      en: { title: "new year", intro: "a collection of gifts with a shared intention and individual details.", description: "these candles were brought together to celebrate the new year. dried flowers, shells and colourful ribbons give each candle its own combination within a coordinated collection.", details: "tell us the occasion, date, number of recipients and your ideas for colours or a message. we will discuss the options, quantities and order details with you.", alt: "candles decorated with dried flowers, shells and colourful ribbons to celebrate the new year" },
      fr: { title: "nouvel an", intro: "un ensemble de cadeaux avec une intention commune et des détails différents.", description: "ces bougies ont été réunies pour fêter le nouvel an. fleurs séchées, coquillages et rubans colorés donnent à chacune sa propre combinaison dans un ensemble coordonné.", details: "raconte-nous l’occasion, la date, le nombre de destinataires et tes idées de couleurs ou de message. nous discuterons des options, des quantités et des détails de la commande avec toi.", alt: "bougies décorées de fleurs séchées, coquillages et rubans colorés pour fêter le nouvel an" },
    },
  },
] as const;

export const keepsakeOrders = [
  {
    slug: "lembrancas-final-ano-letivo",
    selection: "final-ano-letivo",
    photos: ["20250624_154147", "20250624_154424", "20250624_154537", "20250624_154752", "20250624_154911", "20250624_155241", "20250624_155325", "20250624_160107", "20250624_153832"],
    copy: {
      pt: { title: "final do ano letivo", intro: "velas feitas para assinalar o final do ano letivo.", description: "as fotografias mostram o conjunto de velas preparado para oferecer no fim das aulas.", details: "se queres oferecer lembranças no final do ano letivo, diz-nos a data, a quantidade e como gostarias de apresentar as velas.", alt: "velas feitas como lembranças de final de ano letivo" },
      en: { title: "end of the school year", intro: "candles made to mark the end of the school year.", description: "the photographs show the set of candles prepared as gifts for the end of the school year.", details: "if you’d like to give end-of-year keepsakes, tell us the date, quantity and how you’d like the candles presented.", alt: "candles made as end-of-school-year keepsakes" },
      fr: { title: "fin de l’année scolaire", intro: "des bougies pour marquer la fin de l’année scolaire.", description: "les photographies montrent l’ensemble de bougies préparé pour être offert à la fin des cours.", details: "si tu souhaites offrir des souvenirs de fin d’année scolaire, indique-nous la date, la quantité et la présentation que tu aimerais.", alt: "bougies réalisées comme souvenirs de fin d’année scolaire" },
    },
  },
  {
    slug: "lembrancas-abril-2024",
    selection: "abril-2024",
    photos: ["20240405_120516", "20240405_115543", "20240405_120510"],
    copy: {
      pt: { title: "abril de 2024", intro: "velas feitas para oferecer como lembrança.", description: "vê os detalhes deste conjunto nas três fotografias da galeria.", details: "conta-nos a ocasião, quantas lembranças precisas e como gostarias de as apresentar.", alt: "conjunto de velas preparado para oferecer como lembrança" },
      en: { title: "April 2024", intro: "candles made to give as keepsakes.", description: "see the details of this set in the gallery’s three photographs.", details: "tell us the occasion, how many keepsakes you need and how you’d like them presented.", alt: "set of candles prepared as keepsakes" },
      fr: { title: "avril 2024", intro: "des bougies à offrir en souvenir.", description: "découvre les détails de cet ensemble dans les trois photographies de la galerie.", details: "indique-nous l’occasion, le nombre de souvenirs souhaité et la présentation que tu aimerais.", alt: "ensemble de bougies préparé pour être offert en souvenir" },
    },
  },
] as const;

export const eventPageCopy: Record<ProductLocale, { title: string; intro: string; detail: string; back: string; backToKeepsakes: string; plan: string }> = {
  pt: { title: "eventos", intro: "encomendas maiores para aniversários, batizados, crismas e lembranças. criamos os teus presentes e detalhes para celebrar em conjunto.", detail: "escolhe uma ocasião para veres as fotografias e saberes mais sobre a encomenda.", back: "voltar aos eventos", backToKeepsakes: "voltar às lembranças", plan: "vamos preparar a tua encomenda?" },
  en: { title: "events", intro: "larger orders for birthdays, baptisms, confirmations and keepsakes. gifts and details made to celebrate together.", detail: "choose an occasion to see the photographs and learn more about the order.", back: "back to events", backToKeepsakes: "back to keepsakes", plan: "shall we plan your order?" },
  fr: { title: "événements", intro: "commandes en quantité pour anniversaires, baptêmes, confirmations et souvenirs. des cadeaux et des détails pour célébrer ensemble.", detail: "choisis une occasion pour voir les photographies et découvrir la commande.", back: "retour aux événements", backToKeepsakes: "retour aux souvenirs", plan: "préparons ta commande ?" },
};

export const keepsakesEvent = {
  slug: "lembrancas",
  photo: keepsakeOrders[0].photos[0],
  copy: {
    pt: { title: "lembranças", intro: "escolhe um conjunto para ver as fotografias.", alt: keepsakeOrders[0].copy.pt.alt },
    en: { title: "keepsakes", intro: "choose a set to see its photographs.", alt: keepsakeOrders[0].copy.en.alt },
    fr: { title: "souvenirs", intro: "choisis un ensemble pour voir ses photographies.", alt: keepsakeOrders[0].copy.fr.alt },
  },
};
