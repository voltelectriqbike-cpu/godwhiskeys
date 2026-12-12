import type { Metadata } from 'next';
import { Cormorant_Garamond, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import { InboxProvider } from '@/components/InboxContext';
import { LanguageProvider } from '@/components/LanguageContext';
import { AgeGateModal } from '@/components/AgeGateModal';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CartDrawer } from '@/components/CartDrawer';
import { InboxDrawer } from '@/components/InboxDrawer';
import { JsonLd } from '@/components/JsonLd';
import { buildOrganizationSchema, buildWebsiteSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/format';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'godwhiskeys – Whisky Szkocka, Bourbon, Japońska | Katalog Online',
    template: '%s | godwhiskeys',
  },
  description:
    'Katalog i sklep z oryginalną whisky w Polsce: whisky szkocka single malt (The Macallan, Ardbeg), bourbon (Blanton’s, Buffalo Trace), whisky japońska (Hibiki, Yamazaki) oraz koniak.',
  alternates: {
    canonical: '/',
    languages: {
      'pl-PL': '/',
      'en-GB': '/?lang=en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    alternateLocale: ['en_GB'],
    url: siteUrl,
    siteName: 'godwhiskeys',
    title: 'godwhiskeys – Whisky Szkocka, Bourbon i Japońska | Katalog Online',
    description:
      'Specjalistyczny katalog whisky szkockiej, irlandzkiej, amerykańskiego bourbona i whisky japońskiej z cenami w PLN i szczegółowymi notami degustacyjnymi.',
    images: [
      {
        url: '/images/hero_whisky_cellar_1796893267116.jpg',
        width: 1280,
        height: 720,
        alt: 'Piwnica degustacyjna godwhiskeys z beczkami dębowymi i kieliszkiem whisky',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'godwhiskeys – Katalog i Sklep z Whisky',
    description:
      'Whisky szkocka single malt, bourbon whiskey z Kentucky, japońska whisky Hibiki i Yamazaki oraz edycje kolekcjonerskie w PLN.',
    images: ['/images/hero_whisky_cellar_1796893267116.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pl"
      className={`${cormorant.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#F6F3EE] text-[#121110]">
        <JsonLd data={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <LanguageProvider>
          <InboxProvider>
            <CartProvider>
              <AgeGateModal />
              <SiteHeader />
              <CartDrawer />
              <InboxDrawer />
              <main>{children}</main>
              <SiteFooter />
            </CartProvider>
          </InboxProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
