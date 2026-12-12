'use client';

import Link from 'next/link';
import type { WhiskeyCategory, WhiskeyProduct } from '@/data/whiskey';
import { WHISKEY_CATEGORIES } from '@/data/whiskey';
import { CATEGORY_EN_TRANSLATIONS } from '@/data/whiskey-en';
import { CategoryCatalogue } from '@/components/CategoryCatalogue';
import { FaqAccordion } from '@/components/FaqAccordion';
import { useLanguage } from '@/components/LanguageContext';

interface CategoryContentProps {
  category: WhiskeyCategory;
  products: WhiskeyProduct[];
}

export function CategoryContent({ category, products }: CategoryContentProps) {
  const { locale, t } = useLanguage();
  const catEn = CATEGORY_EN_TRANSLATIONS[category.slug];

  const shortLabel = locale === 'en' && catEn ? catEn.shortLabel : category.shortLabel;
  const h1 = locale === 'en' && catEn ? catEn.h1 : category.h1;
  const shortIntro = locale === 'en' && catEn ? catEn.shortIntro : category.shortIntro;
  const seoDescription =
    locale === 'en' && catEn ? catEn.seoDescription : category.seoDescription;
  const faqs = locale === 'en' && catEn ? catEn.faqs : category.faqs;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.categoryPage.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{shortLabel}</span>
      </nav>

      <header className="mb-10 border-b border-[#DDD4C7] pb-8">
        <p className="font-mono text-xs text-[#9A5114]">{t.categoryPage.kicker}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#121110] sm:text-5xl">
          {h1}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A433C]">{shortIntro}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {WHISKEY_CATEGORIES.map((item) => {
            const itemEn = CATEGORY_EN_TRANSLATIONS[item.slug];
            const itemLabel = locale === 'en' && itemEn ? itemEn.shortLabel : item.shortLabel;
            return (
              <Link
                key={item.slug}
                href={`/kategoria/${item.slug}`}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  item.slug === category.slug
                    ? 'bg-[#121110] text-white'
                    : 'border border-[#DDD4C7] bg-white text-[#4A433C] hover:border-[#121110] hover:text-[#121110]'
                }`}
              >
                {itemLabel}
              </Link>
            );
          })}
        </div>
      </header>

      <CategoryCatalogue products={products} />

      <section
        aria-labelledby="category-about-heading"
        className="mt-16 border-t border-[#DDD4C7] pt-12"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2
              id="category-about-heading"
              className="font-serif text-2xl font-semibold text-[#121110] sm:text-3xl"
            >
              {t.categoryPage.aboutHeading}
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-[#3B342D] sm:text-base">
              {seoDescription.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-[#121110]">
              {t.categoryPage.faqHeading}
            </h2>
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
