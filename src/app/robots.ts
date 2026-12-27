import type { MetadataRoute } from 'next';
import { isReview } from '@/lib/mode';

export default function robots(): MetadataRoute.Robots {
  if (isReview()) return { rules: { userAgent: '*', disallow: '/' } };
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${origin}/sitemap.xml` };
}
