'use client';
import Link from 'next/link';
import { plans } from '@/lib/plans';
import { posts, reels, type Item } from '@/lib/work';
import { useVisitor } from './visitor';

const tiles = (list: Item[], n: number) => Array.from({ length: n }, (_, i) => list[i % list.length].small);
const Tick = () => <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#0b3c49" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 11.5l4.5 4.5L18 6.5" /></svg>;

export function PlanRows() {
  const v = useVisitor();
  return <div className="plan-rows">{plans.map((p, i) => <Link key={p.name} href="/plans" onClick={() => v.setPlan(i)}><span><b>{p.name}</b><span>{p.short}</span></span><strong>₹{p.price}</strong></Link>)}</div>;
}

export function PlanCards() {
  const v = useVisitor();
  return (
    <>
      <div className="switch only-phone" role="group" aria-label="Plans">{plans.map((p, i) => <button key={p.name} type="button" aria-pressed={i === v.plan} onClick={() => v.setPlan(i)}>{p.name}</button>)}</div>
      <div className="plan-cards">
        {plans.map((p, i) => (
          <section key={p.name} className="card plan" data-on={i === v.plan} aria-label={p.name + ' plan'}>
            <h2 className="only-wide">{p.name}</h2>
            <div className="price"><strong>₹{p.price}</strong><span>a month</span></div>
            <p>{p.who}</p>
            <h3>{p.reels} reels</h3>
            <div className="tiles reel-tiles" aria-hidden="true">{tiles(reels, p.reels).map((s, n) => <img key={n} src={s} alt="" loading="lazy" />)}</div>
            <h3>{p.posts} creative posts</h3>
            <div className="tiles post-tiles" aria-hidden="true">{tiles(posts, p.posts).map((s, n) => <img key={n} src={s} alt="" loading="lazy" />)}</div>
            <ul>{p.extra.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
            <Link href="/free-page-check" className="btn main" onClick={() => { v.setPlan(i); v.setAsked(true); }}>{'Ask about ' + p.name}</Link>
          </section>
        ))}
      </div>
    </>
  );
}
