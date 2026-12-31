import { WHATSAPP } from './settings';

/** Opens a WhatsApp chat with Odakh, with the message already typed. */
export const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const HELLO = 'Hi Odakh, I run a business in Ahmedabad and want to know more about your social media plans.';
export const askPlan = (name: string, price: string, shop: string) => `Hi Odakh, I am asking about the ${name} plan (₹${price} a month) for ${shop.trim() || 'my business'} in Ahmedabad. Please share the details.`;

/** Takes "@name", "name" or a pasted Instagram link and gives back only the name. */
export const cleanHandle = (v: string) => v.trim().replace(/^(https?:\/\/)?(www\.|m\.)?instagram\.com\//i, '').replace(/^@+/, '').split(/[/?#\s]/)[0];
export const goodHandle = (h: string) => /^[a-z0-9._]{1,30}$/i.test(h);
