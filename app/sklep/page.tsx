import type { Metadata } from 'next';
import { ShopContent } from '@/components/pages/ShopContent';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Sklep – Whisky Szkocka, Bourbon, Japońska i Koniak',
  description:
    'Pełny sklep godwhiskeys: whisky szkocka single malt (The Macallan, Ardbeg), bourbon z Kentucky (Blanton’s, Buffalo Trace), whisky japońska (Hibiki, Yamazaki, Nikka) oraz koniak Hennessy X.O.',
  alternates: {
    canonical: '/sklep',
    languages: {
      'pl-PL': '/sklep',
      'en-GB': '/sklep?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    alternateLocale: ['en_GB'],
    url: `${baseUrl}/sklep`,
    title: 'Sklep – Pełna Kolekcja Whisky i Koniaków | godwhiskeys',
    description:
      'Przeglądaj wszystkie butelki w kategoriach Szkocka, Bourbon, Japońska oraz Koniak i Rarytasy.',
  },
};

export default function ShopPage() {
  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: 'Sklep', url: '/sklep' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <ShopContent />
    </>
  );
}
