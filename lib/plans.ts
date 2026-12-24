import { CRM_READY } from './settings';

const enquiries = CRM_READY ? ['CRM system with your own login', 'Follow-up reminders'] : ['A simple list of your enquiries'];

export const plans = [
  { name: 'Basic', price: '9,999', who: 'For a business starting on Instagram.', reels: 3, posts: 9, short: '3 reels, 9 posts, 10 photos',
    extra: ['10 edited photos', '1 half-day shoot', 'Reel scripts and editing', 'Regular posting', 'A simple list of your enquiries'] },
  { name: 'Growth', price: '15,999', who: 'For a business that wants more enquiries.', reels: 4, posts: 10, short: `4 reels, 10 posts, ${CRM_READY ? 'ads and CRM' : '1 ad campaign'}`,
    extra: ['15 edited photos', '1 half-day shoot', 'Reel scripts and editing', 'Regular posting', '1 Meta ad campaign', ...enquiries, 'Instant first reply to new customers'] },
  { name: 'Pro', price: '29,999', who: 'For a brand growing in many cities.', reels: 8, posts: 12, short: `8 reels, 12 posts, ${CRM_READY ? 'ads and CRM' : 'up to 3 ad campaigns'}`,
    extra: ['30 edited photos', '2 half-day shoots', 'Reel scripts and editing', 'Regular posting', 'Up to 3 Meta ad campaigns', ...enquiries, 'Instant first reply to new customers', 'LinkedIn and YouTube too'] },
];
