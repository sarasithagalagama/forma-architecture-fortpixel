import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageLoader } from '@/components/layout/PageLoader';
import { SmoothScroll } from '@/components/layout/SmoothScroll';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://forma.fortpixel.com'),
  title: {
    default: 'FORMA — Architecture & Interiors',
    template: '%s | FORMA — Architecture & Interiors',
  },
  description:
    'An independent architecture and interior design studio exploring the relationship between space, material, light and human experience.',
  openGraph: {
    title: 'FORMA — Architecture & Interiors',
    description:
      'Designing spaces that feel as meaningful as they are beautiful. An independent architecture and interiors website concept by FortPixel.',
    url: 'https://forma.fortpixel.com',
    siteName: 'FORMA — Architecture & Interiors',
    images: [
      {
        url: '/images/og/og-default.webp',
        width: 1200,
        height: 675,
        alt: 'FORMA — Architecture & Interiors',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FORMA — Architecture & Interiors',
    description: 'Designing spaces that feel as meaningful as they are beautiful.',
    images: ['/images/og/og-default.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-[#F3EFE9] text-[#26241F] antialiased selection:bg-[#D6C5B1] selection:text-[#26241F]">
        <SmoothScroll />
        <PageLoader />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
