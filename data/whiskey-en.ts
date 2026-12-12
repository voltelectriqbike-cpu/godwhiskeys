import type {
  CategoryFaq,
  GuideArticle,
  RegionGuide,
  WhiskeyProduct,
} from '@/data/whiskey';

export interface ProductTranslationEn {
  country: string;
  region: string;
  style: string;
  ageStatement: string;
  caskType: string;
  packaging: string;
  imageAlt: string;
  tastingNotes: {
    nose: string;
    palate: string;
    finish: string;
  };
  editorialSummary: string;
}

export interface CategoryTranslationEn {
  title: string;
  h1: string;
  shortLabel: string;
  shortIntro: string;
  seoDescription: string[];
  faqs: CategoryFaq[];
}

export const PRODUCT_EN_TRANSLATIONS: Record<string, ProductTranslationEn> = {
  'blantons-original-single-barrel-bourbon': {
    country: 'United States',
    region: 'Frankfort, Kentucky',
    style: 'Kentucky Straight Bourbon Whiskey (Single Barrel)',
    ageStatement: 'NAS',
    caskType: 'New charred American white oak barrels',
    packaging: 'Collector box and horse-and-jockey stopper',
    imageAlt:
      "Blanton's Original Single Barrel Bourbon 700 ml 46.5% ABV bottle with presentation box",
    tastingNotes: {
      nose: 'Nutmeg, citrus peel, dark caramel, vanilla bean, and toasted oak.',
      palate: 'Full, creamy burnt sugar, cloves, buckwheat honey, and rye spice.',
      finish: 'Long and balanced with cinnamon bark and vanilla oak.',
    },
    editorialSummary:
      'The world’s first commercially bottled single barrel bourbon, drawn individually from Warehouse H in Frankfort, Kentucky.',
  },
  'buffalo-trace-kentucky-straight-bourbon': {
    country: 'United States',
    region: 'Frankfort, Kentucky',
    style: 'Kentucky Straight Bourbon Whiskey',
    ageStatement: 'NAS',
    caskType: 'New charred American oak barrels',
    packaging: 'Standard bottle without carton',
    imageAlt: 'Buffalo Trace Kentucky Straight Bourbon Whiskey bottle',
    tastingNotes: {
      nose: 'Caramel, vanilla bean, peppermint, molasses, and light oak.',
      palate: 'Brown sugar, cinnamon, toffee, oak, and spiced cherry preserve.',
      finish: 'Smooth and lingering with hints of anise and toasted corn.',
    },
    editorialSummary:
      'Classic Kentucky straight bourbon from America’s oldest continuously operating distillery, equally suited to neat sipping and Old Fashioned or Manhattan cocktails.',
  },
  'four-roses-small-batch-bourbon': {
    country: 'United States',
    region: 'Lawrenceburg, Kentucky',
    style: 'Small Batch Kentucky Straight Bourbon',
    ageStatement: 'NAS',
    caskType: 'New charred oak barrels',
    packaging: 'Collector 750 ml bottle',
    imageAlt: 'Four Roses Small Batch Kentucky Bourbon 750 ml 45% ABV bottle on oak barrel',
    tastingNotes: {
      nose: 'Gentle spice, red berries, ripe pear, floral blossom, and fresh vanilla.',
      palate: 'Creamy honey, dark cherries, mellow oak, and subtle rye pepper.',
      finish: 'Soft, velvety, and fruit-forward.',
    },
    editorialSummary:
      'A harmonious marriage of four of Four Roses’ ten distinct bourbon recipes combining varying mashbills and yeast strains.',
  },
  'wild-turkey-101-kentucky-bourbon': {
    country: 'United States',
    region: 'Lawrenceburg, Kentucky',
    style: 'Kentucky Straight Bourbon Whiskey (High Proof)',
    ageStatement: 'NAS',
    caskType: 'New American oak barrels with #4 alligator char',
    packaging: 'Standard bottle without carton',
    imageAlt: 'Wild Turkey 101 Kentucky Straight Bourbon Whiskey 700 ml 50.5% ABV bottle',
    tastingNotes: {
      nose: 'Rich caramel, vanilla, charred oak, nutmeg, and sweet orange.',
      palate: 'Bold 101 proof (50.5% ABV) entry with rye spice, black pepper, honey, and maple.',
      finish: 'Robust, spicy, and long.',
    },
    editorialSummary:
      'Signature 101-proof Kentucky bourbon crafted to Jimmy Russell’s enduring recipe and matured in deeply charred #4 oak barrels.',
  },
  'hennessy-xo-extra-old-cognac': {
    country: 'France',
    region: 'Cognac (Grande & Petite Champagne)',
    style: 'Cognac X.O (Extra Old)',
    ageStatement: 'NAS (up to 30 Years)',
    caskType: 'Aged French Limousin oak tierçons',
    packaging: 'Collector decanter in gift box',
    imageAlt: 'Hennessy X.O Extra Old Cognac 700 ml decanter in presentation box',
    tastingNotes: {
      nose: 'Candied plum, dried fig, cracked black pepper, cocoa, and leather.',
      palate: 'Deep layers of ripe dark fruit, bitter chocolate, cinnamon, and noble Limousin oak.',
      finish: 'Exceptionally long, velvety, and pepper-cocoa driven.',
    },
    editorialSummary:
      'Created in 1870 by Maurice Hennessy from nearly one hundred eaux-de-vie aged up to thirty years in French Limousin oak.',
  },
  'nikka-from-the-barrel-japanese': {
    country: 'Japan',
    region: 'Hokkaido & Miyagi',
    style: 'Japanese Blended Whisky (High Strength)',
    ageStatement: 'NAS',
    caskType: 'Married in ex-bourbon and ex-sherry oak casks',
    packaging: 'Minimalist Nikka carton',
    imageAlt: 'Nikka From The Barrel 500 ml 51.4% ABV Japanese whisky bottle with box',
    tastingNotes: {
      nose: 'White blossom, leather, caramel, orange zest, and freshly cracked pepper.',
      palate: 'Concentrated 51.4% strength, vanilla pod, warm spice, dark cocoa, and coastal Yoichi smoke.',
      finish: 'Long and warming with ripe stone fruit and structured oak.',
    },
    editorialSummary:
      'Bottled at 51.4% ABV directly after barrel marriage without excessive dilution, uniting coastal Yoichi and highland Miyagikyo distillates.',
  },
  'hibiki-japanese-harmony-suntory': {
    country: 'Japan',
    region: 'Honshu (Kyoto / Yamanashi / Aichi)',
    style: 'Japanese Blended Whisky',
    ageStatement: 'NAS',
    caskType: 'Blend of bourbon, sherry, white oak, and Japanese Mizunara oak casks',
    packaging: 'Original Japanese carton',
    imageAlt: 'Faceted bottle of Suntory Hibiki Japanese Harmony whisky 700 ml 43% ABV with box',
    tastingNotes: {
      nose: 'Orange blossom, lychee, sandalwood, rose petals, acacia honey, and white oak.',
      palate: 'Silky texture with candied orange peel, white chocolate, nashi pear, and soft ginger.',
      finish: 'Clean, poised finish with subtle Mizunara incense spice.',
    },
    editorialSummary:
      'A refined Japanese blend uniting malt whiskies from Yamazaki and Hakushu with grain whisky from Chita in a 24-faceted bottle representing the Japanese lunar calendar.',
  },
  'the-yamazaki-12-year-old-single-malt': {
    country: 'Japan',
    region: 'Shimamoto, Osaka Prefecture',
    style: 'Japanese Single Malt Whisky',
    ageStatement: '12 Years',
    caskType: 'American oak, Spanish sherry oak, and Japanese Mizunara oak',
    packaging: 'Yamazaki Japanese presentation carton',
    imageAlt: 'The Yamazaki 12 Year Old Japanese Single Malt Whisky 700 ml bottle and gold box',
    tastingNotes: {
      nose: 'White peach, pineapple, grapefruit, clove, candied orange, vanilla, and incense.',
      palate: 'Supple ripe persimmon, coconut, sweet ginger, and heather honey.',
      finish: 'Sweet ginger, cinnamon spice, and clean lingering oak.',
    },
    editorialSummary:
      'Flagship single malt from Japan’s oldest malt distillery, founded in 1923 at the confluence of three rivers outside Kyoto.',
  },
  'ardbeg-10-islay-single-malt': {
    country: 'Scotland',
    region: 'Islay',
    style: 'Single Malt Scotch Whisky (Peated)',
    ageStatement: '10 Years',
    caskType: 'First-fill and refill American oak ex-bourbon barrels',
    packaging: 'Ardbeg presentation carton',
    imageAlt: 'Ardbeg 10 Year Old Islay Peated Single Malt Scotch Whisky 700 ml 46% ABV with box',
    tastingNotes: {
      nose: 'Intense peat smoke, zesty lime, cracked black pepper, sea spray, green apple, and espresso.',
      palate: 'Malt sweetness wrapped in campfire smoke, white chocolate, aniseed, cinnamon, and lemon.',
      finish: 'Long, maritime, and dry with peat ash and toasted almonds.',
    },
    editorialSummary:
      'Iconic southern Islay peated single malt (~50 ppm malt phenols). Non-chill filtered at 46% ABV to preserve full coastal texture and oily depth.',
  },
  'ballantines-finest-blended-scotch-1l': {
    country: 'Scotland',
    region: 'Scotland (4-Region Blend)',
    style: 'Blended Scotch Whisky',
    ageStatement: 'NAS',
    caskType: 'American oak ex-bourbon barrels',
    packaging: '1000 ml (1 Litre) bottle with carton',
    imageAlt: "Ballantine's Finest Blended Scotch Whisky 1000 ml (1 Litre) 40% ABV bottle and box",
    tastingNotes: {
      nose: 'Soft heather honey, crisp orchard apple, and gentle spice.',
      palate: 'Milk chocolate, red apple, vanilla, and rounded malt.',
      finish: 'Clean, floral, and balanced.',
    },
    editorialSummary:
      'A 1910 recipe combining more than fifty malt and grain whiskies drawn from Speyside, Highlands, Islay, and Lowlands.',
  },
  'macallan-12-yr-double-cask-750': {
    country: 'Scotland',
    region: 'Highland / Speyside',
    style: 'Highland Single Malt Scotch Whisky',
    ageStatement: '12 Years',
    caskType: 'American & European oak casks seasoned with Oloroso sherry',
    packaging: 'Double Cask Collection presentation box',
    imageAlt:
      'The Macallan 12 Years Old Double Cask Highland Single Malt Scotch Whisky 750 ml 43% ABV',
    tastingNotes: {
      nose: 'Creamy butterscotch, toffee apple, candied orange peel, vanilla custard, and freshly planed oak.',
      palate: 'Honeyed sponge cake, sultanas, caramelised orchard fruit, nutmeg, and warm baking spices.',
      finish: 'Medium-long and warming with dried figs and gentle sweet oak.',
    },
    editorialSummary:
      'A 750 ml, 43% ABV Highland single malt from The Macallan Double Cask Collection marrying American oak vanilla sweetness with European sherry-seasoned oak.',
  },
  'redbreast-12-year-old-irish-pot-still': {
    country: 'Ireland',
    region: 'Cork, Ireland',
    style: 'Single Pot Still Irish Whiskey',
    ageStatement: '12 Years',
    caskType: 'Ex-bourbon barrels and Spanish Oloroso sherry butts',
    packaging: 'Redbreast presentation box',
    imageAlt: 'Redbreast 12 Year Old Single Pot Still Irish Whiskey 700 ml with box',
    tastingNotes: {
      nose: 'Warming pot still spices, baked apple, pear, and toasted wood.',
      palate: 'Silky oiliness of malted and unmalted barley, sherry richness, dried fruit, and marzipan.',
      finish: 'Long, creamy, and well-rounded.',
    },
    editorialSummary:
      'Benchmark Irish Single Pot Still whiskey triple-distilled in copper pot stills from a mash of malted and unmalted barley.',
  },
  'the-macallan-18-sherry-oak-single-malt': {
    country: 'Scotland',
    region: 'Highland / Speyside',
    style: 'Highland Single Malt Scotch Whisky',
    ageStatement: '18 Years',
    caskType: 'Exclusively European oak casks seasoned with Oloroso sherry in Jerez',
    packaging: 'Collector presentation box',
    imageAlt:
      'The Macallan 18 Year Old Sherry Oak 700 ml 43% ABV single malt Scotch whisky with box',
    tastingNotes: {
      nose: 'Dried figs, dates, clove, Seville orange marmalade, dark chocolate, and polished mahogany.',
      palate: 'Rich ginger, dried plums, cinnamon bark, toasted oak, and roasted espresso.',
      finish: 'Long and velvety with zesty orange peel, walnuts, and lingering wood spice.',
    },
    editorialSummary:
      'One of Speyside’s benchmark 18-year-old single malts, matured continuously for eighteen years in hand-picked Spanish oak casks seasoned with dry Oloroso sherry.',
  },
  'the-macallan-25-sherry-oak-rare': {
    country: 'Scotland',
    region: 'Highland / Speyside',
    style: 'Highland Single Malt Scotch Whisky',
    ageStatement: '25 Years',
    caskType: 'Selected Spanish oak Oloroso sherry casks from Jerez',
    packaging: 'Oak presentation box with certificate',
    imageAlt:
      'The Macallan 25 Year Old Sherry Oak 700 ml 43% ABV in oak wooden presentation box',
    tastingNotes: {
      nose: 'Honeyed citrus, antique cedarwood, bitter cocoa, dried currants, and subtle incense.',
      palate: 'Layered dried fruit, blackcurrant preserve, marzipan, and mature Spanish oak.',
      finish: 'Exceptionally long and complex with soft wood smoke and warm spice.',
    },
    editorialSummary:
      'An Old & Rare collector single malt bottled at natural deep mahogany colour after a quarter-century of quiet maturation in Craigellachie bonded warehouses.',
  },
};

