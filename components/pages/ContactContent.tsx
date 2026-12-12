'use client';

import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { useLanguage } from '@/components/LanguageContext';

export function ContactContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.contact.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{t.contact.breadcrumb}</span>
      </nav>

      <header className="mb-10 border-b border-[#DDD4C7] pb-8">
        <p className="font-mono text-xs text-[#9A5114]">{t.contact.kicker}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#121110] sm:text-5xl">
          {t.contact.h1}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A433C]">
          {t.contact.intro}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-5 border border-[#DDD4C7] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#121110]">
              {t.contact.detailsHeading}
            </h2>

            <div className="space-y-4 text-sm text-[#3B342D]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5114]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121110]">godwhiskeys Sp. z o.o.</p>
                  <p>ul. Mokotowska 49, 00-542 Warszawa</p>
                  <p className="mt-1 font-mono text-xs text-[#6A6056]">
                    NIP: 525-298-41-07 · REGON: 524109832 · KRS: 0000941284
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5114]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121110]">{t.contact.phoneHeading}</p>
                  <p className="font-mono text-xs">+48 22 419 82 40</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5114]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121110]">{t.contact.emailHeading}</p>
                  <p>kontakt@godwhiskeys.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5114]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121110]">{t.contact.hoursHeading}</p>
                  <p>{t.contact.hoursWeekday}</p>
                  <p>{t.contact.hoursSaturday}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#ECE6DC] pt-4 text-xs leading-relaxed text-[#5C5349]">
              {t.contact.idNotice}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
