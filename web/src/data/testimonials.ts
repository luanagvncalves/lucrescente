import type { ProductLocale } from "@/content/product-locales";

/**
 * Real customer feedback for @lu.crescente, transcribed directly from
 * Jonas's own Instagram highlight screenshots (2026-09-16) plus a first pass
 * from an earlier Apify scrape. Quotes are the client's own message text
 * only — brand-authored captions/replies around each screenshot are
 * excluded, which is also why no names/handles appear here: the initials
 * the brand sometimes adds in its own caption ("a mensagem da V...") aren't
 * part of the client's words, so they're simply not carried over.
 * Some quotes are trimmed to their relevant part (the brand shortened five of
 * them on 2026-09-25) — cut down, never reworded, and the `translations` below
 * are cut to match so the three locales say the same thing.
 * `verbatim: false` entries are paraphrased — no exact wording was captured
 * for those, so they're rendered without quote marks instead of inventing a
 * fake first-person line.
 * Each published review has a confirmed product and month of publication.
 *
 * `quoteLang` is the language the client actually wrote in (pt for almost
 * all, fr for the two international orders). `translations` holds this
 * quote translated into the *other* two site locales, so every feedback is
 * readable regardless of which language a visitor picks — the client's own
 * original wording (in `quote`) is always what's shown for `quoteLang`.
 * `product` is brand-authored (not the client's words), so it only needs a
 * plain per-locale translation via `productTranslations`.
 */
export type Testimonial = {
  id: string;
  quote: string;
  quoteLang: ProductLocale;
  translations?: Partial<Record<ProductLocale, string>>;
  product: string;
  productTranslations?: Partial<Record<ProductLocale, string>>;
  stars: number;
  productSlugs: readonly [string, ...string[]];
  month: number;
  year: number;
  verbatim?: boolean;
};

export function getTestimonialCopy(item: Testimonial, locale: ProductLocale): { quote: string; product: string } {
  const quote = locale === item.quoteLang ? item.quote : (item.translations?.[locale] ?? item.quote);
  const product = locale === "pt" ? item.product : (item.productTranslations?.[locale] ?? item.product);
  return { quote, product };
}

export function getTestimonialDate(item: Testimonial, locale: ProductLocale): string {
  return new Intl.DateTimeFormat({ pt: "pt-PT", en: "en", fr: "fr" }[locale], { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(item.year, item.month - 1, 1)));
}

/**
 * Authored grouped by product, because that is how they are collected and
 * edited. What the site shows is `testimonials` below, which interleaves these
 * so two feedbacks about the same product never sit side by side.
 */