export const CATEGORY_EN_TRANSLATIONS: Record<string, CategoryTranslationEn> = {
  'whisky-szkocka': {
    title: 'Scotch Whisky — Single Malt & Blended',
    h1: 'Scotch Whisky — Single Malt & Blended',
    shortLabel: 'Scotch Whisky',
    shortIntro:
      'From sherry-matured Macallan 12, 18 & 25 single malts to heavily peated Ardbeg 10 from Islay and classic Ballantine’s Finest 1 L.',
    seoDescription: [
      'Scotch Whisky remains the cornerstone of European spirits collecting and tasting culture. Under UK statutory regulations, any spirit labelled Scotch Whisky must be distilled in Scotland from water and malted barley (or whole cereal grains for grain whisky), distilled below 94.8% ABV, and matured in oak casks not exceeding 700 litres for at least three years.',
      'Our catalogue brings together iconic single malts such as MACALLAN 12 YR DOUBLE CASK 750, The Macallan 18 Sherry Oak, collector The Macallan 25 Sherry Oak, and smoky Ardbeg 10 Year Old from Islay alongside heritage blend Ballantine’s Finest 1 L.',
      'Every listing includes full technical data: age statement (from 10 to 25 years or NAS), exact ABV, chill-filtration and natural colour notes, and unit price per litre in Polish Złoty (PLN) or British Pounds (GBP).',
    ],
    faqs: [
      {
        question: 'What is the difference between Single Malt and Blended Scotch Whisky?',
        answer:
          'Single Malt is produced exclusively from malted barley at a single distillery using copper pot stills. Blended Scotch Whisky marries multiple single malts from different distilleries with lighter column-distilled grain whisky.',
      },
      {
        question: 'Which Scottish region is known for smoky, peated whisky?',
        answer:
          'The Isle of Islay (Ardbeg 10) is famous for drying malted barley over peat fires, imparting medicinal, maritime, and campfire smoke aromas.',
      },
      {
        question: 'What does NAS mean on a Scotch whisky label?',
        answer:
          'NAS (No Age Statement) indicates no minimum age figure is printed on the label, though the whisky has still matured in oak in Scotland for at least three years under master blender supervision.',
      },
    ],
  },
  'whisky-single-malt': {
    title: 'Single Malt Whisky — Distillery Editions',
    h1: 'Single Malt Whisky — Selected Distillery Releases',
    shortLabel: 'Single Malt',
    shortIntro:
      'Pure malted-barley distillates from individual Scottish and Japanese distilleries crafted in traditional copper pot stills.',
    seoDescription: [
      'Single Malt Whisky showcases the unmistakable character of a single distillery’s stills, water source, and cask policy. The term indicates one distillery of origin and 100% malted barley.',
      'Alongside classic Scottish editions such as MACALLAN 12 YR DOUBLE CASK 750, The Macallan 18 & 25 Sherry Oak, and Ardbeg 10, Japanese single malt The Yamazaki 12 Year Old outside Kyoto commands extraordinary global demand.',
      'Our technical tables highlight Non-Chill Filtered and Natural Colour bottlings for transparent comparison.',
    ],
    faqs: [
      {
        question: 'Why are some Single Malt whiskies Non-Chill Filtered?',
        answer:
          'Skipping chill filtration—especially at 46% ABV and above (such as Ardbeg 10)—retains natural fatty acids and esters that contribute a richer mouthfeel and longer finish.',
      },
      {
        question: 'What bottle volumes are available for Single Malt?',
        answer:
          '700 ml is the standard European retail format, while select editions such as MACALLAN 12 YR DOUBLE CASK 750 come in 750 ml format.',
      },
    ],
  },
  'whisky-irlandzka': {
    title: 'Irish Whiskey — Single Pot Still',
    h1: 'Irish Whiskey — Single Pot Still',
    shortLabel: 'Irish Whiskey',
    shortIntro:
      'Smooth, triple-distilled Irish craftsmanship led by benchmark Single Pot Still Redbreast 12.',
    seoDescription: [
      'Irish whiskey is among Europe’s oldest distilled spirits, prized for its clean, silky palate achieved through triple distillation in copper pot stills and rare use of peat smoke.',
      'Unique to Ireland is the Single Pot Still style exemplified by Redbreast 12 Year Old from Midleton Distillery, crafted from both malted and unmalted barley for unmistakable oiliness and gentle orchard spice.',
    ],
    faqs: [
      {
        question: 'What defines Irish Single Pot Still whiskey?',
        answer:
          'It is distilled at a single Irish distillery from a mixed mash of malted and unmalted raw barley in copper pot stills, yielding a creamy texture and spicy finish.',
      },
      {
        question: 'Why is Irish whiskey spelled with an "e"?',
        answer:
          'In the 19th century Dublin distillers added the "e" to distinguish their triple-distilled pot still spirits from mass-produced column blends; American distillers later adopted the same spelling.',
      },
    ],
  },
  'whisky-amerykanska-bourbon': {
    title: 'Bourbon Whiskey — Kentucky Straight Bourbon',
    h1: 'American Bourbon Whiskey — Kentucky Straight Bourbon',
    shortLabel: 'Bourbon',
    shortIntro:
      'American corn-mash whiskeys matured strictly in brand-new, charred American white oak barrels.',
    seoDescription: [
      'Straight Bourbon Whiskey is governed by strict US federal standards: a minimum 51% corn mashbill, maturation exclusively in new charred American white oak barrels, and zero added flavouring or colouring.',
      'Limestone-filtered Kentucky spring water and dramatic seasonal temperature swings drive deep caramel, vanilla, rye spice, and toasted oak notes across Blanton’s Original Single Barrel, Buffalo Trace, Four Roses Small Batch, and Wild Turkey 101.',
    ],
    faqs: [
      {
        question: 'How does Kentucky Straight Bourbon differ from Scotch whisky?',
        answer:
          'Bourbon uses at least 51% corn and always ages in new charred oak barrels, whereas Scotch single malt uses 100% malted barley and predominantly refill ex-bourbon or ex-sherry casks.',
      },
      {
        question: 'Which bourbon works best for Old Fashioned or Manhattan cocktails?',
        answer:
          'Higher-proof and rye-forward bourbons such as Wild Turkey 101 (50.5% ABV), Buffalo Trace, or Four Roses Small Batch hold their structure cleanly over ice.',
      },
      {
        question: 'What does Single Barrel mean on Blanton’s?',
        answer:
          'Every bottle comes from a single hand-selected barrel without blending, marked with individual barrel number, dump date, and warehouse location.',
      },
    ],
  },
  'whisky-japonska': {
    title: 'Japanese Whisky — Hibiki, Yamazaki & Nikka',
    h1: 'Japanese Whisky — Hibiki, Yamazaki & Nikka',
    shortLabel: 'Japanese Whisky',
    shortIntro:
      'Precision-crafted Japanese blends and single malts from Yamazaki, Hakushu, Yoichi, and Miyagikyo, including Mizunara oak editions.',
    seoDescription: [
      'Born in the 1920s through pioneers Shinjiro Torii and Masataka Taketsuru, Japanese whisky pairs Scottish pot-still heritage with Japanese blending precision and soft mountain spring water.',
      'Our selection focuses strictly on authentic Japanese distilleries: Suntory Hibiki Japanese Harmony, The Yamazaki 12 Single Malt, and bold Nikka From The Barrel (51.4% ABV).',
    ],
    faqs: [
      {
        question: 'Why are aged Japanese whiskies like Yamazaki 12 in limited supply?',
        answer:
          'Reduced production during the 1990s combined with surging global demand has made aged 12- and 21-year stocks strictly allocated.',
      },
      {
        question: 'What flavours does Japanese Mizunara oak impart?',
        answer:
          'Porous Mizunara oak contributes rare notes of sandalwood, coconut, and temple incense.',
      },
    ],
  },
  'whisky-na-prezent': {
    title: 'Gift Whisky — Presentation Boxes & Wooden Coffrets',
    h1: 'Whisky for Gifting — Original Boxes & Coffrets',
    shortLabel: 'Gift Editions',
    shortIntro:
      'Bottles supplied in original distillery gift cartons and wooden coffrets for milestone occasions.',
    seoDescription: [
      'Selecting a bottle as a gift means matching both flavour profile and presentation quality. Every bottle in this collection arrives in its original manufacturer box or wooden coffret.',
      'Approachable Speyside malts (MACALLAN 12 YR DOUBLE CASK 750), silky Irish Pot Still (Redbreast 12), and Suntory Hibiki Japanese Harmony make reliable choices, while Macallan 18 Sherry Oak, Macallan 25 Sherry Oak, and Hennessy X.O suit landmark anniversaries.',
    ],
    faqs: [
      {
        question: 'Which whisky makes a safe gift for a newcomer?',
        answer:
          'Unpeated, fruit- and honey-forward expressions such as Macallan 12 Double Cask, Redbreast 12, or Hibiki Japanese Harmony.',
      },
      {
        question: 'Are gift boxes protected during shipping in Poland?',
        answer:
          'Yes, all bottles and boxes ship in multi-layer protective inserts with mandatory 18+ courier ID verification.',
      },
    ],
  },
  'rare-old-whisky-koniak': {
    title: 'Rare & Old Whisky and X.O Cognac',
    h1: 'Rare & Old Whisky & Extra Old Cognac',
    shortLabel: 'Cognac & Rare',
    shortIntro:
      'Long-aged 12-, 18-, and 25-year collector whiskies alongside historic Grande Champagne French Cognac.',
    seoDescription: [
      'Our Rare & Old archive curates long-aged and allocated collector releases—including The Macallan 25 Year Old Sherry Oak, The Macallan 18 Sherry Oak, The Yamazaki 12 Year Old, and Blanton’s Original Single Barrel.',
      'Complementing our aged whiskies is Hennessy X.O Cognac, blended from nearly 100 Grande and Petite Champagne eaux-de-vie matured up to 30 years in French Limousin oak.',
    ],
    faqs: [
      {
        question: 'Is Hennessy X.O Cognac a type of whisky?',
        answer:
          'No—Cognac is a grape-based brandy distilled from white wines in France’s Cognac appellation, whereas whisky is distilled from cereal grains. Both share noble oak-cask maturation.',
      },
      {
        question: 'How should 18+ year-old collector bottles be stored?',
        answer:
          'Always store high-strength spirit bottles upright (so alcohol does not degrade natural cork) at a steady 12–18°C away from direct sunlight.',
      },
    ],
  },
};

