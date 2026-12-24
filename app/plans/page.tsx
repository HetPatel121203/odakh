import { PlanCards } from '@/components/plan-cards';
export const metadata = { title: 'Plans', description: 'Three monthly social media plans with reels, posts and a shoot, from ₹9,999 a month.' };
const faq = [
  ['Is the ad budget included?', 'No. You pay Meta directly, so you always see what you spend.'],
  ['Can I check posts before they go up?', 'Yes. You approve the scripts and the posting calendar first.'],
  ['Do I need a camera or a studio?', 'No. We come to you with our own equipment.'],
];
export default function Plans() {
  return <div className="wrap inner"><h1>Plans</h1><PlanCards /><section className="faq"><h2>Before you ask</h2><div>{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div></section></div>;
}
