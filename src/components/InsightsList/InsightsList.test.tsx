import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { InsightsList } from './InsightsList';

afterEach(() => vi.unstubAllEnvs());

describe('InsightsList', () => {
  test('lists the four draft articles in review', () => {
    vi.stubEnv('SITE_MODE', 'review');

    render(<InsightsList />);

    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  test('renders no placeholder article in publication', () => {
    vi.stubEnv('SITE_MODE', 'publish');

    const { container } = render(<InsightsList />);

    expect(container.textContent).not.toContain('[');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