export const REGION_EN_TRANSLATIONS: Record<string, Omit<RegionGuide, 'id'>> = {
  speyside: {
    name: 'Speyside',
    country: 'Scotland',
    character: 'Honeyed, orchard-fruit driven, frequently sherry-cask matured',
    description:
      'Home to over half of Scotland’s malt distilleries including The Macallan, known for rich dried fruits, vanilla, and warm baking spices.',
    notableStyles: 'Single Malt (Sherry Oak, Double Cask)',
  },
  islay: {
    name: 'Islay',
    country: 'Scotland',
    character: 'Peated, smoky, maritime, and mineral',
    description:
      'Southern Hebridean island famous for kilning barley over local peat fires (Ardbeg 10), yielding campfire smoke, brine, and citrus zest.',
    notableStyles: 'Peated Single Malt (46% ABV)',
  },
  'highlands-lowlands': {
    name: 'Highlands, Lowlands & Campbeltown',
    country: 'Scotland',
    character: 'From heather honey and highland spice to delicate floral and oily maritime malts',
    description:
      'Spanning gentle Lowland malts, robust Highland single malts, and the key malt hearts of heritage Blended Scotch Whisky.',
    notableStyles: 'Single Malt & Blended Scotch Whisky',
  },
  kentucky: {
    name: 'Kentucky',
    country: 'United States',
    character: 'Caramel, vanilla, rye spice, and charred white oak',
    description:
      'Iron-free limestone spring water and mandatory new charred oak barrels shape Blanton’s, Buffalo Trace, Four Roses, and Wild Turkey.',
    notableStyles: 'Kentucky Straight Bourbon & Single Barrel',
  },
  japonia: {
    name: 'Kyoto, Yamanashi & Hokkaido',
    country: 'Japan',
    character: 'Balanced, floral, citrus-led with Mizunara oak accents',
    description:
      'Yamazaki, Hakushu, Chita, and Yoichi combine Scottish pot-still craft with meticulous Japanese blending and rare Mizunara oak.',
    notableStyles: 'Japanese Harmony Blend & Single Malt',
  },
  'irlandia-cognac': {
    name: 'Ireland & Cognac',
    country: 'Ireland / France',
    character: 'Silky Pot Still oiliness and deep Limousin-oak eaux-de-vie',
    description:
      'Irish triple distillation yields silky textures (Redbreast 12), while Cognac delivers rich grape distillates aged in Limousin oak (Hennessy X.O).',
    notableStyles: 'Single Pot Still Whiskey & Cognac X.O',
  },
};

