import type { Metadata } from 'next';
import { Montserrat, Source_Sans_3, Cinzel } from 'next/font/google';
import CookieBanner from '@/components/CookieBanner';
import FloatingLeadButton from '@/components/FloatingLeadButton';
import { mockCars } from '@/data/mockCars';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '600'],
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-logo',
  weight: ['400', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://optionsdealers.com'),
  title: {
    default: 'Options Dealers — Autos Usados en Ponce, Puerto Rico',
    template: '%s | Options Dealers',
  },
  description:
    'Tu dealer de confianza en Ponce, PR. Inventario certificado de SUVs, pickups, sedanes y compactos. Financiamiento flexible para todo crédito. Ponce Bypass Km 227.',
  keywords: ['autos usados ponce', 'dealer ponce pr', 'financiamiento autos puerto rico', 'SUV usados ponce'],
  openGraph: {
    siteName: 'Options Dealers',
    locale: 'es_PR',
    type: 'website',
    images: [{ url: '/images/lot-hero.jpg', width: 1200, height: 630, alt: 'Options Dealers — Ponce, PR' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const vehicles = mockCars
    .filter((c) => c.estatus === 'disponible')
    .map((c) => `${c.año} ${c.marca} ${c.modelo} ${c.trim}`.trim());

  return (
    <html lang="es-PR" className={`${montserrat.variable} ${sourceSans.variable} ${cinzel.variable}`}>
      <body>
        {children}
        <CookieBanner />
        <FloatingLeadButton vehicles={vehicles} />
      </body>
    </html>
  );
}
