import Link from 'next/link';
import { Compare, EveryPlan, PlanCards } from '@/components/plan-cards';
export const metadata = { alternates: { canonical: '/plans/' }, title: 'Social media marketing plans and prices in Ahmedabad', description: 'Three monthly social media plans with reels, posts, captions and a shoot at your place in Ahmedabad, from ₹9,999 a month. Ad budget separate.' };
const faq = [
  ['How much of my time does it take?', 'Half a day for the shoot (two on Pro), a yes on the scripts, and a quick answer now and then about prices or offers. We do the rest.'],
  ['Do you come to my place?', 'Yes. We shoot at your place in Ahmedabad so customers see your real space, products and team. We bring the camera, lights, mics and all other equipment, and it is included in the price. There is no travel charge in the city. Outside it, we tell you the cost first.'],
  ['Can I change a script or a post?', 'Yes. You approve the scripts before we shoot, and the posting calendar before anything goes up. Each reel and post has 2 rounds of changes included. A new idea or a new shoot is charged separately.'],
  ['What is the difference between a post and a photo?', 'A post is a finished design with a headline and a caption, and we put it on your Instagram. A photo is a clean, edited picture from your shoot. We send you the file, so you can also use it on WhatsApp, your website or in print.'],
  ['Is the ad budget included?', 'No. We agree the budget with you before any ad runs. You pay Meta directly, so you always see what you spend.'],
  ['What does the instant first reply do?', 'When somebody writes to your Instagram or WhatsApp for the first time, they get a set message right away: a greeting, your key details and the next step. Then you or your team continue the chat. It is on Growth and Pro, at no extra cost.'],
  ['How soon will my first post go up?', 'Within 7 days of the shoot.'],
  ['How do I pay, and can I stop?', 'You pay in advance for each month. To stop, tell us one month before.'],
  ['Do you handle stories and my Google profile?', 'Stories, highlights and your Instagram profile, yes, in every plan. We do not manage Google profiles.'],
  ['Can you guarantee sales or bookings?', 'No honest agency can. What we promise is the work in your plan, done well and on time.'],
  ['Which plan should I take?', 'Basic, if your page only needs to look active and professional. Growth, if you also want ads and an instant first reply. Pro, if you have a lot of new stock or more than one offer to promote.'],
];
export default function Plans() {
  return <div className="wrap inner"><h1>Plans</h1><p className="lead">The price you see is what you pay for the plan. The ad budget is separate.</p><PlanCards /><EveryPlan /><Compare />
    <p className="unsure">Not sure which one fits? <Link className="text-link" href="/free-page-check">Start with the free page check</Link></p>
    <section className="faq"><h2>Before you ask</h2><div>{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div></section></div>;
}
