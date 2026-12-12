'use client';

import Link from 'next/link';
import { WHISKEY_CATEGORIES } from '@/data/whiskey';
import { CATEGORY_EN_TRANSLATIONS } from '@/data/whiskey-en';
import { useLanguage } from '@/components/LanguageContext';

export function SiteFooter() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <footer className="border-t border-[#DDD4C7] bg-[#121110] text-[#E8E2D9]">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="space-y-2 md:col-span-3">
            <p className="font-serif text-lg font-semibold tracking-tight text-white">
              {t.brandName}
            </p>
            <p className="text-xs leading-snug text-[#B6ACA0]">{t.footer.about}</p>
            <div className="inline-flex items-center gap-2 pt-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setLocale('pl')}
                className={`cursor-pointer ${
                  locale === 'pl' ? 'font-semibold text-white underline' : 'text-[#9C9184] hover:text-white'
                }`}
              >
                Polski (zł)
              </button>
              <span className="text-[#5C5349]">/</span>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`cursor-pointer ${
                  locale === 'en' ? 'font-semibold text-white underline' : 'text-[#9C9184] hover:text-white'
                }`}
              >
                English (£)
              </button>
            </div>
          </div>

          <div className="space-y-2 md:col-span-4">
            <h2 className="font-serif text-sm font-semibold tracking-wide text-white">
              {t.footer.catalogueHeading}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#B6ACA0]">
              {WHISKEY_CATEGORIES.map((category) => {
                const label =
                  locale === 'en'
                    ? CATEGORY_EN_TRANSLATIONS[category.slug]?.shortLabel ?? category.shortLabel
                    : category.shortLabel;
                return (
                  <li key={category.slug}>
                    <Link
                      href={`/kategoria/${category.slug}`}
                      className="transition-colors hover:text-white hover:underline hover:underline-offset-2"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-2 md:col-span-2">
            <h2 className="font-serif text-sm font-semibold tracking-wide text-white">
              {t.footer.knowledgeHeading}
            </h2>
            <ul className="space-y-1 text-xs text-[#B6ACA0]">
              <li>
                <Link
                  href="/przewodnik"
                  className="transition-colors hover:text-white hover:underline hover:underline-offset-2"
                >
                  {t.footer.guideLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/regulamin-i-prawo"
                  className="transition-colors hover:text-white hover:underline hover:underline-offset-2"
                >
                  {t.footer.legalLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/regulamin-i-prawo#zezwolenie"
                  className="transition-colors hover:text-white hover:underline hover:underline-offset-2"
                >
                  {t.footer.licenseLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="transition-colors hover:text-white hover:underline hover:underline-offset-2"
                >
                  {t.footer.contactLink}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 md:col-span-3">
            <h2 className="font-serif text-sm font-semibold tracking-wide text-white">
              {t.footer.companyHeading}
            </h2>
            <div className="space-y-0.5 text-xs leading-snug text-[#B6ACA0]">
              <p>godwhiskeys Sp. z o.o. · ul. Mokotowska 49, Warszawa</p>
              <p className="font-mono text-[11px]">NIP: 525-298-41-07 · REGON: 524109832</p>
              <p className="pt-0.5">
                <a
                  href="mailto:kontakt@godwhiskeys.com"
                  className="transition-colors hover:text-white hover:underline"
                >
                  kontakt@godwhiskeys.com
                </a>
                <span className="mx-1.5 text-[#5C5349]">·</span>
                <span className="font-mono text-[11px]">+48 22 419 82 40</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-[#2B2723] pt-4 text-[11px] leading-snug text-[#A3988C]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium text-[#D6CFC5]">{t.footer.healthWarning}</p>
            <p className="text-[#756B61]">
              © {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>
          <p className="mt-1.5 text-[#8A8075]">{t.footer.complianceText}</p>
        </div>
      </div>
    </footer>
  );
}
