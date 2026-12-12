import type { WhiskeyProduct, WhiskeyCategory, GuideArticle } from '@/data/whiskey';
import { getSiteUrl } from '@/lib/format';

export function buildOrganizationSchema() {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'LiquorStore',
    '@id': `${baseUrl}/#organization`,
    name: 'godwhiskeys',
    url: baseUrl,
    logo: `${baseUrl}/images/hero_whisky_cellar_1796893267116.jpg`,
    image: `${baseUrl}/images/hero_whisky_cellar_1796893267116.jpg`,
    description:
      'Specjalistyczny katalog i sklep online z whisky szkocką, bourbonem, whisky japońską, irlandzką oraz edycjami kolekcjonerskimi na terenie Polski.',
    email: 'kontakt@godwhiskeys.com',
    telephone: '+48 22 419 82 40',
    priceRange: '$$–$$$$',
    currenciesAccepted: 'PLN',
    paymentAccepted: 'Przelew bankowy, BLIK, Karta płatnicza',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ul. Mokotowska 49',
      addressLocality: 'Warszawa',
      postalCode: '00-542',
      addressRegion: 'Mazowieckie',
      addressCountry: 'PL',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Poland',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '11:00',
        closes: '17:00',
      },
    ],
  };
}

export function buildWebsiteSchema() {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'godwhiskeys',
    inLanguage: 'pl-PL',
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

export function buildProductSchema(product: WhiskeyProduct) {
  const baseUrl = getSiteUrl();
  const productUrl = `${baseUrl}/produkt/${product.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: `${baseUrl}${product.image}`,
    description: `${product.editorialSummary} Aromat: ${product.tastingNotes.nose}. Smak: ${product.tastingNotes.palate}.`,
    sku: product.sku,
    gtin13: product.gtin,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    category: product.style,
    countryOfOrigin: product.country,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Destylarnia', value: product.distillery },
      { '@type': 'PropertyValue', name: 'Region', value: product.region },
      { '@type': 'PropertyValue', name: 'Wiek', value: product.ageStatement },
      { '@type': 'PropertyValue', name: 'Zawartość alkoholu', value: `${product.abv}%` },
      { '@type': 'PropertyValue', name: 'Pojemność', value: `${product.volumeMl} ml` },
      { '@type': 'PropertyValue', name: 'Rodzaj beczek', value: product.caskType },
    ],
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'PLN',
      price: product.pricePln.toFixed(2),
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'godwhiskeys',
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'PL',
        },
      },
    },
  };
}

export function buildCategoryItemListSchema(
  category: WhiskeyCategory,
  products: WhiskeyProduct[]
) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: category.title,
    description: category.metaDescription,
    url: `${baseUrl}/kategoria/${category.slug}`,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${baseUrl}/produkt/${product.slug}`,
      name: product.name,
    })),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(article: GuideArticle) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    inLanguage: 'pl-PL',
    image: `${baseUrl}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'Zespół Redakcyjny godwhiskeys',
    },
    publisher: {
      '@type': 'Organization',
      name: 'godwhiskeys',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/hero_whisky_cellar_1796893267116.jpg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/przewodnik/${article.slug}`,
    },
  };
}
