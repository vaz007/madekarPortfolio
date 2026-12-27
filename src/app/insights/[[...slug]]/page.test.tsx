import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import InsightsPage, { generateStaticParams, metadata } from './page';

afterEach(() => vi.unstubAllEnvs());

const page = (slug?: string[]) => InsightsPage({ params: Promise.resolve({ slug }) });
const review = () => {
  vi.stubEnv('SITE_MODE', 'review');
  vi.stubEnv('REVIEW_FLAGS', 'legalInsights');
};

describe('insights page', () => {
  test('is not found while the flag is off', async () => {
    vi.stubEnv('SITE_MODE', 'publish');

    await expect(page()).rejects.toThrow();
  });

  test('has an index only', async () => {
    review();

    render(await page());

    expect(screen.getByRole('heading', { level: 1, name: 'Legal insights' })).toBeInTheDocument();
    await expect(page(['anything'])).rejects.toThrow();
    expect(generateStaticParams()).toEqual([{ slug: [] }]);
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});
