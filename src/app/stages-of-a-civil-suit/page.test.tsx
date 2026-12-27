import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import StagesPage, { metadata } from './page';

afterEach(() => vi.unstubAllEnvs());

describe('stages page', () => {
  test('is not found while the flag is off', () => {
    vi.stubEnv('SITE_MODE', 'publish');

    expect(() => StagesPage()).toThrow();
  });

  test('lists the six stages in order and stays out of search', () => {
    vi.stubEnv('SITE_MODE', 'review');
    vi.stubEnv('REVIEW_FLAGS', 'litigationProcess');

    render(<StagesPage />);

    expect(screen.getAllByRole('listitem')).toHaveLength(6);
    expect(screen.getAllByRole('heading', { level: 2 })[0]).toHaveTextContent('Facts and documents');
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});
