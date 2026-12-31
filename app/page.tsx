import { BASE } from '@/lib/settings';
import Link from 'next/link';
import { Gallery } from '@/components/media';
import { PlanRows } from '@/components/plan-cards';
import { SamplePage } from '@/components/sample';
import { Services } from '@/components/services';
import { pick } from '@/lib/work';
import { HELLO, wa } from '@/lib/whatsapp';

const shoots = [
  { img: 'fact2', name: 'Ancient Roots', what: 'Factory film', at: '50% 50%' },
  { img: 'event1', name: 'Hyrox', what: 'Race photos', at: '50% 30%' },
  { img: 'food1', name: 'Food', what: 'Product photos', at: '50% 50%' },
];
const trust = ['We come to you in Ahmedabad', 'You approve every script', 'Plans from ₹9,999 a month', 'Ad budget always separate'];
const steps = [
  ['Free page check', 'We look at your Instagram and tell you, in plain words, what to fix.'],
  ['You approve the scripts', 'We plan the month around what you sell. Nothing is shot before your yes.'],
  ['We come and shoot', 'Half a day at your place, with our cameras, lights and mics. Two visits on Pro.'],
  ['We do the rest', 'We edit, write captions and post, then send you a one-page report.'],
];

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div><p className="eyebrow">Social media agency in Ahmedabad</p><h1>Your social media, <br />handled.</h1></div>
        <div><p>Give us half a day. We plan, shoot, edit and post your reels and posts for the month.</p>
          <div className="actions"><Link href="/free-page-check" className="btn main">Get a free page check</Link><Link href="/plans" className="btn soft">See plans</Link></div></div>
      </section>
      <section aria-label="Recent work" className="recent"><Gallery items={pick('reel1', 'cake', 'reel4', 'boot', 'reel2', 'grain')} className="strip" source />
        <ul className="trust">{trust.map((t) => <li key={t}><svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 11.5l4.5 4.5L18 6.5" /></svg>{t}</li>)}</ul></section>
      <Services />
      <section className="wrap block"><h2>Some of our shoots</h2>
        <div className="shoots">{shoots.map((s) => <div key={s.img}><img src={`${BASE}/m/${s.img}-s.webp`} alt="" loading="lazy" style={{ objectPosition: s.at }} /><h3>{s.name}</h3><p>{s.what}</p></div>)}</div></section>
      <section className="wrap block"><h2>You give half a day.<br />We handle the month.</h2>
        <ol className="steps">{steps.map(([t, d], i) => <li key={t}><span aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></section>
      <SamplePage />
      <section className="wrap block plans-short"><h2>Simple monthly plans</h2><div><PlanRows /><p>Tap a plan to see everything in it. The ad budget is separate.</p></div></section>
      <section className="closing"><div className="wrap"><div><h2>Your customers are already scrolling.</h2><p>Let them find an active page. Start with a free check, and we will suggest the smallest plan that fits.</p></div><div className="actions"><Link href="/free-page-check" className="btn light">Get a free page check</Link><a href={wa(HELLO)} target="_blank" rel="noopener" className="btn ghost">WhatsApp</a></div></div></section>
    </>
  );
}
