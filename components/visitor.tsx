'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { trades } from '@/lib/work';

// What the visitor typed or picked. It stays in their browser while they move between pages.
type Visitor = { shop: string; setShop: (v: string) => void; trade: string; setTrade: (v: string) => void; plan: number; setPlan: (v: number) => void; asked: boolean; setAsked: (v: boolean) => void };
const Ctx = createContext<Visitor | null>(null);

export function VisitorProvider({ children }: { children: ReactNode }) {
  const [shop, setShop] = useState(''), [trade, setTrade] = useState('food'), [plan, setPlan] = useState(1), [asked, setAsked] = useState(false);
  return <Ctx value={{ shop, setShop, trade, setTrade, plan, setPlan, asked, setAsked }}>{children}</Ctx>;
}
export const useVisitor = () => useContext(Ctx)!;

export function AboutYou() {
  const v = useVisitor();
  return (
    <div className="about-you">
      <label><span className="field-name">Your business name</span>
        <input type="text" value={v.shop} onChange={(e) => v.setShop(e.target.value)} placeholder="Type it here" maxLength={28} autoComplete="organization" /></label>
      <div className="chips" role="group" aria-label="Your kind of business">
        {trades.map((t) => <button key={t.id} type="button" className="chip" aria-pressed={t.id === v.trade} onClick={() => v.setTrade(t.id)}>{t.name}</button>)}
      </div>
    </div>
  );
}
