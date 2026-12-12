'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { GuideArticle, WhiskeyCategory } from '@/data/whiskey';
import { ARTICLE_EN_TRANSLATIONS, CATEGORY_EN_TRANSLATIONS } from '@/data/whiskey-en';
import { useLanguage } from '@/components/LanguageContext';

interface GuideArticleContentProps {
  article: GuideArticle;
  relatedCategory?: WhiskeyCategory;
}

export function GuideArticleContent({ article, relatedCategory }: GuideArticleContentProps) {
  const { locale, t } = useLanguage();
  const en = ARTICLE_EN_TRANSLATIONS[article.slug];

  const title = locale === 'en' && en ? en.title : article.title;
  const categoryLabel = locale === 'en' && en ? en.categoryLabel : article.categoryLabel;
  const readingTime = locale === 'en' && en ? en.readingTime : article.readingTime;
  const excerpt = locale === 'en' && en ? en.excerpt : article.excerpt;
  const sections = locale === 'en' && en ? en.sections : article.sections;

  const catEn = relatedCategory ? CATEGORY_EN_TRANSLATIONS[relatedCategory.slug] : undefined;
  const catTitle =
    relatedCategory && locale === 'en' && catEn ? catEn.title : relatedCategory?.title;
  const catIntro =
    relatedCategory && locale === 'en' && catEn
      ? catEn.shortIntro
      : relatedCategory?.shortIntro;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.guide.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/przewodnik" className="hover:text-[#121110] hover:underline">
          {t.guide.guideBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-[#121110]">{title}</span>
      </nav>

      <header className="space-y-4 border-b border-[#DDD4C7] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6056]">
          <span className="font-medium text-[#9A5114]">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{readingTime}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>
            {t.guide.publishedPrefix} {article.publishedAt}
          </time>
        </div>

        <h1 className="font-serif text-3xl font-semibold leading-tight text-[#121110] sm:text-5xl">
          {title}
        </h1>

        <p className="text-base leading-relaxed text-[#4A433C] sm:text-lg">{excerpt}</p>
      </header>

      <div className="relative my-8 aspect-[16/9] w-full overflow-hidden border border-[#DDD4C7] bg-[#EFEAE2]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>

      <div className="space-y-8 border-b border-[#DDD4C7] pb-10">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#121110]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[#2D2823]">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      {relatedCategory && catTitle && (
        <aside className="mt-10 flex flex-col justify-between gap-4 border border-[#DDD4C7] bg-white p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#9A5114]">{t.guide.relatedKicker}</p>
            <h2 className="font-serif text-xl font-semibold text-[#121110]">{catTitle}</h2>
            <p className="text-sm text-[#5C5349]">{catIntro}</p>
          </div>
          <Link
            href={`/kategoria/${relatedCategory.slug}`}
            className="inline-flex shrink-0 items-center gap-2 bg-[#121110] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#2C2723]"
          >
            <span>{t.guide.goToCategory}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </aside>
      )}
    </article>
  );
}
