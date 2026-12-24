// Makes web-size pictures and copies the clips into public/m. Run: npm run media
import sharp from 'sharp';
import { copyFile, mkdir } from 'node:fs/promises';
const root = new URL('../../', import.meta.url).pathname, out = root + 'odakh-website/public/m/';
await mkdir(out, { recursive: true });
const img = root + 'website/img/', posts = root + 'sample-posts/', d = root + 'website-design/';
const photos = { food1: 'food-dsc09890', food2: 'food-k1_-36-', food3: 'food-dsc09827', fashion1: 'fashion-dsc09393', fashion2: 'fashion-dsc09442', fashion3: 'fashion-dsc09403', foot1: 'footwear-dsc00001', foot2: 'footwear-dsc00063', foot3: 'footwear-dsc00200', foot4: 'footwear-dsc00051', fact1: 'industry-ancient-roots-09', fact2: 'industry-ancient-roots-05', fact3: 'industry-ancient-roots-07', event1: 'events-hyrox-4', event3: 'events-hyrox-6' };
const job = async (key, from) => {
  await sharp(from).rotate().resize({ width: 1200, height: 1500, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${out}${key}.webp`);
  await sharp(from).rotate().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${out}${key}-s.webp`);
};
const src = process.env.POSTS || posts;
await Promise.all([
  ...Object.entries(photos).map(([k, f]) => job(k, `${img}${f}.jpg`)),
  ...['burger', 'dupatta', 'day', 'pink', 'cake', 'cookies', 'red', 'man', 'boot', 'sandal', 'slides', 'notes', 'goodfit', 'pushhard', 'cheers'].map((k) => job(k, `${src}${k}.png`)),
  job('grain', `${src}factory.png`),
]);
