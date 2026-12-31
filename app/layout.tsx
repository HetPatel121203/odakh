import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer, Header, Tabs } from '@/components/chrome';
import { VisitorProvider } from '@/components/visitor';
import { LIVE, WHATSAPP } from '@/lib/settings';
import './globals.css';

const anek = localFont({ src: './fonts/anek-latin.woff2', weight: '100 800', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Odakh Creatives | Social media agency in Ahmedabad', template: '%s | Odakh Creatives' },
  metadataBase: new URL('https://odakh.in'),
  description: 'Social media agency in Ahmedabad. Give us half a day: we plan, shoot, edit and post your reels and posts for the month. Plans from ₹9,999.',
  openGraph: { siteName: 'Odakh Creatives', locale: 'en_IN', type: 'website', images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'Odakh Creatives. Your social media, handled.' }] },
  twitter: { card: 'summary_large_image' },
  robots: LIVE ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' };

// Tells Google who we are. Only facts that are already on the site.
const about = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Odakh Creatives', url: 'https://odakh.in/', image: 'https://odakh.in/share.jpg', telephone: '+' + WHATSAPP, areaServed: { '@type': 'City', name: 'Ahmedabad' }, description: 'Social media agency in Ahmedabad: reels, posts, shoots and Meta ads.' };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en-IN" className={anek.className}><body><VisitorProvider><a className="skip" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /><Tabs /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} /></VisitorProvider></body></html>;
}
