'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Item } from '@/lib/work';

/** A silent looping clip. It loads and plays only while on screen, and stays still for people who turn motion off. */
export function Clip({ src, poster, label }: { src: string; poster: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} src={src} poster={poster} aria-label={label} aria-hidden={label ? undefined : true} muted loop playsInline preload="none" />;
}

const Play = () => <svg className="play" width="20" height="20" viewBox="0 0 20 20" fill="#fff" aria-hidden="true"><path d="M5 3.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 5 3.2z" /></svg>;

function Thumb({ item }: { item: Item }) {
  return item.video ? <><Clip src={item.video} poster={item.small} /><Play /></> : <img src={item.small} alt="" loading="lazy" decoding="async" />;
}

/** Pictures and reels that open full screen when tapped. */
export function Gallery({ items, className, labels, source, natural, last }: { items: Item[]; className: string; labels?: boolean; source?: boolean; natural?: boolean; last?: ReactNode }) {
  const [at, setAt] = useState<number | null>(null), box = useRef<HTMLDialogElement>(null);
  const open = at !== null, item = open ? items[at] : null;
  const step = (d: number) => setAt((i) => (i === null ? i : (i + d + items.length) % items.length));
  useEffect(() => { if (open && !box.current?.open) box.current?.showModal(); }, [open]);
  return (
    <>
      <div className={className}>
        {items.map((it, i) => (
          <figure key={it.key} className={it.video ? 'is-reel' : 'is-still'}>
            <button type="button" className="thumb" aria-label={'Open: ' + it.cap} style={natural ? { aspectRatio: it.ratio } : undefined} onClick={() => setAt(i)}><Thumb item={it} /></button>
            {labels && it.label && <figcaption>{it.label}{it.concept && <span className="concept">Concept</span>}</figcaption>}
            {source && <figcaption>{it.concept ? 'Concept design' : 'Our shoot'}</figcaption>}
          </figure>
        ))}
        {last}
      </div>
      <dialog ref={box} className="viewer" aria-label={item?.cap} onClose={() => setAt(null)} onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {item && <>
          <div className="viewer-top"><span aria-live="polite">{item.cap}</span><button type="button" onClick={() => box.current?.close()}>Close</button></div>
          <div className="viewer-media">{item.video ? <Clip key={item.key} src={item.video} poster={item.src} /> : <img src={item.src} alt={item.cap} />}</div>
          <div className="viewer-steps"><button type="button" onClick={() => step(-1)}>Previous</button><button type="button" onClick={() => step(1)}>Next</button></div>
        </>}
      </dialog>
    </>
  );
}
