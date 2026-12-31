import { Ask } from '@/components/ask';
export const metadata = { alternates: { canonical: '/free-page-check/' }, title: 'Free Instagram page check for Ahmedabad businesses', description: 'Send your Instagram handle. We tell you in plain words what works on your page, what to fix first, and which plan fits, if any.' };
const get = ['What already works on your page', 'What stops people from messaging, calling or visiting', 'The first three things we would fix'];
export default function Check() {
  return <div className="wrap inner check"><div><h1>Free page check</h1><p className="lead">Send us your Instagram handle. We look at your page and tell you, in plain words:</p>
    <ul className="get">{get.map((g) => <li key={g}>{g}</li>)}</ul>
    <p className="note">We reply on WhatsApp within one working day. If your page is already doing well, we will tell you that too.</p></div><Ask /></div>;
}
