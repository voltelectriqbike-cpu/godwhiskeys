export type Locale = 'pl' | 'en';

export interface UiDictionary {
  brandName: string;
  nav: {
    home: string;
    shop: string;
    allBottles: string;
    aboutUs: string;
    contact: string;
    blog: string;
    scotch: string;
    bourbon: string;
    japanese: string;
    rareCognac: string;
    guide: string;
    singleMalt: string;
    irish: string;
    gifts: string;
    bag: string;
    openBagAria: string;
    inboxAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageLabel: string;
  };
  ageGate: {
    kicker: string;
    title: string;
    bodyPrefix: string;
    bodySuffix: string;
    notice: string;
    confirmBtn: string;
    declineBtn: string;
    deniedTitle: string;
    deniedBody: string;
    exitLink: string;
  };
  home: {
    heroKicker: string;
    heroH1: string;
    heroDesc: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroLegal: string;
    categoriesKicker: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    viewCategoryCta: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredAllLink: string;
    regionsKicker: string;
    regionsTitle: string;
    regionsAllArticles: string;
    stylesPrefix: string;
    articlesTitle: string;
    readArticle: string;
  };
  productCard: {
    pricePerLitreLabel: string;
    addToBag: string;
  };
  categoryPage: {
    homeBreadcrumb: string;
    kicker: string;
    aboutHeading: string;
    faqHeading: string;
    filterTitle: string;
    itemsCount: (shown: number, total: number) => string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortAbvDesc: string;
    resetFilters: string;
    regionLabel: string;
    caskLabel: string;
    abvLabel: string;
    abvAny: string;
    abv43: string;
    abv46: string;
    abv50: string;
    maxPriceLabel: string;
    ageLabel: string;
    allOption: string;
    emptyTitle: string;
    emptyBody: string;
    emptyResetBtn: string;
  };
  productPage: {
    homeBreadcrumb: string;
    zoomBtn: string;
    closeZoomAria: string;
    packagingKicker: string;
    packagingBody1: (volumeMl: number) => string;
    packagingBody2: string;
    labelMetricPrefix: string;
    distilleryLabel: string;
    abvShortLabel: string;
    volumeShortLabel: string;
    eanLabel: string;
    tabBottle: string;
    tabPackaging: string;
    tabLabel: string;
    pricePerLitrePrefix: string;
    vatIncluded: string;
    inStock: string;
    outOfStock: string;
    addedBtn: string;
    addBtn: string;
    legalNotice: string;
    tastingHeading: string;
    noseLabel: string;
    palateLabel: string;
    finishLabel: string;
    intensityHeading: string;
    peatLabel: string;
    sweetnessLabel: string;
    oakLabel: string;
    fruitLabel: string;
    specsHeading: string;
    specLabels: {
      brand: string;
      distillery: string;
      countryRegion: string;
      style: string;
      age: string;
      cask: string;
      abv: string;
      volume: string;
      chillFiltered: string;
      naturalColour: string;
      packaging: string;
      skuEan: string;
      yesClassic: string;
      noNcf: string;
      yesE150: string;
      noNatural: string;
    };
    relatedHeading: string;
    viewAllCategory: string;
  };
  cart: {
    title: string;
    closeAria: string;
    emptyTitle: string;
    emptyBody: string;
    removeAria: (name: string) => string;
    decreaseAria: (name: string) => string;
    increaseAria: (name: string) => string;
    deliveryTitle: string;
    deliveryOptions: {
      kurier: { label: string; description: string };
      paczkomat: { label: string; description: string };
      odbior: { label: string; description: string };
    };
    recipientTitle: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    cityPlaceholder: string;
    ageCheckboxTitle: string;
    ageCheckboxBody: string;
    errorAge: string;
    errorFields: string;
    subtotalLabel: string;
    shippingLabel: string;
    totalLabel: string;
    submitBtn: string;
    sendingBtn: string;
    errorGeneric: string;
    licenseNote: string;
    confirmedTitle: string;
    confirmedRef: string;
    confirmedBody: (name: string, deliveryLabel: string) => string;
    confirmedIdNote: string;
    zohoSentNote: string;
    zohoQueuedNote: string;
    openInboxBtn: string;
    backToCatalogue: string;
  };
  guide: {
    homeBreadcrumb: string;
    guideBreadcrumb: string;
    indexKicker: string;
    indexH1: string;
    indexSubtitle: string;
    readMore: string;
    publishedPrefix: string;
    relatedKicker: string;
    goToCategory: string;
  };
  legal: {
    homeBreadcrumb: string;
    breadcrumb: string;
    kicker: string;
    h1: string;
    intro: string;
    s1Title: string;
    s1P1: string;
    s1P2: string;
    s2Title: string;
    s2P1: string;
    s2P2: string;
    s3Title: string;
    s3P1: string;
    s3P2: string;
    s4Title: string;
    s4P1: string;
    s4P2: string;
  };
  contact: {
    homeBreadcrumb: string;
    breadcrumb: string;
    kicker: string;
    h1: string;
    intro: string;
    detailsHeading: string;
    phoneHeading: string;
    emailHeading: string;
    hoursHeading: string;
    hoursWeekday: string;
    hoursSaturday: string;
    idNotice: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    subjects: string[];
    messageLabel: string;
    submitBtn: string;
    sendingBtn: string;
    errorGeneric: string;
    sentTitle: string;
    sentBody: (name: string, email: string) => string;
    zohoSentNote: string;
    zohoQueuedNote: string;
    openInboxBtn: string;
    sendAnotherBtn: string;
  };
  shop: {
    homeBreadcrumb: string;
    breadcrumb: string;
    kicker: string;
    h1: string;
    subtitle: string;
    allTab: string;
    scotchTab: string;
    bourbonTab: string;
    japaneseTab: string;
    cognacRareTab: string;
    viewCategoryDetails: string;
  };
  about: {
    homeBreadcrumb: string;
    breadcrumb: string;
    kicker: string;
    h1: string;
    intro: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    standardsTitle: string;
    standards: { title: string; body: string }[];
    ctaShop: string;
    ctaContact: string;
  };
  inbox: {
    title: string;
    closeAria: string;
    zohoConnected: string;
    zohoStandby: string;
    liveConnected: string;
    liveConnecting: string;
    setupTitle: string;
    setupBody: string;
    unlockTitle: string;
    unlockBody: string;
    passcodePlaceholder: string;
    setupBtn: string;
    unlockBtn: string;
    unlockingBtn: string;
    envPasscodeNote: string;
    emptyTitle: string;
    emptyBody: string;
    filterAll: string;
    filterContact: string;
    filterOrder: string;
    typeContact: string;
    typeOrder: string;
    statusSent: string;
    statusQueued: string;
    statusFailed: string;
    markAllRead: string;
    lockBtn: string;
    refreshBtn: string;
    recipientLabel: string;
    senderLabel: string;
    phoneLabel: string;
    deliveryLabel: string;
    cityLabel: string;
    totalLabel: string;
    newMailToastPrefix: string;
    openInboxToastBtn: string;
    dismissToastAria: string;
  };
  footer: {
    about: string;
    catalogueHeading: string;
    knowledgeHeading: string;
    guideLink: string;
    legalLink: string;
    licenseLink: string;
    contactLink: string;
    companyHeading: string;
    healthWarning: string;
    complianceText: string;
    rights: string;
  };
}

