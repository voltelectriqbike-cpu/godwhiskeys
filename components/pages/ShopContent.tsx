'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WHISKEY_PRODUCTS } from '@/data/whiskey';
import { CategoryCatalogue } from '@/components/CategoryCatalogue';
import { useLanguage } from '@/components/LanguageContext';

type ShopTab =
  | 'all'
  | 'whisky-szkocka'
  | 'whisky-amerykanska-bourbon'
  | 'whisky-japonska'
  | 'rare-old-whisky-koniak';

export function ShopContent() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ShopTab>('all');

  const tabs: { id: ShopTab; label: string; count: number }[] = useMemo(
    () => [
      { id: 'all', label: t.shop.allTab, count: WHISKEY_PRODUCTS.length },
      {
        id: 'whisky-szkocka',
        label: t.shop.scotchTab,
        count: WHISKEY_PRODUCTS.filter((p) => p.categorySlugs.includes('whisky-szkocka')).length,
      },
      {
        id: 'whisky-amerykanska-bourbon',
        label: t.shop.bourbonTab,
        count: WHISKEY_PRODUCTS.filter((p) =>
          p.categorySlugs.includes('whisky-amerykanska-bourbon')
        ).length,
      },
      {
        id: 'whisky-japonska',
        label: t.shop.japaneseTab,
        count: WHISKEY_PRODUCTS.filter((p) => p.categorySlugs.includes('whisky-japonska')).length,
      },
      {
        id: 'rare-old-whisky-koniak',
        label: t.shop.cognacRareTab,
        count: WHISKEY_PRODUCTS.filter((p) => p.categorySlugs.includes('rare-old-whisky-koniak'))
          .length,
      },
    ],
    [t.shop]
  );

  const tabProducts = useMemo(() => {
    if (activeTab === 'all') {
      return WHISKEY_PRODUCTS;
    }
    return WHISKEY_PRODUCTS.filter((product) => product.categorySlugs.includes(activeTab));
  }, [activeTab]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6A6056]"
      >
        <Link href="/" className="hover:text-[#121110] hover:underline">
          {t.shop.homeBreadcrumb}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#121110]">{t.shop.breadcrumb}</span>
      </nav>

      <header className="mb-8 border-b border-[#DDD4C7] pb-8">
        <p className="font-mono text-xs text-[#9A5114]">{t.shop.kicker}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#121110] sm:text-5xl">
          {t.shop.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A433C]">
          {t.shop.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label={t.shop.breadcrumb} className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#121110] bg-[#121110] text-white'
                      : 'border-[#D4C9BA] bg-white text-[#4A433C] hover:border-[#121110] hover:text-[#121110]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#C6A278]' : 'text-[#7D7267]'
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          {activeTab !== 'all' && (
            <Link
              href={`/kategoria/${activeTab}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121110] hover:text-[#9A5114] hover:underline hover:underline-offset-4"
            >
              <span>{t.shop.viewCategoryDetails}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </header>

      <CategoryCatalogue key={activeTab} products={tabProducts} />
    </div>
  );
}
