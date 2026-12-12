'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, Mail, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '@/components/CartContext';
import { useInbox } from '@/components/InboxContext';
import { useLanguage } from '@/components/LanguageContext';
import { localizeProduct } from '@/data/whiskey-en';
import { formatMoney, formatPricePerLitre, getProductPrice } from '@/lib/format';
import type { ZohoDeliveryStatus } from '@/lib/mail-store';

type DeliveryMethod = 'kurier' | 'paczkomat' | 'odbior';

const DELIVERY_COSTS: Record<DeliveryMethod, { pln: number; gbp: number }> = {
  kurier: { pln: 24, gbp: 6 },
  paczkomat: { pln: 19, gbp: 4.75 },
  odbior: { pln: 0, gbp: 0 },
};

export function CartDrawer() {
  const {
    items,
    isOpen,
    subtotalPln,
    subtotalGbp,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { locale, currency, t } = useLanguage();
  const { openInbox } = useInbox();
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('kurier');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [zohoStatus, setZohoStatus] = useState<ZohoDeliveryStatus | null>(null);

  const deliveryOptions: {
    id: DeliveryMethod;
    label: string;
    description: string;
    cost: number;
  }[] = [
    {
      id: 'kurier',
      label: t.cart.deliveryOptions.kurier.label,
      description: t.cart.deliveryOptions.kurier.description,
      cost: currency === 'GBP' ? DELIVERY_COSTS.kurier.gbp : DELIVERY_COSTS.kurier.pln,
    },
    {
      id: 'paczkomat',
      label: t.cart.deliveryOptions.paczkomat.label,
      description: t.cart.deliveryOptions.paczkomat.description,
      cost: currency === 'GBP' ? DELIVERY_COSTS.paczkomat.gbp : DELIVERY_COSTS.paczkomat.pln,
    },
    {
      id: 'odbior',
      label: t.cart.deliveryOptions.odbior.label,
      description: t.cart.deliveryOptions.odbior.description,
      cost: 0,
    },
  ];

  const selectedDelivery =
    deliveryOptions.find((opt) => opt.id === deliveryMethod) || deliveryOptions[0];
  const subtotal = currency === 'GBP' ? subtotalGbp : subtotalPln;
  const total = subtotal + (items.length > 0 ? selectedDelivery.cost : 0);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!ageConfirmed) {
      setFormError(t.cart.errorAge);
      return;
    }

    if (!fullName.trim() || !phone.trim() || (deliveryMethod !== 'odbior' && !city.trim())) {
      setFormError(t.cart.errorFields);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/mail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'order',
          fullName: fullName.trim(),
          phone: phone.trim(),
          city: deliveryMethod !== 'odbior' ? city.trim() : '',
          deliveryMethod,
          ageConfirmed,
          currency,
          items: items.map(({ product, quantity }) => ({
            slug: product.slug,
            quantity,
          })),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        orderNumber?: string;
        zohoStatus?: ZohoDeliveryStatus;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.orderNumber) {
        setFormError(data.error || t.cart.errorGeneric);
        return;
      }

      setZohoStatus(data.zohoStatus ?? 'queued_no_credentials');
      setOrderNumber(data.orderNumber);
      clearCart();
    } catch {
      setFormError(t.cart.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setOrderNumber(null);
    setZohoStatus(null);
    setFormError('');
    closeCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#121110]/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.cart.title}
            className="relative z-50 flex h-full w-full max-w-lg flex-col border-l border-[#DDD4C7] bg-[#F6F3EE] text-[#121110] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DDD4C7] bg-white px-6 py-4">
              <h2 className="font-serif text-2xl font-semibold text-[#121110]">
                {t.cart.title}
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t.cart.closeAria}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DDD4C7] text-[#121110] transition-colors hover:bg-[#F6F3EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderNumber ? (
                <div className="space-y-4 border border-[#DDD4C7] bg-white p-6">
                  <div className="flex items-center gap-3 text-[#2F5D3A]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-[#121110]">
                      {t.cart.confirmedTitle}
                    </h3>
                  </div>
                  <p className="font-mono text-sm text-[#4A433C]">
                    {t.cart.confirmedRef}{' '}
                    <strong className="text-[#121110]">{orderNumber}</strong>
                  </p>
                  <p className="text-sm leading-relaxed text-[#4A433C]">
                    {t.cart.confirmedBody(fullName, selectedDelivery.label)}
                  </p>
                  <div className="border-t border-[#E8E1D6] pt-4 text-xs text-[#5C5349]">
                    {t.cart.confirmedIdNote}
                  </div>
                  <p className="border-l-2 border-[#9A5114] bg-[#FAF8F5] px-3 py-2 text-xs leading-relaxed text-[#4A433C]">
                    {zohoStatus === 'sent' ? t.cart.zohoSentNote : t.cart.zohoQueuedNote}
                  </p>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        openInbox();
                      }}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#121110] bg-white px-5 py-2.5 text-xs font-medium text-[#121110] transition-colors hover:bg-[#F6F3EE]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.cart.openInboxBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full cursor-pointer bg-[#121110] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2C2723]"
                    >
                      {t.cart.backToCatalogue}
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="border border-[#DDD4C7] bg-white p-8 text-center">
                  <p className="font-serif text-xl font-medium text-[#121110]">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-2 text-sm text-[#5C5349]">{t.cart.emptyBody}</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#DDD4C7] border border-[#DDD4C7] bg-white">
                    {items.map(({ product, quantity }) => {
                      const localized = localizeProduct(product, locale);
                      const unitPrice = getProductPrice(
                        {
                          pricePln: product.pricePln,
                          priceGbp:
                            product.priceGbp ?? Math.round(product.pricePln * 0.1975 * 100) / 100,
                        },
                        currency
                      );
                      return (
                        <li key={product.slug} className="flex gap-4 p-4">
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-[#ECE6DC] bg-white p-1">
                            <Image
                              src={product.image}
                              alt={localized.imageAlt}
                              fill
                              sizes="80px"
                              referrerPolicy="no-referrer"
                              className="object-contain p-1"
                            />
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-serif text-base font-semibold text-[#121110]">
                                  {product.name}
                                </p>
                                <p className="font-mono text-xs text-[#6A6056]">
                                  {product.volumeMl} ml · {product.abv}%{' '}
                                  {locale === 'en' ? 'ABV' : 'alk.'} ·{' '}
                                  {formatPricePerLitre(unitPrice, product.volumeMl, currency)}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(product.slug)}
                                aria-label={t.cart.removeAria(product.name)}
                                className="cursor-pointer p-1 text-[#7D7267] transition-colors hover:text-[#121110]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-[#DDD4C7]">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.slug, quantity - 1)}
                                  aria-label={t.cart.decreaseAria(product.name)}
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#121110] hover:bg-[#F6F3EE]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-8 text-center font-mono text-xs tabular-nums">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.slug, quantity + 1)}
                                  aria-label={t.cart.increaseAria(product.name)}
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#121110] hover:bg-[#F6F3EE]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <span className="font-mono text-sm font-medium tabular-nums text-[#121110]">
                                {formatMoney(unitPrice * quantity, currency)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <form onSubmit={handleSubmitOrder} className="space-y-5">
                    <div className="space-y-3">
                      <h3 className="font-serif text-lg font-semibold text-[#121110]">
                        {t.cart.deliveryTitle}
                      </h3>
                      <div className="space-y-2">
                        {deliveryOptions.map((option) => (
                          <label
                            key={option.id}
                            className={`flex cursor-pointer items-start gap-3 border p-3.5 transition-colors ${
                              deliveryMethod === option.id
                                ? 'border-[#121110] bg-white'
                                : 'border-[#DDD4C7] bg-white/70 hover:bg-white'
                            }`}
                          >
                            <input
                              type="radio"
                              name="deliveryMethod"
                              value={option.id}
                              checked={deliveryMethod === option.id}
                              onChange={() => setDeliveryMethod(option.id)}
                              className="mt-1 accent-[#121110]"
                            />
                            <div className="flex-1 text-xs">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-[#121110]">{option.label}</span>
                                <span className="font-mono font-medium tabular-nums text-[#121110]">
                                  {formatMoney(option.cost, currency)}
                                </span>
                              </div>
                              <p className="mt-1 text-[#5C5349]">{option.description}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 border border-[#DDD4C7] bg-white p-4">
                      <h3 className="font-serif text-lg font-semibold text-[#121110]">
                        {t.cart.recipientTitle}
                      </h3>
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={t.cart.namePlaceholder}
                          className="w-full border border-[#D4C9BA] bg-[#F6F3EE]/50 px-3.5 py-2.5 text-sm text-[#121110] placeholder:text-[#7D7267] focus:border-[#121110] focus:outline-none"
                        />
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder={t.cart.phonePlaceholder}
                            className="w-full border border-[#D4C9BA] bg-[#F6F3EE]/50 px-3.5 py-2.5 text-sm text-[#121110] placeholder:text-[#7D7267] focus:border-[#121110] focus:outline-none"
                          />
                          {deliveryMethod !== 'odbior' && (
                            <input
                              type="text"
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              placeholder={t.cart.cityPlaceholder}
                              className="w-full border border-[#D4C9BA] bg-[#F6F3EE]/50 px-3.5 py-2.5 text-sm text-[#121110] placeholder:text-[#7D7267] focus:border-[#121110] focus:outline-none"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 border border-[#C6BBA9] bg-white p-4 text-xs leading-relaxed text-[#3B342D]">
                      <input
                        type="checkbox"
                        checked={ageConfirmed}
                        onChange={(e) => setAgeConfirmed(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#121110]"
                      />
                      <span>
                        <strong className="font-semibold text-[#121110]">
                          {t.cart.ageCheckboxTitle}
                        </strong>{' '}
                        {t.cart.ageCheckboxBody}
                      </span>
                    </label>

                    {formError && (
                      <p role="alert" className="border border-[#9A3412] bg-[#FFF7ED] p-3 text-xs text-[#9A3412]">
                        {formError}
                      </p>
                    )}

                    <div className="space-y-3 border-t border-[#DDD4C7] pt-4">
                      <div className="flex items-center justify-between text-sm text-[#4A433C]">
                        <span>{t.cart.subtotalLabel}</span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(subtotal, currency)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-[#4A433C]">
                        <span>{t.cart.shippingLabel}</span>
                        <span className="font-mono tabular-nums">
                          {formatMoney(selectedDelivery.cost, currency)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-[#DDD4C7] pt-3 text-base font-semibold text-[#121110]">
                        <span>{t.cart.totalLabel}</span>
                        <span className="font-mono text-lg tabular-nums">
                          {formatMoney(total, currency)}
                        </span>
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#121110] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2C2723] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>{submitting ? t.cart.sendingBtn : t.cart.submitBtn}</span>
                      </button>

                      <p className="text-center text-[11px] text-[#6A6056]">
                        {t.cart.licenseNote}
                      </p>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
