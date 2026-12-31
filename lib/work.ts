import { BASE } from './settings';
export type Item = { key: string; src: string; small: string; video?: string; cap: string; label?: string; ratio: string; concept?: boolean };

const film = 'From our film for Ancient Roots';
const reel = (n: number, name: string): Item => ({ key: 'reel' + n, src: `${BASE}/m/reel${n}.jpg`, small: `${BASE}/m/reel${n}.jpg`, video: `${BASE}/m/reel${n}.mp4`, cap: `${name}, reel`, label: name, ratio: '9 / 16' });
const post = (key: string, name: string): Item => ({ key, src: `${BASE}/m/${key}.webp`, small: `${BASE}/m/${key}-s.webp`, cap: `${name}, concept design`, label: name, ratio: '4 / 5', concept: true });
const photo = (key: string, cap: string, ratio: string): Item => ({ key, src: `${BASE}/m/${key}.webp`, small: `${BASE}/m/${key}-s.webp`, cap, ratio });

export const reels = [reel(1, 'Saree launch'), reel(4, 'Ancient Roots, factory'), reel(3, 'Ancient Roots, cookies'), reel(2, 'Men’s shirts'), reel(5, 'Ancient Roots, grains')];
export const posts = [post('cake', 'Premium launch'), post('cheers', 'Brand partnership'), post('boot', 'Product details'), post('goodfit', 'Fashion launch'), post('grain', 'How it’s made'), post('dupatta', 'Scrapbook'), post('red', 'Magazine cover'), post('day', 'Weekly menu'), post('man', 'Style poll'), post('pushhard', 'Sports clinic'), post('notes', 'Handwritten notes'), post('slides', 'Customer chat'), post('cookies', 'Playful newspaper'), post('pink', 'Festival post'), post('burger', 'Bold poster'), post('sandal', 'Pop art')];
export const photos = [photo('food1', 'Food shoot', '3 / 4'), photo('fashion1', 'Fashion shoot', '4 / 5'), photo('foot3', 'Footwear shoot', '1 / 1'), photo('event1', 'Shot at Hyrox', '3 / 4'), photo('fact1', film, '4 / 5'), photo('food2', 'Food shoot', '1 / 1'), photo('fashion2', 'Fashion shoot', '4 / 5'), photo('foot1', 'Footwear shoot', '3 / 4'), photo('fact2', film, '1 / 1'), photo('food3', 'Food shoot', '3 / 4'), photo('fashion3', 'Fashion shoot', '4 / 5'), photo('foot2', 'Footwear shoot', '1 / 1'), photo('event3', 'Shot at Hyrox', '4 / 5'), photo('foot4', 'Footwear shoot', '1 / 1'), photo('fact3', film, '1 / 1')];

const all = [...reels, ...posts, ...photos];
export const pick = (...keys: string[]) => keys.map((k) => all.find((i) => i.key === k)!);

export const trades = [
  { id: 'food', name: 'Food', says: 'a food business', show: 'your dishes, your space, your offers and your busy hours', aim: 'table bookings and orders', feed: pick('cake', 'reel3', 'notes', 'food1', 'day', 'burger') },
  { id: 'fashion', name: 'Fashion', says: 'a fashion business', show: 'new arrivals, try-ons and how to style them', aim: 'store visits and messages', feed: pick('reel1', 'dupatta', 'man', 'red', 'reel2', 'pink') },
  { id: 'foot', name: 'Footwear', says: 'a footwear business', show: 'new stock, price ranges and the details up close', aim: 'store visits and messages', feed: pick('boot', 'foot1', 'slides', 'foot4', 'sandal', 'foot3') },
  { id: 'fact', name: 'Manufacturing', says: 'a manufacturing business', show: 'your process, your quality checks and your dispatch', aim: 'dealer and bulk enquiries', feed: pick('reel4', 'grain', 'fact2', 'reel5', 'fact1', 'fact3') },
  { id: 'other', name: 'Something else', says: '', show: 'your place, your team and how you work, for shops, clinics, salons and local services too', aim: 'calls, visits and bookings', feed: pick('reel2', 'cake', 'cheers', 'boot', 'reel4', 'dupatta') },
];