export const ARTICLE_EN_TRANSLATIONS: Record<
  string,
  Pick<GuideArticle, 'title' | 'categoryLabel' | 'readingTime' | 'excerpt' | 'sections'>
> = {
  'jaka-whisky-na-prezent-wybrac': {
    title: 'How to Choose Whisky as a Gift? Styles, Age & Presentation Guide',
    categoryLabel: 'Buying Guide',
    readingTime: '5 min read',
    excerpt:
      'Choosing a gift bottle goes beyond price—consider flavour accessibility, age statement, and original presentation packaging.',
    sections: [
      {
        heading: '1. Matching Flavour Profile to Experience',
        paragraphs: [
          'A common pitfall when gifting is picking a heavily peated Islay whisky for someone used to lighter blends. While Ardbeg 10 delights smoke enthusiasts, newcomers often find medicinal peat overwhelming.',
          'Safer yet prestigious choices include sherry-matured single malts (MACALLAN 12 YR DOUBLE CASK 750), Irish Redbreast 12, or Suntory Hibiki Japanese Harmony.',
        ],
      },
      {
        heading: '2. Budget & Age Statements',
        paragraphs: [
          'In the 300–560 PLN (£59–£110) range you will find respected 12-year single malts and single-barrel bourbons (Blanton’s). For milestone anniversaries, consider 18- or 25-year Macallan Sherry Oak releases or Hennessy X.O in its collector carafe.',
        ],
      },
    ],
  },
  'single-malt-czy-blended-czym-sie-roznia': {
    title: 'Single Malt vs Blended Whisky – Distillation & Blending Explained',
    categoryLabel: 'Distillation Craft',
    readingTime: '6 min read',
    excerpt:
      'Understand the technical differences between single-distillery malt whiskies and master-blended Scotch & Japanese expressions.',
    sections: [
      {
        heading: 'What Defines Single Malt Whisky?',
        paragraphs: [
          'Single Malt requires two strict criteria: "Single" means one distillery of origin, while "Malt" means 100% malted barley distilled in copper pot stills.',
          'Pot stills preserve heavy aromatic oils, showcasing the individual character of a distillery’s water source, still shape, and cask programme.',
        ],
      },
      {
        heading: 'The Art of Blended Whisky',
        paragraphs: [
          'Blended Scotch marries dozens of malt whiskies with column-distilled grain whisky for seamless consistency—as seen in classic Ballantine’s Finest or Japanese Suntory Hibiki Harmony.',
        ],
      },
    ],
  },
  'whisky-torfowa-z-islay-przewodnik': {
    title: 'Peated Islay Whisky – A Beginner’s Guide to Smoky Malts',
    categoryLabel: 'World Regions',
    readingTime: '5 min read',
    excerpt:
      'Where does peat smoke come from in Islay whisky? Learn about malt kilning, phenolic ppm levels, and tasting tips.',
    sections: [
      {
        heading: 'Where Does the Smoke Come From?',
        paragraphs: [
          'Peat smoke enters at the malting stage when sprouted barley is dried over compressed island peat fires in a kiln. Phenolic intensity is measured in ppm—Ardbeg 10 reaches ~50 ppm in the malt.',
        ],
      },
      {
        heading: 'How to Taste Peated Whisky',
        paragraphs: [
          'Avoid ice, which numbs volatile esters. Instead, add a few drops of still spring water at room temperature to open hidden citrus, honey, and vanilla layers beneath the smoke.',
        ],
      },
    ],
  },
  'jak-pic-i-degustowac-whisky': {
    title: 'How to Drink & Taste Whisky: Glencairn Glassware, Temperature & Water',
    categoryLabel: 'Tasting Culture',
    readingTime: '4 min read',
    excerpt:
      'Proper glassware and serving temperature unlock dozens of subtle aromas in aged spirits. Learn the essentials.',
    sections: [
      {
        heading: 'Tulip Glassware Over Ice Tumblers',
        paragraphs: [
          'Wide rocks tumblers suit cocktails like the Old Fashioned, while a tapered Glencairn or Copita nosing glass concentrates delicate esters directly toward the nose.',
        ],
      },
      {
        heading: 'Temperature, Time & Drops of Water',
        paragraphs: [
          'Serve neat at 18–21°C and let the dram breathe for several minutes. For bottlings above 46% ABV (like Nikka From The Barrel 51.4% or Wild Turkey 101), adding 2–5 drops of soft water softens alcohol heat and reveals orchard fruit.',
        ],
      },
    ],
  },
};

export function localizeProduct(product: WhiskeyProduct, locale: 'pl' | 'en') {
  if (locale === 'pl') return product;
  const en = PRODUCT_EN_TRANSLATIONS[product.slug];
  if (!en) return product;
  return {
    ...product,
    country: en.country as WhiskeyProduct['country'],
    region: en.region,
    style: en.style,
    ageStatement: en.ageStatement,
    caskType: en.caskType,
    packaging: en.packaging,
    imageAlt: en.imageAlt,
    tastingNotes: en.tastingNotes,
    editorialSummary: en.editorialSummary,
  };
}
