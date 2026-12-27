import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { copy } from '@/content/copy';
import LegalPage from './page';

afterEach(() => vi.unstubAllEnvs());

describe('legal page', () => {
  it('shows the draft note and placeholders in review', () => {
    vi.stubEnv('SITE_MODE', 'review');
    const { container } = render(<LegalPage />);
    expect(screen.getByText(copy.legal.draftNote)).toBeInTheDocument();
    expect(container.textContent).toContain('[PRIVACY CONTACT]');
    expect(container.querySelector('#privacy')).not.toBeNull();
  });

  it('omits the draft note and placeholder entry in publication', () => {
    vi.stubEnv('SITE_MODE', 'publish');
    const { container } = render(<LegalPage />);
    expect(screen.queryByText(copy.legal.draftNote)).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Your choices' })).toBeNull();
    expect(container.textContent).not.toContain('[');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
