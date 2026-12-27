import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { copy } from '@/content/copy';
import { firm } from '@/content/firm';
import { SiteFooter } from './SiteFooter';

const original = { ...firm };
afterEach(() => { vi.unstubAllEnvs(); Object.assign(firm, original); });

describe('SiteFooter', () => {
  it('keeps statement and credit, and hides unapproved firm details in publication', () => {
    vi.stubEnv('SITE_MODE', 'publish');
    const { container } = render(<SiteFooter />);
    expect(screen.getByText(copy.footer.statement)).toBeInTheDocument();
    expect(screen.getByText(copy.footer.credit)).toBeInTheDocument();
    expect(container.textContent).not.toContain('[');
  });

  it('shows placeholders without tel or mailto links in review', () => {
    vi.stubEnv('SITE_MODE', 'review');
    const { container } = render(<SiteFooter />);
    expect(screen.getByText('[FIRM TELEPHONE]')).toBeInTheDocument();
    expect(container.querySelector('a[href^="tel:"], a[href^="mailto:"]')).toBeNull();
    expect(screen.getByRole('link', { name: 'Privacy notice' })).toHaveAttribute('href', '/legal#privacy');
    expect(screen.queryByRole('link', { name: 'Appointments' })).toBeNull();
  });

  it('links real telephone and email values', () => {
    // Test values only, not firm facts.
    Object.assign(firm, { telephone: '+00 00 0000', email: 'a@example.test' });
    vi.stubEnv('SITE_MODE', 'review');
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: '+00 00 0000' })).toHaveAttribute('href', 'tel:+00000000');
    expect(screen.getByRole('link', { name: 'a@example.test' })).toHaveAttribute('href', 'mailto:a@example.test');
  });
});
