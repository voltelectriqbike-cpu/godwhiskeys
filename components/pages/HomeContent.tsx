'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import {
  GUIDE_ARTICLES,
  REGION_GUIDES,
  WHISKEY_CATEGORIES,
  WHISKEY_PRODUCTS,
} from '@/data/whiskey';
import {
  ARTICLE_EN_TRANSLATIONS,
  CATEGORY_EN_TRANSLATIONS,
  REGION_EN_TRANSLATIONS,
} from '@/data/whiskey-en';
import { ProductCard } from '@/components/ProductCard';
import { useLanguage } from '@/components/LanguageContext';

export function HomeContent() {
  const { locale, t } = useLanguage();
  const featuredProducts = WHISKEY_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="bg-[#F6F3EE]">
      <section className="relative overflow-hidden border-b border-[#DDD4C7] bg-[#121110] text-[#F6F3EE]">
        <Image
          src="/assets/aistudio/Code_Generated_Image_a8b65a5d.jpg"
          alt={
            locale === 'en'
              ? 'Curated spirits bottles including The Macallan 18 and Hibiki Harmony displayed on an oak barrel against illuminated cellar shelves at godwhiskeys'
              : 'Wyselekcjonowane butelki whisky, w tym The Macallan 18 i Hibiki Harmony, na dębowej beczce w piwnicy godwhiskeys'
          }
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#121110]/95 via-[#121110]/78 to-[#121110]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121110]/85 via-transparent to-[#121110]/35"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex max-w-2xl flex-col justify-between">
            <div className="space-y-6">
              <p className="font-mono text-xs tracking-wider text-[#C6A278]">
                {t.home.heroKicker}
              </p>

              <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">
                {t.home.heroH1}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#E2DBD0]">
                {t.home.heroDesc}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/kategoria/whisky-szkocka"
                  className="inline-flex items-center gap-2 bg-[#F6F3EE] px-6 py-3 text-sm font-medium text-[#121110] transition-colors hover:bg-white"
                >
                  <span>{t.home.heroCtaPrimary}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/kategoria/whisky-na-prezent"
                  className="inline-flex items-center border border-[#7A6D5F] bg-[#121110]/60 px-5 py-3 text-sm font-medium text-[#F6F3EE] backdrop-blur-xs transition-colors hover:border-[#C6A278] hover:bg-[#121110]/80 hover:text-white"
                >
                  {t.home.heroCtaSecondary}
                </Link>
              </div>
            </div>

            <div className="mt-10 flex items-start gap-3 border-t border-white/15 pt-5 text-xs leading-relaxed text-[#CFC6BA]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A278]" aria-hidden="true" />
              <p>{t.home.heroLegal}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DDD4C7] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-[#9A5114]">{t.home.categoriesKicker}</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#121110]">
              {t.home.categoriesTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C5349]">{t.home.categoriesSubtitle}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHISKEY_CATEGORIES.map((category) => {
            const catEn = CATEGORY_EN_TRANSLATIONS[category.slug];
            const title = locale === 'en' && catEn ? catEn.title : category.title;
            const intro = locale === 'en' && catEn ? catEn.shortIntro : category.shortIntro;

            return (
              <Link
                key={category.slug}
                href={`/kategoria/${category.slug}`}
                className="group flex flex-col justify-between border border-[#DDD4C7] bg-white p-6 transition-colors hover:border-[#121110]"
              >
                <div className="space-y-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#ECE6DC] bg-white p-3">
                    <Image
                      src={category.heroImage}
                      alt={category.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#121110] group-hover:text-[#9A5114]">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A433C]">{intro}</p>
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-[#ECE6DC] pt-4 text-xs font-semibold text-[#121110]">
                  <span>{t.home.viewCategoryCta}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-b border-[#DDD4C7] bg-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DDD4C7] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[#9A5114]">{t.home.featuredKicker}</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#121110]">
                {t.home.featuredTitle}
              </h2>
            </div>
            <Link
              href="/kategoria/whisky-single-malt"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#121110] hover:text-[#9A5114] hover:underline hover:underline-offset-4"
            >
              <span>{t.home.featuredAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DDD4C7] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-[#9A5114]">{t.home.regionsKicker}</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#121110]">
              {t.home.regionsTitle}
            </h2>
          </div>
          <Link
            href="/przewodnik"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#121110] hover:text-[#9A5114] hover:underline hover:underline-offset-4"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{t.home.regionsAllArticles}</span>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REGION_GUIDES.map((region) => {
            const en = REGION_EN_TRANSLATIONS[region.id];
            const item = locale === 'en' && en ? { ...region, ...en } : region;
            return (
              <article
                key={region.id}
                className="flex flex-col justify-between border border-[#DDD4C7] bg-white p-6"
              >
                <div className="space-y-2.5">
                  <p className="font-mono text-xs text-[#6A6056]">{item.country}</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#121110]">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-[#9A5114]">{item.character}</p>
                  <p className="pt-1 text-sm leading-relaxed text-[#4A433C]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#ECE6DC] pt-3 font-mono text-xs text-[#5C5349]">
                  {t.home.stylesPrefix} {item.notableStyles}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-12 border-t border-[#DDD4C7] pt-10">
          <h3 className="font-serif text-2xl font-semibold text-[#121110]">
            {t.home.articlesTitle}
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {GUIDE_ARTICLES.map((article) => {
              const en = ARTICLE_EN_TRANSLATIONS[article.slug];
              const title = locale === 'en' && en ? en.title : article.title;
              const categoryLabel =
                locale === 'en' && en ? en.categoryLabel : article.categoryLabel;
              const readingTime =
                locale === 'en' && en ? en.readingTime : article.readingTime;
              const excerpt = locale === 'en' && en ? en.excerpt : article.excerpt;

              return (
                <Link
                  key={article.slug}
                  href={`/przewodnik/${article.slug}`}
                  className="group flex flex-col justify-between border border-[#DDD4C7] bg-white p-6 transition-colors hover:border-[#121110]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#6A6056]">
                      <span>{categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{readingTime}</span>
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-[#121110] group-hover:text-[#9A5114]">
                      {title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#4A433C]">{excerpt}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#121110]">
                    {t.home.readArticle} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
