'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GUIDE_ARTICLES } from '@/data/whiskey';
import { ARTICLE_EN_TRANSLATIONS } from '@/data/whiskey-en';
import { useLanguage } from '@/components/LanguageContext';

export function GuideIndexContent() {
  const { locale, t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.guide.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{t.guide.guideBreadcrumb}</span>
      </nav>

      <header className="mb-10 border-b border-[#DDD4C7] pb-8">
        <p className="font-mono text-xs text-[#9A5114]">{t.guide.indexKicker}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#121110] sm:text-5xl">
          {t.guide.indexH1}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A433C]">
          {t.guide.indexSubtitle}
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {GUIDE_ARTICLES.map((article) => {
          const en = ARTICLE_EN_TRANSLATIONS[article.slug];
          const title = locale === 'en' && en ? en.title : article.title;
          const categoryLabel =
            locale === 'en' && en ? en.categoryLabel : article.categoryLabel;
          const readingTime = locale === 'en' && en ? en.readingTime : article.readingTime;
          const excerpt = locale === 'en' && en ? en.excerpt : article.excerpt;

          return (
            <article
              key={article.slug}
              className="group flex flex-col justify-between border border-[#DDD4C7] bg-white"
            >
              <div>
                <Link
                  href={`/przewodnik/${article.slug}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-[#EFEAE2]"
                >
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="space-y-3 p-6">
                  <div className="flex items-center gap-2 text-xs text-[#6A6056]">
                    <span>{categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{readingTime}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold leading-snug text-[#121110]">
                    <Link
                      href={`/przewodnik/${article.slug}`}
                      className="transition-colors hover:text-[#9A5114]"
                    >
                      {title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4A433C]">{excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  href={`/przewodnik/${article.slug}`}
                  className="inline-flex items-center gap-2 border-t border-[#ECE6DC] pt-4 text-xs font-semibold text-[#121110] hover:text-[#9A5114]"
                >
                  <span>{t.guide.readMore}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
