import type { MetadataRoute } from 'next';
import { resolveFlags } from '@/config/flags';
import { advocates } from '@/content/advocates';
import { dpdp } from '@/content/dpdp';
import { practiceAreas } from '@/content/practice-areas';
import { isReview } from '@/lib/mode';
import { isVisible, visible } from '@/lib/visible';

/** Live routes only. Held pages and flag-off routes are left out; a review build lists nothing. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (isReview()) return [];
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
  const paths = [
    '/',
    '/about',
    '/advocates',
    ...visible(advocates, false).map(({ slug }) => `/advocates/${slug}`),
    '/practice-areas',
    ...visible(practiceAreas, false).map(({ slug }) => `/practice-areas/${slug}`),
    ...(resolveFlags().nationwideContent ? ['/nationwide-practice'] : []),
    ...(isVisible(dpdp, false) ? ['/data-protection'] : []),
    '/contact',
    '/legal',
  ];
  return paths.map((path) => ({ url: `${origin}${path}` }));
}
