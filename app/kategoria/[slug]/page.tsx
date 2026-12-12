import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getCategoryBySlug,
  getProductsByCategorySlug,
  WHISKEY_CATEGORIES,
} from '@/data/whiskey';
import { CategoryContent } from '@/components/pages/CategoryContent';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildCategoryItemListSchema,
  buildFaqSchema,
} from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WHISKEY_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  const canonicalPath = `/kategoria/${category.slug}`;
  const baseUrl = getSiteUrl();

  return {
    title: category.metaTitle,
    description: category.metaDescription,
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
      title: category.metaTitle,
      description: category.metaDescription,
      images: [
        {
          url: category.heroImage,
          width: 1200,
          height: 900,
          alt: category.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: category.metaTitle,
      description: category.metaDescription,
      images: [category.heroImage],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategorySlug(category.slug);

  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: category.shortLabel, url: `/kategoria/${category.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildCategoryItemListSchema(category, products),
          buildFaqSchema(category.faqs),
        ]}
      />
      <CategoryContent category={category} products={products} />
    </>
  );
}
