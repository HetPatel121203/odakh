'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { trades } from '@/lib/work';

// What the visitor typed or picked. It stays in their browser while they move between pages.
type Visitor = { shop: string; setShop: (v: string) => void; handle: string; setHandle: (v: string) => void; trade: string; setTrade: (v: string) => void; plan: number; setPlan: (v: number) => void };
const Ctx = createContext<Visitor | null>(null);

export function VisitorProvider({ children }: { children: ReactNode }) {
  // trade is empty until the visitor picks one, so the WhatsApp message never names a wrong business.
  const [shop, setShop] = useState(''), [handle, setHandle] = useState(''), [trade, setTrade] = useState(''), [plan, setPlan] = useState(1);
  return <Ctx value={{ shop, setShop, handle, setHandle, trade, setTrade, plan, setPlan }}>{children}</Ctx>;
}
export const useVisitor = () => useContext(Ctx)!;

export function AboutYou({ current }: { current: string }) {
  const v = useVisitor();
  return (
    <div className="about-you">
      <label><span className="field-name">Your business name</span>
        <input type="text" value={v.shop} onChange={(e) => v.setShop(e.target.value)} placeholder="Type it here" maxLength={28} autoComplete="organization" /></label>
      <div className="chips" role="group" aria-label="Your kind of business">
        {trades.map((t) => <button key={t.id} type="button" className="chip" aria-pressed={t.id === current} onClick={() => v.setTrade(t.id)}>{t.name}</button>)}
      </div>
    </div>
  );
}
