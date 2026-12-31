'use client';
import { BASE } from '@/lib/settings';
import { trades } from '@/lib/work';
import { Gallery } from './media';
import { AboutYou, useVisitor } from './visitor';
import { HELLO, wa } from '@/lib/whatsapp';

const useShop = () => { const s = useVisitor().shop.trim(); return { name: s || 'Your business', initial: ([...(s || 'Y')][0]).toUpperCase() }; };

export function AdCard() {
  const s = useShop();
  return (
    <div className="card ad" aria-hidden="true">
      <div className="who"><span className="dot">{s.initial}</span><div><b>{s.name}</b><span>Sponsored</span></div></div>
      <img src={`${BASE}/m/food1-s.webp`} alt="" loading="lazy" />
      <div className="ad-foot"><b>Birthday cakes, made to order</b><span>Message us</span></div>
    </div>
  );
}

export function SamplePage() {
  const s = useShop(), trade = useVisitor().trade || 'food', t = trades.find((x) => x.id === trade)!;
  return (
    <section className="sample"><div className="wrap">
      <div><h2>See your page, done by us</h2><AboutYou current={trade} />
        <p className="would" aria-live="polite"><b>We would show</b> {t.show}. <b>The aim:</b> {t.aim}.</p>
        <a className="text-link" target="_blank" rel="noopener" href={wa(HELLO)}>Not sure your business fits? Ask us</a></div>
      <div className="card page">
        <div className="who big"><span className="dot">{s.initial}</span><div><b>{s.name}</b><span>Sample page</span></div></div>
        <Gallery key={trade} items={t.feed} className="feed" />
      </div>
    </div></section>
  );
}
