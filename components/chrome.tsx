'use client';
import { BASE, WHATSAPP } from '@/lib/settings';
import { HELLO, wa } from '@/lib/whatsapp';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const S = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const links = [
  { href: '/', name: 'Home', icon: <svg {...S}><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" /></svg> },
  { href: '/work', name: 'Work', icon: <svg {...S}><rect x="4" y="3.5" width="7" height="10" rx="1.5" /><rect x="13" y="3.5" width="7" height="6" rx="1.5" /><rect x="4" y="15.5" width="7" height="5" rx="1.5" /><rect x="13" y="11.5" width="7" height="9" rx="1.5" /></svg> },
  { href: '/plans', name: 'Plans', icon: <svg {...S}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h8M8 17h4" /></svg> },
  { href: wa(HELLO), name: 'WhatsApp', icon: <svg {...S}><path d="M4 20l1.3-4A8 8 0 1 1 8.3 18.9z" /><path d="M9 11h6M9 14h3" /></svg> },
];

export function Header() {
  const path = usePathname().replace(/(.)\/$/, '$1');
  return (
    <header className="top"><div className="wrap">
      <Link href="/" className="logo"><img src={`${BASE}/logo.svg`} alt="Odakh, home" width="115" height="34" /></Link>
      <span className="what">For local businesses</span>
      <nav aria-label="Pages" className="top-links">
        {[...links.slice(1, 3), { href: '/free-page-check', name: 'Free page check' }].map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.name}</Link>)}
        <a href={wa(HELLO)} target="_blank" rel="noopener" className="btn wa small">WhatsApp us</a>
      </nav>
    </div></header>
  );
}

export function Tabs() {
  const path = usePathname().replace(/(.)\/$/, '$1');
  return <nav aria-label="Main" className="tabs">{links.map((l) => l.name === 'WhatsApp' ? <a key={l.name} href={l.href} target="_blank" rel="noopener">{l.icon}{l.name}</a> : <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.icon}{l.name}</Link>)}</nav>;
}

const phone = `+${WHATSAPP.slice(0, 2)} ${WHATSAPP.slice(2, 7)} ${WHATSAPP.slice(7)}`;
export const Footer = () => (
  <footer className="foot"><div className="wrap">
    <div className="foot-main"><img src={`${BASE}/logo-white.svg`} alt="" width="115" height="34" />
      <p><b>Odakh Creatives</b><br />Social media, handled for Ahmedabad businesses.<br />Run by Het Patel.</p>
      <p>Shops, clinics, cafés, fashion, footwear, manufacturing and local services.</p></div>
    <nav aria-label="Footer"><Link href="/work">Work</Link><Link href="/plans">Plans</Link><Link href="/free-page-check">Free page check</Link><a href={wa(HELLO)} target="_blank" rel="noopener">WhatsApp {phone}</a></nav>
  </div></footer>
);
