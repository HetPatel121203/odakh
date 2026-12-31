import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { return ['', 'work/', 'plans/', 'free-page-check/'].map((p) => ({ url: 'https://odakh.in/' + p })); }
