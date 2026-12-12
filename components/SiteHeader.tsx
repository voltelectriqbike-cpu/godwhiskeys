'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Mail, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { useInbox } from '@/components/InboxContext';
import { useLanguage } from '@/components/LanguageContext';

export function SiteHeader() {
  const { totalItems, openCart } = useCart();
  const { openInbox, unreadCount, isUnlocked } = useInbox();
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);

  const shopCategories = [
    { href: '/kategoria/whisky-szkocka', label: t.nav.scotch },
    { href: '/kategoria/whisky-amerykanska-bourbon', label: t.nav.bourbon },
    { href: '/kategoria/whisky-japonska', label: t.nav.japanese },
    { href: '/kategoria/rare-old-whisky-koniak', label: t.nav.rareCognac },
  ];

  const isShopActive =
    pathname === '/sklep' ||
    pathname.startsWith('/kategoria') ||
    pathname.startsWith('/produkt');

  return (
    <header className="sticky top-0 z-30 border-b border-[#DDD4C7] bg-[#F6F3EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-[#121110] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {t.brandName}
        </Link>

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-6 text-sm font-medium text-[#4A433C] lg:flex"
        >
          <Link
            href="/"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#121110] hover:underline hover:underline-offset-4 ${
              pathname === '/' ? 'text-[#121110] underline underline-offset-4' : ''
            }`}
          >
            {t.nav.home}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setShopMenuOpen(true)}
            onMouseLeave={() => setShopMenuOpen(false)}
          >
            <div className="inline-flex items-center gap-1">
              <Link
                href="/sklep"
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#121110] hover:underline hover:underline-offset-4 ${
                  isShopActive ? 'text-[#121110] underline underline-offset-4' : ''
                }`}
              >
                {t.nav.shop}
              </Link>
              <button
                type="button"
                onClick={() => setShopMenuOpen((prev) => !prev)}
                aria-expanded={shopMenuOpen}
                aria-label={t.nav.shop}
                className="inline-flex h-6 w-5 cursor-pointer items-center justify-center text-[#5C5349] transition-colors hover:text-[#121110]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    shopMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {shopMenuOpen && (
              <div className="absolute top-full left-0 z-40 w-56 pt-2">
                <div className="border border-[#DDD4C7] bg-white py-2 shadow-lg">
                  <Link
                    href="/sklep"
                    onClick={() => setShopMenuOpen(false)}
                    className="block border-b border-[#ECE6DC] px-4 py-2 text-xs font-semibold text-[#121110] transition-colors hover:bg-[#F6F3EE] hover:text-[#9A5114]"
                  >
                    {t.nav.allBottles}
                  </Link>
                  {shopCategories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={() => setShopMenuOpen(false)}
                      className={`block px-4 py-2 text-xs font-medium transition-colors hover:bg-[#F6F3EE] hover:text-[#121110] ${
                        pathname === cat.href
                          ? 'bg-[#FAF8F5] font-semibold text-[#9A5114]'
                          : 'text-[#4A433C]'
                      }`}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/o-nas"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#121110] hover:underline hover:underline-offset-4 ${
              pathname === '/o-nas' ? 'text-[#121110] underline underline-offset-4' : ''
            }`}
          >
            {t.nav.aboutUs}
          </Link>

          <Link
            href="/kontakt"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#121110] hover:underline hover:underline-offset-4 ${
              pathname === '/kontakt' ? 'text-[#121110] underline underline-offset-4' : ''
            }`}
          >
            {t.nav.contact}
          </Link>

          <Link
            href="/przewodnik"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#121110] hover:underline hover:underline-offset-4 ${
              pathname.startsWith('/przewodnik')
                ? 'text-[#121110] underline underline-offset-4'
                : ''
            }`}
          >
            {t.nav.blog}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center border border-[#D4C9BA] bg-white p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLocale('pl')}
              aria-pressed={locale === 'pl'}
              className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                locale === 'pl'
                  ? 'bg-[#121110] text-white'
                  : 'text-[#5C5349] hover:text-[#121110]'
              }`}
            >
              PL
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                locale === 'en'
                  ? 'bg-[#121110] text-white'
                  : 'text-[#5C5349] hover:text-[#121110]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={openInbox}
            aria-label={t.nav.inboxAria}
            title="kontakt@godwhiskeys.com"
            className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#D4C9BA] bg-white text-[#121110] transition-colors hover:bg-[#FAF8F5] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5114]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {isUnlocked && unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center bg-[#9A5114] px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`${t.nav.openBagAria} (${totalItems})`}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#121110] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2C2723] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5114]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              {t.nav.bag} ({totalItems})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DDD4C7] bg-white text-[#121110] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#DDD4C7] bg-[#F6F3EE] px-4 py-4 lg:hidden">
          <nav
            aria-label="Menu mobilne"
            className="flex flex-col gap-2 text-sm font-medium text-[#121110]"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-[#E7E0D5] py-2"
            >
              {t.nav.home}
            </Link>

            <div className="border-b border-[#E7E0D5] py-2">
              <Link
                href="/sklep"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-semibold text-[#121110]"
              >
                {t.nav.shop}
              </Link>
              <div className="mt-2 flex flex-col gap-1.5 pl-3 text-xs text-[#4A433C]">
                <Link
                  href="/sklep"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 font-medium text-[#121110]"
                >
                  {t.nav.allBottles}
                </Link>
                {shopCategories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 hover:text-[#121110]"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/o-nas"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-[#E7E0D5] py-2"
            >
              {t.nav.aboutUs}
            </Link>
            <Link
              href="/kontakt"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-[#E7E0D5] py-2"
            >
              {t.nav.contact}
            </Link>
            <Link
              href="/przewodnik"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2"
            >
              {t.nav.blog}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
