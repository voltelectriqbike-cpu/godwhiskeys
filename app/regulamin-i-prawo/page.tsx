import type { Metadata } from 'next';
import { LegalContent } from '@/components/pages/LegalContent';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Regulamin i Prawo – Sprzedaż Alkoholu 18+ w Polsce',
  description:
    'Zasady sprzedaży napojów alkoholowych w godwhiskeys zgodnie z Ustawą o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi, zezwolenia oraz weryfikacja wieku.',
  alternates: {
    canonical: '/regulamin-i-prawo',
    languages: {
      'pl-PL': '/regulamin-i-prawo',
      'en-GB': '/regulamin-i-prawo?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    alternateLocale: ['en_GB'],
    url: `${baseUrl}/regulamin-i-prawo`,
    title: 'Regulamin i Zgodność Prawna | godwhiskeys',
    description:
      'Informacje o zezwoleniu na sprzedaż alkoholu, weryfikacji pełnoletności 18+ i warunkach odbioru przesyłek.',
  },
};

export default function LegalCompliancePage() {
  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: 'Regulamin i prawo', url: '/regulamin-i-prawo' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <LegalContent />
    </>
  );
}
