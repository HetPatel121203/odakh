'use client';
import { plans } from '@/lib/plans';
import { WHATSAPP } from '@/lib/settings';
import { trades } from '@/lib/work';
import { AboutYou, useVisitor } from './visitor';

export function Ask() {
  const v = useVisitor(), shop = v.shop.trim(), t = trades.find((x) => x.id === v.trade)!;
  const msg = `Hi Odakh, I run ${shop ? shop + ', ' : ''}${t.says} in Ahmedabad. Please check my page${v.asked ? ` and tell me about the ${plans[v.plan].name} plan.` : '.'}`;
  return (
    <div className="ask">
      <AboutYou />
      <div><span className="field-name">Your message</span><p className="msg" aria-live="polite">{msg}</p></div>
      <a className="btn wa" target="_blank" rel="noopener" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`}>Send on WhatsApp</a>
    </div>
  );
}
