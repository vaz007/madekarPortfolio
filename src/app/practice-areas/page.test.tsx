import { render, screen } from '@testing-library/react';
import DirectoryPage, { metadata } from './page';

afterEach(() => vi.unstubAllEnvs());

describe('Practice directory', () => {
  it('lists all visible areas', () => {
    vi.stubEnv('SITE_MODE', 'review');
    render(<DirectoryPage />);
    expect(screen.getAllByRole('listitem')).toHaveLength(10);
    expect(metadata.title).toBe('Practice areas');
  });

  it('omits the list when nothing is approved', () => {
    render(<DirectoryPage />);
    expect(screen.queryByRole('list')).toBeNull();
  });
});