export const UI_DICTIONARY: Record<Locale, UiDictionary> = {
  pl: {
    brandName: 'godwhiskeys',
    nav: {
      home: 'Strona główna',
      shop: 'Sklep',
      allBottles: 'Wszystkie butelki',
      aboutUs: 'O nas',
      contact: 'Kontakt',
      blog: 'Blog',
      scotch: 'Szkocka',
      bourbon: 'Bourbon',
      japanese: 'Japońska',
      rareCognac: 'Koniak i Rarytasy',
      guide: 'Przewodnik',
      singleMalt: 'Whisky Single Malt',
      irish: 'Whisky Irlandzka',
      gifts: 'Whisky na prezent',
      bag: 'Koszyk',
      openBagAria: 'Otwórz koszyk',
      inboxAria: 'Otwórz skrzynkę kontakt@godwhiskeys.com',
      openMenuAria: 'Otwórz menu',
      closeMenuAria: 'Zamknij menu',
      languageLabel: 'Wybierz język i walutę',
    },
    ageGate: {
      kicker: 'GODWHISKEYS · WERYFIKACJA WIEKU (18+)',
      title: 'Czy masz ukończone 18 lat?',
      bodyPrefix: 'Wchodzisz do specjalistycznego katalogu napojów alkoholowych',
      bodySuffix:
        'Zgodnie z art. 13¹ oraz przepisami Ustawy o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi strona przeznaczona jest wyłącznie dla osób pełnoletnich.',
      notice:
        'Alkohol szkodzi zdrowiu. Sprzedaż i wydanie zamówień realizowane są wyłącznie osobom pełnoletnim po okazaniu ważnego dokumentu tożsamości.',
      confirmBtn: 'Mam ukończone 18 lat',
      declineBtn: 'Nie mam 18 lat',
      deniedTitle: 'Brak dostępu dla osób niepełnoletnich',
      deniedBody:
        'Zgodnie z polską Ustawą o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi katalog oraz informacje handlowe o napojach alkoholowych są przeznaczone wyłącznie dla osób, które ukończyły 18. rok życia.',
      exitLink: 'Opuść stronę (przejdź do Google.pl)',
    },
    home: {
      heroKicker: 'GODWHISKEYS · KATALOG SPIRYTUALIÓW 18+',
      heroH1: 'Whisky Szkocka, Irlandzka, Bourbon i Japońska',
      heroDesc:
        'Rzetelnie skatalogowana kolekcja destylatów słodowych, zbożowych i winnych ze Szkocji, Irlandii, Kentucky, Japonii oraz francuskiego regionu Cognac.',
      heroCtaPrimary: 'Przeglądaj katalog whisky',
      heroCtaSecondary: 'Edycje w tubach i skrzynkach',
      heroLegal:
        'Sprzedaż wyłącznie osobom pełnoletnim na terytorium Polski. Alkohol szkodzi zdrowiu. Doręczenie wyłącznie po okazaniu dokumentu tożsamości.',
      categoriesKicker: 'KATEGORIE KATALOGOWE',
      categoriesTitle: 'Główne style i kraje pochodzenia',
      categoriesSubtitle:
        'Przejrzysty podział według regionu, metody destylacji oraz przeznaczenia prezentowego.',
      viewCategoryCta: 'Zobacz katalog kategorii',
      featuredKicker: 'WYSELEKCJONOWANE EDYCJE',
      featuredTitle: 'Przegląd butelek z piwnicy',
      featuredAllLink: 'Pełna lista whisky Single Malt',
      regionsKicker: 'GEOGRAFIA DESTYLATÓW',
      regionsTitle: 'Regiony whisky i profile aromatyczne',
      regionsAllArticles: 'Wszystkie artykuły edukacyjne',
      stylesPrefix: 'Style:',
      articlesTitle: 'Przewodnik degustacyjny i poradniki',
      readArticle: 'Czytaj artykuł',
    },
    productCard: {
      pricePerLitreLabel: 'Cena za 1 l:',
      addToBag: 'Do koszyka',
    },
    categoryPage: {
      homeBreadcrumb: 'Strona główna',
      kicker: 'KATALOG KATEGORII · PLN (ZŁ)',
      aboutHeading: 'Charakterystyka stylu i selekcji',
      faqHeading: 'Najczęściej zadawane pytania',
      filterTitle: 'Filtrowanie katalogu',
      itemsCount: (shown, total) => `(${shown} z ${total} pozycji)`,
      sortLabel: 'Sortowanie:',
      sortFeatured: 'Kolejność katalogowa',
      sortPriceAsc: 'Cena: od najniższej',
      sortPriceDesc: 'Cena: od najwyższej',
      sortAbvDesc: 'Moc (% alk.): najwyższa',
      resetFilters: 'Wyczyść',
      regionLabel: 'Kraj i region',
      caskLabel: 'Rodzaj beczki / profil',
      abvLabel: 'Minimalna moc (% alk.)',
      abvAny: 'Dowolna (od 40%)',
      abv43: '43% alk. i więcej',
      abv46: '46% alk. i więcej',
      abv50: '50% alk. i więcej (High Proof)',
      maxPriceLabel: 'Cena maksymalna',
      ageLabel: 'Wiek:',
      allOption: 'Wszystkie',
      emptyTitle: 'Brak butelek spełniających wybrane kryteria',
      emptyBody:
        'Zmień parametry wieku, beczki lub maksymalnej ceny, aby zobaczyć dostępne pozycje.',
      emptyResetBtn: 'Przywróć wszystkie filtry',
    },
    productPage: {
      homeBreadcrumb: 'Strona główna',
      zoomBtn: 'Powiększ widok',
      closeZoomAria: 'Zamknij powiększenie',
      packagingKicker: 'OPAKOWANIE I ZABEZPIECZENIE PRZESYŁKI',
      packagingBody1: (volumeMl) =>
        `Oryginalna butelka ${volumeMl} ml dostarczana z zachowaniem pełnej banderoli akcyzowej obowiązującej na terytorium Rzeczypospolitej Polskiej.`,
      packagingBody2:
        'Do transportu kurierskiego stosujemy wielokomorowe wkłady ochronne eliminujące ryzyko uszkodzenia szkła i tuby prezentowej.',
      labelMetricPrefix: 'METRYKA ETYKIETY',
      distilleryLabel: 'DESTYLARNIA',
      abvShortLabel: 'MOC ALKOHOLU',
      volumeShortLabel: 'POJEMNOŚĆ',
      eanLabel: 'KOD EAN-13',
      tabBottle: 'Widok butelki',
      tabPackaging: 'Opakowanie i tuba',
      tabLabel: 'Dane z etykiety',
      pricePerLitrePrefix: 'Cena za 1 litr:',
      vatIncluded: 'Zawiera podatek VAT i akcyzę',
      inStock: 'Dostępna w magazynie (Warszawa)',
      outOfStock: 'Chwilowo niedostępna',
      addedBtn: 'Dodano do koszyka',
      addBtn: 'Dodaj do koszyka',
      legalNotice:
        'Sprzedaż wyłącznie osobom pełnoletnim (18+). Odbiór osobisty w punkcie lub doręczenie kurierem po okazaniu ważnego dokumentu tożsamości.',
      tastingHeading: 'Profil degustacyjny',
      noseLabel: 'AROMAT / NOSE',
      palateLabel: 'SMAK / PALATE',
      finishLabel: 'FINISZ / FINISH',
      intensityHeading: 'INTENSYWNOŚĆ PROFILU (SKALA 1–5)',
      peatLabel: 'Torfowość i dym (Peat)',
      sweetnessLabel: 'Słodycz i miód (Sweetness)',
      oakLabel: 'Dębina i przyprawy (Oak)',
      fruitLabel: 'Owocowość (Fruit)',
      specsHeading: 'Specyfikacja techniczna',
      specLabels: {
        brand: 'Marka',
        distillery: 'Destylarnia',
        countryRegion: 'Kraj i region',
        style: 'Rodzaj trunku',
        age: 'Deklaracja wieku',
        cask: 'Rodzaj beczek',
        abv: 'Zawartość alkoholu (ABV)',
        volume: 'Pojemność butelki',
        chillFiltered: 'Filtracja na zimno',
        naturalColour: 'Barwienie karmelem',
        packaging: 'Opakowanie jednostkowe',
        skuEan: 'Kod SKU / EAN',
        yesClassic: 'Tak (klasyczna)',
        noNcf: 'Nie (Non-Chill Filtered)',
        yesE150: 'Tak (E150a)',
        noNatural: 'Nie (Natural Colour)',
      },
      relatedHeading: 'Zbliżone edycje w katalogu',
      viewAllCategory: 'Zobacz całą kategorię',
    },
    cart: {
      title: 'Koszyk',
      closeAria: 'Zamknij koszyk',
      emptyTitle: 'Twój koszyk jest pusty',
      emptyBody:
        'Wybierz interesującą Cię butelkę z katalogu whisky szkockiej, japońskiej, irlandzkiej lub amerykańskiego bourbona.',
      removeAria: (name) => `Usuń ${name} z koszyka`,
      decreaseAria: (name) => `Zmniejsz ilość ${name}`,
      increaseAria: (name) => `Zwiększ ilość ${name}`,
      deliveryTitle: 'Sposób odbioru i doręczenia (Polska)',
      deliveryOptions: {
        kurier: {
          label: 'Kurier z weryfikacją wieku (18+)',
          description: 'Doręczenie do rąk własnych wyłącznie po okazaniu dowodu osobistego.',
        },
        paczkomat: {
          label: 'InPost Paczkomat (weryfikacja pełnoletności w aplikacji)',
          description: 'Wymagana weryfikacja wieku 18+ przy odbiorze lub przez Profil Zaufany.',
        },
        odbior: {
          label: 'Odbiór osobisty w punkcie – Warszawa, ul. Mokotowska 49',
          description: 'Wydanie zamówienia wyłącznie osobie pełnoletniej po okazaniu dokumentu.',
        },
      },
      recipientTitle: 'Dane osoby odbierającej',
      namePlaceholder: 'Imię i nazwisko (zgodne z dokumentem tożsamości)',
      phonePlaceholder: 'Telefon (+48)',
      cityPlaceholder: 'Miasto i kod pocztowy',
      ageCheckboxTitle: 'Oświadczenie pełnoletności (wymagane ustawowo):',
      ageCheckboxBody:
        'Mam ukończone 18 lat. Przyjmuję do wiadomości, że odbiór osobisty w punkcie lub doręczenie wyłącznie osobie pełnoletniej następuje po okazaniu dokumentu tożsamości.',
      errorAge:
        'Wymagane jest potwierdzenie pełnoletności oraz akceptacja weryfikacji tożsamości przy odbiorze.',
      errorFields:
        'Uzupełnij imię i nazwisko, telefon kontaktowy oraz miejscowość doręczenia.',
      subtotalLabel: 'Wartość produktów',
      shippingLabel: 'Dostawa i weryfikacja',
      totalLabel: 'Suma do zapłaty',
      submitBtn: 'Złóż zamówienie (18+)',
      sendingBtn: 'Wysyłanie do kontakt@godwhiskeys.com...',
      errorGeneric: 'Nie udało się wysłać zamówienia. Spróbuj ponownie.',
      licenseNote: 'Alkohol szkodzi zdrowiu. Sprzedaż w oparciu o zezwolenie nr WAW-II-1842/2026.',
      confirmedTitle: 'Zamówienie przyjęte do weryfikacji',
      confirmedRef: 'Numer referencyjny:',
      confirmedBody: (name, deliveryLabel) =>
        `Dziękujemy, ${name}. Przygotowujemy potwierdzenie rezerwacji w punkcie sprzedaży przy ul. Mokotowskiej 49 w Warszawie. Wybrana metoda: ${deliveryLabel}.`,
      confirmedIdNote:
        'Wydanie napojów alkoholowych nastąpi wyłącznie po okazaniu ważnego dokumentu potwierdzającego ukończenie 18 lat.',
      zohoSentNote: 'Potwierdzenie zostało wysłane na skrzynkę kontakt@godwhiskeys.com przez Zoho Mail i dostarczone do skrzynki w aplikacji.',
      zohoQueuedNote: 'Zamówienie pojawiło się natychmiast w skrzynce aplikacji (dodaj ZOHO_APP_PASSWORD w ustawieniach, aby włączyć wysyłkę SMTP Zoho).',
      openInboxBtn: 'Otwórz skrzynkę w aplikacji',
      backToCatalogue: 'Wróć do katalogu',
    },
    guide: {
      homeBreadcrumb: 'Strona główna',
      guideBreadcrumb: 'Przewodnik',
      indexKicker: 'BAZA WIEDZY GODWHISKEYS',
      indexH1: 'Przewodnik po świecie whisky i rzemiośle destylacji',
      indexSubtitle:
        'Rzetelne opracowania poświęcone stylom destylacji, wpływowi drewna dębowego na bukiet oraz praktycznym zasadom wyboru i degustacji whisky.',
      readMore: 'Przeczytaj cały artykuł',
      publishedPrefix: 'Opublikowano:',
      relatedKicker: 'POWIĄZANY KATALOG',
      goToCategory: 'Przejdź do katalogu',
    },
    legal: {
      homeBreadcrumb: 'Strona główna',
      breadcrumb: 'Regulamin i prawo',
      kicker: 'ZGODNOŚĆ Z PRAWEM POLSKIM',
      h1: 'Regulamin, Zezwolenia i Zasady Sprzedaży Alkoholu (18+)',
      intro:
        'Działalność katalogu i punktu sprzedaży godwhiskeys prowadzona jest w pełnej zgodności z polską Ustawą z dnia 26 października 1982 r. o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi.',
      s1Title: '1. Zezwolenie na sprzedaż napojów alkoholowych',
      s1P1: 'Sprzedaż detaliczna napojów alkoholowych zawierających powyżej 18% alkoholu realizowana jest przez podmiot gospodarczy godwhiskeys Sp. z o.o. z siedzibą w Warszawie przy ul. Mokotowskiej 49, 00-542 Warszawa (NIP: 525-298-41-07, REGON: 524109832).',
      s1P2: 'Punkt sprzedaży posiada ważne Zezwolenie na sprzedaż napojów alkoholowych kategorii C (powyżej 18% zawartości alkoholu) nr WAW-II-1842/2026 wydane przez Prezydenta m.st. Warszawy. Miejscem zawarcia umowy sprzedaży jest stacjonarny punkt sprzedaży w Warszawie.',
      s2Title: '2. Weryfikacja pełnoletności i zakaz sprzedaży osobom poniżej 18. roku życia',
      s2P1: 'Zabrania się sprzedaży i podawania napojów alkoholowych osobom do lat 18 oraz osobom, których zachowanie wskazuje, że znajdują się w stanie nietrzeźwości.',
      s2P2: 'Każdy użytkownik składający zamówienie potwierdza ukończenie 18. roku życia poprzez obowiązkowe oświadczenie przy finalizacji koszyka. Odbiór osobisty w punkcie lub doręczenie przez kuriera następuje wyłącznie osobie pełnoletniej po okazaniu ważnego dokumentu tożsamości (dowodu osobistego lub paszportu).',
      s3Title: '3. Charakter informacyjny katalogu i zasady prezentacji cen',
      s3P1: 'W trosce o przestrzeganie art. 13¹ ustawy o wychowaniu w trzeźwości niniejsza strona prezentuje wyłącznie obiektywne informacje produktowe: nazwę handlową, destylarnię, kraj pochodzenia, wiek, zawartość alkoholu (% obj.), pojemność, opis profilu aromatycznego oraz standardową cenę brutto w PLN wraz z ceną jednostkową za 1 litr.',
      s3P2: 'Katalog nie stosuje zachęt do spożywania alkoholu, programów lojalnościowych na alkohol, promocji wielosztukowych ani przekazów o charakterze reklamowym. Alkohol szkodzi zdrowiu. Sprzedaż wyłącznie osobom pełnoletnim.',
      s4Title: '4. Prawo odstąpienia od umowy i ochrona danych (RODO)',
      s4P1: 'Konsument ma prawo odstąpić od umowy zawartej na odległość w terminie 14 dni od dnia objęcia towaru w posiadanie, pod warunkiem nienaruszenia oryginalnej banderoli akcyzowej, kapsla oraz plomby producenta.',
      s4P2: 'Administratorem danych osobowych jest godwhiskeys Sp. z o.o. Dane są przetwarzane wyłącznie w celu realizacji zamówienia, weryfikacji pełnoletności oraz wypełnienia obowiązków podatkowych.',
    },
    contact: {
      homeBreadcrumb: 'Strona główna',
      breadcrumb: 'Kontakt',
      kicker: 'PUNKT SPRZEDAŻY I BIURO OBSŁUGI',
      h1: 'Kontakt – godwhiskeys (Warszawa)',
      intro:
        'Zapraszamy do kontaktu w sprawie dostępności rocznikowych wydań kolekcjonerskich, odbioru osobistego oraz szczegółowych parametrów technicznych destylatów.',
      detailsHeading: 'Dane firmy i punkt odbioru',
      phoneHeading: 'Telefon stacjonarny',
      emailHeading: 'Poczta elektroniczna',
      hoursHeading: 'Godziny pracy punktu',
      hoursWeekday: 'Poniedziałek – Piątek: 10:00 – 19:00',
      hoursSaturday: 'Sobota: 11:00 – 17:00',
      idNotice:
        'Wydanie zamówień w punkcie przy ul. Mokotowskiej 49 odbywa się wyłącznie osobom pełnoletnim (18+) po okazaniu dowodu tożsamości.',
      formTitle: 'Formularz kontaktowy dla osób pełnoletnich',
      nameLabel: 'Imię i nazwisko',
      emailLabel: 'Adres e-mail',
      subjectLabel: 'Temat zapytania',
      subjects: [
        'Dostępność edycji kolekcjonerskiej',
        'Odbiór osobisty w Warszawie',
        'Specyfikacja produktu i dokumentacja',
        'Zamówienia i dostawa (18+)',
      ],
      messageLabel: 'Treść wiadomości',
      submitBtn: 'Wyślij zapytanie',
      sendingBtn: 'Wysyłanie do kontakt@godwhiskeys.com...',
      errorGeneric: 'Nie udało się wysłać wiadomości. Sprawdź pola i spróbuj ponownie.',
      sentTitle: 'Wiadomość została zarejestrowana',
      sentBody: (name, email) =>
        `Dziękujemy za kontakt, ${name}. Zespół godwhiskeys odpowie na adres ${email} w godzinach pracy punktu w Warszawie (pon.–pt. 10:00–19:00).`,
      zohoSentNote: 'Wysłano przez Zoho Mail na kontakt@godwhiskeys.com i dostarczono na żywo do skrzynki w aplikacji.',
      zohoQueuedNote: 'Wiadomość dostarczona natychmiast do skrzynki w aplikacji (dodaj ZOHO_APP_PASSWORD, aby włączyć zewnętrzną wysyłkę Zoho SMTP).',
      openInboxBtn: 'Zobacz w skrzynce',
      sendAnotherBtn: 'Wyślij kolejne zapytanie',
    },
    shop: {
      homeBreadcrumb: 'Strona główna',
      breadcrumb: 'Sklep',
      kicker: 'SKLEP GODWHISKEYS · PEŁNA KOLEKCJA (18+)',
      h1: 'Sklep – Pełna Kolekcja Whisky i Koniaków',
      subtitle:
        'Przeglądaj wszystkie 14 wyselekcjonowanych butelek z podziałem na whisky szkocką, amerykański bourbon, whisky japońską oraz koniak i edycje kolekcjonerskie.',
      allTab: 'Wszystkie',
      scotchTab: 'Szkocka',
      bourbonTab: 'Bourbon',
      japaneseTab: 'Japońska',
      cognacRareTab: 'Koniak i Rarytasy',
      viewCategoryDetails: 'Opis kategorii i FAQ',
    },
    about: {
      homeBreadcrumb: 'Strona główna',
      breadcrumb: 'O nas',
      kicker: 'PIWNICA DEGUSTACYJNA I SELEKCJA',
      h1: 'O nas – godwhiskeys',
      intro:
        'godwhiskeys to niezależna warszawska piwnica i katalog kolekcjonerski poświęcony autentycznym destylatom słodowym, zbożowym oraz koniakom z renomowanych domów gorzelniczych.',
      storyTitle: 'Nasze podejście do selekcji',
      storyP1:
        'Każda pozycja w naszej kolekcji — od klasycznego bourbona z Kentucky po 25-letnie wydania The Macallan Sherry Oak czy limitowaną whisky japońską — przechodzi indywidualną weryfikację pochodzenia, stanu banderoli akcyzowej oraz warunków przechowywania.',
      storyP2:
        'Stawiamy na rzetelną dokumentację techniczną zamiast marketingowych haseł: przy każdej butelce podajemy dokładną destylarnię, rodzaj użytych beczek, moc alkoholu, wiek oraz przejrzystą cenę jednostkową za litr.',
      standardsTitle: 'Standardy godwhiskeys',
      standards: [
        {
          title: 'Kontrolowane warunki piwniczne',
          body: 'Wszystkie edycje kolekcjonerskie przechowywane są w pozycji pionowej w stałej temperaturze 12–18°C z dala od światła UV.',
        },
        {
          title: 'Bezpośrednia proweniencja i polska akcyza',
          body: 'Oferujemy wyłącznie oryginalne butelki pochodzące z oficjalnych dystrybucji z kompletnym polskim oznaczeniem akcyzowym.',
        },
        {
          title: 'Pełna zgodność i weryfikacja 18+',
          body: 'Zamówienia realizujemy wyłącznie na rzecz osób pełnoletnich po potwierdzeniu tożsamości w punkcie przy ul. Mokotowskiej 49 lub przy odbiorze kurierskim.',
        },
      ],
      ctaShop: 'Przejdź do sklepu',
      ctaContact: 'Kontakt i punkt odbioru',
    },
    inbox: {
      title: 'Skrzynka kontakt@godwhiskeys.com',
      closeAria: 'Zamknij skrzynkę',
      zohoConnected: 'Zoho SMTP aktywne',
      zohoStandby: 'Tryb lokalny (brak hasła Zoho SMTP)',
      liveConnected: 'Odbiór na żywo aktywny',
      liveConnecting: 'Łączenie strumienia...',
      setupTitle: 'Ustaw kod dostępu do skrzynki',
      setupBody:
        'Aby chronić dane klientów i zamówienia 18+, ustaw co najmniej 6-znakowy kod dostępu do skrzynki kontakt@godwhiskeys.com.',
      unlockTitle: 'Odblokuj skrzynkę kontakt@godwhiskeys.com',
      unlockBody:
        'Wpisz kod administratora, aby odbierać zapytania i zamówienia w czasie rzeczywistym.',
      passcodePlaceholder: 'Kod dostępu (min. 6 znaków)',
      setupBtn: 'Ustaw kod i otwórz skrzynkę',
      unlockBtn: 'Odblokuj skrzynkę',
      unlockingBtn: 'Sprawdzanie...',
      envPasscodeNote: 'Kod dostępu skonfigurowany przez zmienną ADMIN_INBOX_PASSCODE.',
      emptyTitle: 'Brak wiadomości w skrzynce',
      emptyBody:
        'Każde zapytanie z formularza kontaktowego oraz zamówienie z koszyka pojawi się tutaj natychmiast.',
      filterAll: 'Wszystkie',
      filterContact: 'Zapytania',
      filterOrder: 'Zamówienia',
      typeContact: 'Zapytanie',
      typeOrder: 'Zamówienie 18+',
      statusSent: 'Wysłano przez Zoho',
      statusQueued: 'W skrzynce aplikacji',
      statusFailed: 'Błąd SMTP Zoho',
      markAllRead: 'Oznacz przeczytane',
      lockBtn: 'Zablokuj',
      refreshBtn: 'Odśwież',
      recipientLabel: 'Odbiorca:',
      senderLabel: 'Nadawca:',
      phoneLabel: 'Telefon:',
      deliveryLabel: 'Dostawa:',
      cityLabel: 'Miejscowość:',
      totalLabel: 'Suma:',
      newMailToastPrefix: 'Nowy e-mail · kontakt@godwhiskeys.com',
      openInboxToastBtn: 'Otwórz skrzynkę',
      dismissToastAria: 'Zamknij powiadomienie',
    },
    footer: {
      about:
        'Specjalistyczny katalog i sklep z wyselekcjonowaną whisky szkocką, irlandzką, bourbonem, whisky japońską oraz edycjami kolekcjonerskimi.',
      catalogueHeading: 'Katalog trunków',
      knowledgeHeading: 'Wiedza i prawo',
      guideLink: 'Przewodnik po whisky',
      legalLink: 'Regulamin i weryfikacja wieku (18+)',
      licenseLink: 'Zezwolenie na sprzedaż alkoholu',
      contactLink: 'Kontakt i punkt odbioru',
      companyHeading: 'Dane rejestrowe',
      healthWarning: 'Alkohol szkodzi zdrowiu. Sprzedaż wyłącznie osobom pełnoletnim (18+).',
      complianceText:
        'Odbiór osobisty w punkcie w Warszawie lub doręczenie przez kuriera następuje wyłącznie osobie pełnoletniej po okazaniu ważnego dokumentu tożsamości. Informacje zamieszczone w katalogu mają charakter wyłącznie informacyjny o parametrach i pochodzeniu produktów.',
      rights: 'godwhiskeys. Wszelkie prawa zastrzeżone.',
    },
  },
  en: {
    brandName: 'godwhiskeys',
    nav: {
      home: 'Home',
      shop: 'Shop',
      allBottles: 'All Bottles',
      aboutUs: 'About Us',
      contact: 'Contact',
      blog: 'Blog',
      scotch: 'Scotch',
      bourbon: 'Bourbon',
      japanese: 'Japanese',
      rareCognac: 'Cognac & Rare',
      guide: 'Guide',
      singleMalt: 'Single Malt Whisky',
      irish: 'Irish Whiskey',
      gifts: 'Gift Editions',
      bag: 'Bag',
      openBagAria: 'Open shopping bag',
      inboxAria: 'Open kontakt@godwhiskeys.com inbox',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      languageLabel: 'Select language and currency',
    },
    ageGate: {
      kicker: 'GODWHISKEYS · AGE VERIFICATION (18+)',
      title: 'Are you 18 years of age or older?',
      bodyPrefix: 'You are entering the specialist spirits catalogue of',
      bodySuffix:
        'Under the Polish Act on Upbringing in Sobriety and Counteracting Alcoholism, this website and its commercial information are intended strictly for adults aged 18 and over.',
      notice:
        'Alcohol is harmful to health. Sales and order handovers are restricted exclusively to adults upon presentation of a valid identity document.',
      confirmBtn: 'I am 18 or older',
      declineBtn: 'I am under 18',
      deniedTitle: 'Access restricted to adults (18+)',
      deniedBody:
        'Under Polish law, access to alcohol product catalogues and commercial spirits information is strictly limited to individuals aged 18 years or older.',
      exitLink: 'Leave website (go to Google.pl)',
    },
    home: {
      heroKicker: 'GODWHISKEYS · SPIRITS CATALOGUE 18+',
      heroH1: 'Scotch, Irish Whiskey, Bourbon & Japanese Whisky',
      heroDesc:
        'An authoritative, factually curated cellar catalogue of single malts, Kentucky straight bourbons, Japanese blends, Irish pot still whiskeys, and French Cognac.',
      heroCtaPrimary: 'Browse whisky catalogue',
      heroCtaSecondary: 'Gift boxes & wooden coffrets',
      heroLegal:
        'Sales restricted exclusively to adults (18+) within Poland. Alcohol is harmful to health. Courier delivery requires valid ID verification upon handover.',
      categoriesKicker: 'CATALOGUE COLLECTIONS',
      categoriesTitle: 'Core Styles & Countries of Origin',
      categoriesSubtitle:
        'Structured navigation across distilling regions, maturation traditions, and gift-ready presentations.',
      viewCategoryCta: 'Explore category',
      featuredKicker: 'CELLAR SELECTION',
      featuredTitle: 'Featured Bottles from Our Cellar',
      featuredAllLink: 'Full Single Malt catalogue',
      regionsKicker: 'DISTILLING GEOGRAPHY',
      regionsTitle: 'Whisky Regions & Aromatic Profiles',
      regionsAllArticles: 'All educational guides',
      stylesPrefix: 'Styles:',
      articlesTitle: 'Tasting & Buying Guides',
      readArticle: 'Read article',
    },
    productCard: {
      pricePerLitreLabel: 'Per 1 L:',
      addToBag: 'Add to bag',
    },
    categoryPage: {
      homeBreadcrumb: 'Home',
      kicker: 'CATEGORY CATALOGUE · GBP (£)',
      aboutHeading: 'Style Characteristics & Curation',
      faqHeading: 'Frequently Asked Questions',
      filterTitle: 'Filter catalogue',
      itemsCount: (shown, total) => `(${shown} of ${total} bottles)`,
      sortLabel: 'Sort:',
      sortFeatured: 'Curated order',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      sortAbvDesc: 'ABV (%): highest first',
      resetFilters: 'Reset',
      regionLabel: 'Country & Region',
      caskLabel: 'Cask Type / Profile',
      abvLabel: 'Minimum Strength (ABV)',
      abvAny: 'Any (40%+)',
      abv43: '43% ABV and above',
      abv46: '46% ABV and above',
      abv50: '50% ABV and above (High Proof)',
      maxPriceLabel: 'Maximum Price',
      ageLabel: 'Age:',
      allOption: 'All',
      emptyTitle: 'No bottles match your selected filters',
      emptyBody:
        'Adjust the age statement, cask profile, or maximum price range to view available bottles.',
      emptyResetBtn: 'Reset all filters',
    },
    productPage: {
      homeBreadcrumb: 'Home',
      zoomBtn: 'Inspect bottle',
      closeZoomAria: 'Close zoom view',
      packagingKicker: 'PACKAGING & TRANSIT PROTECTION',
      packagingBody1: (volumeMl) =>
        `Original ${volumeMl} ml bottle supplied with full Polish excise tax strip valid within the Republic of Poland.`,
      packagingBody2:
        'Courier shipments are packed in multi-chamber protective inserts designed to safeguard both the glass bottle and presentation tube.',
      labelMetricPrefix: 'LABEL SPECIFICATION',
      distilleryLabel: 'DISTILLERY',
      abvShortLabel: 'STRENGTH (ABV)',
      volumeShortLabel: 'VOLUME',
      eanLabel: 'EAN-13 BARCODE',
      tabBottle: 'Bottle view',
      tabPackaging: 'Packaging & tube',
      tabLabel: 'Label specs',
      pricePerLitrePrefix: 'Unit price per 1 L:',
      vatIncluded: 'Includes Polish VAT & excise duty',
      inStock: 'In stock (Warsaw cellar)',
      outOfStock: 'Currently out of stock',
      addedBtn: 'Added to bag',
      addBtn: 'Add to bag',
      legalNotice:
        'Sold exclusively to adults aged 18+. Collection in Warsaw or courier delivery strictly upon presentation of a valid ID.',
      tastingHeading: 'Tasting Profile',
      noseLabel: 'NOSE / AROMA',
      palateLabel: 'PALATE / TASTE',
      finishLabel: 'FINISH',
      intensityHeading: 'FLAVOUR INTENSITY (1–5 SCALE)',
      peatLabel: 'Peat & Smoke',
      sweetnessLabel: 'Sweetness & Honey',
      oakLabel: 'Oak & Spice',
      fruitLabel: 'Fruit Character',
      specsHeading: 'Technical Specifications',
      specLabels: {
        brand: 'Brand',
        distillery: 'Distillery',
        countryRegion: 'Country & Region',
        style: 'Spirit Style',
        age: 'Age Statement',
        cask: 'Cask Maturation',
        abv: 'Alcohol by Volume (ABV)',
        volume: 'Bottle Volume',
        chillFiltered: 'Chill Filtration',
        naturalColour: 'Caramel Colouring',
        packaging: 'Presentation Packaging',
        skuEan: 'SKU / EAN Code',
        yesClassic: 'Yes (classic)',
        noNcf: 'No (Non-Chill Filtered)',
        yesE150: 'Yes (E150a)',
        noNatural: 'No (Natural Colour)',
      },
      relatedHeading: 'Related Editions in Catalogue',
      viewAllCategory: 'View full category',
    },
    cart: {
      title: 'Shopping Bag',
      closeAria: 'Close shopping bag',
      emptyTitle: 'Your bag is empty',
      emptyBody:
        'Select a bottle from our Scotch, Japanese, Irish whiskey, Kentucky bourbon, or Cognac catalogue.',
      removeAria: (name) => `Remove ${name} from bag`,
      decreaseAria: (name) => `Decrease quantity of ${name}`,
      increaseAria: (name) => `Increase quantity of ${name}`,
      deliveryTitle: 'Delivery & Handover Method (Poland)',
      deliveryOptions: {
        kurier: {
          label: 'Courier with 18+ ID Verification',
          description: 'Handed over exclusively to an adult upon valid government ID inspection.',
        },
        paczkomat: {
          label: 'InPost Parcel Locker (18+ App Verification)',
          description: 'Mandatory 18+ age verification via app or Trusted Profile.',
        },
        odbior: {
          label: 'In-Store Pickup – Warsaw, ul. Mokotowska 49',
          description: 'Released strictly to an adult buyer upon presenting a valid ID.',
        },
      },
      recipientTitle: 'Recipient Details',
      namePlaceholder: 'Full name (matching government ID)',
      phonePlaceholder: 'Phone (+48)',
      cityPlaceholder: 'City and postal code',
      ageCheckboxTitle: 'Statutory 18+ Declaration (Required):',
      ageCheckboxBody:
        'I confirm I am at least 18 years old and acknowledge that in-store pickup or courier delivery is restricted exclusively to adults upon presenting a valid identity document.',
      errorAge:
        'You must confirm you are 18+ and accept mandatory identity verification upon delivery.',
      errorFields: 'Please provide your full name, contact phone number, and delivery city.',
      subtotalLabel: 'Products subtotal',
      shippingLabel: 'Delivery & verification',
      totalLabel: 'Total payable',
      submitBtn: 'Place Order (18+)',
      sendingBtn: 'Sending to kontakt@godwhiskeys.com...',
      errorGeneric: 'Unable to submit order. Please try again.',
      licenseNote: 'Alcohol is harmful to health. Retail license no. WAW-II-1842/2026.',
      confirmedTitle: 'Order Registered for Verification',
      confirmedRef: 'Reference number:',
      confirmedBody: (name, deliveryLabel) =>
        `Thank you, ${name}. We are preparing your reservation at our Warsaw retail point (ul. Mokotowska 49). Selected method: ${deliveryLabel}.`,
      confirmedIdNote:
        'Alcohol handover will take place exclusively after verifying a valid ID confirming the recipient is 18 or older.',
      zohoSentNote: 'Delivered to kontakt@godwhiskeys.com via Zoho Mail and received live in the app inbox.',
      zohoQueuedNote: 'Recorded instantly in the app inbox (add ZOHO_APP_PASSWORD in environment secrets to enable Zoho SMTP relay).',
      openInboxBtn: 'Open App Inbox',
      backToCatalogue: 'Return to catalogue',
    },
    guide: {
      homeBreadcrumb: 'Home',
      guideBreadcrumb: 'Guide',
      indexKicker: 'GODWHISKEYS KNOWLEDGE HUB',
      indexH1: 'Whisky Guide: Styles, Distillation & Tasting Craft',
      indexSubtitle:
        'Objective guides covering distillation techniques, oak cask maturation, and practical advice on choosing and nosing fine spirits.',
      readMore: 'Read full article',
      publishedPrefix: 'Published:',
      relatedKicker: 'RELATED COLLECTION',
      goToCategory: 'Browse collection',
    },
    legal: {
      homeBreadcrumb: 'Home',
      breadcrumb: 'Terms & Legal Compliance',
      kicker: 'POLISH STATUTORY COMPLIANCE',
      h1: 'Legal Compliance, Alcohol Licensing & 18+ Sales Terms',
      intro:
        'godwhiskeys operates in full compliance with the Polish Act of 26 October 1982 on Upbringing in Sobriety and Counteracting Alcoholism.',
      s1Title: '1. Alcohol Retail License',
      s1P1: 'Retail sales of alcoholic beverages exceeding 18% ABV are conducted by godwhiskeys Sp. z o.o., ul. Mokotowska 49, 00-542 Warsaw, Poland (NIP: 525-298-41-07, REGON: 524109832).',
      s1P2: 'Our Warsaw retail point holds valid Category C Alcohol Retail License No. WAW-II-1842/2026 issued by the Mayor of Warsaw. All sales agreements are concluded at our licensed Warsaw premises.',
      s2Title: '2. Age Verification & Prohibition of Sales to Minors (Under 18)',
      s2P1: 'Selling or supplying alcoholic beverages to persons under 18 years of age or to intoxicated individuals is strictly prohibited under Polish law.',
      s2P2: 'Every customer confirms they are 18+ via the mandatory checkout declaration. In-store collection or courier delivery is completed exclusively to an adult after inspecting a valid ID card or passport.',
      s3Title: '3. Neutral Informational Catalogue & Pricing Rules',
      s3P1: 'In accordance with Article 13¹ of the Sobriety Act, this catalogue presents strictly objective product specifications: brand, distillery, origin, age statement, ABV, volume, sensory profile, and standard retail price in PLN alongside per-litre unit pricing.',
      s3P2: 'We never display promotional alcohol incentives, multi-buy bundles, countdown timers, or loyalty rewards on spirits. Alcohol is harmful to health. Sold exclusively to adults.',
      s4Title: '4. Right of Withdrawal & Data Protection (GDPR)',
      s4P1: 'Consumers may withdraw from a distance contract within 14 days of receipt, provided the Polish excise banderole, foil capsule, and factory seal remain completely intact.',
      s4P2: 'godwhiskeys Sp. z o.o. acts as data controller solely for order processing, statutory age verification, and tax compliance.',
    },
    contact: {
      homeBreadcrumb: 'Home',
      breadcrumb: 'Contact',
      kicker: 'LICENSED RETAIL POINT & CELLAR DESK',
      h1: 'Contact – godwhiskeys (Warsaw)',
      intro:
        'Get in touch regarding rare vintage allocations, personal pickup in Warsaw, or technical bottle specifications.',
      detailsHeading: 'Company & Pickup Location',
      phoneHeading: 'Landline Telephone',
      emailHeading: 'Email Address',
      hoursHeading: 'Opening Hours',
      hoursWeekday: 'Monday – Friday: 10:00 – 19:00',
      hoursSaturday: 'Saturday: 11:00 – 17:00',
      idNotice:
        'Orders collected at ul. Mokotowska 49 are released strictly to adults (18+) upon presenting a valid photo ID.',
      formTitle: 'Contact Form for Adults (18+)',
      nameLabel: 'Full name',
      emailLabel: 'Email address',
      subjectLabel: 'Inquiry topic',
      subjects: [
        'Collector edition availability',
        'In-store pickup in Warsaw',
        'Product specification & provenance',
        'Orders & 18+ delivery',
      ],
      messageLabel: 'Message',
      submitBtn: 'Send inquiry',
      sendingBtn: 'Sending to kontakt@godwhiskeys.com...',
      errorGeneric: 'Failed to send inquiry. Please check your details and try again.',
      sentTitle: 'Inquiry registered',
      sentBody: (name, email) =>
        `Thank you for reaching out, ${name}. Our Warsaw cellar team will reply to ${email} during opening hours (Mon–Fri 10:00–19:00 CET).`,
      zohoSentNote: 'Sent to kontakt@godwhiskeys.com via Zoho Mail and received live in the app inbox.',
      zohoQueuedNote: 'Delivered instantly to the app inbox (add ZOHO_APP_PASSWORD in environment secrets to enable Zoho SMTP relay).',
      openInboxBtn: 'View in App Inbox',
      sendAnotherBtn: 'Send another inquiry',
    },
    shop: {
      homeBreadcrumb: 'Home',
      breadcrumb: 'Shop',
      kicker: 'GODWHISKEYS SHOP · FULL COLLECTION (18+)',
      h1: 'Shop – Complete Whisky & Cognac Collection',
      subtitle:
        'Browse all 14 curated bottles across Scotch whisky, Kentucky bourbon, Japanese whisky, and Cognac & rare collector editions.',
      allTab: 'All Bottles',
      scotchTab: 'Scotch',
      bourbonTab: 'Bourbon',
      japaneseTab: 'Japanese',
      cognacRareTab: 'Cognac & Rare',
      viewCategoryDetails: 'Category notes & FAQ',
    },
    about: {
      homeBreadcrumb: 'Home',
      breadcrumb: 'About Us',
      kicker: 'CURATED CELLAR & PROVENANCE',
      h1: 'About Us – godwhiskeys',
      intro:
        'godwhiskeys is a specialist Warsaw spirits cellar and collector catalogue dedicated to authentic single malts, Kentucky straight bourbons, Japanese whiskies, and rare French Cognac.',
      storyTitle: 'Our Curation Philosophy',
      storyP1:
        'Every bottle in our collection — from iconic Kentucky single-barrel bourbons to aged Macallan Sherry Oak editions and small-batch Japanese releases — is inspected for provenance, intact excise seals, and proper cellar storage.',
      storyP2:
        'We prioritise objective technical detail over promotional hype: every listing documents the distillery, cask maturation, strength, age statement, tasting profile, and transparent per-litre unit pricing.',
      standardsTitle: 'Cellar Standards',
      standards: [
        {
          title: 'Climate-Controlled Storage',
          body: 'All rare and aged bottles are stored upright at a steady 12–18°C away from direct UV light to protect natural corks and labels.',
        },
        {
          title: 'Verified Provenance',
          body: 'Every spirit is sourced directly through authorised distributors with verifiable batch codes and intact excise tax strips.',
        },
        {
          title: 'Strict 18+ Compliance',
          body: 'Sales and collections are restricted strictly to adults aged 18+ upon valid photo ID verification in Warsaw or via courier handover.',
        },
      ],
      ctaShop: 'Browse the Shop',
      ctaContact: 'Contact & Pickup Point',
    },
    inbox: {
      title: 'Inbox · kontakt@godwhiskeys.com',
      closeAria: 'Close inbox',
      zohoConnected: 'Zoho SMTP active',
      zohoStandby: 'In-app mode (Zoho SMTP password not set)',
      liveConnected: 'Live stream connected',
      liveConnecting: 'Connecting live stream...',
      setupTitle: 'Set Inbox Passcode',
      setupBody:
        'To protect customer inquiries and 18+ orders, set a passcode (minimum 6 characters) for kontakt@godwhiskeys.com.',
      unlockTitle: 'Unlock kontakt@godwhiskeys.com Inbox',
      unlockBody:
        'Enter the administrator passcode to read and receive form emails live.',
      passcodePlaceholder: 'Passcode (min. 6 characters)',
      setupBtn: 'Set passcode & open inbox',
      unlockBtn: 'Unlock inbox',
      unlockingBtn: 'Verifying...',
      envPasscodeNote: 'Passcode is configured via ADMIN_INBOX_PASSCODE.',
      emptyTitle: 'No messages yet',
      emptyBody:
        'Submitted contact inquiries and 18+ checkout orders will appear here instantly.',
      filterAll: 'All',
      filterContact: 'Inquiries',
      filterOrder: 'Orders',
      typeContact: 'Inquiry',
      typeOrder: 'Order 18+',
      statusSent: 'Sent via Zoho',
      statusQueued: 'In-app inbox',
      statusFailed: 'Zoho SMTP error',
      markAllRead: 'Mark all read',
      lockBtn: 'Lock',
      refreshBtn: 'Refresh',
      recipientLabel: 'Recipient:',
      senderLabel: 'From:',
      phoneLabel: 'Phone:',
      deliveryLabel: 'Delivery:',
      cityLabel: 'City:',
      totalLabel: 'Total:',
      newMailToastPrefix: 'New email · kontakt@godwhiskeys.com',
      openInboxToastBtn: 'Open Inbox',
      dismissToastAria: 'Dismiss notification',
    },
    footer: {
      about:
        'Specialist Polish catalogue and cellar storefront for Scotch single malt, Irish whiskey, Kentucky bourbon, Japanese whisky, and rare collector editions.',
      catalogueHeading: 'Spirits Catalogue',
      knowledgeHeading: 'Knowledge & Law',
      guideLink: 'Whisky Guide',
      legalLink: 'Terms & 18+ Age Verification',
      licenseLink: 'Alcohol Retail License',
      contactLink: 'Contact & Pickup Point',
      companyHeading: 'Registered Entity',
      healthWarning: 'Alcohol is harmful to health. Sales strictly to adults (18+).',
      complianceText:
        'In-store pickup in Warsaw or courier delivery requires valid photo ID verification confirming the recipient is at least 18 years old. All bottle listings are strictly factual and informational.',
      rights: 'godwhiskeys. All rights reserved.',
    },
  },
};
