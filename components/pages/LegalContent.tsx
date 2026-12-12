'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageContext';

export function LegalContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.legal.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{t.legal.breadcrumb}</span>
      </nav>

      <header className="mb-10 border-b border-[#DDD4C7] pb-8">
        <p className="font-mono text-xs text-[#9A5114]">{t.legal.kicker}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#121110] sm:text-5xl">
          {t.legal.h1}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A433C]">{t.legal.intro}</p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed text-[#2D2823] sm:text-base">
        <section id="zezwolenie" className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#121110]">{t.legal.s1Title}</h2>
          <div className="mt-4 space-y-3">
            <p>{t.legal.s1P1}</p>
            <p>{t.legal.s1P2}</p>
          </div>
        </section>

        <section className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#121110]">{t.legal.s2Title}</h2>
          <div className="mt-4 space-y-3">
            <p>{t.legal.s2P1}</p>
            <p>{t.legal.s2P2}</p>
          </div>
        </section>

        <section className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#121110]">{t.legal.s3Title}</h2>
          <div className="mt-4 space-y-3">
            <p>{t.legal.s3P1}</p>
            <p className="font-semibold">{t.legal.s3P2}</p>
          </div>
        </section>

        <section className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#121110]">{t.legal.s4Title}</h2>
          <div className="mt-4 space-y-3">
            <p>{t.legal.s4P1}</p>
            <p>{t.legal.s4P2}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
