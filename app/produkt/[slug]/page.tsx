import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getCategoryBySlug,
  getProductBySlug,
  WHISKEY_PRODUCTS,
} from '@/data/whiskey';
import { ProductContent } from '@/components/pages/ProductContent';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildProductSchema } from '@/lib/schema';
import { formatPln, getSiteUrl } from '@/lib/format';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WHISKEY_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const canonicalPath = `/produkt/${product.slug}`;
  const baseUrl = getSiteUrl();
  const title = `${product.name} (${product.volumeMl} ml, ${product.abv}%) – ${formatPln(product.pricePln)}`;
  const description = `${product.name} z ${product.region} (${product.country}). ${product.editorialSummary} Sprawdź specyfikację i noty degustacyjne.`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        'pl-PL': canonicalPath,
        'en-GB': `${canonicalPath}?lang=en`,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'pl_PL',
      alternateLocale: ['en_GB'],
      url: `${baseUrl}${canonicalPath}`,
      title,
      description,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 900,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const primaryCategory = getCategoryBySlug(product.categorySlugs[0]);
  const relatedProducts = WHISKEY_PRODUCTS.filter(
    (p) =>
      p.slug !== product.slug &&
      p.categorySlugs.some((c) => product.categorySlugs.includes(c))
  ).slice(0, 3);

  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    ...(primaryCategory
      ? [{ name: primaryCategory.shortLabel, url: `/kategoria/${primaryCategory.slug}` }]
      : []),
    { name: product.name, url: `/produkt/${product.slug}` },
  ];

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), buildProductSchema(product)]} />
      <ProductContent
        product={product}
        primaryCategory={primaryCategory}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
