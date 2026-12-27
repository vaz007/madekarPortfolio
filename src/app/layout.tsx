import type { Metadata, Viewport } from 'next';
import { Libre_Caslon_Display, Manrope } from 'next/font/google';
import type { ReactNode } from 'react';
import { EntryDisclaimer } from '@/components/EntryDisclaimer/EntryDisclaimer';
import { Reveal } from '@/components/Reveal/Reveal';
import { MotionProvider } from '@/components/MotionProvider/MotionProvider';
import { SiteFooter } from '@/components/SiteFooter/SiteFooter';
import { StructuredData } from '@/components/StructuredData/StructuredData';
import { SiteHeader } from '@/components/SiteHeader/SiteHeader';
import { copy } from '@/content/copy';
import { isReview } from '@/lib/mode';
import './globals.css';

const caslon = Libre_Caslon_Display({ weight: '400', subsets: ['latin'], variable: '--font-caslon', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: `${copy.brand.name} | Established 1963 | Mumbai`, template: `%s | ${copy.brand.name}` },
  description: `${copy.brand.name}, established in 1963. ${copy.home.practice}. Mumbai.`,
  openGraph: { type: 'website', locale: 'en_IN', siteName: copy.brand.name },
  twitter: { card: 'summary_large_image' },
  robots: isReview() ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: '#10233A' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${caslon.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <StructuredData />
          <EntryDisclaimer />
          <Reveal />
        </MotionProvider>
      </body>
    </html>
  );
}
