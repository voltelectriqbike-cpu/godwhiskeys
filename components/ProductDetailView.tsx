'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, Maximize2, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import type { WhiskeyProduct } from '@/data/whiskey';
import { localizeProduct } from '@/data/whiskey-en';
import { useCart } from '@/components/CartContext';
import { useLanguage } from '@/components/LanguageContext';
import { formatMoney, formatPricePerLitre, getProductPrice } from '@/lib/format';

interface ProductDetailViewProps {
  product: WhiskeyProduct;
}

type InspectionMode = 'bottle' | 'packaging' | 'label';

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem } = useCart();
  const { locale, currency, t } = useLanguage();
  const localized = localizeProduct(product, locale);
  const price = getProductPrice(product, currency);
  const [quantity, setQuantity] = useState(1);
  const [inspectionMode, setInspectionMode] = useState<InspectionMode>('bottle');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const specRows: { label: string; value: string }[] = [
    { label: t.productPage.specLabels.brand, value: product.brand },
    { label: t.productPage.specLabels.distillery, value: product.distillery },
    {
      label: t.productPage.specLabels.countryRegion,
      value: `${localized.country}, ${localized.region}`,
    },
    { label: t.productPage.specLabels.style, value: localized.style },
    { label: t.productPage.specLabels.age, value: localized.ageStatement },
    { label: t.productPage.specLabels.cask, value: localized.caskType },
    {
      label: t.productPage.specLabels.abv,
      value: `${product.abv}% ${locale === 'en' ? 'ABV' : 'alk.'}`,
    },
    { label: t.productPage.specLabels.volume, value: `${product.volumeMl} ml` },
    {
      label: t.productPage.specLabels.chillFiltered,
      value: product.nonChillFiltered
        ? t.productPage.specLabels.noNcf
        : t.productPage.specLabels.yesClassic,
    },
    {
      label: t.productPage.specLabels.naturalColour,
      value: product.naturalColour
        ? t.productPage.specLabels.noNatural
        : t.productPage.specLabels.yesE150,
    },
    { label: t.productPage.specLabels.packaging, value: localized.packaging },
    { label: t.productPage.specLabels.skuEan, value: `${product.sku} / ${product.gtin}` },
  ];

  const flavorMetrics = [
    { label: t.productPage.peatLabel, value: product.flavorProfile.peat },
    { label: t.productPage.sweetnessLabel, value: product.flavorProfile.sweetness },
    { label: t.productPage.oakLabel, value: product.flavorProfile.oak },
    { label: t.productPage.fruitLabel, value: product.flavorProfile.fruit },
  ];

  return (
    <>
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD4C7] bg-white">
            {inspectionMode === 'bottle' ? (
              <>
                <div className="relative h-full w-full p-6">
                  <Image
                    src={product.image}
                    alt={localized.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-contain p-4"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={t.productPage.zoomBtn}
                  className="absolute right-4 bottom-4 inline-flex cursor-pointer items-center gap-1.5 border border-[#DDD4C7] bg-white/95 px-3 py-1.5 text-xs font-medium text-[#121110] transition-colors hover:bg-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.productPage.zoomBtn}</span>
                </button>
              </>
            ) : inspectionMode === 'packaging' ? (
              <div className="flex h-full flex-col justify-between bg-[#1B1917] p-8 text-[#F6F3EE]">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-[#C6A278]">
                    {t.productPage.packagingKicker}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-white">
                    {localized.packaging}
                  </h2>
                </div>
                <div className="space-y-3 border-t border-[#342F2A] pt-5 text-sm leading-relaxed text-[#D6CFC5]">
                  <p>{t.productPage.packagingBody1(product.volumeMl)}</p>
                  <p>{t.productPage.packagingBody2}</p>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col justify-between bg-[#FAF8F5] p-8 text-[#121110]">
                <div className="space-y-1 border-b border-[#DDD4C7] pb-4">
                  <p className="font-mono text-xs text-[#6A6056]">
                    {t.productPage.labelMetricPrefix} · {product.sku}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold">{product.name}</h2>
                </div>
                <div className="grid grid-cols-2 gap-4 py-4 font-mono text-xs">
                  <div>
                    <p className="text-[#6A6056]">{t.productPage.distilleryLabel}</p>
                    <p className="mt-1 font-medium text-[#121110]">{product.distillery}</p>
                  </div>
                  <div>
                    <p className="text-[#6A6056]">{t.productPage.abvShortLabel}</p>
                    <p className="mt-1 font-medium text-[#121110]">
                      {product.abv}% {locale === 'en' ? 'ABV' : 'obj.'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6A6056]">{t.productPage.volumeShortLabel}</p>
                    <p className="mt-1 font-medium text-[#121110]">{product.volumeMl} ml</p>
                  </div>
                  <div>
                    <p className="text-[#6A6056]">{t.productPage.eanLabel}</p>
                    <p className="mt-1 font-medium text-[#121110]">{product.gtin}</p>
                  </div>
                </div>
                <p className="border-t border-[#DDD4C7] pt-4 text-xs text-[#5C5349]">
                  {localized.caskType}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                { id: 'bottle', label: t.productPage.tabBottle },
                { id: 'packaging', label: t.productPage.tabPackaging },
                { id: 'label', label: t.productPage.tabLabel },
              ] as { id: InspectionMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setInspectionMode(tab.id)}
                className={`flex-1 cursor-pointer border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  inspectionMode === tab.id
                    ? 'border-[#121110] bg-[#121110] text-white'
                    : 'border-[#DDD4C7] bg-white text-[#4A433C] hover:border-[#121110]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8 lg:col-span-6">
          <div className="space-y-4 border border-[#DDD4C7] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6056]">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{localized.country}</span>
              <span aria-hidden="true">·</span>
              <span>{localized.region}</span>
            </div>

            <h1 className="font-serif text-3xl font-semibold leading-tight text-[#121110] sm:text-4xl">
              {product.name}
            </h1>

            <p className="font-mono text-xs text-[#4A433C] tabular-nums">
              {localized.style} · {product.volumeMl} ml · {product.abv}%{' '}
              {locale === 'en' ? 'ABV' : 'alk.'} · {localized.ageStatement}
            </p>

            <p className="text-sm leading-relaxed text-[#3B342D]">{localized.editorialSummary}</p>

            <div className="border-t border-b border-[#ECE6DC] py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="font-mono text-3xl font-semibold tabular-nums text-[#121110]">
                    {formatMoney(price, currency)}
                  </p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[#6A6056]">
                    {t.productPage.pricePerLitrePrefix}{' '}
                    {formatPricePerLitre(price, product.volumeMl, currency).replace(' / 1 l', '')}{' '}
                    · {t.productPage.vatIncluded}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#2F5D3A]">
                  {product.inStock ? t.productPage.inStock : t.productPage.outOfStock}
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="inline-flex items-center border border-[#D4C9BA] bg-[#FAF8F5]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={t.cart.decreaseAria(product.name)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#121110] hover:bg-[#EFEAE2]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label={t.cart.increaseAria(product.name)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#121110] hover:bg-[#EFEAE2]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!product.inStock}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#121110] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2C2723] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.productPage.addedBtn}</span>
                    </>
                  ) : (
                    <span>{t.productPage.addBtn}</span>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs leading-relaxed text-[#5C5349]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5114]" aria-hidden="true" />
              <p>{t.productPage.legalNotice}</p>
            </div>
          </div>

          <section aria-labelledby="tasting-heading" className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
            <h2 id="tasting-heading" className="font-serif text-2xl font-semibold text-[#121110]">
              {t.productPage.tastingHeading}
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-[#ECE6DC] pb-3">
                <dt className="font-mono text-xs font-medium text-[#6A6056]">
                  {t.productPage.noseLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-[#26211D]">
                  {localized.tastingNotes.nose}
                </dd>
              </div>
              <div className="border-b border-[#ECE6DC] pb-3">
                <dt className="font-mono text-xs font-medium text-[#6A6056]">
                  {t.productPage.palateLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-[#26211D]">
                  {localized.tastingNotes.palate}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs font-medium text-[#6A6056]">
                  {t.productPage.finishLabel}
                </dt>
                <dd className="mt-1 leading-relaxed text-[#26211D]">
                  {localized.tastingNotes.finish}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3 border-t border-[#ECE6DC] pt-5">
              <h3 className="font-mono text-xs font-medium text-[#6A6056]">
                {t.productPage.intensityHeading}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {flavorMetrics.map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#3B342D]">
                      <span>{metric.label}</span>
                      <span className="font-mono tabular-nums text-[#121110]">
                        {metric.value}/5
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div
                          key={step}
                          className={`h-1.5 ${
                            step <= metric.value ? 'bg-[#9A5114]' : 'bg-[#E6DFD3]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="specs-heading" className="border border-[#DDD4C7] bg-white p-6 sm:p-8">
            <h2 id="specs-heading" className="font-serif text-2xl font-semibold text-[#121110]">
              {t.productPage.specsHeading}
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[#ECE6DC]">
                  {specRows.map((row) => (
                    <tr key={row.label}>
                      <th className="w-2/5 py-2.5 pr-4 font-medium text-[#5C5349]">
                        {row.label}
                      </th>
                      <td className="py-2.5 font-mono text-xs text-[#121110] sm:text-sm">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={localized.imageAlt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/90 p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl border border-[#3B342D] bg-[#FAF8F5] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label={t.productPage.closeZoomAria}
              className="absolute top-5 right-5 z-10 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DDD4C7] bg-white text-[#121110] hover:bg-[#F6F3EE]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-white p-4">
              <Image
                src={product.image}
                alt={localized.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                referrerPolicy="no-referrer"
                className="object-contain p-4"
              />
            </div>
            <p className="mt-3 px-2 pb-1 text-xs text-[#4A433C]">{localized.imageAlt}</p>
          </div>
        </div>
      )}
    </>
  );
}
