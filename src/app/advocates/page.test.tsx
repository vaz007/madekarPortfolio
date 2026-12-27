import { render, screen } from '@testing-library/react';
import AdvocatesPage, { metadata } from './page';

afterEach(() => vi.unstubAllEnvs());

test('review: title, lead and both advocates', () => {
  vi.stubEnv('SITE_MODE', 'review');
  render(<AdvocatesPage />);
  expect(screen.getByRole('heading', { level: 1, name: 'Our advocates' })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: 'Show summary' })).toHaveLength(2);
  expect(metadata.title).toBe('Our advocates');
});

test('publication: unapproved advocates are not listed', () => {
  vi.stubEnv('SITE_MODE', 'publish');
  render(<AdvocatesPage />);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
