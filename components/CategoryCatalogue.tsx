'use client';

import { useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { AgeGroup, CaskCategory, WhiskeyProduct } from '@/data/whiskey';
import { localizeProduct } from '@/data/whiskey-en';
import { ProductCard } from '@/components/ProductCard';
import { useLanguage } from '@/components/LanguageContext';
import { formatMoney, getProductPrice, type Currency } from '@/lib/format';

interface CategoryCatalogueProps {
  products: WhiskeyProduct[];
}

const AGE_OPTIONS: ('Wszystkie' | AgeGroup)[] = [
  'Wszystkie',
  '10 lat',
  '12 lat',
  '15 lat',
  '18 lat',
  '21+ lat',
  'NAS',
];

const AGE_LABELS_EN: Record<'Wszystkie' | AgeGroup, string> = {
  Wszystkie: 'All',
  '10 lat': '10 Years',
  '12 lat': '12 Years',
  '15 lat': '15 Years',
  '18 lat': '18 Years',
  '21+ lat': '21+ Years',
  NAS: 'NAS',
};

const CASK_OPTIONS: ('Wszystkie' | CaskCategory)[] = [
  'Wszystkie',
  'Sherry',
  'Bourbon',
  'Torfowa / Peated',
  'Mizunara / Dąb',
];

const CASK_LABELS_EN: Record<'Wszystkie' | CaskCategory, string> = {
  Wszystkie: 'All',
  Sherry: 'Sherry Cask',
  Bourbon: 'Bourbon Cask',
  'Torfowa / Peated': 'Peated / Smoke',
  'Mizunara / Dąb': 'Mizunara / Oak',
};

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'abv-desc';

export function CategoryCatalogue({ products }: CategoryCatalogueProps) {
  const { locale, currency, t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>('Wszystkie');
  const [selectedAge, setSelectedAge] = useState<'Wszystkie' | AgeGroup>('Wszystkie');
  const [selectedCask, setSelectedCask] = useState<'Wszystkie' | CaskCategory>('Wszystkie');
  const [minAbv, setMinAbv] = useState<number>(0);

  const minSliderPrice = currency === 'GBP' ? 20 : 80;
  const sliderStep = currency === 'GBP' ? 5 : 20;

  const maxCatalogPrice = useMemo(() => {
    const prices = products.map((p) => getProductPrice(p, currency));
    const maxRaw = prices.length > 0 ? Math.max(...prices) : currency === 'GBP' ? 2200 : 11000;
    return Math.ceil(maxRaw / sliderStep) * sliderStep;
  }, [products, currency, sliderStep]);

  const [customMaxByCurrency, setCustomMaxByCurrency] = useState<Partial<Record<Currency, number>>>(
    {}
  );
  const maxPrice = Math.min(customMaxByCurrency[currency] ?? maxCatalogPrice, maxCatalogPrice);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const availableRegions = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      const key = `${p.country} — ${p.region}`;
      const localized = localizeProduct(p, locale);
      map.set(key, `${localized.country} — ${localized.region}`);
    });
    return [
      { key: 'Wszystkie', label: t.categoryPage.allOption },
      ...Array.from(map.entries()).map(([key, label]) => ({ key, label })),
    ];
  }, [products, locale, t.categoryPage.allOption]);

  const filteredProducts = useMemo(() => {
    const result = products.filter((p) => {
      if (selectedRegion !== 'Wszystkie' && `${p.country} — ${p.region}` !== selectedRegion) {
        return false;
      }
      if (selectedAge !== 'Wszystkie' && p.ageFilter !== selectedAge) {
        return false;
      }
      if (selectedCask !== 'Wszystkie' && !p.caskCategories.includes(selectedCask)) {
        return false;
      }
      if (p.abv < minAbv) {
        return false;
      }
      if (getProductPrice(p, currency) > maxPrice) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...result].sort(
        (a, b) => getProductPrice(a, currency) - getProductPrice(b, currency)
      );
    }
    if (sortBy === 'price-desc') {
      return [...result].sort(
        (a, b) => getProductPrice(b, currency) - getProductPrice(a, currency)
      );
    }
    if (sortBy === 'abv-desc') {
      return [...result].sort((a, b) => b.abv - a.abv);
    }
    return result;
  }, [products, selectedRegion, selectedAge, selectedCask, minAbv, maxPrice, sortBy, currency]);

  const handleReset = () => {
    setSelectedRegion('Wszystkie');
    setSelectedAge('Wszystkie');
    setSelectedCask('Wszystkie');
    setMinAbv(0);
    setCustomMaxByCurrency({});
    setSortBy('featured');
  };

  return (
    <div className="space-y-8">
      <div className="border border-[#DDD4C7] bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#ECE6DC] pb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#121110]">
            <SlidersHorizontal className="h-4 w-4 text-[#9A5114]" aria-hidden="true" />
            <span>{t.categoryPage.filterTitle}</span>
            <span className="font-mono text-xs font-normal text-[#6A6056] tabular-nums">
              {t.categoryPage.itemsCount(filteredProducts.length, products.length)}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs text-[#4A433C]">
              <span>{t.categoryPage.sortLabel}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border border-[#D4C9BA] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-[#121110] focus:border-[#121110] focus:outline-none"
              >
                <option value="featured">{t.categoryPage.sortFeatured}</option>
                <option value="price-asc">{t.categoryPage.sortPriceAsc}</option>
                <option value="price-desc">{t.categoryPage.sortPriceDesc}</option>
                <option value="abv-desc">{t.categoryPage.sortAbvDesc}</option>
              </select>
            </label>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#6A6056] transition-colors hover:text-[#121110]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.categoryPage.resetFilters}</span>
            </button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor="filter-region" className="block text-xs font-medium text-[#4A433C]">
              {t.categoryPage.regionLabel}
            </label>
            <select
              id="filter-region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3 py-2 text-xs text-[#121110] focus:border-[#121110] focus:outline-none"
            >
              {availableRegions.map((reg) => (
                <option key={reg.key} value={reg.key}>
                  {reg.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-cask" className="block text-xs font-medium text-[#4A433C]">
              {t.categoryPage.caskLabel}
            </label>
            <select
              id="filter-cask"
              value={selectedCask}
              onChange={(e) => setSelectedCask(e.target.value as 'Wszystkie' | CaskCategory)}
              className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3 py-2 text-xs text-[#121110] focus:border-[#121110] focus:outline-none"
            >
              {CASK_OPTIONS.map((cask) => (
                <option key={cask} value={cask}>
                  {locale === 'en' ? CASK_LABELS_EN[cask] : cask}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-abv" className="block text-xs font-medium text-[#4A433C]">
              {t.categoryPage.abvLabel}
            </label>
            <select
              id="filter-abv"
              value={minAbv}
              onChange={(e) => setMinAbv(Number(e.target.value))}
              className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3 py-2 font-mono text-xs text-[#121110] focus:border-[#121110] focus:outline-none"
            >
              <option value={0}>{t.categoryPage.abvAny}</option>
              <option value={43}>{t.categoryPage.abv43}</option>
              <option value={46}>{t.categoryPage.abv46}</option>
              <option value={50}>{t.categoryPage.abv50}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-[#4A433C]">
              <label htmlFor="filter-price">{t.categoryPage.maxPriceLabel}</label>
              <span className="font-mono tabular-nums text-[#121110]">
                {formatMoney(maxPrice, currency)}
              </span>
            </div>
            <input
              id="filter-price"
              type="range"
              min={minSliderPrice}
              max={maxCatalogPrice}
              step={sliderStep}
              value={maxPrice}
              onChange={(e) => {
                const next = Number(e.target.value);
                setCustomMaxByCurrency((prev) => ({ ...prev, [currency]: next }));
              }}
              className="mt-2 w-full accent-[#121110]"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#ECE6DC] pt-4">
          <span className="mr-1 text-xs font-medium text-[#4A433C]">{t.categoryPage.ageLabel}</span>
          {AGE_OPTIONS.map((age) => (
            <button
              key={age}
              type="button"
              onClick={() => setSelectedAge(age)}
              className={`cursor-pointer px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                selectedAge === age
                  ? 'bg-[#121110] text-white'
                  : 'border border-[#DDD4C7] bg-[#FAF8F5] text-[#4A433C] hover:border-[#121110] hover:text-[#121110]'
              }`}
            >
              {locale === 'en' ? AGE_LABELS_EN[age] : age}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="border border-[#DDD4C7] bg-white p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-[#121110]">
            {t.categoryPage.emptyTitle}
          </p>
          <p className="mt-2 text-sm text-[#5C5349]">{t.categoryPage.emptyBody}</p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 cursor-pointer bg-[#121110] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2C2723]"
          >
            {t.categoryPage.emptyResetBtn}
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
