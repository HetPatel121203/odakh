import { BASE } from '@/lib/settings';
import Link from 'next/link';
import { Gallery } from '@/components/media';
import { PlanRows } from '@/components/plan-cards';
import { SamplePage } from '@/components/sample';
import { Services } from '@/components/services';
import { pick } from '@/lib/work';

const shoots = [
  { img: 'fact2', name: 'Ancient Roots', what: 'Factory film', at: '50% 50%' },
  { img: 'event1', name: 'Hyrox', what: 'Race photos', at: '50% 30%' },
  { img: 'food1', name: 'Food', what: 'Product photos', at: '50% 50%' },
];
const steps = [
  ['You approve the ideas', 'We send the scripts and post ideas first.'],
  ['We come and shoot', 'We bring the cameras and lights. Pro has two half-days.'],
  ['We do the rest', 'We edit, design and post, then send you a one-page report.'],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <h1>Your social media, <br />handled.</h1>
        <div><p>We shoot your reels, design your posts and run your page, every month.</p>
          <div className="actions"><Link href="/free-page-check" className="btn main">Get a free page check</Link><Link href="/work" className="btn soft">Our work</Link></div></div>
      </section>
      <section aria-label="Recent work" className="recent"><Gallery items={pick('reel1', 'cake', 'reel4', 'boot', 'reel2', 'grain')} className="strip" /><p>Reels and photos from our shoots. Posts are our concept designs.</p></section>
      <Services />
      <section className="wrap block"><h2>Some of our shoots</h2>
        <div className="shoots">{shoots.map((s) => <div key={s.img}><img src={`${BASE}/m/${s.img}-s.webp`} alt="" loading="lazy" style={{ objectPosition: s.at }} /><h3>{s.name}</h3><p>{s.what}</p></div>)}</div></section>
      <section className="wrap block"><h2>We need half a day of your month</h2>
        <ol className="steps">{steps.map(([t, d], i) => <li key={t}><span aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></section>
      <SamplePage />
      <section className="wrap block plans-short"><h2>Simple monthly plans</h2><div><PlanRows /><p>Tap a plan to see everything in it. The ad budget is separate.</p></div></section>
      <section className="closing"><div className="wrap"><div><h2>Let’s look at your page together.</h2><p>Send us your business name. We check your Instagram and Google profile, free.</p></div><Link href="/free-page-check" className="btn light">Get a free page check</Link></div></section>
    </>
  );
}
