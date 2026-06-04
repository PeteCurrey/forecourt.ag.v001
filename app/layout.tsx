import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500'],
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Forecourt — Premium Dealer Websites & Platform Management',
  description: 'Bespoke Next.js websites for UK independent car dealers. Unified stock management with live integrations to Autotrader, Motors.co.uk, CarGurus, and every major UK marketplace.',
  keywords: 'car dealer website, dealer website design, Autotrader integration, independent car dealer, forecourt website, vehicle marketplace syndication',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-root text-primary selection:bg-accent selection:text-white">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
