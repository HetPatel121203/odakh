'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { everyPlan, plans } from '@/lib/plans';
import { posts, reels, type Item } from '@/lib/work';
import { askPlan, wa } from '@/lib/whatsapp';
import { useVisitor } from './visitor';

const tiles = (list: Item[], n: number) => Array.from({ length: n }, (_, i) => list[i % list.length].small);
const Tick = () => <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#0b3c49" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 11.5l4.5 4.5L18 6.5" /></svg>;

export function PlanRows() {
  const v = useVisitor();
  return <div className="plan-rows">{plans.map((p, i) => <Link key={p.name} href="/plans" onClick={() => v.setPlan(i)}><span><b>{p.name}{p.tag && <em className="tag">{p.tag}</em>}</b><span>{p.short}</span></span><strong>₹{p.price}</strong></Link>)}</div>;
}

export function PlanCards() {
  const v = useVisitor();
  return (
    <>
      <div className="switch only-phone" role="group" aria-label="Plans">{plans.map((p, i) => <button key={p.name} type="button" aria-pressed={i === v.plan} onClick={() => v.setPlan(i)}>{p.name}</button>)}</div>
      <div className="plan-cards">
        {plans.map((p, i) => (
          <section key={p.name} className="card plan" data-on={i === v.plan} aria-label={p.name + ' plan'}>
            <div className="plan-top"><h2 className="only-wide">{p.name}</h2>{p.tag && <em className="tag">{p.tag}</em>}</div>
            <div className="price"><strong>₹{p.price}</strong><span>a month</span></div>
            <p>{p.who}</p>
            <h3>{p.reels} reels</h3>
            <div className="tiles reel-tiles" aria-hidden="true">{tiles(reels, p.reels).map((s, n) => <img key={n} src={s} alt="" loading="lazy" />)}</div>
            <h3>{p.posts} designed posts</h3>
            <div className="tiles post-tiles" aria-hidden="true">{tiles(posts, p.posts).map((s, n) => <img key={n} src={s} alt="" loading="lazy" />)}</div>
            <ul>{p.extra.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
            <a className="btn wa" target="_blank" rel="noopener" href={wa(askPlan(p.name, p.price, v.shop))}>Ask about {p.name} on WhatsApp</a>
          </section>
        ))}
      </div>
    </>
  );
}

const rows: [string, (p: (typeof plans)[number]) => ReactNode, string?][] = [
  ['Reels', (p) => p.reels, 'Short videos we post'], ['Posts', (p) => p.posts, 'Designs we make and post'], ['Edited photos', (p) => p.photos, 'From your shoot. You keep the files'], ['Half-day shoots', (p) => p.shoots, 'Camera, lights and mics included'], ['Ad campaigns', (p) => p.ads], ['Instant first reply', (p) => p.reply],
];
export const EveryPlan = () => <section className="every"><h2>In every plan</h2><ul>{everyPlan.map((x) => <li key={x}><Tick />{x}</li>)}</ul></section>;

/** On a phone only one plan shows at a time, so this puts the three side by side. */
export const Compare = () => (
  <section className="compare only-phone"><h2>Compare the plans</h2>
    <table><thead><tr><th scope="col"><span className="skip">What you get each month</span></th>{plans.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
      <tbody>{rows.map(([name, get, what]) => <tr key={name}><th scope="row">{name}{what && <small>{what}</small>}</th>{plans.map((p) => <td key={p.name}>{get(p)}</td>)}</tr>)}</tbody></table></section>
);
