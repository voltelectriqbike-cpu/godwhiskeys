'use client';

import Link from 'next/link';
import type { WhiskeyCategory, WhiskeyProduct } from '@/data/whiskey';
import { CATEGORY_EN_TRANSLATIONS } from '@/data/whiskey-en';
import { ProductDetailView } from '@/components/ProductDetailView';
import { ProductCard } from '@/components/ProductCard';
import { useLanguage } from '@/components/LanguageContext';

interface ProductContentProps {
  product: WhiskeyProduct;
  primaryCategory?: WhiskeyCategory;
  relatedProducts: WhiskeyProduct[];
}

export function ProductContent({
  product,
  primaryCategory,
  relatedProducts,
}: ProductContentProps) {
  const { locale, t } = useLanguage();

  const categoryLabel = primaryCategory
    ? locale === 'en'
      ? CATEGORY_EN_TRANSLATIONS[primaryCategory.slug]?.shortLabel ?? primaryCategory.shortLabel
      : primaryCategory.shortLabel
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.productPage.homeBreadcrumb}
        </Link>
        {primaryCategory && categoryLabel && (
          <>
            <span aria-hidden="true">/</span>
            <Link
              href={`/kategoria/${primaryCategory.slug}`}
              className="hover:text-[#121110] hover:underline"
            >
              {categoryLabel}
            </Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{product.name}</span>
      </nav>

      <ProductDetailView product={product} />

      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-[#DDD4C7] pt-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 id="related-heading" className="font-serif text-2xl font-semibold text-[#121110]">
              {t.productPage.relatedHeading}
            </h2>
            {primaryCategory && (
              <Link
                href={`/kategoria/${primaryCategory.slug}`}
                className="text-xs font-medium text-[#121110] hover:text-[#9A5114] hover:underline"
              >
                {t.productPage.viewAllCategory}
              </Link>
            )}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