const collected: Testimonial[] = [
  {
    id: "champo-oleoso-dezembro-2025",
    productSlugs: ["champo-oleosos"],
    quote: "Já passou 1 semana desde que lavei o cabelo pela primeira vez com o champô sólido e já noto diferenças :) O meu cabelo está menos oleoso e não preciso de o lavar tão recorrentemente. O cheirinho também é incrível e acredito que o champô me vai durar bastante tempo.",
    quoteLang: "pt",
    translations: {"en":"It’s been a week since I first washed my hair with the solid shampoo and I can already see a difference :) My hair is less oily and I don’t need to wash it as often. It smells amazing too, and I think the shampoo will last me quite a while.","fr":"Ça fait une semaine que j’ai lavé mes cheveux pour la première fois avec le shampoing solide et je vois déjà la différence :) Mes cheveux sont moins gras et je n’ai pas besoin de les laver aussi souvent. Il sent aussi incroyablement bon et je pense qu’il va me durer longtemps."},
    product: "champô sólido para cabelos oleosos",
    productTranslations: {"en":"solid shampoo for oily hair","fr":"shampoing solide pour cheveux gras"},
    stars: 5,
    year: 2025,
    month: 12,
  },
  {
    id: "sabonete-rosto",
    productSlugs: ["sabonete-de-rosto"],
    quote: "Adoro o sabonete para a cara! Nota-se mesmo a diferença, deixa a cara super limpinha e muito macia, amoooooo",
    quoteLang: "pt",
    translations: {"en":"I love the face soap! You can really tell the difference, it leaves my face super clean and really soft, I loooove it.","fr":"J'adore le savon pour le visage ! On sent vraiment la différence, il laisse la peau super propre et très douce, j'aaadore."},
    product: "sabonete de rosto",
    productTranslations: {"en":"face soap","fr":"savon pour le visage"},
    stars: 5,
    year: 2025,
    month: 10,
  },
  {
    id: "champo-dermatite",
    productSlugs: ["champo-secos"],
    quote: "Comprei um champô sólido para o couro cabeludo sensível que adorei, tinha imensa dermatite e desde que o uso não voltei a ter.",
    quoteLang: "pt",
    translations: {"en":"I bought a solid shampoo for sensitive scalp that I loved, I had a lot of dermatitis and since using it I haven't had it again.","fr":"j'ai acheté un shampoing solide pour cuir chevelu sensible que j'ai adoré, j'avais beaucoup de dermatite et depuis que je l'utilise je n'en ai plus eu."},
    product: "champô sólido para cabelos secos",
    productTranslations: {"en":"solid shampoo for dry hair","fr":"shampoing solide pour cheveux secs"},
    stars: 5,
    year: 2025,
    month: 10,
  },
  {
    id: "roll-on-relax",
    productSlugs: ["roll-on-relaxamento"],
    quote: "Tenho gostado muito! O roll-on relax é incrível, relaxa mesmo muito, principalmente quando estou com ansiedade e mais nervosa.",
    quoteLang: "pt",
    translations: {"en":"I've been really enjoying it! Especially the relax roll-on, it's amazing, it really relaxes me a lot, especially when I'm anxious and more nervous.","fr":"j'aime beaucoup ! Surtout le roll-on relax, il est incroyable, il détend vraiment beaucoup, surtout quand je suis anxieuse et plus nerveuse."},
    product: "roll-on relax",
    stars: 5,
    year: 2025,
    month: 10,
  },
  {
    id: "encomenda-velas-filho",
    productSlugs: ["vela-decorada"],
    quote: "Já vi a encomenda, adorei tudo, fiquei deslumbrada com tudo e o meu filho ficou encantado com as velas. Trabalho excelente.",
    quoteLang: "pt",
    translations: {"en":"I've seen the order, I loved everything, I was amazed by it all, and my son was delighted with the candles, excellent work.","fr":"J'ai vu la commande, j'ai tout adoré, j'étais éblouie par tout et mon fils a été enchanté par les bougies, excellent travail."},
    product: "vela decorada",
    productTranslations: {"en":"decorated candle","fr":"bougie décorée"},
    stars: 5,
    year: 2025,
    month: 12,
  },
  {
    id: "champo-normal-amaciador",
    productSlugs: ["champos-para-cabelos-normais","amaciador"],
    quote: "Tenho gostado muitoo, o champô faz uma limpeza muito boa, nem sinto a necessidade de passar duas vezes como às vezes sentia antes, e o amaciador deixa o cabelo macio, gostei!",
    quoteLang: "pt",
    translations: {"en":"I’ve been liking it a looot, the shampoo cleans really well, I don’t even feel the need to wash twice like I sometimes did before, and the conditioner leaves my hair soft. I liked it!","fr":"J’aime beaucoup, le shampoing nettoie très bien, je ne ressens même plus le besoin de faire deux lavages comme parfois avant, et l’après-shampoing laisse les cheveux doux. J’ai aimé !"},
    product: "champô sólido para cabelos normais e amaciador",
    productTranslations: {"en":"solid shampoo for normal hair and conditioner","fr":"shampoing solide pour cheveux normaux et après-shampoing"},
    stars: 5,
    month: 12,
    year: 2025,
  },
  {
    id: "amaciador-suave",
    productSlugs: ["amaciador"],
    quote: "Finalmente experimentei o amaciador, gostei muito o meu cabelo ficou super suave e hidratado",
    quoteLang: "pt",
    translations: {"en":"I finally tried the conditioner, I liked it a lot, my hair felt super soft and hydrated.","fr":"j'ai enfin essayé l'après-shampoing, j'ai beaucoup aimé, mes cheveux étaient super doux et hydratés."},
    product: "amaciador",
    productTranslations: {"en":"conditioner","fr":"après-shampoing"},
    stars: 5,
    year: 2025,
    month: 10,
  },
  {
    id: "batom-herpes",
    productSlugs: ["batom-herpes"],
    quote: "O meu pai já tinha colocado um creme de farmácia e só depois é que colocou o batom mas disse que no dia seguinte já estava com crosta. Nem deu para notar que tinha alguma coisa.\nA minha mão colocou logo aos primeiros sintomas e no dia seguinte já estava a sarar. Mais uma vez nem deu para notar que tinha alguma coisa.\nAlém disso a minha mãe disse que também estava a começar a ficar com os lábios gretados e que era um ótimo hidratante.\nPor enquanto está aprovado",
    quoteLang: "pt",
    translations: {"en":"My dad had already put on a cream from the pharmacy and only then put on the lip balm, but he said it had already scabbed over by the next day. You couldn’t even tell anything had been there.\nMy mum put it on at the first signs and it was already healing the next day. Again, you couldn’t even tell anything had been there.\nMy mum also said her lips were starting to chap and that it was a great moisturiser.\nSo far, it’s approved.","fr":"Mon père avait déjà mis une crème de pharmacie avant d’appliquer le baume, mais il a dit que dès le lendemain une croûte s’était formée. On ne voyait même pas qu’il avait eu quelque chose.\nMa mère l’a appliqué dès les premiers symptômes et le lendemain ça cicatrisait déjà. Là encore, on ne voyait même pas qu’elle avait eu quelque chose.\nMa mère a aussi dit que ses lèvres commençaient à se gercer et que c’était un excellent hydratant.\nPour l’instant, c’est approuvé."},
    product: "hidratante labial em stick, para herpes",
    productTranslations: {"en":"cold sore lip balm in a stick","fr":"baume à lèvres en stick pour les boutons de fièvre"},
    stars: 5,
    year: 2026,
    month: 1,
  },
  {
    id: "batom-herpes-boiao-janeiro-2026",
    productSlugs: ["batom-herpes"],
    quote: "A minha colega adorou o boião para os herpes... Andava há dias para cicatrizar um e de repente, desde ontem, está muito melhor",
    quoteLang: "pt",
    translations: {"en":"My colleague loved the jar of cold sore balm... One had been taking days to heal, and suddenly, since yesterday, it’s much better.","fr":"Ma collègue a adoré le baume en pot pour les boutons de fièvre... Elle en avait un qui mettait des jours à cicatriser et, tout à coup, depuis hier, il va beaucoup mieux."},
    product: "hidratante labial em boião, para herpes",
    productTranslations: {"en":"cold sore lip balm in a jar","fr":"baume à lèvres en pot pour les boutons de fièvre"},
    stars: 5,
    year: 2026,
    month: 1,
  },
  {
    id: "sabonete-rosto-esfoliacao-julho-2025",
    productSlugs: ["sabonete-de-rosto"],
    quote: "Tenho a pele mesmo fofinha, a esfoliação é mesmo suave, mas faz efeito, além disso, tem um cheirinho agradável.",
    quoteLang: "pt",
    translations: {"en":"My skin feels really soft. The exfoliation is very gentle but it works, and it has a lovely scent too.","fr":"J’ai la peau toute douce. L’exfoliation est vraiment douce, mais efficace, et en plus, le savon sent bon."},
    product: "sabonete de rosto",
    productTranslations: {"en":"face soap","fr":"savon pour le visage"},
    stars: 5,
    year: 2025,
    month: 7,
  },
  {
    id: "champo-normal-suavidade-julho-2025",
    productSlugs: ["champos-para-cabelos-normais"],
    quote: "Estou obcecada. O champô é super suave e consigo ensaboar todo o meu cabelo facilmente. Sinto a minha raíz hidratada e saudável, mais brilhante e em geral mais limpa!!",
    quoteLang: "pt",
    translations: {"en":"I’m obsessed. The shampoo is super gentle and I can easily lather up all my hair. My roots feel moisturised and healthy, shinier and cleaner overall!!","fr":"Je suis accro. Le shampoing est super doux et j’arrive facilement à faire mousser toute ma chevelure. Mes racines me semblent hydratées et en bonne santé, plus brillantes et globalement plus propres !!"},
    product: "champô sólido para cabelos normais",
    productTranslations: {"en":"solid shampoo for normal hair","fr":"shampoing solide pour cheveux normaux"},
    stars: 5,
    year: 2025,
    month: 7,
  },
  {
    id: "mascara-leveza-julho-2025",
    productSlugs: ["mascara-150ml"],
    quote: "Sinto-me tão leve e o cabelo fica tão macio quando uso, torna-se um vício usar os vossos produtos!!",
    quoteLang: "pt",
    translations: {"en":"I feel so light and my hair gets so soft when I use it. Using your products is addictive!!","fr":"Je me sens tellement légère et mes cheveux sont si doux quand je l’utilise. Vos produits rendent accro !!"},
    product: "máscara capilar",
    productTranslations: {"en":"hair mask","fr":"masque capillaire"},
    stars: 5,
    year: 2025,
    month: 7,
  },
  {
    id: "mascara-inspiracao-julho-2025",
    productSlugs: ["mascara-150ml"],
    quote: "ADOREI!! Adoro uma boa marca autêntica assim como a vossa, é de facto uma inspiração.",
    quoteLang: "pt",
    translations: {"en":"I LOVED IT!! I love a good, authentic brand like yours. It really is an inspiration.","fr":"J’AI ADORÉ !! J’aime les marques authentiques comme la vôtre. C’est vraiment une source d’inspiration."},
    product: "máscara capilar",
    productTranslations: {"en":"hair mask","fr":"masque capillaire"},
    stars: 5,
    year: 2025,
    month: 7,
  },
  {
    id: "desodorizante-tea-tree-junho-2025",
    productSlugs: ["desodorizante-tea-tree-erva-principe"],
    quote: "Estou a gostar muito do desodorizante. Tem um cheirinho muito agradável e é fácil de aplicar mesmo com os dedos.",
    quoteLang: "pt",
    translations: {"en":"I’m really enjoying the deodorant. It has a lovely scent and is easy to apply, even with my fingers.","fr":"J’aime beaucoup le déodorant. Il sent très bon et s’applique facilement, même avec les doigts."},
    product: "desodorizante tea-tree/erva-príncipe",
    productTranslations: {"en":"tea tree and lemongrass deodorant","fr":"déodorant à l’arbre à thé et à la citronnelle"},
    stars: 5,
    year: 2025,
    month: 6,
  },
  {
    id: "mascara-hidratacao-junho-2025",
    productSlugs: ["mascara-150ml"],
    quote: "Estou simplesmente ENCANTADA e VICIADA!! Só me dá uma vontade enorme de só usar produtos assim naturais, é incrível. Deixa o cabelo super lisinho e hidratado.",
    quoteLang: "pt",
    translations: {"en":"I’m absolutely DELIGHTED and HOOKED!! It makes me want to use only natural products like this. It’s amazing. It leaves my hair really smooth and moisturised.","fr":"Je suis tout simplement RAVIE et ACCRO !! Ça me donne vraiment envie de n’utiliser que des produits naturels comme celui-ci. C’est incroyable. Il laisse les cheveux tout lisses et hydratés."},
    product: "máscara capilar",
    productTranslations: {"en":"hair mask","fr":"masque capillaire"},
    stars: 5,
    year: 2025,
    month: 6,
  },
  {
    id: "inalador-maio-2025",
    productSlugs: ["inalador"],
    quote: "O inalador faz milagres!",
    quoteLang: "pt",
    translations: {"en":"The inhaler works wonders!","fr":"L’inhalateur fait des merveilles !"},
    product: "inalador",
    productTranslations: {"en":"inhaler","fr":"inhalateur"},
    stars: 5,
    year: 2025,
    month: 5,
  },
  {
    id: "sabonete-rosto-hidratacao-abril-2025",
    productSlugs: ["sabonete-de-rosto"],
    quote: "Estou a usar e a adorar o sabonete! Tenho usado no rosto e pescoço e sinto que para além de limpeza, faz um ótimo trabalho de hidratação! Habitualmente quando limpo o rosto, sinto repuxar e preciso de colocar logo um creme hidratante. Ao usar este sabonete sinto que para além de super leve, a pele fica super hidratada!! Recomendo muito.",
    quoteLang: "pt",
    translations: {"en":"I’ve been using the soap and loving it! I use it on my face and neck, and I feel it does a great job of moisturising as well as cleansing. Usually when I cleanse my face, my skin feels tight and I have to put on moisturiser straight away. This soap feels really light and leaves my skin super moisturised!! I highly recommend it.","fr":"J’utilise le savon et je l’adore ! Je l’utilise sur le visage et le cou et je trouve qu’en plus de nettoyer, il hydrate très bien ! D’habitude, quand je nettoie mon visage, ma peau tiraille et je dois mettre une crème hydratante tout de suite. Ce savon est super léger et laisse la peau très bien hydratée !! Je le recommande vivement."},
    product: "sabonete de rosto",
    productTranslations: {"en":"face soap","fr":"savon pour le visage"},
    stars: 5,
    year: 2025,
    month: 4,
  },
  {
    id: "champo-aveia-abril-2025",
    productSlugs: ["champo-secos"],
    quote: "Os vossos produtos são incríveis! O champô sólido de aveia para peles atopicas é extraordinário! depois de 2 utilizações, o meu menino ficou sem caspas. é a primeira vez que um produto funciona tão bem, alem de ser natural e livre de conservantes. O que o mundo precisa!",
    quoteLang: "pt",
    translations: {"en":"Your products are incredible! The solid oat shampoo for atopic skin is extraordinary! After two uses, my little boy had no more dandruff. It’s the first time a product has worked so well, and it’s natural and preservative-free. Just what the world needs!","fr":"Vos produits sont incroyables ! Le shampoing solide à l’avoine pour peaux atopiques est extraordinaire ! Après deux utilisations, mon petit garçon n’avait plus de pellicules. C’est la première fois qu’un produit fonctionne aussi bien, et en plus il est naturel et sans conservateurs. C’est ce dont le monde a besoin !"},
    product: "champô sólido para cabelos secos",
    productTranslations: {"en":"solid shampoo for dry hair","fr":"shampoing solide pour cheveux secs"},
    stars: 5,
    year: 2025,
    month: 4,
  },
  {
    id: "roll-on-respiratorio-abril-2025",
    productSlugs: ["roll-on-sinusite"],
    quote: "Já usei o roll-on respiratório!! Já expectorei e tudo. Coloquei no peito, na base e laterais das narinas.",
    quoteLang: "pt",
    translations: {"en":"I’ve already used the respiratory roll-on!! I even coughed up some phlegm. I put it on my chest and at the base and sides of my nostrils.","fr":"J’ai déjà utilisé le roll-on respiratoire !! J’ai même expectoré. Je l’ai appliqué sur la poitrine et à la base et sur les côtés des narines."},
    product: "roll-on respiratório",
    productTranslations: {"en":"respiratory roll-on","fr":"roll-on respiratoire"},
    stars: 5,
    year: 2025,
    month: 4,
  },
  {
    id: "champo-oleoso-leve-marco-2025",
    productSlugs: ["champo-oleosos"],
    quote: "Adorei o champô! O cabelo ficou limpo e sem sensação de pesar!",
    quoteLang: "pt",
    translations: {"en":"I loved the shampoo! My hair felt clean and didn’t feel weighed down!","fr":"J’ai adoré le shampoing ! Mes cheveux étaient propres et sans sensation de lourdeur !"},
    product: "champô sólido para cabelos oleosos",
    productTranslations: {"en":"solid shampoo for oily hair","fr":"shampoing solide pour cheveux gras"},
    stars: 5,
    year: 2025,
    month: 3,
  },
  {
    id: "balsamo-sem-cor-marco-2025",
    productSlugs: ["batom-hidratante-sem-cor"],
    quote: "Adoro a hidratação que ele deixa nos lábios! Anda sempre comigo e quandi estou aflita vou logo meter e é impecável!!!",
    quoteLang: "pt",
    translations: {"en":"I love how moisturised it leaves my lips! I always carry it with me, and when I need it I put it on straight away. It’s brilliant!!!","fr":"J’adore comme il hydrate mes lèvres ! Je l’ai toujours sur moi et, dès que j’en ai besoin, je l’applique. Il est impeccable !!!"},
    product: "bálsamo labial sem cor",
    productTranslations: {"en":"lip balm without colour","fr":"baume à lèvres sans couleur"},
    stars: 5,
    year: 2025,
    month: 3,
  },
  {
    id: "vela-decorada-junho-2024",
    productSlugs: ["vela-decorada"],
    quote: "Adoro! Está linda… e perfumada de certeza!",
    quoteLang: "pt",
    translations: {"en":"I love it! It’s beautiful… and I’m sure it smells lovely!","fr":"J’adore ! Elle est magnifique… et sûrement bien parfumée !"},
    product: "vela decorada",
    productTranslations: {"en":"decorated candle","fr":"bougie décorée"},
    stars: 5,
    year: 2024,
    month: 6,
  },
  {
    id: "champo-secos-outubro-2023",
    productSlugs: ["champo-secos"],
    quote: "Gostei muito!!! O meu cabelo tem gostado bastante (e o couro cabeludo tem andado perfeito).",
    quoteLang: "pt",
    translations: {"en":"I really liked it!!! My hair has been loving it (and my scalp has been doing perfectly).","fr":"J’ai beaucoup aimé !!! Mes cheveux l’apprécient beaucoup (et mon cuir chevelu se porte à merveille)."},
    product: "champô sólido para cabelos secos",
    productTranslations: {"en":"solid shampoo for dry hair","fr":"shampoing solide pour cheveux secs"},
    stars: 0,
    year: 2023,
    month: 10,
  },
  {
    id: "desodorizante-lavanda-janeiro-2024",
    productSlugs: ["desodorizante-lavanda-palmarosa"],
    quote: "Experimentei o desodorizante e estou a adorar! Quando acabar quero amis, pois gosto da qualidade e a aceitação do meu corpo.",
    quoteLang: "pt",
    translations: {"en":"I tried the deodorant and I’m loving it! When it runs out, I want more because I like the quality and how well my body takes to it.","fr":"J’ai essayé le déodorant et j’adore ! Quand je l’aurai fini, j’en voudrai encore, car j’aime sa qualité et mon corps le tolère bien."},
    product: "desodorizante de lavanda e palmarosa",
    productTranslations: {"en":"lavender and palmarosa deodorant","fr":"déodorant à la lavande et au palmarosa"},
    stars: 0,
    year: 2024,
    month: 1,
  },
  {
    id: "sabonete-rosto-balsamo-boiao-janeiro-2024",
    productSlugs: ["sabonete-de-rosto", "batom-hidratante-sem-cor"],
    quote: "Adorei o bálsamo labial e o sabãzinho para a cara, já recomendei a várias pessoas!",
    quoteLang: "pt",
    translations: {"en":"I loved the lip balm and the little face soap. I’ve already recommended them to several people!","fr":"J’ai adoré le baume à lèvres et le petit savon pour le visage, je les ai déjà recommandés à plusieurs personnes !"},
    product: "sabonete de rosto e bálsamo labial sem cor em boião",
    productTranslations: {"en":"face soap and colourless lip balm in a pot","fr":"savon pour le visage et baume à lèvres incolore en pot"},
    stars: 0,
    year: 2024,
    month: 1,
  },
  {
    id: "balsamo-sem-cor-stick-fevereiro-2024",
    productSlugs: ["batom-hidratante-sem-cor"],
    quote: "ADOREI!!! Ponho todos os dias antes de dormir e de manhã ainda tenho. Fico com os lábios MEGA suaves até durante o dia.",
    quoteLang: "pt",
    translations: {"en":"I LOVED IT!!! I put it on every night before bed and it’s still there in the morning. My lips stay SUPER soft even during the day.","fr":"J’AI ADORÉ !!! J’en mets tous les soirs avant de dormir et le matin, j’en ai encore sur les lèvres. Mes lèvres restent SUPER douces même pendant la journée."},
    product: "bálsamo labial sem cor em stick",
    productTranslations: {"en":"colourless lip balm stick","fr":"baume à lèvres incolore en stick"},
    stars: 0,
    year: 2024,
    month: 2,
  },
  {
    id: "champo-oleosos-janeiro-2025",
    productSlugs: ["champo-oleosos"],
    quote: "Tenho gostado bastante. Já começo a sentir algumas diferenças.",
    quoteLang: "pt",
    translations: {"en":"I’ve really been liking it. I’m already starting to notice a few differences.","fr":"Je l’aime beaucoup. Je commence déjà à remarquer quelques différences."},
    product: "champô sólido para cabelos oleosos",
    productTranslations: {"en":"solid shampoo for oily hair","fr":"shampoing solide pour cheveux gras"},
    stars: 0,
    year: 2025,
    month: 1,
  },
  {
    id: "sabonete-rosto-fevereiro-2025",
    productSlugs: ["sabonete-de-rosto"],
    quote: "O sabonete de rosto para mim já é um must, gosto muito.",
    quoteLang: "pt",
    translations: {"en":"The face soap is already a must-have for me. I really like it.","fr":"Le savon pour le visage est déjà devenu un indispensable pour moi, je l’aime beaucoup."},
    product: "sabonete de rosto",
    productTranslations: {"en":"face soap","fr":"savon pour le visage"},
    stars: 0,
    year: 2025,
    month: 2,
  },
];

