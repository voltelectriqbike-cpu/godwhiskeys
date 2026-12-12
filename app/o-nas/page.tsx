import type { Metadata } from 'next';
import { AboutContent } from '@/components/pages/AboutContent';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'O nas – Piwnica Degustacyjna i Kolekcja',
  description:
    'Poznaj godwhiskeys w Warszawie: standardy przechowywania, weryfikacja proweniencji butelek oraz rzetelna dokumentacja whisky szkockiej, bourbona i koniaku.',
  alternates: {
    canonical: '/o-nas',
    languages: {
      'pl-PL': '/o-nas',
      'en-GB': '/o-nas?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    alternateLocale: ['en_GB'],
    url: `${baseUrl}/o-nas`,
    title: 'O nas | godwhiskeys',
    description:
      'Poznaj filozofię selekcji, standardy piwniczne oraz punkt sprzedaży godwhiskeys w Warszawie.',
  },
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: 'O nas', url: '/o-nas' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <AboutContent />
    </>
  );
}
