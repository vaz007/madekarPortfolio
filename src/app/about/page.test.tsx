import { render, screen } from '@testing-library/react';
import AboutPage, { metadata } from './page';

afterEach(() => vi.unstubAllEnvs());

test('review: founder block, chambers, facts; timeline off by default', () => {
  vi.stubEnv('SITE_MODE', 'review');
  render(<AboutPage />);
  expect(screen.getByRole('heading', { level: 1, name: 'Established in 1963' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Advocate Bhanudas B. Madekar' })).toBeInTheDocument();
  expect(screen.getByText('Founder’s portrait')).toBeInTheDocument();
  expect(screen.getByText('Historical photograph of the chambers')).toBeInTheDocument();
  expect(screen.getByRole('rowheader', { name: 'Legal services' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Our advocates' })).toHaveAttribute('href', '/advocates');
  expect(screen.queryByText('The firm since 1963')).not.toBeInTheDocument();
  expect(metadata.title).toBe('Established in 1963');
});

test('timeline appears with the flag', () => {
  vi.stubEnv('SITE_MODE', 'review');
  vi.stubEnv('REVIEW_FLAGS', 'heritageTimeline');
  render(<AboutPage />);
  expect(screen.getByRole('heading', { name: 'The firm since 1963' })).toBeInTheDocument();
});

test('publication: no bracketed text', () => {
  vi.stubEnv('SITE_MODE', 'publish');
  const { container } = render(<AboutPage />);
  expect(container.textContent).not.toContain('[');
  expect(screen.getByRole('heading', { name: 'The firm today' })).toBeInTheDocument();
});
