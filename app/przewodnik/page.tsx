import type { Metadata } from 'next';
import { GuideIndexContent } from '@/components/pages/GuideIndexContent';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Przewodnik po Whisky – Wiedza, Regiony i Degustacja',
  description:
    'Artykuły edukacyjne o whisky po polsku: jak wybrać whisky na prezent, różnice między Single Malt a Blended, przewodnik po whisky torfowej z Islay i sztuka degustacji.',
  alternates: {
    canonical: '/przewodnik',
    languages: {
      'pl-PL': '/przewodnik',
      'en-GB': '/przewodnik?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    alternateLocale: ['en_GB'],
    url: `${baseUrl}/przewodnik`,
    title: 'Przewodnik po Whisky – Wiedza, Regiony i Degustacja | godwhiskeys',
    description:
      'Kompendium wiedzy o destylacji, dojrzewaniu w beczkach oraz świadomej degustacji whisky szkockiej, japońskiej i bourbona.',
  },
};

export default function GuideIndexPage() {
  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: 'Przewodnik', url: '/przewodnik' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <GuideIndexContent />
    </>
  );
}
