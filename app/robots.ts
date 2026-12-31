import type { MetadataRoute } from 'next';
import { LIVE } from '@/lib/settings';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', [LIVE ? 'allow' : 'disallow']: '/' }, sitemap: 'https://odakh.in/sitemap.xml' }; }
