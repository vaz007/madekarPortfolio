import { afterEach, describe, expect, test, vi } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

afterEach(() => vi.unstubAllEnvs());

describe('sitemap and robots', () => {
  test('publication lists live routes only', () => {
    vi.stubEnv('SITE_MODE', 'publish');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.test/');

    const urls = sitemap().map((entry) => entry.url.replace('https://example.test', ''));

    expect(urls).toEqual(['/', '/about', '/advocates', '/practice-areas', '/contact', '/legal']);
    expect(robots()).toEqual({ rules: { userAgent: '*', allow: '/' }, sitemap: 'https://example.test/sitemap.xml' });
  });

  test('review lists nothing and disallows everything', () => {
    vi.stubEnv('SITE_MODE', 'review');

    expect(sitemap()).toEqual([]);
    expect(robots().rules).toEqual({ userAgent: '*', disallow: '/' });
  });
});
