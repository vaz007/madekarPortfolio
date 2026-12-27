import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ContactPage from './page';

afterEach(() => vi.unstubAllEnvs());

describe('contact page', () => {
  test('shows visiting placeholders and the map frame in review', () => {
    vi.stubEnv('SITE_MODE', 'review');

    render(<ContactPage />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText('[NEAREST STATION]')).toBeInTheDocument();
    expect(screen.getByText('Location map, once the address is verified')).toBeInTheDocument();
  });

  test('omits unapproved visiting details in publication', () => {
    vi.stubEnv('SITE_MODE', 'publish');

    const { container } = render(<ContactPage />);

    expect(container.textContent).not.toContain('[');
    expect(screen.queryByText('Location map, once the address is verified')).not.toBeInTheDocument();
    expect(screen.getByText('Before you write')).toBeInTheDocument();
  });
});