/**
 * The family a feedback belongs to, for spreading purposes: the first word of
 * the product, minus a plural. Grouping on the full product name is too strict
 * to be useful — "velas" and "vela personalizada" are different strings but the
 * same thing to someone reading the strip, as are five differently worded
 * shampoos — and a reader notices the family, not the exact label.
 */
function productFamily(item: Testimonial): string {
  return item.product.toLowerCase().split(/[\s,/]/)[0].replace(/s$/, "");
}

/**
 * Interleave so no two neighbours are about the same kind of product: take from
 * whichever family still has the most feedback left, skipping the one just
 * placed. Doing it here rather than by hand-ordering the list above means it
 * keeps holding as feedback is added — and it only fails to separate a family
 * that on its own accounts for more than half the list, which would be a
 * different problem.
 *
 * The longest quote is pinned last, so the strip does not open on the biggest
 * wall of text; it is also what sets every card's height.
 */
function spreadByProduct(list: Testimonial[]): Testimonial[] {
  if (list.length < 3) return [...list];

  const longest = list.reduce((a, b) => (b.quote.length > a.quote.length ? b : a));
  const byProduct = new Map<string, Testimonial[]>();
  for (const item of list) {
    if (item === longest) continue;
    const family = productFamily(item);
    const bucket = byProduct.get(family);
    if (bucket) bucket.push(item);
    else byProduct.set(family, [item]);
  }

  const spread: Testimonial[] = [];
  for (;;) {
    const available = [...byProduct.entries()]
      .filter(([, items]) => items.length > 0)
      .sort((a, b) => b[1].length - a[1].length);
    if (!available.length) break;
    const last = spread[spread.length - 1];
    const previous = last ? productFamily(last) : undefined;
    const pick = available.find(([family]) => family !== previous) ?? available[0];
    spread.push(pick[1].shift()!);
  }

  return [...spread, longest];
}

export const testimonials: Testimonial[] = spreadByProduct(collected);
