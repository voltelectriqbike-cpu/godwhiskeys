export type Currency = 'PLN' | 'GBP';

export function formatMoney(amount: number, currency: Currency = 'PLN'): string {
  if (currency === 'GBP') {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  }
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPln(amount: number): string {
  return formatMoney(amount, 'PLN');
}

export function getProductPrice(
  product: { pricePln: number; priceGbp: number },
  currency: Currency
): number {
  return currency === 'GBP' ? product.priceGbp : product.pricePln;
}

export function calculatePricePerLitre(price: number, volumeMl: number): number {
  if (volumeMl <= 0) return price;
  return (price / volumeMl) * 1000;
}

export function formatPricePerLitre(
  price: number,
  volumeMl: number,
  currency: Currency = 'PLN'
): string {
  const perLitre = calculatePricePerLitre(price, volumeMl);
  return `${formatMoney(perLitre, currency)} / 1 l`;
}

export function getSiteUrl(): string {
  return (process.env.APP_URL || 'https://godwhiskeys.com').replace(/\/$/, '');
}
