import { CRM_READY } from './settings';

const crm = CRM_READY ? ['CRM system with your own login', 'Follow-up reminders'] : [];

/** The same in all three plans, so it is said once and the cards show only what differs. */
export const everyPlan = ['Reel scripts and editing', 'Captions and regular posting', 'Stories and highlights', 'Your Instagram profile set up', '2 rounds of changes', 'All raw photos and videos', 'A simple list of your enquiries', 'A one-page report every month'];

/** Says what the photos are of and that the client gets them, so nobody mixes them up with posts. */
const edited = (n: number) => `${n} edited photos of your products, place and team. You keep the files.`;
const shoot = (what: string) => `${what} at your place. Camera, lights, mics and all equipment included.`;

export const plans = [
  { name: 'Basic', price: '9,999', who: 'For a business that needs a regular, professional page.', reels: 3, posts: 9, photos: 10, shoots: 1, ads: 'No', reply: 'No', short: '3 reels, 9 posts, 1 shoot',
    extra: [edited(10), shoot('1 half-day shoot')] },
  { name: 'Growth', price: '15,999', tag: 'Recommended', who: 'For a business that wants new enquiries, not only posts.', reels: 4, posts: 10, photos: 20, shoots: 1, ads: '1', reply: 'Yes', short: `4 reels, 10 posts, ${CRM_READY ? 'ads and CRM' : '1 ad campaign'}`,
    extra: [edited(20), shoot('1 half-day shoot'), '1 Meta ad campaign', ...crm, 'Instant first reply to new customers'] },
  { name: 'Pro', price: '29,999', who: 'For a business with more than one offer to promote.', reels: 8, posts: 12, photos: 30, shoots: 2, ads: 'Up to 3', reply: 'Yes', short: `8 reels, 12 posts, ${CRM_READY ? 'ads and CRM' : 'up to 3 ad campaigns'}`,
    extra: [edited(30), shoot('2 half-day shoots'), 'Up to 3 Meta ad campaigns', ...crm, 'Instant first reply to new customers', 'LinkedIn and YouTube too'] },
];
