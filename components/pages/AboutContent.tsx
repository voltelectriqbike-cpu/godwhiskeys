'use client';

import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

export function AboutContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.about.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{t.about.breadcrumb}</span>
      </nav>

      <header className="mb-10 border-b border-[#DDD4C7] pb-8">
        <p className="font-mono text-xs text-[#9A5114]">{t.about.kicker}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#121110] sm:text-5xl">
          {t.about.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A433C]">
          {t.about.intro}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 border border-[#DDD4C7] bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-[#121110]">
            {t.about.storyTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#3B342D]">{t.about.storyP1}</p>
          <p className="text-sm leading-relaxed text-[#3B342D]">{t.about.storyP2}</p>

          <div className="flex flex-wrap gap-3 border-t border-[#ECE6DC] pt-6">
            <Link
              href="/sklep"
              className="inline-flex items-center gap-2 bg-[#121110] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2C2723]"
            >
              <span>{t.about.ctaShop}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center border border-[#D4C9BA] bg-[#FAF8F5] px-5 py-2.5 text-xs font-medium text-[#121110] transition-colors hover:border-[#121110]"
            >
              {t.about.ctaContact}
            </Link>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#121110]">
              {t.about.standardsTitle}
            </h2>
            <div className="mt-5 space-y-5">
              {t.about.standards.map((item) => (
                <div key={item.title} className="border-b border-[#ECE6DC] pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5114]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-[#121110]">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A433C]">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
