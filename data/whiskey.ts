export type AgeGroup = '10 lat' | '12 lat' | '15 lat' | '18 lat' | '21+ lat' | 'NAS';

export type CaskCategory =
  | 'Sherry'
  | 'Bourbon'
  | 'Torfowa / Peated'
  | 'Mizunara / Dąb';

export interface WhiskeyProduct {
  slug: string;
  sku: string;
  gtin: string;
  name: string;
  brand: string;
  distillery: string;
  categorySlugs: string[];
  country: 'Szkocja' | 'Irlandia' | 'Stany Zjednoczone' | 'Japonia' | 'Francja';
  region: string;
  style: string;
  ageStatement: string;
  ageFilter: AgeGroup;
  caskType: string;
  caskCategories: CaskCategory[];
  abv: number;
  volumeMl: number;
  pricePln: number;
  priceGbp: number;
  nonChillFiltered: boolean;
  naturalColour: boolean;
  packaging: string;
  image: string;
  imageAlt: string;
  tastingNotes: {
    nose: string;
    palate: string;
    finish: string;
  };
  flavorProfile: {
    peat: number;
    sweetness: number;
    oak: number;
    fruit: number;
  };
  editorialSummary: string;
  featured?: boolean;
  inStock: boolean;
}

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface WhiskeyCategory {
  slug: string;
  title: string;
  h1: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  shortIntro: string;
  seoDescription: string[];
  faqs: CategoryFaq[];
}

export interface RegionGuide {
  id: string;
  name: string;
  country: string;
  character: string;
  description: string;
  notableStyles: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  categoryLabel: string;
  publishedAt: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedCategorySlug: string;
}

