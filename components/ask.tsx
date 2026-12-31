'use client';
import { useRef, useState, type MouseEvent } from 'react';
import { trades } from '@/lib/work';
import { cleanHandle, goodHandle, HELLO, wa } from '@/lib/whatsapp';
import { AboutYou, useVisitor } from './visitor';

export function Ask() {
  const v = useVisitor(), box = useRef<HTMLInputElement>(null), [tried, setTried] = useState(false);
  const handle = cleanHandle(v.handle), good = goodHandle(handle), shop = v.shop.trim(), kind = trades.find((t) => t.id === v.trade)?.says;
  const who = shop && kind ? `I run ${shop}, ${kind} in Ahmedabad.` : shop || kind ? `I run ${shop || kind} in Ahmedabad.` : 'My business is in Ahmedabad.';
  const msg = `Hi Odakh, I want the free page check. My Instagram is @${good ? handle : '…'}. ${who}`;
  const wrong = tried && !good;
  const send = (e: MouseEvent) => { if (good) return; e.preventDefault(); setTried(true); box.current?.focus(); };
  return (
    <div className="ask">
      <label><span className="field-name">Your Instagram handle</span>
        <input ref={box} type="text" value={v.handle} onChange={(e) => v.setHandle(e.target.value)} placeholder="@yourbusiness" maxLength={120} autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" aria-invalid={wrong} aria-describedby="handle-help" />
        <span id="handle-help" className="help" role="status">{wrong ? (handle ? 'Please check the handle. It can only have letters, numbers, dots and underscores.' : 'Add your handle, so we can look at your page.') : ''}</span></label>
      <AboutYou current={v.trade} />
      <div><span className="field-name">Your message</span><p className="msg" aria-live="polite">{msg}</p></div>
      <a className="btn wa" target="_blank" rel="noopener" href={wa(msg)} onClick={send}>Send on WhatsApp</a>
      <a className="text-link" target="_blank" rel="noopener" href={wa(HELLO)}>No Instagram page yet? Message us</a>
    </div>
  );
}
