import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getArticleBySlug,
  getCategoryBySlug,
  GUIDE_ARTICLES,
} from '@/data/whiskey';
import { GuideArticleContent } from '@/components/pages/GuideArticleContent';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonicalPath = `/przewodnik/${article.slug}`;
  const baseUrl = getSiteUrl();

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalPath,
      languages: {
        'pl-PL': canonicalPath,
        'en-GB': `${canonicalPath}?lang=en`,
      },
    },
    openGraph: {
      type: 'article',
      locale: 'pl_PL',
      alternateLocale: ['en_GB'],
      url: `${baseUrl}${canonicalPath}`,
      title: article.metaTitle,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 675,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.image],
    },
  };
}

export default async function GuideArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedCategory = getCategoryBySlug(article.relatedCategorySlug);

  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: 'Przewodnik', url: '/przewodnik' },
    { name: article.title, url: `/przewodnik/${article.slug}` },
  ];

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), buildArticleSchema(article)]} />
      <GuideArticleContent article={article} relatedCategory={relatedCategory} />
    </>
  );
}