export const WHISKEY_PRODUCTS: WhiskeyProduct[] = [
  {
    slug: 'blantons-original-single-barrel-bourbon',
    sku: 'DWP-BLA-OSB',
    gtin: '0080244002039',
    name: "Blanton's Original Single Barrel Bourbon",
    brand: "Blanton's",
    distillery: 'Buffalo Trace Distillery',
    categorySlugs: ['whisky-amerykanska-bourbon', 'whisky-na-prezent', 'rare-old-whisky-koniak'],
    country: 'Stany Zjednoczone',
    region: 'Frankfort, Kentucky',
    style: 'Kentucky Straight Bourbon Whiskey (Single Barrel)',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Świeże, mocno wypalane beczki z białego dębu amerykańskiego',
    caskCategories: ['Bourbon'],
    abv: 46.5,
    volumeMl: 700,
    pricePln: 556.0,
    priceGbp: 109.8,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Kartonik kolekcjonerski i korek z jeźdźcem',
    image: '/assets/aistudio/Blanton_s_Original_Single_Barrel_Bourbon_57c40fb6.jpg',
    imageAlt:
      "Butelka Blanton's Original Single Barrel Bourbon 700 ml 46,5% alk. z oryginalnym pudełkiem",
    tastingNotes: {
      nose: 'Gałka muszkatołowa, skórka cytrusowa, ciemny karmel, wanilia i prażony dąb.',
      palate: 'Pełny, kremowy smak palonego cukru, goździków, miodu gryczanego oraz przypraw żytnich.',
      finish: 'Długi, zrównoważony, z wyraźną nutą cynamonu i waniliowej dębiny.',
    },
    flavorProfile: { peat: 1, sweetness: 5, oak: 4, fruit: 3 },
    editorialSummary:
      'Pierwszy na świecie komercyjnie rozlewany bourbon typu Single Barrel, ręcznie butelkowany z pojedynczych beczek leżakujących w słynnym magazynie Warehouse H w Kentucky.',
    featured: true,
    inStock: true,
  },
  {
    slug: 'buffalo-trace-kentucky-straight-bourbon',
    sku: 'DWP-BUF-KSB',
    gtin: '0080244009236',
    name: 'Buffalo Trace Kentucky Straight Bourbon',
    brand: 'Buffalo Trace',
    distillery: 'Buffalo Trace Distillery',
    categorySlugs: ['whisky-amerykanska-bourbon'],
    country: 'Stany Zjednoczone',
    region: 'Frankfort, Kentucky',
    style: 'Kentucky Straight Bourbon Whiskey',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Nowe, wypalane beczki z dębu amerykańskiego',
    caskCategories: ['Bourbon'],
    abv: 45,
    volumeMl: 700,
    pricePln: 155.96,
    priceGbp: 30.8,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Butelka bez opakowania jednostkowego',
    image: '/assets/aistudio/Buffalo_Trace_Kentucky_Straight_Bourbon_be778ba3.jpg',
    imageAlt:
      'Butelka Buffalo Trace Kentucky Straight Bourbon Whiskey z destylarni w Kentucky',
    tastingNotes: {
      nose: 'Karmel, laska wanilii, mięta pieprzowa, melasa i delikatne nuty dębu.',
      palate: 'Brązowy cukier, cynamon, toffi, dąb oraz konfitura wiśniowa.',
      finish: 'Gładki i długi z akcentem anyżu i prażonej kukurydzy.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 3, fruit: 3 },
    editorialSummary:
      'Klasyczny amerykański bourbon z najstarszej nieprzerwanie działającej destylarni w USA, ceniony zarówno do degustacji na czysto, jak i klasycznych koktajli Old Fashioned oraz Manhattan.',
    inStock: true,
  },
  {
    slug: 'four-roses-small-batch-bourbon',
    sku: 'DWP-FR-SB',
    gtin: '5010296001610',
    name: 'Four Roses Small Batch Kentucky Bourbon',
    brand: 'Four Roses',
    distillery: 'Four Roses Distillery',
    categorySlugs: ['whisky-amerykanska-bourbon'],
    country: 'Stany Zjednoczone',
    region: 'Lawrenceburg, Kentucky',
    style: 'Small Batch Kentucky Straight Bourbon',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Świeże wypalane beczki dębowe',
    caskCategories: ['Bourbon'],
    abv: 45,
    volumeMl: 750,
    pricePln: 143.96,
    priceGbp: 28.43,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Butelka kolekcjonerska 750 ml',
    image: '/assets/aistudio/Four_Roses_Small_Batch_Kentucky_Bourbon_be86c125.webp',
    imageAlt:
      'Butelka Four Roses Small Batch Kentucky Bourbon 750 ml 45% alk. na dębowej beczce',
    tastingNotes: {
      nose: 'Łagodne przyprawy, czerwone jagody, gruszka, kwiaty i świeża wanilia.',
      palate: 'Kremowy miód, dojrzałe czereśnie, dębina oraz lekka pikanteria żyta.',
      finish: 'Gładki, aksamitny i owocowo-waniliowy.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 3, fruit: 4 },
    editorialSummary:
      'Harmonijne połączenie czterech spośród dziesięciu unikatowych receptur zacieru i szczepów drożdży destylarni Four Roses.',
    inStock: true,
  },
  {
    slug: 'wild-turkey-101-kentucky-bourbon',
    sku: 'DWP-WT-101',
    gtin: '0721059897082',
    name: 'Wild Turkey 101 Kentucky Straight Bourbon',
    brand: 'Wild Turkey',
    distillery: 'Wild Turkey Distillery',
    categorySlugs: ['whisky-amerykanska-bourbon'],
    country: 'Stany Zjednoczone',
    region: 'Lawrenceburg, Kentucky',
    style: 'Kentucky Straight Bourbon Whiskey (High Proof)',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Nowe beczki z dębu amerykańskiego wypalane na stopień #4 (Alligator Char)',
    caskCategories: ['Bourbon'],
    abv: 50.5,
    volumeMl: 700,
    pricePln: 131.96,
    priceGbp: 26.06,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Butelka bez kartonika',
    image: '/assets/aistudio/Wild_Turkey_101_Kentucky_Straight_Bourbon_4b2eeda8.jpg',
    imageAlt:
      'Butelka Wild Turkey 101 Kentucky Straight Bourbon Whiskey 700 ml 50,5% alk.',
    tastingNotes: {
      nose: 'Karmel, wanilia, zwęglona dębina, gałka muszkatołowa i pomarańcza.',
      palate: 'Wyrazisty atak 101 proof (50,5% alk.), przyprawy żytnie, pieprz, miód i syrop klonowy.',
      finish: 'Mocny, korzenny i długi.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 4, fruit: 2 },
    editorialSummary:
      'Kultowy bourbon o mocy 101 proof tworzony według niezmiennej receptury Jimmy’ego Russella, dojrzewający w najmocniej wypalanych beczkach klasy #4.',
    inStock: true,
  },
  {
    slug: 'hennessy-xo-extra-old-cognac',
    sku: 'DWP-HEN-XO',
    gtin: '3245990250206',
    name: 'Hennessy X.O Extra Old Cognac',
    brand: 'Hennessy',
    distillery: 'Maison Jas Hennessy & Co',
    categorySlugs: ['rare-old-whisky-koniak', 'whisky-na-prezent'],
    country: 'Francja',
    region: 'Cognac (Grande & Petite Champagne)',
    style: 'Cognac X.O (Extra Old)',
    ageStatement: 'NAS (do 30 lat)',
    ageFilter: '21+ lat',
    caskType: 'Stare beczki z francuskiego dębu Limousin',
    caskCategories: ['Mizunara / Dąb'],
    abv: 40,
    volumeMl: 700,
    pricePln: 920.0,
    priceGbp: 181.7,
    nonChillFiltered: false,
    naturalColour: false,
    packaging: 'Karafka kolekcjonerska w pudełku prezentowym',
    image: '/assets/aistudio/Hennessy_X.O_Extra_Old_Cognac_b41217ca.jpg',
    imageAlt:
      'Karafka francuskiego koniaku Hennessy X.O Extra Old Cognac 700 ml z oryginalnym pudełkiem',
    tastingNotes: {
      nose: 'Kandyzowana śliwka, figa, czarny pieprz, kakao oraz skóra.',
      palate: 'Wielowymiarowa głębia dojrzałych owoców, gorzkiej czekolady, cynamonu i szlachetnej dębiny.',
      finish: 'Niezwykle trwały, aksamitny i pieprzno-czekoladowy.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 5, fruit: 5 },
    editorialSummary:
      'Historyczna kompozycja domu Hennessy stworzona w 1870 roku przez Maurice’a Hennessy z blisko stu destylatów eaux-de-vie leżakujących do trzydziestu lat w dębie Limousin.',
    featured: true,
    inStock: true,
  },
  {
    slug: 'nikka-from-the-barrel-japanese',
    sku: 'DWP-NIK-FTB',
    gtin: '4904230101864',
    name: 'Nikka From The Barrel',
    brand: 'Nikka Whisky',
    distillery: 'Yoichi & Miyagikyo',
    categorySlugs: ['whisky-japonska'],
    country: 'Japonia',
    region: 'Hokkaido & Miyagi',
    style: 'Japanese Blended Whisky (High Strength)',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Ponowne kupażowanie w beczkach z dębu po bourbonie i sherry',
    caskCategories: ['Bourbon', 'Sherry'],
    abv: 51.4,
    volumeMl: 500,
    pricePln: 299.96,
    priceGbp: 59.24,
    nonChillFiltered: false,
    naturalColour: false,
    packaging: 'Kartonik minimalistyczny Nikka',
    image: '/assets/aistudio/Nikka_From_The_Barrel_655fa148.jpg',
    imageAlt:
      'Butelka Nikka From The Barrel 500 ml 51,4% alk. z oryginalnym kartonikiem Nikka Whisky',
    tastingNotes: {
      nose: 'Białe kwiaty, skóra, karmel, skórka pomarańczowa i świeżo zmielony pieprz.',
      palate: 'Skoncentrowana moc 51,4%, wanilia, przyprawy korzenne, gorzka czekolada i lekki akcent dymny z Yoichi.',
      finish: 'Długi, rozgrzewający, pełen dojrzałych owoców pestkowych i dębu.',
    },
    flavorProfile: { peat: 2, sweetness: 3, oak: 4, fruit: 4 },
    editorialSummary:
      'Rozlewana bezpośrednio po procesie harmonizacji w starych beczkach bez nadmiernego rozcieńczania wodą, z zachowaniem wysokiej zawartości alkoholu 51,4%.',
    inStock: true,
  },
  {
    slug: 'hibiki-japanese-harmony-suntory',
    sku: 'DWP-HIB-HARM',
    gtin: '4901777270688',
    name: 'Suntory Hibiki Japanese Harmony',
    brand: 'Hibiki / Suntory',
    distillery: 'Yamazaki, Hakushu & Chita',
    categorySlugs: ['whisky-japonska', 'whisky-na-prezent'],
    country: 'Japonia',
    region: 'Honsiu (Kioto / Yamanashi / Aichi)',
    style: 'Japanese Blended Whisky',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Kompozycja beczek po bourbonie, sherry, dębie białym oraz japońskim dębie Mizunara',
    caskCategories: ['Mizunara / Dąb', 'Sherry', 'Bourbon'],
    abv: 43,
    volumeMl: 700,
    pricePln: 520.0,
    priceGbp: 102.7,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Oryginalny karton japoński',
    image: '/assets/aistudio/Suntory_Hibiki_Japanese_Harmony_505d6891.jpg',
    imageAlt:
      'Butelka Suntory Hibiki Japanese Harmony 700 ml 43% alk. wraz z oryginalnym pudełkiem',
    tastingNotes: {
      nose: 'Kwiat pomarańczy, liczi, drzewo sandałowe, róża, miód akacjowy i biały dąb.',
      palate: 'Jedwabista konsystencja, kandyzowana skórka pomarańczy, biała czekolada, gruszka nashi i subtelny imbir.',
      finish: 'Czysty, harmonijny finisz z lekką nutą kadzidła Mizunara.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 3, fruit: 5 },
    editorialSummary:
      'Kunsztowny japoński kupaż łączący destylaty słodowe z gorzelni Yamazaki i Hakushu oraz zbożowe z Chita. Dwudziestoczterokątna butelka symbolizuje 24 pory tradycyjnego japońskiego kalendarza.',
    featured: true,
    inStock: true,
  },
  {
    slug: 'the-yamazaki-12-year-old-single-malt',
    sku: 'DWP-YAM-12',
    gtin: '4901777188914',
    name: 'The Yamazaki 12 Year Old Single Malt',
    brand: 'Yamazaki / Suntory',
    distillery: 'Yamazaki Distillery',
    categorySlugs: ['whisky-japonska', 'whisky-single-malt', 'whisky-na-prezent', 'rare-old-whisky-koniak'],
    country: 'Japonia',
    region: 'Shimamoto, Prefektura Osaka',
    style: 'Japanese Single Malt Whisky',
    ageStatement: '12 lat',
    ageFilter: '12 lat',
    caskType: 'Beczki z dębu amerykańskiego, hiszpańskiego po sherry oraz japońskiego Mizunara',
    caskCategories: ['Mizunara / Dąb', 'Sherry', 'Bourbon'],
    abv: 43,
    volumeMl: 700,
    pricePln: 760.0,
    priceGbp: 150.1,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Kartonik japoński Yamazaki',
    image: '/assets/aistudio/The_Yamazaki_12_Year_Old_Single_Malt_205d89ae.jpg',
    imageAlt:
      'Butelka The Yamazaki 12 Year Old Single Malt 700 ml 43% alk. w złotym pudełku',
    tastingNotes: {
      nose: 'Brzoskwinia, ananas, grejpfrut, goździki, kandyzowana pomarańcza, wanilia i kadzidło.',
      palate: 'Miękka struktura dojrzałej kaki, kokosa, imbiru i miodu wrzosowego.',
      finish: 'Słodki imbir, cynamon oraz czysty dębowy posmak.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 4, fruit: 5 },
    editorialSummary:
      'Flagowy single malt z najstarszej japońskiej destylarni słodowej założonej w 1923 roku u zbiegu trzech rzek na obrzeżach Kioto.',
    inStock: true,
  },
  {
    slug: 'ardbeg-10-islay-single-malt',
    sku: 'DWP-ARD-10',
    gtin: '5010494510113',
    name: 'Ardbeg 10 Year Old Islay Single Malt',
    brand: 'Ardbeg',
    distillery: 'Ardbeg Distillery',
    categorySlugs: ['whisky-szkocka', 'whisky-single-malt', 'whisky-na-prezent'],
    country: 'Szkocja',
    region: 'Islay',
    style: 'Single Malt Scotch Whisky (Torfowa)',
    ageStatement: '10 lat',
    ageFilter: '10 lat',
    caskType: 'Beczki po amerykańskim bourbonie pierwszego i drugiego napełnienia',
    caskCategories: ['Torfowa / Peated', 'Bourbon'],
    abv: 46,
    volumeMl: 700,
    pricePln: 300.0,
    priceGbp: 59.25,
    nonChillFiltered: true,
    naturalColour: true,
    packaging: 'Kartonik prezentowy Ardbeg',
    image: '/assets/aistudio/Ardbeg_10_Year_Old_Islay_Single_Malt_8c504f02.jpg',
    imageAlt:
      'Butelka Ardbeg 10 Year Old Islay Single Malt Scotch Whisky 700 ml 46% alk. z kartonikiem',
    tastingNotes: {
      nose: 'Intensywny dym torfowy, limonka, czarny pieprz, sól morska, zielone jabłko i espresso.',
      palate: 'Słód jęczmienny otulony ogniskowym dymem, biała czekolada, anyż, cynamon oraz cytrusowa świeżość.',
      finish: 'Długi, wytrawny i morski, z popiołem torfowym i prażonymi migdałami.',
    },
    flavorProfile: { peat: 5, sweetness: 2, oak: 3, fruit: 3 },
    editorialSummary:
      'Ikoniczna whisky torfowa z południowego wybrzeża wyspy Islay (około 50 ppm fenoli). Brak filtracji na zimno i moc 46% zachowują pełną oleistość i nadmorski charakter destylatu.',
    featured: true,
    inStock: true,
  },
  {
    slug: 'ballantines-finest-blended-scotch-1l',
    sku: 'DWP-BAL-FIN1L',
    gtin: '5010106110126',
    name: "Ballantine's Finest Blended Scotch Whisky 1 L",
    brand: "Ballantine's",
    distillery: 'Dumbarton / Miltonduff / Glenburgie',
    categorySlugs: ['whisky-szkocka'],
    country: 'Szkocja',
    region: 'Szkocja (Kompozycja 4 regionów)',
    style: 'Blended Scotch Whisky',
    ageStatement: 'NAS',
    ageFilter: 'NAS',
    caskType: 'Beczki z dębu amerykańskiego po bourbonie',
    caskCategories: ['Bourbon'],
    abv: 40,
    volumeMl: 1000,
    pricePln: 108.0,
    priceGbp: 21.33,
    nonChillFiltered: false,
    naturalColour: false,
    packaging: 'Butelka 1000 ml (1 litr) z kartonikiem',
    image: '/assets/aistudio/Ballantine_s_Finest_Blended_Scotch_Whisky_1_L_da08d75c.jpg',
    imageAlt:
      "Butelka Ballantine's Finest Blended Scotch Whisky 1 L 40% alk. z granatowym kartonikiem",
    tastingNotes: {
      nose: 'Łagodny miód wrzosowy, nuta jabłka i delikatnych przypraw.',
      palate: 'Mleczna czekolada, czerwone jabłko, wanilia i miękki słód.',
      finish: 'Czysty, kwiatowy i zaokrąglony.',
    },
    flavorProfile: { peat: 1, sweetness: 3, oak: 2, fruit: 3 },
    editorialSummary:
      'Jeden z najbardziej znanych szkockich blendów o recepturze z 1910 roku, opartej na ponad pięćdziesięciu destylatach słodowych i zbożowych ze Speyside, Highlands, Islay i Lowlands.',
    inStock: true,
  },
  {
    slug: 'macallan-12-yr-double-cask-750',
    sku: 'DWP-MAC-12DC750',
    gtin: '5010314306564',
    name: 'MACALLAN 12 YR DOUBLE CASK 750',
    brand: 'The Macallan',
    distillery: 'The Macallan Distillery',
    categorySlugs: ['whisky-szkocka', 'whisky-single-malt', 'whisky-na-prezent'],
    country: 'Szkocja',
    region: 'Highland / Speyside',
    style: 'Highland Single Malt Scotch Whisky',
    ageStatement: '12 lat',
    ageFilter: '12 lat',
    caskType: 'Beczki z dębu amerykańskiego i europejskiego sezonowane sherry',
    caskCategories: ['Sherry', 'Bourbon'],
    abv: 43,
    volumeMl: 750,
    pricePln: 300.0,
    priceGbp: 59.25,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Kartonik prezentowy Double Cask Collection',
    image: '/assets/aistudio/MACALLAN12YRDOUBLECASK750_27a7a838.jpg',
    imageAlt:
      'Butelka The Macallan 12 Years Old Double Cask Highland Single Malt Scotch Whisky 750 ml 43% alk.',
    tastingNotes: {
      nose: 'Kremowy toffi, kandyzowane jabłko, wanilia bourbonowa, skórka pomarańczy i świeży dąb.',
      palate: 'Miodowy biszkopt, rodzynki sułtańskie, karmelizowane owoce sadu, gałka muszkatołowa i przyprawy korzenne.',
      finish: 'Średnio długi, ciepły, z akcentem suszonych fig i delikatnej dębiny.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 3, fruit: 4 },
    editorialSummary:
      'Dwunastoletni szkocki single malt z serii Double Cask Collection o pojemności 750 ml i mocy 43% alk., łączący słodycz dębu amerykańskiego ze strukturą hiszpańskiego dębu sezonowanego sherry.',
    featured: true,
    inStock: true,
  },
  {
    slug: 'redbreast-12-year-old-irish-pot-still',
    sku: 'DWP-RED-12',
    gtin: '5011007003234',
    name: 'Redbreast 12 Year Old Single Pot Still',
    brand: 'Redbreast',
    distillery: 'Midleton Distillery',
    categorySlugs: ['whisky-irlandzka', 'whisky-na-prezent'],
    country: 'Irlandia',
    region: 'Cork, Irlandia',
    style: 'Single Pot Still Irish Whiskey',
    ageStatement: '12 lat',
    ageFilter: '12 lat',
    caskType: 'Beczki po amerykańskim bourbonie oraz hiszpańskim sherry Oloroso',
    caskCategories: ['Sherry', 'Bourbon'],
    abv: 40,
    volumeMl: 700,
    pricePln: 299.96,
    priceGbp: 59.24,
    nonChillFiltered: false,
    naturalColour: false,
    packaging: 'Pudełko prezentowe Redbreast',
    image: '/assets/aistudio/Redbreast_12_Year_Old_Single_Pot_Still_721242fb.jpg',
    imageAlt:
      'Butelka irlandzkiej whiskey Redbreast 12 Year Old Single Pot Still 700 ml z pudełkiem prezentowym',
    tastingNotes: {
      nose: 'Złożony bukiet przypraw korzennych, pieczonego jabłka, gruszki i prażonego drewna.',
      palate: 'Jedwabista oleistość słodowanego i niesłodowanego jęczmienia, nuta sherry, suszonych owoców i marcepanu.',
      finish: 'Długi, kremowy i harmonijny.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 3, fruit: 5 },
    editorialSummary:
      'Wzór klasycznej irlandzkiej whiskey typu Single Pot Still, potrójnie destylowanej w miedzianych alembikach z zacieru słodowanego i niesłodowanego jęczmienia.',
    featured: true,
    inStock: true,
  },
  {
    slug: 'the-macallan-18-sherry-oak-single-malt',
    sku: 'DWP-MAC-18SO',
    gtin: '5010314302504',
    name: 'The Macallan 18 Year Old Sherry Oak',
    brand: 'The Macallan',
    distillery: 'The Macallan Distillery',
    categorySlugs: ['whisky-szkocka', 'whisky-single-malt', 'whisky-na-prezent', 'rare-old-whisky-koniak'],
    country: 'Szkocja',
    region: 'Highland / Speyside',
    style: 'Highland Single Malt Scotch Whisky',
    ageStatement: '18 lat',
    ageFilter: '18 lat',
    caskType: 'Wyłącznie beczki z dębu europejskiego po sherry Oloroso z Jerez',
    caskCategories: ['Sherry'],
    abv: 43,
    volumeMl: 700,
    pricePln: 1800.0,
    priceGbp: 355.5,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Granatowe pudełko kolekcjonerskie',
    image: '/assets/aistudio/The_Macallan_18_Year_Old_Sherry_Oak_cdaaa303.jpg',
    imageAlt:
      'Butelka The Macallan 18 Year Old Sherry Oak 700 ml 43% alk. z fioletowo-granatowym pudełkiem',
    tastingNotes: {
      nose: 'Suszone figi, daktyle, goździki, dojrzała pomarańcza, ciemna czekolada i polerowany mahoń.',
      palate: 'Bogata struktura imbiru, suszonych śliwek, cynamonu, prażonego dębu i esencji kawy.',
      finish: 'Długi, aksamitny, z nutami skórki pomarańczowej, orzechów włoskich i przypraw korzennych.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 5, fruit: 5 },
    editorialSummary:
      'Jedna z najbardziej rozpoznawalnych osiemnastoletnich edycji ze Speyside, dojrzewająca nieprzerwanie przez osiemnaście lat w ręcznie wyselekcjonowanych beczkach po wytrawnym sherry Oloroso z Jerez.',
    inStock: true,
  },
  {
    slug: 'the-macallan-25-sherry-oak-rare',
    sku: 'DWP-MAC-25SO',
    gtin: '5010314003340',
    name: 'The Macallan 25 Year Old Sherry Oak',
    brand: 'The Macallan',
    distillery: 'The Macallan Distillery',
    categorySlugs: ['whisky-szkocka', 'whisky-single-malt', 'whisky-na-prezent', 'rare-old-whisky-koniak'],
    country: 'Szkocja',
    region: 'Highland / Speyside',
    style: 'Highland Single Malt Scotch Whisky',
    ageStatement: '25 lat',
    ageFilter: '21+ lat',
    caskType: 'Wyselekcjonowane beczki dębu hiszpańskiego po sherry Oloroso z Jerez',
    caskCategories: ['Sherry'],
    abv: 43,
    volumeMl: 700,
    pricePln: 11000.0,
    priceGbp: 2172.5,
    nonChillFiltered: false,
    naturalColour: true,
    packaging: 'Dębowa skrzynka prezentowa z certyfikatem',
    image: '/assets/aistudio/The_Macallan_25_Year_Old_Sherry_Oak_b71fd1b8.jpg',
    imageAlt:
      'Kolekcjonerska whisky The Macallan 25 Year Old Sherry Oak 700 ml 43% alk. w drewnianej skrzynce',
    tastingNotes: {
      nose: 'Cytrusy w miodzie, stare drewno cedrowe, gorzka czekolada, rodzynki korynckie i nuty kadzidła.',
      palate: 'Głęboka kompozycja suszonych owoców, dżemu z czarnej porzeczki, marcepanu oraz wyrafinowanego dębu.',
      finish: 'Bardzo długi, wielowarstwowy, z subtelną nutą dymu drzewnego i korzennej słodyczy.',
    },
    flavorProfile: { peat: 1, sweetness: 4, oak: 5, fruit: 5 },
    editorialSummary:
      'Kolekcjonerski rocznikowy single malt klasy Old & Rare, butelkowany w naturalnym kolorze głębokiego mahoniu po ćwierćwieczu spokojnej maturacji w magazynach celnych Craigellachie.',
    inStock: true,
  },
];

export const WHISKEY_CATEGORIES: WhiskeyCategory[] = [
  {
    slug: 'whisky-szkocka',
    title: 'Whisky Szkocka — Single Malt i Blended',
    h1: 'Whisky Szkocka — Single Malt i Blended',
    shortLabel: 'Whisky Szkocka',
    metaTitle: 'Whisky Szkocka – Single Malt i Blended | godwhiskeys',
    metaDescription:
      'Katalog oryginalnej whisky szkockiej w PLN i GBP: The Macallan 12, 18 i 25 Sherry Oak, Ardbeg 10 Islay oraz Ballantine’s Finest 1 L. Pełne noty i ceny za 1L.',
    heroImage: '/assets/aistudio/The_Macallan_18_Year_Old_Sherry_Oak_cdaaa303.jpg',
    heroAlt: 'Whisky szkocka single malt The Macallan 18 Sherry Oak w katalogu godwhiskeys',
    shortIntro:
      'Od sezonowanych w sherry destylatów The Macallan 12, 18 i 25 po intensywnie torfową Ardbeg 10 z wyspy Islay oraz klasyczny kupaż Ballantine’s Finest 1 L.',
    seoDescription: [
      'Whisky szkocka (Scotch Whisky) stanowi fundament światowej kultury destylacji i pozostaje najczęściej wybieraną kategorią przez kolekcjonerów oraz miłośników klasycznych trunków w Polsce. Zgodnie z rygorystycznym prawem brytyjskim każdy destylat oznaczony jako Scotch Whisky musi być wytworzony w Szkocji z wody i słodowanego jęczmienia (lub zbóż w przypadku whisky grain), destylowany do maksymalnie 94,8% alkoholu i poddawany maturacji w dębowych beczkach o pojemności nieprzekraczającej 700 litrów przez minimum trzy lata.',
      'W naszym katalogu gromadzimy ikoniczne szkockie Single Malt Whisky — takie jak Macallan 12 Yr Double Cask 750 ml, The Macallan 18 Year Old Sherry Oak, kolekcjonerska The Macallan 25 Year Old Sherry Oak oraz dymna Ardbeg 10 Year Old z wyspy Islay — jak i klasyczną Blended Scotch Whisky Ballantine’s Finest 1 L. Różnorodność geograficzna historycznych regionów Szkocji przekłada się na niezwykle szerokie spektrum aromatyczne: od słodyczy miodu i sherry po głęboki dym torfowy.',
      'Każda butelka prezentowana w tej sekcji zawiera kompletne dane techniczne niezbędne do świadomego wyboru: deklarację wieku (od 10 do 25 lat lub NAS), dokładną zawartość alkoholu (% alk.), informację o filtracji na zimno i naturalnej barwie, a także przelicznik ceny jednostkowej za 1 litr w złotych (PLN) lub funtach brytyjskich (GBP).',
    ],
    faqs: [
      {
        question: 'Czym różni się szkocka whisky Single Malt od Blended?',
        answer:
          'Single Malt powstaje wyłącznie ze słodowanego jęczmienia w jednej konkretnej destylarni przy użyciu miedzianych alembików (pot stills). Blended Scotch Whisky jest natomiast kompozycją wielu destylatów słodowych z różnych gorzelni połączonych z destylatem zbożowym (grain whisky) z kolumn rektyfikacyjnych.',
      },
      {
        question: 'Który region Szkocji odpowiada za dymny, torfowy smak whisky?',
        answer:
          'Najbardziej znane torfowe whisky pochodzą z wyspy Islay (m.in. Ardbeg 10), gdzie słód jęczmienny suszy się nad dymem palonego torfu. Lekko torfowe edycje powstają także w regionach Campbeltown, Highlands oraz na wyspach Skye i Orkney.',
      },
      {
        question: 'Co oznacza skrót NAS w opisie wieku whisky szkockiej?',
        answer:
          'NAS (No Age Statement) oznacza, że na etykiecie nie podano minimalnego wieku użytych destylatów. Taka whisky nadal musi dojrzewać w dębowych beczkach w Szkocji przez co najmniej 3 lata.',
      },
    ],
  },
  {
    slug: 'whisky-single-malt',
    title: 'Whisky Single Malt — Edycje Destylarni',
    h1: 'Whisky Single Malt — Wyselekcjonowane Edycje',
    shortLabel: 'Single Malt',
    metaTitle: 'Whisky Single Malt – The Macallan, Ardbeg, Yamazaki | godwhiskeys',
    metaDescription:
      'Poznaj katalog whisky single malt ze Szkocji i Japonii: Macallan 12 Double Cask, Macallan 18 i 25 Sherry Oak, Ardbeg 10 Islay, The Yamazaki 12. Ceny w PLN i GBP.',
    heroImage: '/assets/aistudio/Ardbeg_10_Year_Old_Islay_Single_Malt_8c504f02.jpg',
    heroAlt: 'Whisky Single Malt Ardbeg 10 z Islay w sklepie godwhiskeys',
    shortIntro:
      'Destylaty pochodzące z pojedynczych gorzelni, wytwarzane w 100% ze słodowanego jęczmienia w tradycyjnych miedzianych alembikach.',
    seoDescription: [
      'Kategoria Whisky Single Malt zrzesza trunki o najbardziej wyrazistym charakterze terroir i warsztatu konkretnej gorzelni. Termin „Single Malt” oznacza, że wszystkie destylaty w kompozycji zostały wyprodukowane w jednej destylarni wyłącznie ze słodowanego jęczmienia oraz wody.',
      'Obok legendarnych szkockich edycji takich jak Macallan 12 Double Cask 750, The Macallan 18 Sherry Oak, kolekcjonerska The Macallan 25 Sherry Oak oraz dymny Ardbeg 10, ogromnym uznaniem koneserów cieszy się japoński single malt The Yamazaki 12 Year Old z destylarni pod Kioto.',
      'W zestawieniu szczegółowo oznaczamy edycje niefiltrowane na zimno (Non-Chill Filtered) oraz butelkowane bez dodatku karmelu barwiącego (Natural Colour), ułatwiając porównanie czystości profilu sensorycznego i parametrów technicznych.',
    ],
    faqs: [
      {
        question: 'Dlaczego niektóre whisky Single Malt nie są filtrowane na zimno?',
        answer:
          'Rezygnacja z filtracji na zimno (Non-Chill Filtered), szczególnie przy mocy 46% alk. i wyższej (jak w Ardbeg 10), pozwala zachować naturalne estry i kwasy tłuszczowe odpowiadające za pełniejszą teksturę w ustach.',
      },
      {
        question: 'Jakie pojemności są dostępne dla whisky Single Malt?',
        answer:
          'Standardowa pojemność w Europie i Polsce to 700 ml, natomiast wybrane edycje przeznaczone również na rynek międzynarodowy (jak MACALLAN 12 YR DOUBLE CASK 750) występują w butelkach 750 ml.',
      },
    ],
  },
  {
    slug: 'whisky-irlandzka',
    title: 'Whisky Irlandzka — Single Pot Still',
    h1: 'Whisky Irlandzka — Single Pot Still',
    shortLabel: 'Whisky Irlandzka',
    metaTitle: 'Whiskey Irlandzka – Redbreast 12 Single Pot Still | godwhiskeys',
    metaDescription:
      'Oryginalna whiskey irlandzka: potrójnie destylowana Redbreast 12 Year Old Single Pot Still. Sprawdź cenę w PLN i GBP oraz noty degustacyjne.',
    heroImage: '/assets/aistudio/Redbreast_12_Year_Old_Single_Pot_Still_721242fb.jpg',
    heroAlt: 'Whiskey irlandzka Redbreast 12 Year Old Single Pot Still w katalogu godwhiskeys',
    shortIntro:
      'Łagodna, potrójnie destylowana tradycja Zielonej Wyspy reprezentowana przez wzorcowy styl Single Pot Still.',
    seoDescription: [
      'Irlandzka whiskey (pisana tradycyjnie przez „ey”) należy do najstarszych europejskich destylatów i wyróżnia się niezwykle czystym, przystępnym, a zarazem wielowymiarowym profilem smakowym. Jej znakiem rozpoznawczym jest potrójna destylacja w miedzianych alembikach.',
      'Najbardziej unikalnym stylem wywodzącym się wyłącznie z Irlandii jest Single Pot Still Whiskey, reprezentowana przez wybitnego Redbreast 12 Year Old z destylarni Midleton. Powstaje ona z połączenia jęczmienia słodowanego i niesłodowanego, co nadaje trunkowi charakterystyczną kremową oleistość oraz pikantny, owocowy finisz dojrzewający w beczkach po bourbonie i sherry Oloroso.',
    ],
    faqs: [
      {
        question: 'Czym wyróżnia się styl irlandzki Single Pot Still?',
        answer:
          'Single Pot Still powstaje w jednej destylarni z mieszaniny słodowanego oraz niesłodowanego (zielonego) jęczmienia, destylowanej trzykrotnie w miedzianych alembikach. Efekt to kremowa faktura i lekko pikantna przyprawowość.',
      },
      {
        question: 'Dlaczego na butelkach z Irlandii widnieje pisownia „whiskey” przez „ey”?',
        answer:
          'W XIX wieku irlandzcy mistrzowie destylacji z Dublina dodali literę „e”, aby odróżnić swoje potrójnie destylowane trunki wysokiej jakości od masowych szkockich blendów kolumnowych.',
      },
    ],
  },
  {
    slug: 'whisky-amerykanska-bourbon',
    title: 'Bourbon Whiskey — Kentucky Straight Bourbon',
    h1: 'Bourbon i Amerykańska Whiskey — Kentucky Straight Bourbon',
    shortLabel: 'Bourbon',
    metaTitle: 'Bourbon Whiskey – Blanton’s, Buffalo Trace, Four Roses, Wild Turkey 101 | godwhiskeys',
    metaDescription:
      'Katalog amerykańskiego bourbon whiskey z Kentucky: Blanton’s Original Single Barrel, Buffalo Trace, Four Roses Small Batch, Wild Turkey 101. Ceny w PLN i GBP.',
    heroImage: '/assets/aistudio/Blanton_s_Original_Single_Barrel_Bourbon_57c40fb6.jpg',
    heroAlt: "Butelka Blanton's Original Single Barrel Kentucky Straight Bourbon Whiskey",
    shortIntro:
      'Amerykańskie trunki z zacieru kukurydzianego leżakowane wyłącznie w nowych, mocno wypalanych beczkach z białego dębu.',
    seoDescription: [
      'Bourbon whiskey to esencja amerykańskiego rzemiosła gorzelniczego, uregulowana ścisłymi przepisami federalnymi Stanów Zjednoczonych. Aby trunek mógł nosić nazwę Straight Bourbon Whiskey, jego zacier musi składać się w minimum 51% z kukurydzy, destylat musi dojrzewać wyłącznie w nowych, wypalanych ogniem beczkach z amerykańskiego białego dębu, a do butelki nie wolno dodawać żadnych barwników ani aromatów.',
      'W naszym katalogu prezentujemy przekrój najlepszych stylów Kentucky Straight Bourbon: od kolekcjonerskiego Blanton’s Original Single Barrel rozlewanego z pojedynczych beczek, przez klasyczny Buffalo Trace i kwiatowo-owocowy Four Roses Small Batch, aż po wyrazisty Wild Turkey 101 o mocy 50,5% alk.',
      'Bogactwo nut wanilii, palonego karmelu, syropu klonowego, przypraw żytnich i świeżej dębiny czyni bourbon whiskey wszechstronnym wyborem — zarówno do powolnej degustacji na czysto, jak i klasycznych koktajli Old Fashioned czy Manhattan.',
    ],
    faqs: [
      {
        question: 'Czym różni się Kentucky Straight Bourbon od klasycznej szkockiej whisky?',
        answer:
          'Bourbon powstaje głównie z kukurydzy (minimum 51%) z dodatkiem żyta lub pszenicy i słodu jęczmiennego, a dojrzewa zawsze w nowych, wypalanych beczkach dębowych. Szkocka whisky single malt wytwarzana jest wyłącznie ze słodowanego jęczmienia i starzona przeważnie w beczkach używanych wcześniej do bourbona lub sherry.',
      },
      {
        question: 'Jaki bourbon najlepiej sprawdza się w koktajlach Old Fashioned i Manhattan?',
        answer:
          'Barmani i degustatorzy najczęściej rekomendują bourbony o wyższej zawartości alkoholu i wyższym udziale żyta w zacierze — takie jak Wild Turkey 101 (50,5% alk.), Buffalo Trace czy Four Roses Small Batch.',
      },
      {
        question: 'Co oznacza oznaczenie Single Barrel w bourbonie Blanton’s?',
        answer:
          'Single Barrel oznacza, że cała partia rozlana do danej butelki pochodzi z jednej, indywidualnie wyselekcjonowanej beczki bez mieszania jej z innymi beczkami.',
      },
    ],
  },
  {
    slug: 'whisky-japonska',
    title: 'Whisky Japońska — Hibiki, Yamazaki, Nikka',
    h1: 'Whisky Japońska — Hibiki, Yamazaki i Nikka',
    shortLabel: 'Whisky Japońska',
    metaTitle: 'Whisky Japońska – Hibiki Harmony, Yamazaki 12, Nikka From The Barrel | godwhiskeys',
    metaDescription:
      'Oryginalna whisky japońska w Polsce: Suntory Hibiki Japanese Harmony, The Yamazaki 12 Single Malt oraz Nikka From The Barrel. Ceny w PLN i GBP.',
    heroImage: '/assets/aistudio/Suntory_Hibiki_Japanese_Harmony_505d6891.jpg',
    heroAlt: 'Whisky japońska Suntory Hibiki Japanese Harmony w pudełku',
    shortIntro:
      'Precyzyjne japońskie kupaże i single malty z destylarni Yamazaki, Hakushu, Yoichi i Miyagikyo, w tym edycje starzone w dębie Mizunara.',
    seoDescription: [
      'Historia whisky japońskiej sięga początków XX wieku, kiedy Shinjiro Torii oraz Masataka Taketsuru połączyli szkocką wiedzę o alembikach z japońską filozofią doskonałości rzemiosła i wyjątkową miękkością górskiej wody źródlanej. Dziś japońska whisky należy do najbardziej poszukiwanych kategorii spirytualiów na świecie.',
      'W ofercie godwhiskeys prezentujemy autentyczne destylaty powstałe w historycznych japońskich gorzelniach: flagowy kupaż Suntory Hibiki Japanese Harmony, 12-letni single malt The Yamazaki 12 Year Old z najstarszej japońskiej destylarni słodowej pod Kioto oraz intensywną Nikka From The Barrel (51,4% alk.), łączącą charakter nadmorskiego Yoichi i górskiego Miyagikyo.',
      'Wyjątkowym elementem japońskiego rzemiosła są beczki z rodzimego dębu japońskiego Mizunara, które nadają leżakującym destylatom rozpoznawalne tony drzewa sandałowego, kokosa i kadzidła.',
    ],
    faqs: [
      {
        question: 'Dlaczego japońska whisky Hibiki i Yamazaki jest dostępna w ograniczonych ilościach?',
        answer:
          'W latach 90. i 2000. japońskie gorzelnie zmniejszyły produkcję z powodu niższego popytu lokalnego. Gwałtowny wzrost światowego zainteresowania sprawił, że wieloletnie zapasy 12- i 21-letnich destylatów są dziś ściśle limitowane.',
      },
      {
        question: 'Co wnosi do smaku japońskiej whisky rzadki dąb Mizunara?',
        answer:
          'Dąb Mizunara podczas długiego leżakowania oddaje trunkom unikatowe aromaty kadzidła, drzewa sandałowego, wiórków kokosowych i egzotycznych przypraw.',
      },
    ],
  },
  {
    slug: 'whisky-na-prezent',
    title: 'Whisky na prezent — Edycje w tubach i skrzynkach',
    h1: 'Whisky na prezent — Edycje w Pudełkach i Skrzynkach',
    shortLabel: 'Whisky na prezent',
    metaTitle: 'Whisky na prezent – Edycje w pudełkach i skrzynkach | godwhiskeys',
    metaDescription:
      'Elegancka whisky na prezent w oryginalnych kartonikach i drewnianych skrzynkach: The Macallan, Hibiki, Yamazaki, Blanton’s, Redbreast 12, Hennessy X.O.',
    heroImage: '/assets/aistudio/MACALLAN12YRDOUBLECASK750_27a7a838.jpg',
    heroAlt: 'Whisky na prezent MACALLAN 12 YR DOUBLE CASK 750 w pudełku prezentowym',
    shortIntro:
      'Wyselekcjonowane butelki z pełnym fabrycznym opakowaniem prezentowym — gotowe do wręczenia na wyjątkowe okazje.',
    seoDescription: [
      'Wybór odpowiedniej butelki na prezent wymaga dopasowania zarówno profilu smakowego do preferencji obdarowywanej osoby, jak i odpowiedniej oprawy wizualnej. W tej kategorii zebraliśmy wyłącznie edycje dostarczane w oryginalnych opakowaniach producenta: sztywnych kartonikach prezentowych oraz kolekcjonerskich skrzynkach drewnianych.',
      'Dla osób ceniących łagodne, bogate w aromaty miodu i suszonych owoców trunki cenionym wyborem pozostają Macallan 12 Double Cask 750, irlandzki Redbreast 12 Single Pot Still czy japońska Suntory Hibiki Japanese Harmony. Na najważniejsze okazje i jubileusze przygotowaliśmy The Macallan 18 Sherry Oak, The Macallan 25 Sherry Oak w dębowej skrzynce oraz francuski koniak Hennessy X.O.',
      'Zgodnie z polskim prawem sprzedaż oraz odbiór przesyłki zawierającej napoje alkoholowe realizowane są wyłącznie na rzecz osób pełnoletnich po okazaniu dokumentu tożsamości.',
    ],
    faqs: [
      {
        question: 'Jaką whisky wybrać na prezent dla osoby początkującej?',
        answer:
          'Dla osób rozpoczynających przygodę z degustacją najlepiej sprawdzają się trunki pozbawione agresywnego dymu torfowego, o wyraźnej słodyczy wanilii, miodu i owoców — na przykład Macallan 12 Double Cask, Redbreast 12 lub Suntory Hibiki Japanese Harmony.',
      },
      {
        question: 'Czy każde zamówienie na prezent jest odpowiednio zabezpieczone do wysyłki?',
        answer:
          'Tak, każdą butelkę wraz z oryginalnym pudełkiem lub skrzynką pakujemy w wielowarstwowe wkłady amortyzujące i dyskretny karton zewnętrzny, a przesyłkę doręcza kurier z obowiązkową weryfikacją pełnoletności odbiorcy.',
      },
    ],
  },
  {
    slug: 'rare-old-whisky-koniak',
    title: 'Rare & Old Whisky oraz Koniak X.O',
    h1: 'Rare & Old Whisky oraz Koniak Klasy X.O',
    shortLabel: 'Koniak i Rarytasy',
    metaTitle: 'Rare & Old Whisky i Koniak Hennessy X.O – Edycje Kolekcjonerskie | godwhiskeys',
    metaDescription:
      'Kolekcjonerskie roczniki Old & Rare Whisky oraz szlachetny koniak Hennessy X.O: The Macallan 25 Sherry Oak, Macallan 18, Yamazaki 12, Blanton’s Single Barrel.',
    heroImage: '/assets/aistudio/Hennessy_X.O_Extra_Old_Cognac_b41217ca.jpg',
    heroAlt: 'Kolekcjonerska karafka koniaku Hennessy X.O Extra Old Cognac',
    shortIntro:
      'Wieloletnie edycje kolekcjonerskie 12-, 18- i 25-letnie oraz historyczne kompozycje francuskiego koniaku z regionu Grande Champagne.',
    seoDescription: [
      'Sekcja Rare & Old Whisky oraz Koniak gromadzi trunki o wieloletnim stażu dojrzewania, limitowanej podaży oraz wysokiej wartości degustacyjnej i kolekcjonerskiej.',
      'W katalogu prezentujemy prestiżowe szkockie edycje 18- i 25-letnie z domu The Macallan, poszukiwany na całym świecie single malt The Yamazaki 12 Year Old oraz amerykański bourbon Blanton’s Original Single Barrel. Katalog uzupełnia francuski koniak Hennessy X.O (Extra Old) — ikona regionu Cognac komponowana z blisko stu destylatów eaux-de-vie dojrzewających do trzydziestu lat w dębie Limousin.',
      'Wszystkie edycje kolekcjonerskie przechowujemy w kontrolowanych warunkach temperaturowych naszej warszawskiej piwnicy z dala od bezpośredniego światła słonecznego.',
    ],
    faqs: [
      {
        question: 'Czy koniak Hennessy X.O jest rodzajem whisky?',
        answer:
          'Nie — koniak (Cognac) to francuska wódka winna destylowana z białych win gronowych z apelacji Cognac i leżakowana w dębie francuskim, podczas gdy whisky powstaje ze zbóż. Obie kategorie łączy jednak szlachetne starzenie w dębowych beczkach.',
      },
      {
        question: 'Jak przechowywać kolekcjonerskie butelki whisky powyżej 18 lat?',
        answer:
          'Butelki wysokoprocentowych destylatów należy zawsze przechowywać w pozycji pionowej (aby alkohol nie zniszczył naturalnego korka), w stałej temperaturze 12–18°C, z dala od promieni słonecznych.',
      },
    ],
  },
];

export const REGION_GUIDES: RegionGuide[] = [
  {
    id: 'speyside',
    name: 'Speyside',
    country: 'Szkocja',
    character: 'Miodowa, owocowa, często sezonowana w beczkach po sherry',
    description:
      'Dolina rzeki Spey mieści ponad połowę szkockich destylarni słodowych, w tym The Macallan. Dominują eleganckie nuty sadu owocowego, wanilii i suszonych owoców.',
    notableStyles: 'Single Malt (Sherry Oak, Double Cask)',
  },
  {
    id: 'islay',
    name: 'Islay',
    country: 'Szkocja',
    character: 'Torfowa, dymna, morska i mineralna',
    description:
      'Południowa wyspa Hebrydów słynąca z intensywnego suszenia słodu nad dymem torfowym (Ardbeg 10). W smaku dominują dym ogniskowy, jodyna, sól i cytrusy.',
    notableStyles: 'Peated Single Malt (46% alk.)',
  },
  {
    id: 'highlands-lowlands',
    name: 'Highlands, Lowlands i Campbeltown',
    country: 'Szkocja',
    character: 'Od wrzosowej i przyprawowej po delikatną kwiatowość i nuty oleiste',
    description:
      'Rozległy obszar obejmujący łagodne trunki z Lowlands, pełne mocy destylaty górskie Highlands oraz destylaty do kupażu szkockich blendów.',
    notableStyles: 'Single Malt & Blended Scotch Whisky',
  },
  {
    id: 'kentucky',
    name: 'Kentucky',
    country: 'Stany Zjednoczone',
    character: 'Karmel, wanilia, przyprawy żytnie i prażony biały dąb',
    description:
      'Wapienna woda źródlana oraz wymóg starzenia w nowych, mocno wypalanych beczkach dębowych nadają bourbonom z Kentucky (Blanton’s, Buffalo Trace, Four Roses, Wild Turkey) głęboką słodycz i strukturę.',
    notableStyles: 'Kentucky Straight Bourbon & Single Barrel',
  },
  {
    id: 'japonia',
    name: 'Kioto, Yamanashi i Hokkaido',
    country: 'Japonia',
    character: 'Zbalansowana, kwiatowa, cytrusowa z akcentem dębu Mizunara',
    description:
      'Destylarnie Yamazaki, Hakushu, Chita oraz Yoichi łączą tradycyjną szkocką metodę alembikową z japońską precyzją kupażu i unikatowymi beczkami Mizunara.',
    notableStyles: 'Japanese Harmony Blend & Single Malt',
  },
  {
    id: 'irlandia-cognac',
    name: 'Irlandia i Cognac',
    country: 'Irlandia / Francja',
    character: 'Kremowa oleistość Pot Still oraz bogactwo owoców eaux-de-vie',
    description:
      'Irlandzka potrójna destylacja zapewnia jedwabistą gładkość (Redbreast 12), zaś apelacja Cognac dostarcza głębokich, wieloletnich destylatów winnych dojrzewających w dębie Limousin (Hennessy X.O).',
    notableStyles: 'Single Pot Still Whiskey & Cognac X.O',
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'jaka-whisky-na-prezent-wybrac',
    title: 'Jaka whisky na prezent wybrać? Przewodnik po stylach, wieku i edycjach',
    metaTitle: 'Jaka whisky na prezent wybrać? Praktyczny poradnik | godwhiskeys',
    metaDescription:
      'Sprawdź, jaka whisky najlepiej sprawdzi się na prezent: porównanie Single Malt ze Speyside, łagodnej whisky japońskiej, irlandzkiej oraz bourbona w pudełku.',
    categoryLabel: 'Poradnik zakupowy',
    publishedAt: '2026-10-14',
    readingTime: '5 min czytania',
    image: '/images/whisky_scotch_malt_1796893269000.jpg',
    imageAlt: 'Butelka whisky szkockiej z tubą prezentową na kamiennym podeście',
    excerpt:
      'Dobór odpowiedniej butelki na prezent nie powinien opierać się wyłącznie na cenie. Kluczowe znaczenie mają profil smakowy obdarowanego, wiek destylatu oraz fabryczne opakowanie.',
    relatedCategorySlug: 'whisky-na-prezent',
    sections: [
      {
        heading: '1. Dopasowanie profilu smakowego do doświadczenia odbiorcy',
        paragraphs: [
          'Najczęstszym błędem przy wyborze upominku jest zakup mocno torfowej whisky z wyspy Islay osobie, która dotychczas piła jedynie łagodne blendy lub klasyczne alkohole koktajlowe. Dymne nuty jodyny i ogniska (np. Ardbeg 10) budzą zachwyt koneserów, lecz dla początkujących bywają zbyt intensywne.',
          'Bezpiecznym, a jednocześnie wysoce prestiżowym kierunkiem są szkockie single malty dojrzewające w beczkach po sherry (MACALLAN 12 YR DOUBLE CASK 750), irlandzka Single Pot Still (Redbreast 12) lub japoński kupaż Suntory Hibiki Japanese Harmony o jedwabistym profilu miodu i białych owoców.',
        ],
      },
      {
        heading: '2. Budżet oraz rola wieku na etykiecie',
        paragraphs: [
          'W przedziale 300–560 zł można już wybrać pełnoprawną, szeroko cenioną whisky 12-letnią lub wyjątkowe wydanie japońskie i amerykańskie w wersji Single Barrel (Blanton’s). W przypadku jubileuszy biznesowych lub ważnych rocznic rodzinnych warto rozważyć edycje 18- i 25-letnie (The Macallan 18 Sherry Oak, The Macallan 25 Sherry Oak) albo koniak Hennessy X.O.',
          'Zawsze sprawdzaj obecność oryginalnego opakowania producenta — sztywny kartonik, tuba czy drewniana skrzynka podnoszą estetykę wręczenia i chronią etykietę podczas transportu.',
        ],
      },
    ],
  },
  {
    slug: 'single-malt-czy-blended-czym-sie-roznia',
    title: 'Single Malt czy Blended – czym się różnią? Metody destylacji i kupażowania',
    metaTitle: 'Single Malt czy Blended – różnice, produkcja i smak | godwhiskeys',
    metaDescription:
      'Rzetelne wyjaśnienie różnic między whisky Single Malt a Blended Scotch: surowce, alembiki, kolumny rektyfikacyjne, rola master blendera i dobór do degustacji.',
    categoryLabel: 'Wiedza o destylacji',
    publishedAt: '2026-09-28',
    readingTime: '6 min czytania',
    image: '/images/hero_whisky_cellar_1796893267116.jpg',
    imageAlt: 'Dębowe beczki i kieliszek degustacyjny w piwnicy whisky',
    excerpt:
      'Poznaj techniczne różnice między whisky z jednej gorzelni słodowej a kupażem wielu destylarni. Wyjaśniamy, dlaczego oba style mają swoje uzasadnione miejsce w kolekcji.',
    relatedCategorySlug: 'whisky-single-malt',
    sections: [
      {
        heading: 'Czym jest whisky Single Malt?',
        paragraphs: [
          'Określenie Single Malt składa się z dwóch precyzyjnych warunków: „Single” oznacza jedną, konkretną destylarnię pochodzenia, natomiast „Malt” wskazuje, że jedynym surowcem zbożowym był słodowany jęczmień. Proces destylacji odbywa się okresowo w miedzianych alembikach (pot stills), które pozostawiają w spirytusie bogactwo związków aromatycznych i oleistą fakturę.',
          'Single malt eksponuje indywidualny charakter gorzelni — jej kształt alembików, źródło wody oraz politykę doboru beczek po bourbonie, sherry lub porto.',
        ],
      },
      {
        heading: 'Na czym polega kunszt whisky Blended?',
        paragraphs: [
          'Blended Scotch Whisky łączy kilkanaście lub kilkadziesiąt destylatów słodowych z różnych gorzelni (odpowiedzialnych za głębię i aromat) z lżejszą whisky zbożową (grain whisky) produkowaną z pszenicy lub kukurydzy w kolumnach ciągłych typu Coffey.',
          'Zadaniem mistrza kupażu jest uzyskanie powtarzalnego, zharmonizowanego profilu niezależnie od rocznych wahań poszczególnych beczek — jak w klasycznym Ballantine’s Finest czy japońskim Suntory Hibiki Harmony.',
        ],
      },
    ],
  },
  {
    slug: 'whisky-torfowa-z-islay-przewodnik',
    title: 'Whisky torfowa z Islay – przewodnik dla początkujących po dymnych destylatach',
    metaTitle: 'Whisky torfowa z Islay – czym jest torf i skala ppm | godwhiskeys',
    metaDescription:
      'Jak powstaje whisky torfowa z wyspy Islay? Wyjaśniamy proces suszenia słodu, skalę ppm fenoli oraz opisujemy różnice między Ardbeg 10 a innymi stylami.',
    categoryLabel: 'Regiony świata',
    publishedAt: '2026-09-12',
    readingTime: '5 min czytania',
    image: '/images/whisky_islay_peated_1796893268651.jpg',
    imageAlt: 'Butelka torfowej whisky z wyspy Islay na ciemnym łupku',
    excerpt:
      'Skąd bierze się dymny, morski i apteczny zapach w whisky z Islay? Tłumaczymy rolę torfowisk, parametr ppm oraz sposób otwierania dymnych aromatów podczas degustacji.',
    relatedCategorySlug: 'whisky-szkocka',
    sections: [
      {
        heading: 'Skąd pochodzi dym w kieliszku?',
        paragraphs: [
          'Wbrew obiegowym mitom whisky torfowa nie ma kontaktu z dymem podczas leżakowania w beczce. Aromat powstaje na samym początku produkcji, w słodowni: namoczone i skiełkowane ziarno jęczmienia suszy się w piecu zwanym kiln, pod którym pali się sprasowany torf wykopany z lokalnych torfowisk wyspy Islay.',
          'Dym torfowy osiada na lepkim ziarnie w postaci związków fenolowych. Ich stężenie mierzy się w jednostkach ppm (parts per million). Łagodne destylaty mają 5–15 ppm, podczas gdy klasyczny Ardbeg 10 osiąga około 50 ppm w słodzie.',
        ],
      },
      {
        heading: 'Jak zacząć degustację whisky z Islay?',
        paragraphs: [
          'Najlepiej degustować whisky torfową bez lodu, który zamyka lotne związki aromatyczne i pozostawia jedynie surową gorycz. Zamiast tego warto dodać kilka kropel niegazowanej wody źródlanej o temperaturze pokojowej — woda przełamuje zasłonę dymu i wydobywa ukrytą słodycz cytrusów, wanilii i miodu.',
        ],
      },
    ],
  },
  {
    slug: 'jak-pic-i-degustowac-whisky',
    title: 'Jak pić i degustować whisky? Szkło Glencairn, temperatura i dodatek wody',
    metaTitle: 'Jak pić i degustować whisky? Szkło, temperatura i woda | godwhiskeys',
    metaDescription:
      'Zasady świadomej degustacji whisky: wybór kieliszka tulipanowego Glencairn, odpowiednia temperatura serwowania, rola kilku kropel wody i analiza aromatu.',
    categoryLabel: 'Kultura degustacji',
    publishedAt: '2026-08-30',
    readingTime: '4 min czytania',
    image: '/images/hero_whisky_cellar_1796893267116.jpg',
    imageAlt: 'Kieliszek degustacyjny z bursztynową whisky na łupkowym stole',
    excerpt:
      'Odpowiedni kieliszek i temperatura serwowania pozwalają dostrzec dziesiątki nut ukrytych w dojrzałym destylacie. Poznaj cztery kroki profesjonalnej oceny sensorycznej.',
    relatedCategorySlug: 'whisky-single-malt',
    sections: [
      {
        heading: 'Szkło tulipanowe zamiast szerokiej szklanki z lodem',
        paragraphs: [
          'Szerokie szklanki typu tumbler (rocks) z grubym dnem i lodem świetnie sprawdzają się przy koktajlach typu Old Fashioned, ale rozpraszają lotne estry czystej whisky. Do oceny sensorycznej pojedynczych destylatów stosuje się zwężany ku górze kieliszek tulipanowy (np. Glencairn lub Copita), który koncentruje bukiet wprost pod nosem.',
        ],
      },
      {
        heading: 'Temperatura, czas i kropla wody',
        paragraphs: [
          'Optymalna temperatura degustacji to 18–21°C. Po nalaniu 25–30 ml trunku warto odczekać kilka minut, aby alkohol delikatnie odparował z powierzchni. W przypadku edycji o mocy powyżej 46% alk. (jak Nikka From The Barrel 51,4% lub Wild Turkey 101) dodanie dwóch do pięciu kropel miękkiej wody otwiera warstwy owocowe i łagodzi alkoholowe rozgrzanie.',
        ],
      },
    ],
  },
];

export function getProductBySlug(slug: string): WhiskeyProduct | undefined {
  return WHISKEY_PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): WhiskeyCategory | undefined {
  return WHISKEY_CATEGORIES.find((c) => c.slug === slug);
}

export function getProductsByCategorySlug(slug: string): WhiskeyProduct[] {
  return WHISKEY_PRODUCTS.filter((p) => p.categorySlugs.includes(slug));
}

export function getArticleBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((a) => a.slug === slug);
}
