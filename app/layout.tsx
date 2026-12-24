import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer, Header, Tabs } from '@/components/chrome';
import { VisitorProvider } from '@/components/visitor';
import { LIVE } from '@/lib/settings';
import './globals.css';

const anek = localFont({ src: './fonts/anek-latin.woff2', weight: '100 800', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Odakh Creatives | Social media agency in Ahmedabad', template: '%s | Odakh Creatives' },
  description: 'We shoot your reels, design your posts and run your page, every month. Social media plans for businesses in Ahmedabad.',
  robots: LIVE ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en-IN" className={anek.className}><body><VisitorProvider><a className="skip" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /><Tabs /></VisitorProvider></body></html>;
}
