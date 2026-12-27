import { render, screen } from '@testing-library/react';
import type { Firm } from '@/content/types';
import { firm } from '@/content/firm';
import { HeritageIntro } from './HeritageIntro';

const approved: Firm = { ...firm, status: 'approved', founder: { name: 'Test Name', portrait: { src: '/p.jpg', alt: 'Portrait', source: 'test' } } };
afterEach(() => vi.unstubAllEnvs());

describe('HeritageIntro', () => {
  it('shows placeholders and a portrait frame in review', () => {
    vi.stubEnv('SITE_MODE', 'review');
    render(<HeritageIntro />);
    expect(screen.getByText(/by Advocate Bhanudas B\. Madekar, father/)).toBeInTheDocument();
    expect(screen.getByText('Founder’s portrait')).toBeInTheDocument();
  });

  it('renders no bracketed text or portrait when the firm is unapproved', () => {
    const { container } = render(<HeritageIntro />);
    expect(container.textContent).not.toContain('[');
    expect(container.querySelector('figure')).toBeNull();
    expect(screen.getByText('1963')).toBeInTheDocument();
  });

  it('renders the approved founder name and portrait', () => {
    render(<HeritageIntro entry={approved} />);
    expect(screen.getByText(/by Advocate Test Name, father/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Portrait' })).toBeInTheDocument();
    expect(screen.getByText('Advocate Test Name, founder')).toBeInTheDocument();
  });

  it('hides the portrait column when approved without a portrait', () => {
    const { container } = render(<HeritageIntro entry={{ ...approved, founder: { name: 'Test Name' } }} />);
    expect(container.querySelector('figure')).toBeNull();
  });
});
