'use client';
import Link from 'next/link';
import { useState } from 'react';
import { photos, posts, reels } from '@/lib/work';
import { Gallery } from './media';

const kinds = [
  { name: 'Reels', items: reels, note: 'Tap a reel to watch it full screen.' },
  { name: 'Posts', items: posts, note: 'No two businesses should look the same. Here are our design ideas for food, fashion, footwear and more.' },
  { name: 'Shoots', items: photos, note: 'Photos and film stills from our shoots. They become your reels and posts.' },
];
export function WorkWall() {
  const [n, setN] = useState(0), k = kinds[n];
  return (
    <>
      <div className="switch" role="group" aria-label="Type of work">{kinds.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{x.name}</button>)}</div>
      <p className="note">{k.note}</p>
      <Gallery key={k.name} items={k.items} className={n === 0 ? 'wall reels' : 'wall'} labels natural last={n === 0 && <Link href="/free-page-check" className="yours"><b>Your reel here</b><span>Get a free page check</span></Link>} />
    </>
  );
}
