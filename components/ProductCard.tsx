'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import { useLanguage } from '@/components/LanguageContext';
import type { WhiskeyProduct } from '@/data/whiskey';
import { localizeProduct } from '@/data/whiskey-en';
import { formatMoney, formatPricePerLitre, getProductPrice } from '@/lib/format';

interface ProductCardProps {
  product: WhiskeyProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { locale, currency, t } = useLanguage();
  const localized = localizeProduct(product, locale);
  const price = getProductPrice(product, currency);

  return (
    <article className="group flex flex-col border border-[#DDD4C7] bg-white transition-transform duration-200 hover:-translate-y-0.5">
      <Link
        href={`/produkt/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#ECE6DC] bg-white p-4"
      >
        <div className="relative h-full w-full">
          <Image
            src={product.image}
            alt={localized.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            referrerPolicy="no-referrer"
            className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#6A6056]">
            <span>{localized.country}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{localized.region}</span>
          </div>

          <h3 className="font-serif text-xl font-semibold leading-snug text-[#121110]">
            <Link
              href={`/produkt/${product.slug}`}
              className="transition-colors hover:text-[#9A5114]"
            >
              {product.name}
            </Link>
          </h3>

          <p className="font-mono text-xs text-[#5C5349] tabular-nums">
            {product.volumeMl} ml · {product.abv}% {locale === 'en' ? 'ABV' : 'alk.'} ·{' '}
            {localized.ageStatement}
          </p>
        </div>

        <div className="mt-5 border-t border-[#ECE6DC] pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-lg font-semibold tabular-nums text-[#121110]">
                {formatMoney(price, currency)}
              </p>
              <p className="font-mono text-[11px] tabular-nums text-[#6A6056]">
                {t.productCard.pricePerLitreLabel}{' '}
                {formatPricePerLitre(price, product.volumeMl, currency).replace(' / 1 l', '')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addItem(product, 1)}
              className="cursor-pointer border border-[#121110] bg-[#121110] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2C2723] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5114]"
            >
              {t.productCard.addToBag}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
