import type { Metadata } from 'next';
import { ContactContent } from '@/components/pages/ContactContent';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Kontakt i Punkt Odbioru w Warszawie',
  description:
    'Dane kontaktowe godwhiskeys Sp. z o.o.: punkt odbioru osobistego przy ul. Mokotowskiej 49 w Warszawie, NIP, REGON, telefon oraz formularz zapytań.',
  alternates: {
    canonical: '/kontakt',
    languages: {
      'pl-PL': '/kontakt',
      'en-GB': '/kontakt?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    alternateLocale: ['en_GB'],
    url: `${baseUrl}/kontakt`,
    title: 'Kontakt i Punkt Odbioru | godwhiskeys',
    description:
      'Skontaktuj się z zespołem godwhiskeys w Warszawie lub umów odbiór osobisty zamówienia (18+).',
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Strona główna', url: '/' },
    { name: 'Kontakt', url: '/kontakt' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <ContactContent />
    </>
  );
}
