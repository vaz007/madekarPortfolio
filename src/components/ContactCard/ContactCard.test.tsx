import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { advocates } from '@/content/advocates';
import { firm } from '@/content/firm';
import { ContactCard } from './ContactCard';
import { toVCard } from './vcard';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('ContactCard', () => {
  test('shows placeholders without links in the review build', () => {
    vi.stubEnv('SITE_MODE', 'review');

    render(<ContactCard />);

    expect(screen.getByText('[FIRM TELEPHONE]')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Devika' }));
    expect(screen.getByText('Devika Madekar')).toBeInTheDocument();
    expect(screen.getByText('Co-founder, IndyLaw')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  test('renders no unapproved value in the publication build', () => {
    vi.stubEnv('SITE_MODE', 'publish');

    const { container } = render(<ContactCard />);

    expect(container.textContent).toContain('Madekar & Company');
    expect(container.textContent).not.toContain('[');
    expect(screen.queryByRole('button', { name: 'Mukund' })).not.toBeInTheDocument();
  });

  test('shows the details of approved entries only', () => {
    // Clearly fake fixtures. Restored after the test.
    const originals = [{ ...firm }, { ...advocates[0]! }];
    Object.assign(firm, { status: 'approved', telephone: '+91 00 0000 0000', email: 'firm@example.test' });
    Object.assign(advocates[0]!, { status: 'approved', telephone: '000 111', email: 'a@example.test' });
    vi.stubEnv('SITE_MODE', 'publish');

    render(<ContactCard />);
    expect(screen.getByText('+91 00 0000 0000')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Mukund' }));
    expect(screen.getByText('a@example.test')).toBeInTheDocument();
    Object.assign(firm, originals[0]);
    Object.assign(advocates[0]!, originals[1]);
  });
});

describe('toVCard', () => {
  test('leaves placeholders out and escapes separators', () => {
    const card = toVCard({ tab: 'A', name: 'A, B', roles: ['Advocate'], rows: [{ label: 'Telephone', value: '[TELEPHONE]' }, { label: 'Email', value: 'a@example.test' }] }, 'Firm');
    expect(card).toContain('FN:A\\, B');
    expect(card).toContain('EMAIL;TYPE=WORK:a@example.test');
    expect(card).not.toContain('TEL;');
  });
});
