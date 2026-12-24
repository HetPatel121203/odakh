'use client';
import { BASE } from '@/lib/settings';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const S = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const links = [
  { href: '/', name: 'Home', icon: <svg {...S}><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" /></svg> },
  { href: '/work', name: 'Work', icon: <svg {...S}><rect x="4" y="3.5" width="7" height="10" rx="1.5" /><rect x="13" y="3.5" width="7" height="6" rx="1.5" /><rect x="4" y="15.5" width="7" height="5" rx="1.5" /><rect x="13" y="11.5" width="7" height="9" rx="1.5" /></svg> },
  { href: '/plans', name: 'Plans', icon: <svg {...S}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h8M8 17h4" /></svg> },
  { href: '/free-page-check', name: 'WhatsApp', icon: <svg {...S}><path d="M4 20l1.3-4A8 8 0 1 1 8.3 18.9z" /><path d="M9 11h6M9 14h3" /></svg> },
];

export function Header() {
  const path = usePathname().replace(/(.)\/$/, '$1');
  return (
    <header className="top"><div className="wrap">
      <Link href="/" className="logo"><img src={`${BASE}/logo.svg`} alt="Odakh, home" width="115" height="34" /></Link>
      <span className="what">Social media agency</span>
      <nav aria-label="Pages" className="top-links">
        {links.slice(0, 3).map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.name}</Link>)}
        <Link href="/free-page-check" className="btn main small">Get a free page check</Link>
      </nav>
    </div></header>
  );
}

export function Tabs() {
  const path = usePathname().replace(/(.)\/$/, '$1');
  return <nav aria-label="Main" className="tabs">{links.map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.icon}{l.name}</Link>)}</nav>;
}

export const Footer = () => (
  <footer className="foot"><div className="wrap"><span>Odakh Creatives<br />Ahmedabad</span><img src={`${BASE}/logo-white.svg`} alt="" width="115" height="34" /></div></footer>
);
